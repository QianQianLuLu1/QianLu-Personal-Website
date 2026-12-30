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

const flashGazeInstall = 'git clone https://github.com/QianQianLuLu1/FlashGaze.git\ncd FlashGaze\npython -m pip install -e .';
const flashGazeScore = 'flashgaze score ./photos --no-vlm --json --output report.json';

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
    updatedAt: '2026-12-30',
    platforms: 'Windows / macOS / Linux · Python 3.10+',
    keywords: ['图像评分', 'AI 选片', 'CLI', '计算机视觉', '视觉大模型', 'MCP'],
    content: {
      zh: {
        tagline: '用命令行给照片打分，先看清晰度和曝光，再按需启用视觉模型。',
        summary:
          '瞬选灵眸（FlashGaze）在本机按清晰度和曝光给照片排序。挑选连拍时，可以先放大检查高分照片，再单独看看逆光、剪影和刻意虚化的画面。',
        description:
          '用 FlashGaze 命令行工具在本机筛选照片、保存 JSON 评分报告，了解视觉模型、Gradio 界面和 MCP 服务的使用方式。',
        overview: [
          '把照片目录交给 FlashGaze，就能得到按分数排列的清单。默认评分中，清晰度和曝光各占一半。检查连拍时，可以从高分照片开始，再比较焦点和表情。',
          '逆光剪影的暗部占比大，曝光分可能偏低。可选的视觉语言模型（VLM）会结合画面判断这种效果是否符合拍摄意图。启用后，配置的模型服务会收到参与评分的照片、本地评分指标和 API 凭据。',
          '快速开始中的命令使用 --no-vlm，只在本机评分。把 ./photos 换成自己的照片目录，报告会保存在该目录下。'
        ],
        features: [
          {
            title: '本地评分与模型调整',
            description: '用拉普拉斯方差估算清晰度，用亮度直方图评估曝光。启用视觉模型后，默认最多加减 10 分。'
          },
          {
            title: '查看评分依据',
            description: 'JSON 和 CSV 报告用 vlm_provider 标记模型提供商。vlm_reason 最多包含 20 个字符，模型未提供理由时为空。'
          },
          {
            title: '按题材选择提示词',
            description: '--scene 可选 auto、portrait、landscape 或 still_life。它只调整视觉模型的提示词，使用 --no-vlm 时不影响评分。'
          },
          {
            title: '选择模型服务',
            description: '通义千问、OpenAI、Anthropic 和 Ollama 默认使用内置 HTTP 客户端。Python 调用方可安装 vlm-multi 扩展并选用 LiteLLM。'
          },
          {
            title: '用脚本读取报告',
            description: 'score --json 将报告写到 stdout，日志和进度写到 stderr。使用 --output 保存 JSON 时也要启用 --json。脚本应检查退出码，再解析非空输出。'
          },
          {
            title: '关闭模型请求',
            description: '加上 --no-vlm 后，无需模型 API 密钥，也不会产生模型调用费用。'
          },
          {
            title: '排查异常分数',
            description: '无法读取的照片得分为 0，可在 error 字段查看原因。视觉模型请求失败时通常保留本地评分。'
          },
          {
            title: '浏览器与 AI 助手',
            description: '安装 gui 扩展可在 Gradio 界面预览和筛选照片。安装 mcp 扩展并配置 MCP 服务后，AI 助手也能调用评分和导出功能。'
          }
        ],
        quickStart: [
          {
            label: '克隆仓库并本地安装（要求 Python 3.10+）',
            language: 'bash',
            code: flashGazeInstall
          },
          {
            label: '本机评分并将 report.json 保存到照片目录',
            language: 'bash',
            code: flashGazeScore
          }
        ],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/QianQianLuLu1/FlashGaze' },
          { label: 'FlashGaze README', href: 'https://github.com/QianQianLuLu1/FlashGaze#readme' }
        ]
      },
      en: {
        tagline: 'Score photos from the command line using local measurements and an optional vision model.',
        summary:
          'FlashGaze ranks photos locally by sharpness and exposure. Zoom in on the highest scores from a burst, then take a second look at backlit portraits, silhouettes and intentional blur.',
        description:
          'Use the FlashGaze CLI to score photos locally and save a JSON report. Learn how to use an optional vision model, the Gradio interface and the MCP server.',
        overview: [
          'Point FlashGaze at a folder to rank the photos. Sharpness and exposure carry equal weight by default. Start with the highest scores in a burst and compare focus and expressions.',
          'A silhouette may score poorly on exposure because so much of the frame is dark. An optional vision-language model (VLM) can judge whether that effect looks intentional. The configured service receives your API credentials, the photos it scores and their local metrics.',
          'The quick start uses --no-vlm to score photos locally. Replace ./photos with your photo folder. FlashGaze saves the report in that folder.'
        ],
        features: [
          {
            title: 'Local scores and model adjustments',
            description: 'FlashGaze estimates sharpness from Laplacian variance and exposure from a brightness histogram. By default, a vision model can raise or lower the score by up to 10 points.'
          },
          {
            title: 'Read the model feedback',
            description: 'JSON and CSV reports identify the provider in vlm_provider. The optional vlm_reason holds up to 20 characters and stays empty when no reason is available.'
          },
          {
            title: 'Choose a scene',
            description: 'Set --scene to auto, portrait, landscape or still_life to tailor the vision model prompt. This setting has no effect when you use --no-vlm.'
          },
          {
            title: 'Choose a model provider',
            description: 'Qwen, OpenAI, Anthropic and Ollama use the built-in HTTP client by default. Python users can install the vlm-multi extra and opt into LiteLLM.'
          },
          {
            title: 'Read reports in a script',
            description: 'With score --json, the report goes to stdout. Logs and progress go to stderr. Saving JSON with --output also requires --json. Check the exit code before parsing any nonempty output.'
          },
          {
            title: 'Skip model requests',
            description: 'Use --no-vlm to run without a model API key or model usage charges.'
          },
          {
            title: 'Investigate unexpected scores',
            description: 'Unreadable images score zero. Check the error field for details. If a vision model request fails, FlashGaze usually keeps the local score.'
          },
          {
            title: 'Browser and assistant access',
            description: 'Install the gui extra to preview and filter photos in Gradio. The mcp extra lets you set up an MCP server so an AI assistant can score and export photos.'
          }
        ],
        quickStart: [
          {
            label: 'Clone and install locally (Python 3.10+)',
            language: 'bash',
            code: flashGazeInstall
          },
          {
            label: 'Score photos locally and save report.json in the photo folder',
            language: 'bash',
            code: flashGazeScore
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
