export const LANGS = ['zh', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'zh';

export const HTML_LANG: Record<Lang, string> = { zh: 'zh-CN', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { zh: 'zh_CN', en: 'en_US' };

/** 语言元数据：新增语言时在 LANGS、本配置与各语言 ui 字典中补齐 */
export const LANG_META: Record<Lang, { switchLabel: string; shortLabel: string }> = {
  zh: { switchLabel: '简体中文', shortLabel: '中文' },
  en: { switchLabel: 'English', shortLabel: 'English' }
};

export const ui = {
  zh: {
    siteName: '纤璐不会玩摄影',
    siteDescription:
      '纤璐不会玩摄影与本兮味的紫诏共同维护的中英双语个人博客。这里记录摄影创作，展示喵星图、瞬选灵眸和暖暖诊所，并分享《无限暖暖》PC 实用指南。',
    brandTagline: '开源工具 · 摄影创作 · PC 实用指南',
    nav: {
      home: '首页',
      posts: '文章',
      gallery: '作品集',
      tools: '开源工具',
      about: '关于',
      guestbook: '留言'
    },
    langSwitchAria: '切换到{lang}',
    langNames: { zh: '中文', en: '英文' },
    themeToDark: '切换到暗色模式',
    themeToLight: '切换到浅色模式',
    menu: '菜单',
    hero: {
      badge: '全网同名',
      tagline1: '用镜头收藏温度，用代码整理灵感。',
      tagline2: '三款开源工具，\n整理原片、挑选连拍，也把卡顿问题拆成可执行的排查步骤。',
      ctaProjects: '看开源工具',
      ctaGallery: '查看摄影作品',
      ctaPosts: '读最新文章',
      scrollHint: '向下滚动',
      pauseBackground: '暂停背景动画',
      resumeBackground: '继续背景动画'
    },
    views: {
      label: '{count} 次阅读'
    },
    comments: {
      title: '留言',
      lead: '说点什么吧，提交后经审核才会展示。',
      empty: '还没有留言，来抢个沙发。',
      loading: '留言加载中…',
      retry: '重新加载留言',
      loadFailed: '留言暂时加载不出来，请稍后再试。',
      nickname: '昵称',
      nicknamePlaceholder: '怎么称呼你',
      website: '个人站点（可选）',
      websitePlaceholder: 'https://',
      content: '留言内容',
      contentPlaceholder: '想说的话…',
      submit: '提交留言',
      submitting: '提交中…',
      pending: '留言已提交，审核通过后会展示在这里。',
      invalid: '请填写昵称和留言内容。',
      websiteInvalid: '个人站点链接须以 http:// 或 https:// 开头。',
      failed: '提交失败，请稍后再试。',
      countLabel: '共 {count} 条留言'
    },
    guestbook: {
      title: '留言板',
      description: '给纤璐不会玩摄影留言：想说的话、建议或只是路过打个招呼。',
      lead: '路过留个脚印吧，审核通过后会展示在这块留言板上。'
    },
    links: {
      title: '友情链接',
      description: '纤璐不会玩摄影的友情链接与申请入口：请先挂上本站友链，再提交互换申请。',
      lead: '欢迎友链互换。请先在贵站挂上本站友链，再提交申请；提交时会自动检测贵站页面是否已包含本站友链。',
      siteCardTitle: '本站友链信息',
      labels: {
        name: '站点名称',
        url: '站点地址',
        tagline: '站点描述',
        avatar: '头像地址'
      },
      siteTagline: '中英双语个人博客，分享开源工具、摄影作品和《无限暖暖》PC 实用指南。',
      requirementTitle: '申请要求',
      requirement: '请先在贵站挂上本站友链，再提交申请；提交时会自动检测贵站页面是否已包含本站友链。',
      requirementDetail: '提交时会抓取贵站页面，确认其中已包含指向 {siteUrl} 的链接。',
      existingTitle: '友情链接',
      existingEmpty: '还没有友链，欢迎成为第一个互换友链的站点。',
      form: {
        title: '申请友链',
        lead: '填写贵站信息提交申请，审核通过后会展示在本页与主页侧栏。',
        name: '站点名称',
        namePlaceholder: '如：某某的博客',
        url: '站点地址',
        urlPlaceholder: 'https://example.com/',
        description: '站点描述（可选）',
        descriptionPlaceholder: '一句话介绍贵站',
        avatar: '头像地址（可选）',
        avatarPlaceholder: 'https://… 或 /avatar.png',
        submit: '提交申请',
        submitting: '提交中…',
        pending: '申请已提交，等待审核',
        invalid: '请填写站点名称和站点地址。',
        urlInvalid: '站点地址须以 http:// 或 https:// 开头。',
        avatarInvalid: '头像地址须以 http://、https:// 或 / 开头。',
        failed: '提交失败，请稍后再试。'
      }
    },
    home: {
      pageTitleSuffix: '开源工具、摄影作品与 PC 实用指南',
      latestPosts: '最新文章',
      viewAllPosts: '查看全部文章',
      toolsTitle: '把创作流程做成工具',
      toolsLead: '从整理游戏原片到排查 PC 卡顿，三款开源工具对应三种真实使用场景。',
      metrics: {
        label: '站点内容摘要',
        tools: '款工具',
        posts: '篇文章',
        photos: '张作品'
      },
      allTools: '全部工具',
      source: '源码',
      siteSource: '本站源码',
      moreProjects: '更多 GitHub 项目',
      journeyTitle: '摄影之路',
      journeyLead: '从摸清手里的设备，到拍出认得出是自己拍的片子',
      galleryTitle: '作品集',
      galleryMore: '进入作品集',
      galleryLead: '记录光、街区与那些还没想好标题的瞬间',
      aboutTitle: '关于我们',
      aboutLead: '两位开发者一起维护工具生态、拍照片，也把解决问题的过程写成可以直接使用的内容。',
      aboutMore: '了解我们'
    },
    posts: {
      title: '文章',
      guides: '计算机科普',
      related: '相关阅读',
      description: '纤璐不会玩摄影的博客文章：摄影、计算机科普与开源工具开发记录。',
      empty: '还没有文章，敬请期待。',
      readMore: '阅读全文',
      backToList: '返回文章列表',
      publishedOn: '发布于',
      updatedOn: '更新于',
      readingTime: '约 {minutes} 分钟读完',
      wordCount: '{count} 字',
      characterCount: '{count} 字',
      readingTimeShort: '{minutes} 分钟',
      toc: '本页目录',
      prev: '上一篇',
      next: '下一篇',
      tags: '标签',
      category: '分类',
      allTags: '全部标签',
      allCategories: '全部分类',
      articlesIn: '共 {count} 篇',
      timelineKicker: 'THE TIMELINE',
      timelineTitle: '时光里的记录',
      timelineCount: '本页 {count} 篇',
      timelineFoot: '继续记录，让时间长出新的枝叶。',
      tagPageDescription: '关于「{tag}」的文章列表 — {siteName}',
      categoryPageDescription: '「{category}」分类下的文章列表 — {siteName}',
      backToTop: '回到顶部',
      copyrightTitle: '版权声明',
      copyrightAuthor: '作者',
      copyrightPostTitle: '文章标题',
      copyrightLink: '原文链接',
      copyrightPublished: '发布日期',
      copyrightUpdated: '更新日期',
      copyrightLicense: '许可协议',
      copyrightLicenseNote: '本文采用 {license} 许可协议，转载请注明出处。',
      copyLink: '复制链接',
      linkCopied: '已复制链接',
      outdatedNotice: '本文最后更新于 {date}，已超过 {days} 天，内容可能已过时。'
    },
    gallery: {
      title: '作品集',
      description: '纤璐不会玩摄影的摄影作品集：人像、夜景与城市街区的光影记录。',
      countLead: '张照片，记录光、街区与那些还没想好标题的瞬间',
      lead: '记录光、街区与那些还没想好标题的瞬间',
      empty: '还没有照片，敬请期待。',
      readPhotography: '读摄影文章',
      viewJourney: '看看摄影之路',
      filter: '按作品分类筛选',
      all: '全部',
      categories: {
        portrait: '人像', landscape: '风景', street: '街拍', night: '夜景', game: '游戏摄影', other: '其他'
      },
      shootingTitle: '拍摄信息',
      shooting: {
        camera: '相机', lens: '镜头', focalLengthMm: '焦距', aperture: '光圈',
        shutter: '快门', iso: '感光度', takenAt: '拍摄日期'
      },
      loadFailed: '这张照片暂时无法加载',
      unavailable: '照片暂时无法加载，请稍后再试。',
      results: '当前显示 {count} 张照片',
      cardAria: '查看作品 {title}',
      modalTitle: '作品 {title}',
      modalDesc: '第 {current} 张，共 {total} 张。可使用左右方向键切换。',
      modalSingle: '仅有一张照片。',
      prev: '上一张',
      next: '下一张',
      close: '关闭',
      alt: '摄影作品 {title}'
    },
    tools: {
      title: '开源工具',
      description: '喵星图、瞬选灵眸和暖暖诊所是三个面向摄影与《无限暖暖》玩家的开源工具。查看使用指南、项目源码和版本记录。',
      lead: '从本地相册、连拍选片到 PC 排障，每个工具都对应一个可以立刻开始的任务。',
      viewDetail: '查看详情',
      openSource: '已开源',
      repo: 'GitHub 仓库',
      download: '下载正式版',
      changelog: '更新日志',
      source: '查看原始记录',
      status: { stable: '正式版', beta: '测试版', history: '历史记录', development: '开发中' },
      guides: '玩家指南',
      sampleCover: '暖暖诊所画质设置报告，使用模拟数据',
      version: '当前版本',
      language: '语言',
      license: '许可证',
      platforms: '平台',
      features: '核心特性',
      overview: '项目简介',
      quickStart: '快速开始',
      links: '相关链接',
      backToList: '返回开源工具',
      coverAlt: '{name} 封面'
    },
    about: {
      title: '关于',
      description: '两位开发者共同维护这个双语个人博客。纤璐不会玩摄影负责摄影创作与《无限暖暖》PC 指南，本兮味的紫诏设计喵星图 3.0 插件架构；这里也记录瞬选灵眸和暖暖诊所的使用方式。',
      lead: '我们维护工具生态、拍照片，也把真实遇到的问题整理成可以复用的步骤。',
      guide: {
        title: '探索本站',
        photography: '摄影',
        story: '读我的摄影手记',
        stages: '看我的拍摄练习'
      },
      whoTitle: '我们是谁',
      doingTitle: '在做的事',
      interests: ['人像摄影', '夜景', '无限暖暖', 'PC 画质与帧率优化', '开源工具', '计算机科普'],
      socialTitle: '全网同名：纤璐不会玩摄影',
      socialSub: '在下面这些地方也能找到我',
      projectsTitle: '项目与生态',
      projects: {
        meowstarmap: {
          name: '喵星图 · 本地相册',
          desc: '按套装找回原片，离线查看机位与拍摄参数。',
          tags: ['Windows', '本地优先', '插件生态']
        },
        flashgaze: {
          name: '瞬选灵眸 · 本机选片',
          desc: '先在本机按清晰度和曝光筛出候选，可选视觉模型复核，再预览九宫格。',
          tags: ['Python', '本机处理', 'CLI / Skill']
        },
        'nikki-doctor': {
          name: '暖暖诊所 · PC 排障',
          desc: '对照日志、延迟和帧率，整理闪退与卡顿线索。',
          tags: ['Windows', '只读诊断', '画质建议']
        }
      }
    },
    social: {
      douyin: '抖音',
      bilibili: '哔哩哔哩',
      xiaohongshu: '小红书',
      qq: 'QQ',
      github: 'GitHub'
    },
    sidebar: {
      aboutTitle: '关于本站',
      more: '标签、友链与站点信息',
      collapsed: '博主与站点信息',
      tagline: '用镜头收藏温度，用代码整理灵感',
      aboutText:
        '我们维护开源工具生态，分享摄影作品，也把《无限暖暖》PC 问题整理成实用指南。',
      tagsTitle: '标签',
      categoriesTitle: '分类',
      toolsTitle: '开源工具',
      linksTitle: '友情链接',
      linksApply: '申请友链',
      siteInfoTitle: '站点信息',
      siteInfo: {
        runningDays: '已运行',
        daysUnit: '天',
        totalViews: '总访问',
        todayViews: '今日访问',
        viewsUnit: '次',
        posts: '文章',
        postsUnit: '篇'
      },
      statsPosts: '文章',
      statsTags: '标签',
      statsCategories: '分类'
    },
    rss: {
      feedTitle: '{siteName} · 博客',
      linkTitle: '{siteName} · RSS'
    },
    footer: {
      copyright: '© {year} 纤璐不会玩摄影 · 以 MIT 协议开源',
      links: '友情链接',
      rss: 'RSS 订阅',
      sitemap: '站点地图',
      builtWith: '基于 Astro 构建'
    },
    notFound: {
      title: '页面不存在',
      description: '你访问的页面可能已被移动或删除。',
      backHome: '返回首页'
    }
  },
  en: {
    siteName: '纤璐不会玩摄影',
    siteDescription:
      'A bilingual personal blog by 纤璐不会玩摄影 and 本兮味的紫诏. Explore photography, MeowStarMap, FlashGaze and Nikki Doctor, then find practical Infinity Nikki PC guides.',
    brandTagline: 'Open-source tools · Photography · PC guides',
    nav: {
      home: 'Home',
      posts: 'Posts',
      gallery: 'Gallery',
      tools: 'Open Source',
      about: 'About',
      guestbook: 'Guestbook'
    },
    langSwitchAria: 'Switch to {lang}',
    langNames: { zh: 'Chinese', en: 'English' },
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    menu: 'Menu',
    hero: {
      badge: 'Same name everywhere',
      tagline1: 'Warmth through a lens, inspiration through code.',
      tagline2: 'Three open-source tools for organizing originals, picking bursts and turning PC stutter into a testable checklist.',
      ctaProjects: 'Explore open-source tools',
      ctaGallery: 'View my photography',
      ctaPosts: 'Read the latest posts',
      scrollHint: 'Scroll down',
      pauseBackground: 'Pause background animation',
      resumeBackground: 'Resume background animation'
    },
    views: {
      label: '{count} views'
    },
    comments: {
      title: 'Comments',
      lead: 'Say something — comments show up after review.',
      empty: 'No comments yet. Be the first.',
      loading: 'Loading comments…',
      retry: 'Reload comments',
      loadFailed: 'Comments are unavailable right now. Please try again later.',
      nickname: 'Nickname',
      nicknamePlaceholder: 'What should I call you',
      website: 'Website (optional)',
      websitePlaceholder: 'https://',
      content: 'Comment',
      contentPlaceholder: 'Write your thoughts…',
      submit: 'Post comment',
      submitting: 'Posting…',
      pending: 'Your comment was submitted and will appear after review.',
      invalid: 'Please fill in your nickname and comment.',
      websiteInvalid: 'Website must start with http:// or https://.',
      failed: 'Failed to submit. Please try again later.',
      countLabel: '{count} comments'
    },
    guestbook: {
      title: 'Guestbook',
      description: 'Leave a message for 纤璐不会玩摄影: thoughts, suggestions, or just say hi.',
      lead: 'Drop a note — it will show up here once approved.'
    },
    links: {
      title: 'Friends',
      description: 'Friends and link exchange for 纤璐不会玩摄影: add this site’s link first, then submit an exchange request.',
      lead: 'Link exchange welcome. Please add this site’s link to your website before applying; your page will be checked automatically for a link back to this site.',
      siteCardTitle: 'This Site’s Link Info',
      labels: {
        name: 'Site name',
        url: 'Site URL',
        tagline: 'Description',
        avatar: 'Avatar URL'
      },
      siteTagline: 'A bilingual personal blog featuring open-source tools, photography and practical Infinity Nikki PC guides.',
      requirementTitle: 'Before You Apply',
      requirement: 'Please add a link to this site on your website first. When you submit, your page will be checked automatically for a link back to this site.',
      requirementDetail: 'Your page must contain a link to {siteUrl} to be accepted.',
      existingTitle: 'Friends',
      existingEmpty: 'No links yet — be the first to exchange links.',
      form: {
        title: 'Apply for a Link Exchange',
        lead: 'Send your site information; once approved it will appear on this page and in the homepage sidebar.',
        name: 'Site name',
        namePlaceholder: 'e.g. My Blog',
        url: 'Site URL',
        urlPlaceholder: 'https://example.com/',
        description: 'Description (optional)',
        descriptionPlaceholder: 'A one-line intro to your site',
        avatar: 'Avatar URL (optional)',
        avatarPlaceholder: 'https://… or /avatar.png',
        submit: 'Submit',
        submitting: 'Submitting…',
        pending: 'Application submitted. Waiting for review.',
        invalid: 'Please fill in the site name and site URL.',
        urlInvalid: 'Site URL must start with http:// or https://.',
        avatarInvalid: 'Avatar URL must start with http://, https://, or /.',
        failed: 'Submission failed. Please try again later.'
      }
    },
    home: {
      pageTitleSuffix: 'Open-source tools, photography & PC guides',
      latestPosts: 'Latest Posts',
      viewAllPosts: 'View all posts',
      toolsTitle: 'Tools for the creative workflow',
      toolsLead: 'From organizing game originals to tracing PC stutter, three open-source tools map to three practical moments.',
      metrics: {
        label: 'Site content summary',
        tools: 'tools',
        posts: 'posts',
        photos: 'photos'
      },
      allTools: 'All tools',
      source: 'Source',
      siteSource: 'Website source',
      moreProjects: 'More projects on GitHub',
      journeyTitle: 'The Photography Journey',
      journeyLead: 'From figuring out the gear in my hands to shots you can tell are mine',
      galleryTitle: 'Gallery',
      galleryMore: 'Enter the gallery',
      galleryLead: 'Light, city blocks, and moments still waiting for a title',
      aboutTitle: 'About us',
      aboutLead: 'Two developers maintain a small tool ecosystem, make photographs and turn hard-won fixes into reusable notes.',
      aboutMore: 'Meet us'
    },
    posts: {
      title: 'Posts',
      guides: 'Computer Guides',
      related: 'Related posts',
      description: 'Blog posts by 纤璐不会玩摄影: photography, computer-science explainers and open-source tooling.',
      empty: 'No posts yet. Stay tuned.',
      readMore: 'Read more',
      backToList: 'Back to posts',
      publishedOn: 'Published',
      updatedOn: 'Updated',
      readingTime: '{minutes} min read',
      wordCount: '{count} words',
      characterCount: '{count} characters',
      readingTimeShort: '{minutes} min read',
      toc: 'On this page',
      prev: 'Previous',
      next: 'Next',
      tags: 'Tags',
      category: 'Category',
      allTags: 'All tags',
      allCategories: 'All categories',
      articlesIn: '{count} posts',
      singlePost: '1 post',
      timelineKicker: 'THE TIMELINE',
      timelineTitle: 'Notes through time',
      timelineCount: '{count} posts',
      timelineFoot: 'Still writing — letting time grow new branches.',
      tagPageDescription: 'Posts tagged “{tag}” — {siteName}',
      categoryPageDescription: 'Posts in “{category}” — {siteName}',
      backToTop: 'Back to top',
      copyrightTitle: 'Copyright',
      copyrightAuthor: 'Author',
      copyrightPostTitle: 'Article',
      copyrightLink: 'Original link',
      copyrightPublished: 'Published',
      copyrightUpdated: 'Updated',
      copyrightLicense: 'License',
      copyrightLicenseNote: 'This work is licensed under {license}. Please credit the original source when reposting.',
      copyLink: 'Copy link',
      linkCopied: 'Link copied',
      outdatedNotice:
        'This article was last updated on {date}. It has been more than {days} days, so some content may be out of date.'
    },
    gallery: {
      title: 'Gallery',
      description: 'Photography by 纤璐不会玩摄影: portraits, night scenes and city light.',
      countLead: 'photos of light, city blocks, and moments still waiting for a title',
      singleLead: 'photo in the gallery',
      lead: 'Light, city blocks, and moments still waiting for a title',
      empty: 'No photos yet. Stay tuned.',
      readPhotography: 'Read about photography',
      viewJourney: 'Explore my photography journey',
      filter: 'Filter photos by category',
      all: 'All',
      categories: {
        portrait: 'Portraits', landscape: 'Landscapes', street: 'Street', night: 'Night', game: 'In-game', other: 'Other'
      },
      shootingTitle: 'Photo details',
      shooting: {
        camera: 'Camera', lens: 'Lens', focalLengthMm: 'Focal length', aperture: 'Aperture',
        shutter: 'Shutter speed', iso: 'ISO', takenAt: 'Date taken'
      },
      loadFailed: 'This photo could not be loaded.',
      unavailable: 'Photos are temporarily unavailable. Please try again later.',
      results: 'Photos shown: {count}',
      cardAria: 'View photo {title}',
      modalTitle: 'Photo {title}',
      modalDesc: 'Photo {current} of {total}. Use the left and right arrow keys to navigate.',
      modalSingle: 'Only one photo.',
      prev: 'Previous photo',
      next: 'Next photo',
      close: 'Close',
      alt: 'Photograph {title}'
    },
    tools: {
      title: 'Open-Source Tools',
      description: 'MeowStarMap, FlashGaze and Nikki Doctor are open-source tools for photography and Infinity Nikki players. Find setup guides, repositories and release notes.',
      lead: 'Move from a local album to burst selection and PC troubleshooting with a tool for each practical task.',
      viewDetail: 'View details',
      openSource: 'Open source',
      repo: 'GitHub repository',
      download: 'Download stable',
      changelog: 'Changelog',
      source: 'View on GitHub',
      status: { stable: 'Stable', beta: 'Beta', history: 'Version history', development: 'In development' },
      guides: 'Player guides',
      sampleCover: 'Nikki Doctor graphics report using simulated data',
      version: 'Version',
      language: 'Language',
      license: 'License',
      platforms: 'Platforms',
      features: 'Key Features',
      overview: 'Overview',
      quickStart: 'Quick Start',
      links: 'Links',
      backToList: 'Back to tools',
      coverAlt: '{englishName} cover'
    },
    about: {
      title: 'About',
      description: 'Meet 纤璐不会玩摄影 and 本兮味的紫诏, the two developers behind this bilingual personal blog. 纤璐不会玩摄影 focuses on photography and practical Infinity Nikki PC guides, while 本兮味的紫诏 designed the MeowStarMap 3.0 plugin architecture. This site also documents FlashGaze and Nikki Doctor.',
      lead: 'We maintain a tool ecosystem, make photographs and turn real problems into steps other players can reuse.',
      guide: {
        title: 'Explore the site',
        photography: 'Photography',
        story: 'Read my notes',
        stages: 'How I learned'
      },
      whoTitle: 'Who we are',
      doingTitle: "What we're working on",
      interests: ['Portrait photography', 'Night scenes', 'Infinity Nikki', 'PC graphics & frame-rate tuning', 'Open-source tools', 'Computer science explainers'],
      socialTitle: 'Same name everywhere: 纤璐不会玩摄影',
      socialSub: 'You can also find me here',
      projectsTitle: 'Projects & Ecosystem',
      projects: {
        meowstarmap: {
          name: 'MeowStarMap · Local album',
          desc: 'Find an original by outfit and read its location and camera settings offline.',
          tags: ['Windows', 'Local-first', 'Plugin ecosystem']
        },
        flashgaze: {
          name: 'FlashGaze · Local picks',
          desc: 'Score sharpness and exposure locally, optionally review with a vision model, then preview a nine-photo grid.',
          tags: ['Python', 'Local processing', 'CLI / Skill']
        },
        'nikki-doctor': {
          name: 'Nikki Doctor · PC checks',
          desc: 'Compare logs, latency and frame rate to organize clues around crashes and stutter.',
          tags: ['Windows', 'Read-only checks', 'Graphics profiles']
        }
      }
    },
    social: {
      douyin: 'Douyin',
      bilibili: 'Bilibili',
      xiaohongshu: 'Xiaohongshu',
      qq: 'QQ',
      github: 'GitHub'
    },
    sidebar: {
      aboutTitle: 'About',
      more: 'Tags, friends and site info',
      collapsed: 'Author and site info',
      tagline: 'Warmth through a lens, inspiration through code',
      aboutText:
        'We maintain an open-source tool ecosystem, share photography and turn Infinity Nikki PC problems into practical guides.',
      tagsTitle: 'Tags',
      categoriesTitle: 'Categories',
      toolsTitle: 'Tools',
      linksTitle: 'Friends',
      linksApply: 'Apply for a link',
      siteInfoTitle: 'Site Info',
      siteInfo: {
        runningDays: 'Running for',
        daysUnit: 'days',
        totalViews: 'Total views',
        todayViews: 'Today',
        viewsUnit: 'views',
        posts: 'Posts',
        postsUnit: 'posts'
      },
      statsPosts: 'Posts',
      statsTags: 'Tags',
      statsCategories: 'Categories'
    },
    rss: {
      feedTitle: '{siteName} · Blog',
      linkTitle: '{siteName} (EN) · RSS'
    },
    footer: {
      copyright: '© {year} 纤璐不会玩摄影 · Open source under the MIT License',
      links: 'Friends',
      rss: 'RSS Feed',
      sitemap: 'Sitemap',
      builtWith: 'Built with Astro'
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for may have been moved or deleted.',
      backHome: 'Back to home'
    }
  }
} as const;
