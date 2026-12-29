import type { Tool } from './tools';
import type { Lang } from '../i18n/ui';
import { meowChanges } from './toolChanges.ts';

const repo = 'https://github.com/QianQianLuLu1/MeowStarMap';
const website = 'https://meow.qianqianlulu.cn';
export const market = 'https://plugin.qianqianlulu.cn/';
export const assets = '/projects/meowstarmap/';
export const meowTool: Tool = {
  slug: 'meowstarmap',
  name: '喵星图',
  englishName: 'MeowStarMap',
  alias: '暖暖相册 / NikkiGallery',
  repoUrl: repo,
  website,
  guideSlugs: ['meowstarmap-3-0'],
  cover: '/projects/nikki-cover.webp',
  coverAlt: {
    zh: '喵星图 3.0 瀑布流画廊，按原片比例浏览《无限暖暖》照片和录屏',
    en: 'MeowStarMap 3.0 gallery showing Infinity Nikki photos and recordings at their original proportions'
  },
  language: 'TypeScript',
  license: 'MIT',
  changes: meowChanges,
  platforms: 'Windows 10 (1803+) / 11 x64',
  updatedAt: '2026-12-28',
  keywords: ['无限暖暖', '喵星图', 'MeowStarMap', 'NikkiGallery', '暖暖相册', '相册管理', '桌面软件', 'Electron', '本地优先', '离线解码', '插件系统', '插件市场'],
  content: {
    zh: {
      tagline: '《无限暖暖》的本地相册',
      summary: '在 Windows 上整理《无限暖暖》照片和录屏。按账号或套装找图，离线查看拍摄参数，还能用插件制作足迹地图和年度回顾。',
      description: '喵星图 3.0 是《无限暖暖》的 Windows 本地相册。体验四种画廊视图，查看原片参数、14 款选装插件、安装迁移步骤和版本更新。',
      overview: [
        '自动找到游戏照片和录屏，原文件留在原处。按账号、场景或套装找回一张照片，还能查到当时的机位和光圈。',
        '图库索引和缩略图保存在电脑上。客户端会用随机设备标识统计日活，安装器会记录安装、卸载和失败诊断。失败报告含安装目录、错误摘要和日志末行，路径可能含 Windows 用户名。'
      ],
      features: [
        { title: '导入', description: '自动发现游戏相册、截图和录屏目录。也可以在「设置 → 导入」登记自己的文件夹，增量扫描只处理变化的文件。' },
        { title: '浏览', description: '启动直达画廊。瀑布流保留原片比例，网格便于选片，列表显示文件信息，时间线按创建日期分组。切换视图或三档缩略图大小都能保留浏览位置。' },
        { title: '多选', description: '按来源、账号、相册、场景、套装和最低星级筛选，按时间、文件名、大小或评分排序。逐张勾选或「全选已加载」后，可批量回收或调用选片工具。' },
        { title: '参数', description: '打开原图右上角的「详情」，查看拍摄地点、游戏时间和镜头参数。系统截图与低清副本通常没有这些数据。' },
        { title: '扩展', description: '在「设置 → 插件管理」选择 ZIP，核对来源、签名与权限后确认。安装插件市场后，也能在客户端里查找和更新扩展。' }
      ],
      quickStart: [
        { label: '下载 Windows 安装包', language: 'text', code: '在正式版 Assets 中选择 MeowStarMap-Installer-3.0.0.exe。支持 Windows 10 1803 及以上和 Windows 11，限 x64，客户端界面为中文。' },
        { label: '选择安装位置', language: 'text', code: '按向导选择目录和快捷方式。若从 2.x 升级，请先备份旧图库。安装版首次启动会查找并合并旧资料。' },
        { label: '核对第一批照片', language: 'text', code: '打开画廊核对账号和相册。缺少素材时，在「设置 → 导入」补充目录并扫描。' }
      ],
      links: [
        { label: '喵星图官网', href: website },
        { label: '插件市场', href: market },
        { label: '全部发行版本', href: repo + '/releases' },
        { label: '插件开发指南', href: repo + '/blob/main/docs/PLUGIN-DEVELOPMENT.md' }
      ]
    },
    en: {
      tagline: 'A local album for Infinity Nikki',
      summary: 'Organize Infinity Nikki photos and clips on Windows. Find a shot by outfit, read camera settings offline and add plugins for maps and yearbooks.',
      description: 'Explore MeowStarMap 3.0 for Windows. Preview four gallery views, original photo data, 14 optional plugins, setup, library migration and release notes.',
      overview: [
        'Find shots by account, scene or outfit. Check the location and lens settings offline. Originals stay in place.',
        'The index and thumbnails stay on your PC. The app counts daily use with a random device ID. The installer reports installations, removals and failures. Failure reports include the install path, which may contain your Windows username, an error summary and the last log line.'
      ],
      features: [
        { title: 'Import', description: 'The app finds game albums, screenshots and recordings. Add your own folders in Settings → Import. Incremental scans process only changes.' },
        { title: 'Browse', description: 'Start in the gallery. Masonry preserves proportions, Grid helps you pick shots, List shows file details and Timeline groups by date. Keep your place across views and three thumbnail sizes.' },
        { title: 'Select', description: 'Filter by source, account, album, scene, outfit and minimum rating. Sort by time, name, size or stars. Pick individual shots or select all loaded items to move them to trash or run a tool.' },
        { title: 'Details', description: 'Open Details at the top right of an original photo for its location, in-game time and lens settings. System screenshots and low-resolution copies usually lack this data.' },
        { title: 'Plugins', description: 'Select a ZIP in Settings → Plugins. Review its source, signature and permissions before confirming. Install Plugin Market to find and update other tools in the app.' }
      ],
      quickStart: [
        { label: 'Download the installer', language: 'text', code: 'Choose MeowStarMap-Installer-3.0.0.exe under Assets. The app runs on Windows 10 (1803+) and 11 x64. Its interface is in Chinese.' },
        { label: 'Choose a folder', language: 'text', code: 'Choose an installation folder and shortcuts. Back up your 2.x library before upgrading. The installed app looks for and merges old records on first launch.' },
        { label: 'Check your photos', language: 'text', code: 'Check the accounts and albums in the gallery. If anything is missing, add a folder in Settings → Import and scan it.' }
      ],
      links: [
        { label: 'MeowStarMap website', href: website },
        { label: 'Plugin Market', href: market },
        { label: 'All releases', href: repo + '/releases' },
        { label: 'Plugin development guide', href: repo + '/blob/main/docs/PLUGIN-DEVELOPMENT.md' }
      ]
    }
  }
};

// The independent guide uses a 3.0.1 preview build with a demonstration library.
export const screens = {
  gallery: { zh: '瀑布流', en: 'Masonry' },
  grid: { zh: '网格', en: 'Grid' },
  list: { zh: '列表', en: 'List' },
  timeline: { zh: '时间线', en: 'Timeline' },
  import: { zh: '登记文件夹', en: 'Add folders' },
  selection: { zh: '批量选择照片', en: 'Select multiple photos' },
  camera: { zh: '查看拍摄参数', en: 'Photo metadata' },
  plugins: { zh: '管理插件', en: 'Manage plugins' },
  'appearance-natural': { zh: '日间外观设置', en: 'Light theme settings' },
  night: { zh: '夜间外观设置', en: 'Dark theme settings' },
  'install-options': { zh: '选择安装位置', en: 'Choose the install location' }
} satisfies Record<string, Record<Lang, string>>;

export type Screen = keyof typeof screens;
export const tour = ['import', 'gallery', 'selection', 'camera', 'plugins'] as const;
export const layouts = ['gallery', 'grid', 'list', 'timeline'] as const;
