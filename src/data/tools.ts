import type { Lang } from '../i18n/ui';
import { doctorChanges, flashChanges, type Changelog } from './toolChanges.ts';
import { meowTool } from './meow.ts';

export interface ToolFeature {
  title: string;
  description: string;
}

export interface ToolSnippet {
  label: string;
  language: string;
  code: string;
}

export interface ToolLink {
  label: string;
  href: string;
}

export interface ToolContent {
  tagline: string;
  summary: string;
  description: string;
  overview: string[];
  features: ToolFeature[];
  quickStart: ToolSnippet[];
  links: ToolLink[];
}

export interface Tool {
  slug: 'meowstarmap' | 'flashgaze' | 'nikki-doctor';
  name: string;
  englishName: string;
  alias?: string;
  repoUrl: string;
  website?: string;
  guideSlugs?: readonly string[];
  cover: string;
  coverAlt?: Record<Lang, string>;
  language: string;
  license: string;
  changes: Changelog;
  platforms: string;
  keywords: string[];
  /** 最近更新时间（YYYY-MM-DD），用于 sitemap lastmod */
  updatedAt?: string;
  content: Record<Lang, ToolContent>;
}

export const TOOLS: readonly Tool[] = [
  meowTool,
  {
    slug: 'flashgaze',
    name: '瞬选灵眸',
    englishName: 'FlashGaze',
    repoUrl: 'https://github.com/QianQianLuLu1/FlashGaze',
    cover: '/projects/flashgaze-cover.webp',
    language: 'Python',
    license: 'MIT',
    changes: flashChanges,
    updatedAt: '2026-12-27',
    platforms: 'Windows / macOS / Linux · Python 3.10+',
    keywords: ['图像评分', 'AI 选片', 'CLI', '计算机视觉', '视觉大模型', 'MCP'],
    content: {
      zh: {
        tagline: 'AI 辅助的本地图像评分 CLI — CV 客观指标打底，视觉大模型按需补偿',
        summary:
          '瞬选灵眸（FlashGaze）把「从几百张照片里挑出最好的几十张」自动化：CV 引擎在本机客观测量清晰度与曝光度，可选的视觉大模型层判断模糊或偏暗是艺术手法还是技术失误，最终输出一份排好序、带理由的结构化报告。',
        description:
          '瞬选灵眸（FlashGaze）是一款 AI 辅助的本地图像评分 CLI：以计算机视觉客观指标打底，视觉大模型按需补偿，输出可解释的结构化报告，支持离线零成本模式、Gradio 图形界面与 MCP Server。',
        overview: [
          '从几百张照片里挑出最好的几十张，费时又主观。FlashGaze（瞬选灵眸）把这件事自动化：CV 引擎在本机客观测量清晰度与曝光度，可选的视觉大模型层判断模糊或偏暗究竟是艺术手法（背景虚化、逆光剪影、暗调氛围）还是技术失误，最终输出一份排好序、带理由的结构化报告，可以直接接入任何工作流。',
          '它以命令行为主形态：stdout 输出干净 JSON、stderr 输出日志、标准返回码，天生适合被 AI Agent 经 subprocess 稳定调用；同时也提供基于 Gradio 的浏览器图形界面与内置 MCP Server——摄影师、开发者和 AI 助手，都能找到顺手的使用方式。',
          '加上 --no-vlm 即完全离线运行：无需 API Key、不发送任何数据，同一张图片连续跑 10 次分数完全一致（10/10 可复现已验证）。'
        ],
        features: [
          {
            title: '混合评分引擎',
            description:
              'CV 客观分（拉普拉斯方差 + 直方图曝光）打底并主导分数，VLM 场景补偿封顶 ±10 分——审美有话语权，但不翻盘。'
          },
          {
            title: '评分可解释',
            description: '每次 VLM 补偿附带 ≤20 字中文理由与提供商标识，写进 JSON / CSV 输出，每 1 分都追溯得到。'
          },
          {
            title: '场景化评分',
            description: '--scene 在 auto / portrait / landscape / still_life 四类场景间切换差异化提示词，让补偿贴合题材。'
          },
          {
            title: '多 VLM 服务商',
            description:
              '默认通义千问 Qwen-VL，零新增依赖；GPT-4o、Claude 3、Ollama 经 LiteLLM 统一接入，无厂商专属适配代码。'
          },
          {
            title: 'Agent 友好',
            description: 'stdout 纯 JSON、stderr 日志、标准返回码，subprocess 拿到输出即可 json.loads，批处理稳定不惊扰调用方。'
          },
          {
            title: '零成本离线',
            description: '--no-vlm 模式完全不联网、无需 API Key，适合批量初筛与隐私敏感场景。'
          },
          {
            title: '优雅降级',
            description: '坏图返回 score=0 并附 error 字段，VLM 失败自动回退纯 CV，任何单点故障都不中断批处理。'
          },
          {
            title: '内置 MCP Server',
            description: '安装 [mcp] extra 后，AI 工具加一段配置即可直接调用评分、筛选、导出与工作空间清理。'
          }
        ],
        quickStart: [
          {
            label: '克隆仓库并本地安装（要求 Python 3.10+）',
            language: 'bash',
            code: 'git clone https://github.com/QianQianLuLu1/FlashGaze.git\ncd FlashGaze\npip install -e .'
          },
          {
            label: '离线零成本模式给目录打分',
            language: 'bash',
            code: 'flashgaze score ./photos --no-vlm --output report.json'
          }
        ],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/QianQianLuLu1/FlashGaze' },
          { label: 'FlashGaze README', href: 'https://github.com/QianQianLuLu1/FlashGaze#readme' }
        ]
      },
      en: {
        tagline: 'AI-assisted local image scoring CLI — CV metrics at the core, vision-LLM compensation on demand',
        summary:
          'FlashGaze automates picking the best dozens out of hundreds of photos: a CV engine measures sharpness and exposure locally, an optional vision-LLM layer decides whether blur or darkness is artistic intent or a mistake, and the result is a ranked, explainable structured report.',
        description:
          'FlashGaze is an AI-assisted local image scoring CLI: objective computer-vision metrics at the core, optional vision-LLM compensation, explainable structured reports, a zero-cost offline mode, a Gradio web UI and a built-in MCP server.',
        overview: [
          "Picking the best dozens of photos out of hundreds is slow and subjective. FlashGaze automates it: a CV engine objectively measures sharpness and exposure on your machine, while an optional vision-LLM layer judges whether blur or darkness is an artistic choice (bokeh, backlit silhouette, moody tone) or a technical mistake — then outputs a ranked, reasoned, structured report ready for any workflow.",
          'It is command-line first: clean JSON on stdout, logs on stderr, standard exit codes — made to be called reliably by AI agents via subprocess. It also ships a Gradio browser UI and a built-in MCP server, so photographers, developers and AI assistants each get a comfortable way in.',
          'With --no-vlm it runs fully offline: no API key, no data sent anywhere, and the same image scores identically across 10 consecutive runs (reproducibility verified 10/10).'
        ],
        features: [
          {
            title: 'Hybrid scoring engine',
            description:
              'CV objective scores (Laplacian variance + histogram exposure) lead; VLM scene compensation is capped at ±10 points — taste has a voice, but cannot overturn the verdict.'
          },
          {
            title: 'Explainable scores',
            description:
              'Every VLM compensation carries a ≤20-character reason and a provider tag in the JSON / CSV output, so every point can be traced.'
          },
          {
            title: 'Scene-aware scoring',
            description:
              '--scene switches prompts across auto / portrait / landscape / still_life so compensation fits the subject.'
          },
          {
            title: 'Multiple VLM providers',
            description:
              'Qwen-VL by default with zero extra dependencies; GPT-4o, Claude 3 and Ollama plug in through LiteLLM with no vendor-specific adapter code.'
          },
          {
            title: 'Agent friendly',
            description:
              'Pure JSON on stdout, logs on stderr, standard exit codes — call it via subprocess and json.loads the output; batch runs stay predictable.'
          },
          {
            title: 'Zero-cost offline',
            description:
              '--no-vlm needs no network and no API key — ideal for quick culling and privacy-sensitive shoots.'
          },
          {
            title: 'Graceful degradation',
            description:
              'Broken images return score=0 with an error field; VLM failures fall back to pure CV; no single failure stops a batch.'
          },
          {
            title: 'Built-in MCP server',
            description:
              'Install the [mcp] extra and AI tools can call scoring, filtering, exporting and workspace cleanup after a short config.'
          }
        ],
        quickStart: [
          {
            label: 'Clone and install locally (Python 3.10+)',
            language: 'bash',
            code: 'git clone https://github.com/QianQianLuLu1/FlashGaze.git\ncd FlashGaze\npip install -e .'
          },
          {
            label: 'Score a directory offline with zero cost',
            language: 'bash',
            code: 'flashgaze score ./photos --no-vlm --output report.json'
          }
        ],
        links: [
          { label: 'GitHub repository', href: 'https://github.com/QianQianLuLu1/FlashGaze' },
          { label: 'FlashGaze README', href: 'https://github.com/QianQianLuLu1/FlashGaze#readme' }
        ]
      }
    }
  },
  {
    slug: 'nikki-doctor',
    name: '暖暖诊所',
    englishName: 'Nikki Doctor',
    repoUrl: 'https://github.com/QianQianLuLu1/infinity-nikki-doctor',
    guideSlugs: ['nikki-pc-troubleshooting', 'nikki-graphics-settings', 'nikki-shader-cache'],
    cover: '/projects/nikki-doctor-cover.webp',
    language: 'Python',
    license: 'MIT',
    changes: doctorChanges,
    updatedAt: '2026-12-27',
    platforms: 'Windows · Python 3.10+',
    keywords: ['无限暖暖', '暖暖诊所', '闪退', '无响应', '画质', '着色器缓存', 'AI Skill'],
    content: {
      zh: {
        tagline: '帮《无限暖暖》Windows 玩家排查闪退、黑屏和卡顿的非官方 AI 技能',
        summary: '告诉暖暖诊所游戏在哪一步卡住了。它会对照游戏日志和 Windows 事件，帮你读懂报错、调整画质，或比较两次测试的结果。',
        description: '暖暖诊所是面向《无限暖暖》Windows 玩家的非官方 AI 技能。查看安装方法、离线诊断报告示例、画质与着色器缓存指南。',
        overview: [
          '传送后退回桌面，和换装时窗口无响应，值得查的线索各不相同。暖暖诊所会按时间对照游戏日志、Windows 事件和设备信息，把已知情况和仍需确认的细节分开写进报告。',
          '初次诊断只读取记录。脚本和 HTML 报告离线工作，AI 助手如何处理对话和工具输出取决于它的隐私设置。分享报告前请检查普通和专业两种模式，遮盖账号、用户名及本机路径。',
          '如果出现蓝屏、整机重启或严重硬件告警，请先暂停复测，联系设备技术支持。'
        ],
        features: [
          { title: '分清故障现象', description: '区分自行退出、黑屏、窗口无响应和加载停滞，在报告中查看时间线和判断依据。' },
          { title: '选择画质方案', description: '结合设备、分辨率和目标帧率给出建议。你可以在游戏内逐项调整，再回到同一地点比较。' },
          { title: '查看着色器缓存', description: '可以只查占用。清理或恢复需要先预览再单独确认，清理前会备份并校验。' },
          { title: '比较两次测试', description: '自愿保存脱敏摘要，下次指定这份文件，就能核对改动、复测时长和故障有没有重现。' }
        ],
        quickStart: [
          { label: '准备运行环境', language: 'text', code: '在玩游戏的 Windows 电脑上准备 Python 3.10 或更高版本、Windows PowerShell 和 CIM。对话使用需要支持本地技能和脚本的 AI 助手。' },
          { label: '安装正式版', language: 'text', code: '在发布页的 Assets 中下载 infinity-nikki-doctor-0.6.1.zip，导入助手。手动安装时，把解压出的 infinity-nikki-doctor 文件夹放入技能目录，启用后新建对话。' },
          { label: '发起只读检查', language: 'text', code: '晚上 8 点左右，我传送到花愿镇时游戏退回桌面，没有弹窗。请用暖暖诊所做只读检查，告诉我哪些记录和这次退出有关。' },
          { label: '也可以在解压后的技能目录运行', language: 'PowerShell', code: 'python -X utf8 -B .\\scripts\\run_diagnosis.py --symptom app_hang' }
        ],
        links: [
          { label: 'v0.6.1 安装与使用说明', href: 'https://github.com/QianQianLuLu1/infinity-nikki-doctor/blob/v0.6.1/README.md' },
          { label: '22 份模拟诊断报告', href: 'https://github.com/QianQianLuLu1/infinity-nikki-doctor/blob/v0.6.1/evidence/quality-review/README.md' }
        ]
      },
      en: {
        tagline: 'An unofficial AI skill for Infinity Nikki crashes, black screens, and freezes on Windows',
        summary: 'Describe where the game stopped. Nikki Doctor checks game logs and Windows events, explains errors, suggests graphics settings, and compares two test runs.',
        description: 'Install Nikki Doctor, an unofficial AI skill for Infinity Nikki on Windows. Explore offline report examples and guides to graphics, crashes, and shader caching.',
        overview: [
          'A crash after a warp and a freeze during an outfit change leave different clues. Nikki Doctor matches game logs to Windows events and hardware details, then separates confirmed findings from open questions.',
          'The initial check is read-only. Scripts and HTML reports work offline. Your AI assistant handles chat and tool output according to its own privacy settings. Check both report views for account names, user names, and local paths before sharing.',
          'If the PC blue-screens, restarts unexpectedly, or reports a serious hardware fault, stop testing and contact device support.'
        ],
        features: [
          { title: 'Identify the symptom', description: 'Distinguish crashes, black screens, unresponsive windows, and stalled loading. Check the timeline and evidence in the report.' },
          { title: 'Tune graphics settings', description: 'Get suggestions for your PC, resolution, and target FPS. Apply one change in the game and compare the same scene.' },
          { title: 'Inspect shader caches', description: 'Check disk usage alone. Clearing or restoring files requires a preview and separate confirmation. Backups are verified before cleanup.' },
          { title: 'Compare two tests', description: 'Opt in to saving a redacted summary. Select it next time to compare changes, test duration, and whether the problem returned.' }
        ],
        quickStart: [
          { label: 'Check your PC', language: 'text', code: 'Use the Windows PC where you play. You need Python 3.10 or later, Windows PowerShell, and CIM. For chat, choose an AI assistant that runs local skills and scripts.' },
          { label: 'Install the stable version', language: 'text', code: 'Under Assets, download infinity-nikki-doctor-0.6.1.zip and import it into your assistant. For manual setup, extract the infinity-nikki-doctor folder to the skills directory. Enable it and start a new chat.' },
          { label: 'Ask for a read-only check', language: 'text', code: 'The game closed with no error when I warped to Florawish around 8 pm. Please run a read-only check with Nikki Doctor and show me which records match the incident.' },
          { label: 'Or check a hang from the extracted skill directory', language: 'PowerShell', code: 'python -X utf8 -B .\\scripts\\run_diagnosis.py --symptom app_hang' }
        ],
        links: [
          { label: 'v0.6.1 installation and usage', href: 'https://github.com/QianQianLuLu1/infinity-nikki-doctor/blob/v0.6.1/README.en.md' },
          { label: '22 simulated diagnostic reports', href: 'https://github.com/QianQianLuLu1/infinity-nikki-doctor/blob/v0.6.1/evidence/quality-review/README.md' }
        ]
      }
    }
  }
] as const;

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}
