// Albums Saver 中文文案字典
const zh = {
  nav: {
    brand: 'Albums Saver',
    ariaHome: 'Albums Saver 首页',
    ariaNav: '页面导航',
    openMenu: '打开菜单',
    privacyPolicy: '隐私政策',
    termsOfService: '服务条款',
    sectionFeatures: '功能',
    sectionPrivacy: '隐私',
    sectionPro: 'Pro',
    sectionFaq: '常见问题',
    status: 'iOS 17+ · iPhone / iPad',
  },
  hero: {
    eyebrow: 'ALBUMS SAVER · 相册清理',
    titleLine1: '先标记要留的，',
    titleLine2: '再清理多余的。',
    lead: '把清理拆成几步：标记重要项目、找出重复、识别截图里的文字，最后统一确认删除。每一步都由你勾选决定，标记过的照片始终受保护。',
    primaryCta: '看看怎么用',
    secondaryCta: '隐私说明',
    facts: ['完全本地运行', '不上传照片', '重要项目受保护'],
    badge: '本地运行 · 不上传',
  },
  steps: {
    eyebrow: 'HOW IT WORKS',
    titleLine1: '四步走完，',
    titleLine2: '每一步都看得见。',
    lead: '从相册概况开始，按你开启的步骤逐项处理。不想做的步骤可以直接关掉。',
    items: [
      {
        title: '标记重要项目',
        desc: '双击就能标记要留下的照片和视频。标记过的内容在查重与清理中一律跳过，不会被删。',
      },
      {
        title: '重复项分组',
        desc: '相似照片自动归组，逐组勾选「保留」与「删除」，确认一组再处理下一组。',
      },
      {
        title: '文字识别',
        desc: '把截图里的文字提取出来，支持复制与回看。删掉截图之前，先把有用的信息留下来。',
      },
      {
        title: '垃圾桶与结果',
        desc: '删除前统一预览，删除时由系统再次确认；照片进入「最近删除」，30 天内可恢复。',
      },
    ],
    settingsTitle: '顺便调好查重严格度',
    settingsDesc:
      '宽松、适中、严格三档可选：越严格，被归为同组的内容必须越相似。处理步骤也能单独开关，本次清理会跳过你取消勾选的步骤。',
    strictness: ['宽松', '适中', '严格'],
  },
  showcase: {
    eyebrow: 'SCREENS',
    title: '界面长这样',
    lead: '从相册概况到清理结果，每一步都只做一件事。',
    screens: [
      { title: '相册概况', desc: '先看清图片与视频的数量和占用空间，再决定从哪一步开始。' },
      { title: '标记重要项目', desc: '双击标记要留的内容，后续步骤会全部跳过它们。' },
      { title: '重复项', desc: '相似照片按组排列，逐组勾选保留项，再统一确认。' },
      { title: '文字识别', desc: '截图里的文字被识别出来，可复制、可保留，不想要的原图可以清掉。' },
      { title: '垃圾桶', desc: '删除前最后一次预览，确认后交给系统删除。' },
    ],
    hint: '点击截图可放大查看',
  },
  privacy: {
    eyebrow: 'PRIVACY',
    titleLine1: '照片不出这台设备。',
    titleLine2: '',
    lead: '查重、文字识别、删除确认全部在本地完成。不上传照片，不收集识别结果，也不需要注册账号。',
    points: [
      { title: '只申请相册权限', desc: '用于统计空间、查找重复与识别文字，不读取其他数据。' },
      { title: '识别结果留在本机', desc: '识别出的文字只存在设备上，用于复制与回看。' },
      { title: '删除由你确认', desc: '每次删除都要经过勾选与系统确认，删除后仍可在「最近删除」恢复。' },
    ],
  },
  pro: {
    eyebrow: 'PRO',
    titleLine1: '一次买断，',
    titleLine2: '之后随便清。',
    lead: 'Pro 永久解锁全部功能，不是订阅，不会自动续费。',
    benefits: ['不限次数清理相册', '重要项目始终受保护', '截图文字识别与回看', '本地运行，不上传照片与识别结果'],
    note: '价格以 App Store 页面显示为准，购买与恢复由 Apple 处理。',
  },
  faq: {
    eyebrow: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: '会误删重要照片吗？',
        a: '标记为重要的照片与视频，在查重和清理中都会被跳过。删除前还需要你逐组勾选，并由系统再次确认。',
      },
      {
        q: '删除后还能恢复吗？',
        a: '可以。删除的照片会进入系统相册的「最近删除」，30 天内可随时恢复。',
      },
      {
        q: '照片会被上传吗？',
        a: '不会。查重、文字识别与删除全部在设备本地完成，不上传照片，也不收集识别结果。',
      },
      {
        q: 'Pro 是订阅吗？',
        a: '不是。Pro 是一次性买断，永久解锁，不含订阅，也不会自动续费。',
      },
      {
        q: '支持哪些设备？',
        a: '支持 iOS 17 及以上的 iPhone 与 iPad。',
      },
    ],
  },
  footer: {
    productTitle: '产品',
    legalTitle: '法务',
    features: '功能',
    pro: 'Pro',
    faq: '常见问题',
    privacy: '隐私政策',
    terms: '服务条款',
    disclaimer: '免责声明',
    note: '相册权限仅用于统计、查重、文字识别与删除确认；数据不出设备。',
    copyright: 'JayTech 出品',
  },
  lightbox: {
    close: '关闭',
    hint: '点击截图可放大查看',
    zoomAria: '放大查看截图',
  },
  legal: {
    back: '返回首页',
    toc: '目录',
    disclaimer: '本页为法律文本，仅适用于 Albums Saver 应用与本站点；如有疑问可通过 App Store 产品页的「App 支持」联系我们。',
    viewTerms: '阅读服务条款',
    viewDisclaimer: '阅读免责声明',
    viewPrivacy: '阅读隐私政策',
  },
}

export type Copy = typeof zh

export default zh
