/** 两个公开表单共用提交、校验和读屏反馈；具体校验与成功清空规则由各表单决定。 */
export function formFeedback(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[role="status"]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  let invalid: HTMLElement | null = null;
  let restoreSubmit = false;

  function setStatus(text = '', state: 'ok' | 'error' | '' = '', name?: string) {
    invalid?.removeAttribute('aria-invalid');
    invalid?.removeAttribute('aria-describedby');
    status.textContent = text;
    status.dataset.state = state;
    invalid = name ? form.querySelector<HTMLElement>('[name="' + name + '"]') : null;
    if (invalid) {
      invalid.setAttribute('aria-invalid', 'true');
      invalid.setAttribute('aria-describedby', status.id);
      // 避免校验后的滚动补间与继续输入、快速重试相互抢位。
      invalid.focus({ preventScroll: true });
      invalid.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  form.addEventListener('input', event => {
    if (status.textContent && (!invalid || event.target === invalid)) setStatus();
  });

  function setBusy(busy: boolean) {
    if (busy) {
      restoreSubmit = document.activeElement === submit;
      setStatus();
    }
    submit.disabled = busy;
    const label = submit.querySelector(busy ? '.submit-label > :last-child' : '.submit-label > :first-child');
    if (label?.textContent) submit.setAttribute('aria-label', label.textContent);
    form.setAttribute('aria-busy', String(busy));
    // Disabling an active button sends focus to the body in Chromium.
    // Respect a move to another input while the request is outstanding.
    if (!busy && restoreSubmit && document.activeElement === document.body) {
      submit.focus({ preventScroll: true });
    }
  }

  return { setStatus, setBusy, submit };
}
