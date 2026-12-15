export interface UsageScenario {
  id: string;
  title: string;
  subtitle: string;
  needSummary: string;
  budgetHint: string;
  caution: string;
  guideHref: string;
  guideLabel: string;
}

export const SCENARIOS: UsageScenario[] = [
  {
    id: 'daily-browsing',
    title: '日常浏览',
    subtitle: '网页检索 · 学术资料 · 社交资讯',
    needSummary: '每月 50GB–100GB 流量通常足够，更看重网页打开响应速度与基础连接稳定度。',
    budgetHint: '参考预算：¥15–¥20/月，或百元级轻量年付（如 ¥89–¥120/年）',
    caution: '不必盲目追求 1TB 超大流量，优先确认 1 倍倍率节点是否充足。',
    guideHref: '/guides/100gb-traffic-enough/',
    guideLabel: '查看 100GB 流量估算',
  },
  {
    id: 'streaming',
    title: '海外影音',
    subtitle: 'YouTube 4K · Netflix · Disney+',
    needSummary: '1080p 视频每小时约消耗 1.5GB–3GB，4K 画质可达 7GB/小时以上，需要充足带宽与月度流量。',
    budgetHint: '参考预算：¥22–¥40/月，建议 150GB–300GB 月度配额',
    caution: '注意查看流媒体节点倍率政策，高倍率节点会成倍消耗套餐流量。',
    guideHref: '/guides/youtube-netflix-bandwidth-traffic/',
    guideLabel: '影音带宽与流量指南',
  },
  {
    id: 'ai-tools',
    title: 'AI 工具',
    subtitle: 'ChatGPT · Gemini · Claude',
    needSummary: '文本对话本身流量消耗极低（每月仅数 GB），但对出口地区合规性与连接连续性敏感。',
    budgetHint: '参考预算：轻量月付 ¥15–¥20/月，或小容量年付方案',
    caution: '部分 AI 平台对节点出口 IP 地区有要求，遇到风控提示时可切换地区节点核对。',
    guideHref: '/guides/ai-tools-network-requirements/',
    guideLabel: 'AI 工具网络条件说明',
  },
  {
    id: 'cross-border',
    title: '跨境办公',
    subtitle: '外贸独立站 · 远程协作 · 海外社媒',
    needSummary: '需要稳定的工作时段连通率，部分跨境电商或固定地区业务会关注静态住宅 IP。',
    budgetHint: '参考预算：常规团队 ¥25–¥130/月；独立静态住宅 IP 属定制高价位段',
    caution: '涉及固定地区账号登录时，需区分共享节点与独立静态住宅 IP 的适用边界。',
    guideHref: '/guides/iplc-vs-iepl-lines/',
    guideLabel: '专线与线路类型解析',
  },
  {
    id: 'multi-device',
    title: '多设备使用',
    subtitle: '手机 + 电脑 + 平板同步在线',
    needSummary: '确认服务商是否限制同时在线设备数量或 IP 数量，避免多端同时开启触发风控。',
    budgetHint: '参考预算：建议预留 150GB+ 月度流量，优先选择明确标注不限设备数的方案',
    caution: '家庭宽带与手机流量同时使用同一订阅时，需留意账户设备上限条款。',
    guideHref: '/guides/multi-device-usage-guide/',
    guideLabel: '多设备使用与费用分析',
  },
  {
    id: 'backup-low-freq',
    title: '低频备用',
    subtitle: '临时应急 · 间歇性访问 · 备用线路',
    needSummary: '每月使用天数较少或仅作主力线路故障时的备份，不适合持续支付月费。',
    budgetHint: '参考预算：¥99–¥296 一次性不限时流量包（如 100GB–300GB）',
    caution: '购买前务必核实“不限时”是否真的不按月清零，以及是否存在账号休眠规则。',
    guideHref: '/guides/unlimited-time-plans-worth-it/',
    guideLabel: '不限时流量包对比',
  },
];
