import type { Lang } from '../i18n/ui';

type Label = Record<Lang, string>;
type Plugin = {
  id: string;
  name: Label;
  use: Label;
  detail: Label;
} & (
  | { market: string; signed?: string }
  | { signed: string; market?: never }
  | { reference: string; market?: never; signed?: never }
);

type Group = {
  id: 'pick' | 'create' | 'recap' | 'share' | 'system';
  title: Label;
  plugins: Plugin[];
};

// Versions identify plugin packages, independently of the desktop release.
// Market entries checked on 2026-12-28. The guide also includes standalone builds.
export const pluginGroups: Group[] = [
  {
    id: 'pick', title: { zh: '选片整理', en: 'Select' },
    plugins: [
      {
        id: 'flashgaze', name: { zh: 'FlashGaze', en: 'FlashGaze' }, market: '1.3.0', signed: '1.4.0',
        use: { zh: '离线评分，挑出连拍里清晰的一张', en: 'Score a burst offline to find the sharpest frame.' },
        detail: {
          zh: '市场版按清晰度和曝光评分，可加入构图和色彩，为未评分照片打星。独立包增加入选线、相似照片对比、统计和断点续选。单张与批量历史各保留 10 次，可撤销上次批量标星。',
          en: 'The market build scores sharpness and exposure, with optional composition, color and star ratings. The standalone build adds a cutoff, side-by-side review, statistics and resume. It keeps ten single and ten batch results and can undo the last batch of stars.'
        }
      },
      {
        id: 'dedup', name: { zh: '相册查重', en: 'Album Dedupe' }, market: '1.1.1', signed: '1.1.1',
        use: { zh: '比对副本、相似照片和视频', en: 'Compare duplicates, lookalikes and similar clips.' },
        detail: {
          zh: '按文件、完整像素或画面相似度比对。可用一张原片查全库，也能找空文件和大文件。相似视频需单独开启，可比较匹配帧与时序。核对清单后 5 分钟内确认，移入图库回收站后仍可恢复。',
          en: 'Compare files, pixels or visual similarity. Search from one original or find empty or large files. Enable video matching to compare frames and timing. Confirm the review list within five minutes. Items go to recoverable album trash.'
        }
      }
    ]
  },
  {
    id: 'create', title: { zh: '影像创作', en: 'Create' },
    plugins: [
      {
        id: 'tools', name: { zh: '大喵相机工坊', en: 'Momo Camera Studio' }, market: '1.0.3',
        use: { zh: '拼图、九宫格、水印和视频模板', en: 'Make collages, watermarks and video templates.' },
        detail: {
          zh: '照片工坊可拼长图、导入字体、叠加地点和镜头信息卡，支持批量出图。视频工坊可预览和逐帧合成录屏，首次合成需下载 FFmpeg。',
          en: 'Make long or square grids, add fonts, location and lens cards, then export in batches. Video Studio previews and renders clips frame by frame. The first render downloads FFmpeg.'
        }
      },
      {
        id: 'editor', name: { zh: '影像编辑器', en: 'Image & Video Editor' }, signed: '1.4.0',
        use: { zh: '修图、离线抠图和多轨混剪', en: 'Retouch, cut out subjects offline and edit multiple tracks.' },
        detail: {
          zh: '需支持 200 MB 插件包的客户端，3.0.0 正式版不适用。独立包提供自动调色、人像、局部调整、16 款滤镜、涂抹消除、特效、模板和动图导出。静态副本不保留原始 EXIF 和游戏参数。更新前先保存项目，停用旧版后覆盖安装。',
          en: 'Requires the 200 MB package limit, unavailable in stable 3.0.0. Includes auto color, portrait tools, local adjustments, 16 filters, object removal, effects, templates and animated export. Still copies omit EXIF and game data. Save projects, then disable the old version before updating in place.'
        }
      }
    ]
  },
  {
    id: 'recap', title: { zh: '足迹回顾', en: 'Revisit' },
    plugins: [
      {
        id: 'footprints', name: { zh: '足迹地图', en: 'Footprint Map' }, market: '1.0.2',
        use: { zh: '点开地图上的拍摄地点，重看原片', en: 'Open the original from its location on the map.' },
        detail: {
          zh: '离线底图覆盖奇迹大陆、西西亚等区域。按原片坐标定位，切换区域、缩放或跳转到地点。缺少匹配底图的照片单独统计。',
          en: 'Browse offline maps of Miraland and other regions. Zoom or jump to a location using the coordinates in each original. Photos without a matching map are counted separately.'
        }
      },
      {
        id: 'yearbook', name: { zh: '时光绘卷', en: 'Time Scroll' }, market: '1.0.6',
        use: { zh: '查看月报，生成《奇迹周刊》年度封面', en: 'Read a monthly report or make an annual magazine cover.' },
        detail: {
          zh: '按年或月查看拍摄趋势、连续打卡、夜景和高峰日期，对比常去的城市与常穿的套装。用这些记录生成年度摄影人设、关键词和小档案。',
          en: 'Explore monthly and annual trends, streaks, night shots, peak dates, favorite cities and outfits. Turn the results into a photography profile with keywords and a yearly record.'
        }
      }
    ]
  },
  {
    id: 'share', title: { zh: '同步分享', en: 'Share' },
    plugins: [
      {
        id: 'assistant', name: { zh: '大喵相机助手', en: 'Momo Camera Assistant' }, market: '1.1.1', signed: '1.1.3',
        use: { zh: '连接手机相册，整理穿搭灵感', en: 'Connect a phone and organize outfit ideas.' },
        detail: {
          zh: '选择账号和共享范围，局域网扫码配对。照片与录屏可同步，穿搭灵感可保存染色码、标签和参考图。手机申请删图须经电脑确认。独立包另有连接排障。',
          en: 'Choose accounts and shared folders, then pair on the same network. Sync media and save dye codes, tags and references. Phone deletion requests need PC approval. The standalone build adds connection diagnostics.'
        }
      },
      {
        id: 'sync', name: { zh: 'NikkiSync', en: 'NikkiSync' },
        reference: 'https://github.com/QianQianLuLu1/MeowStarMap/tree/main/meow-star-map/plugins/nikkisync-plugin',
        use: { zh: '在局域网内只读浏览图库', en: 'Browse a read-only library on your local network.' },
        detail: {
          zh: '仓库参考插件，需自行构建并安装 ZIP。同步页提供一次性配对链接，默认 5 分钟有效。配对后可读媒体、接收变更通知，也可随时撤销授权。',
          en: 'Build and install this example ZIP from source. The one-time pairing link on Sync lasts five minutes by default. Paired devices can read media and receive updates. Revoke access at any time.'
        }
      },
      {
        id: 'cross-share', name: { zh: '跨网分享', en: 'Cross-network Sharing' }, market: '1.0.0',
        use: { zh: '用口令配对，向异地设备直传原片', en: 'Pair with a code and send originals directly.' },
        detail: {
          zh: '初次分享先核对接收方，之后可选择已配对的设备。照片和录屏通过点对点连接传输，能否直连取决于双方网络和授权。',
          en: 'Confirm the recipient on first use, then select a paired device. Direct photo and clip transfers depend on permissions and network conditions at both ends.'
        }
      },
      {
        id: 'cube', name: { zh: '暖立方', en: 'NikkiCube' }, market: '1.0.0',
        use: { zh: '连接网页相册，生成参数图', en: 'Connect a web album and create parameter cards.' },
        detail: {
          zh: '在市场搜索「暖立方-无限暖暖工具集」，授权连接网页。分享前请核对可见照片、账号与地点信息。',
          en: 'Find 暖立方-无限暖暖工具集 in the market and authorize the website. Review visible photos, account data and locations before sharing.'
        }
      }
    ]
  },
  {
    id: 'system', title: { zh: '系统工具', en: 'Tools' },
    plugins: [
      {
        id: 'cleaner', name: { zh: 'C 盘清理', en: 'C Drive Cleaner' }, market: '1.1.2', signed: '1.1.2',
        use: { zh: '分析大目录、缓存与磁盘占用变化', en: 'Inspect large folders, caches and changes in disk use.' },
        detail: {
          zh: '13 个模块可清理大文件、社交软件缓存，管理旧驱动和右键菜单。另有备份和可选的 AI 助手。磁盘清理与图库回收站分开，先确认路径并备份。部分操作需要管理员权限。',
          en: 'The 13 modules cover large files, messaging app caches, old drivers and context menus. Backup and an optional AI assistant are available. Disk cleanup runs separately from album trash. Verify paths and back up first. Some actions require administrator access.'
        }
      },
      {
        id: 'doctor', name: { zh: '宿主检查', en: 'Host Doctor' }, market: '3.0.5',
        use: { zh: '在设置里查看运行诊断和处理入口', en: 'Check app health and suggested actions in Settings.' },
        detail: {
          zh: '市场名称为「故障诊断插件」。检查按正常、警告和异常分组，支持复制报告和跳转处理。查看日志或清空崩溃转储可使用内置诊断。',
          en: 'Listed as 故障诊断插件. Review normal results, warnings and errors, copy a report or follow a suggested action. Built-in diagnostics handle logs and crash dumps.'
        }
      },
      {
        id: 'market', name: { zh: '插件市场', en: 'Plugin Market' }, market: '3.0.1',
        use: { zh: '按名称、用途或作者查找和更新插件', en: 'Search by name, purpose or author and update plugins.' },
        detail: {
          zh: '先从网页获取市场插件，在插件管理中安装。之后可在客户端查看兼容版本、包大小、签名和更新说明，确认后由宿主重新校验并安装。',
          en: 'Install the market plugin from the website first. In the app, check compatibility, size, signatures and release notes. The host verifies packages again on confirmation.'
        }
      },
      {
        id: 'updates', name: { zh: '自定义更新源', en: 'Custom Update Source' }, market: '3.0.0',
        use: { zh: '为客户端指定其他更新地址', en: 'Select another feed for desktop updates.' },
        detail: {
          zh: '在「设置 → 关于」填写指向 latest.yml 或等价 JSON 的公开 HTTPS 地址。停用所选插件后恢复内置的 AtomGit 更新源。',
          en: 'In Settings → About, enter a public HTTPS URL for latest.yml or equivalent JSON. Disabling the selected provider restores the built-in AtomGit feed.'
        }
      }
    ]
  }
];
