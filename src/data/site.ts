export const SITE = {
  name: '翻墙宝',
  themeName: '环球宝匣',
  slogan: '一宝在手，探索世界。',
  url: 'https://fanqiangbao.blog',
  canonicalBase: 'https://fanqiangbao.blog/',
  locale: 'zh-CN',
  seoTitle: '翻墙宝｜2026–2027翻墙软件推荐、稳定梯子与机场选购指南',
  seoDescription:
    '翻墙宝整理热门翻墙软件、机场套餐与VPN选购资料，比较价格、流量、线路和设备兼容性，提供苹果手机、安卓、Windows及Mac客户端指南。',
  copyrightYear: '2026',
  updatedAt: '2026-12-15',
  description:
    '翻墙宝专注于翻墙软件选购、机场推荐、VPN比较、手机电脑客户端指南、套餐费用分析与网络基础知识整理。',
} as const;

export interface NavGroup {
  label: string;
  href: string;
  items?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavGroup[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/ranking/',
    items: [
      { label: '2026机场推荐', href: '/guides/2026-fanqiang-software-guide/', desc: '年度综合选购与平台对照' },
      { label: '热门机场排行榜', href: '/ranking/', desc: '全站固定编辑推荐与票券榜单' },
      { label: '稳定机场推荐', href: '/guides/how-to-choose-stable-proxy/', desc: '稳定性、价格与设备兼容性分析' },
      { label: '便宜机场推荐', href: '/guides/budget-proxy-10-20-30/', desc: '10元、20元与30元月度预算方案' },
      { label: '长期订阅指南', href: '/guides/long-term-subscription-cost/', desc: '月付、年付与一次性费用比较' },
      { label: '重点品牌评测', href: '/reviews/', desc: '六大重点品牌独立档案与评测' },
      { label: '全部品牌资料', href: '/brands/', desc: '完整收录品牌列表与基础参数' },
    ],
  },
  {
    label: '套餐对比',
    href: '/compare/',
    items: [
      { label: '月付套餐', href: '/compare/#monthly', desc: '按月灵活订阅与入门价格对比' },
      { label: '年付套餐', href: '/compare/#yearly', desc: '年付实付金额与折算月均成本' },
      { label: '一次性流量', href: '/compare/#onetime', desc: '不限时流量包总额与重置条件' },
      { label: '品牌自由对比', href: '/tools/#brand-compare', desc: '选择2–4家品牌进行同口径对照' },
      { label: '费用计算器', href: '/tools/#cost-calculator', desc: '月付、季付、半年与全年费用核算' },
    ],
  },
  {
    label: '软件指南',
    href: '/software/',
    items: [
      { label: 'Windows', href: '/guides/windows-proxy-clients/', desc: 'Clash Verge Rev 与 v2rayN 指南' },
      { label: 'macOS', href: '/guides/mac-proxy-clients/', desc: 'Mac 电脑客户端兼容性与选择' },
      { label: 'iPhone', href: '/guides/iphone-proxy-clients/', desc: 'Shadowrocket 等 iOS 客户端条件' },
      { label: 'Android', href: '/guides/android-proxy-clients/', desc: 'v2rayNG 与 FlClash 权限与兼容' },
      { label: '常用客户端', href: '/software/', desc: '客户端、网络内核与官方渠道汇总' },
      { label: '新手入门', href: '/start/', desc: '四步完成从概念到客户端配置' },
    ],
  },
  {
    label: '常见问题',
    href: '/knowledge/',
    items: [
      { label: '网络基础知识', href: '/knowledge/', desc: '专线、延迟、协议与地区路由原理' },
      { label: '故障排查', href: '/troubleshooting/', desc: '断网、晚高峰卡顿与宽带兼容排查' },
      { label: '设备兼容性', href: '/guides/multi-device-usage-guide/', desc: '多设备同时在线与客户端匹配' },
      { label: '流量与倍率', href: '/guides/proxy-multiplier-explained/', desc: '1倍、2倍、3倍计费与额度消耗' },
      { label: '订阅风险', href: '/risk/', desc: '长期付款风险与订阅链接保护' },
    ],
  },
  { label: '工具箱', href: '/tools/' },
];

export const FOOTER_LINKS = {
  col2: [
    { label: '机场推荐', href: '/guides/2026-fanqiang-software-guide/' },
    { label: '机场排行榜', href: '/ranking/' },
    { label: '品牌评测', href: '/reviews/' },
    { label: '套餐对比', href: '/compare/' },
    { label: '软件指南', href: '/software/' },
  ],
  col3: [
    { label: '网络知识', href: '/knowledge/' },
    { label: '客户端中心', href: '/software/' },
    { label: '常见问题', href: '/start/#faq' },
    { label: '风险指南', href: '/risk/' },
    { label: '工具箱', href: '/tools/' },
  ],
  legal: [
    { label: '关于本站', href: '/about/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '使用条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '信息纠错', href: '/corrections/' },
    { label: '更新记录', href: '/updates/' },
    { label: '网站地图', href: '/sitemap/' },
  ],
};
