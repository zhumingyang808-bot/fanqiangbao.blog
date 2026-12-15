export interface ContentCenter {
  id: string;
  name: string;
  href: string;
  badge: string;
  summary: string;
}

export const CONTENT_CENTERS: ContentCenter[] = [
  { id: 'start', name: '新手入门中心', href: '/start/', badge: '01', summary: '从概念、设备到客户端的四步入门路径' },
  { id: 'ranking', name: '机场推荐中心', href: '/ranking/', badge: '02', summary: '旅行票券式固定榜单与前十名参数对照' },
  { id: 'reviews', name: '深度评测中心', href: '/reviews/', badge: '03', summary: '六大重点品牌独立护照档案与详细拆解' },
  { id: 'compare', name: '套餐对比中心', href: '/compare/', badge: '04', summary: '月付、年付与一次性套餐同口径价格表' },
  { id: 'software', name: '翻墙软件中心', href: '/software/', badge: '05', summary: 'Windows、macOS、iOS 与 Android 客户端索引' },
  { id: 'knowledge', name: '网络知识中心', href: '/knowledge/', badge: '06', summary: '专线、延迟、倍率与地域路由原理图解' },
  { id: 'troubleshooting', name: '故障排查中心', href: '/troubleshooting/', badge: '07', summary: '按断网、卡顿与宽带异常快速定位原因' },
  { id: 'tools', name: '翻墙宝工具箱', href: '/tools/', badge: '08', summary: '六款实时交互的费用、流量与带宽计算工具' },
];

export interface ArticleCategoryMeta {
  id: string;
  label: string;
  href: string;
  description: string;
}

export const ARTICLE_CATEGORIES: ArticleCategoryMeta[] = [
  { id: 'core-picks', label: '核心选购', href: '/ranking/', description: '年度选购指南、排行榜与预算配置思路' },
  { id: 'brand-review', label: '品牌评测', href: '/reviews/', description: '重点机场品牌的套餐结构、限制与对比' },
  { id: 'device-guide', label: '设备指南', href: '/software/', description: '苹果、安卓、Windows 与 Mac 端选型建议' },
  { id: 'software-topic', label: '软件专题', href: '/software/', description: '主流客户端与底层网络内核的功能解析' },
  { id: 'cost-guide', label: '费用指南', href: '/compare/', description: '流量额度、倍率计费与多设备成本核算' },
  { id: 'network-knowledge', label: '网络知识', href: '/knowledge/', description: 'IPLC/IEPL 专线、区域延迟与 AI/影音网络要求' },
  { id: 'troubleshooting', label: '故障排查', href: '/troubleshooting/', description: '连接超时、晚高峰卡顿与断网恢复步骤' },
  { id: 'risk-security', label: '风险指南', href: '/risk/', description: '新手避坑、长期付款风险与订阅链接安全' },
];
