export interface FaqItem {
  question: string;
  answer: string;
  href: string;
  linkLabel: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: '翻墙软件和机场有什么区别？',
    answer:
      '翻墙软件（如 Clash Verge Rev、Shadowrocket、v2rayN）是安装在手机或电脑上的本地客户端程序，本身不提供网络节点；机场则是提供海外服务器节点与订阅链接的服务商。两者需要配合使用，而传统 VPN 通常将软件与节点打包在同一应用中。',
    href: '/guides/vpn-vs-airport-beginners/',
    linkLabel: '阅读《VPN和机场有什么区别？》',
  },
  {
    question: '手机和电脑可以共用套餐吗？',
    answer:
      '绝大多数机场订阅支持手机、平板和电脑共用同一个账号，只需在不同设备上安装对应系统的客户端并导入同一条订阅链接即可。购买前需确认服务商对“同时在线设备数”或“在线 IP 数”的限制。',
    href: '/guides/multi-device-usage-guide/',
    linkLabel: '查看多设备同时使用指南',
  },
  {
    question: '什么是月付流量？',
    answer:
      '月付流量是指每 30 天（或按账单日）重置一次的可用流量额度。例如每月 100GB 的套餐，当月未用完的流量通常不会结转到下个月，下个周期开始后会重新恢复为 100GB。',
    href: '/guides/long-term-subscription-cost/',
    linkLabel: '比较月付、年付与一次性费用',
  },
  {
    question: '一次性套餐会过期吗？',
    answer:
      '标明“永久不限时”的一次性流量包通常不设每月清零周期，流量用完为止。但不同服务商对长期不登录账号或服务条款变更的规定不同，下单前应确认是否确实无时间期限且无月度重置。',
    href: '/guides/unlimited-time-plans-worth-it/',
    linkLabel: '阅读不限时流量套餐分析',
  },
  {
    question: '1倍流量是什么意思？',
    answer:
      '1 倍流量（即 1x 倍率）表示你在客户端实际消耗 1GB 网络数据，账户后台就扣除 1GB 套餐流量。如果某个节点标注 2 倍倍率，消耗 1GB 实际数据则会扣除 2GB 套餐额度。',
    href: '/guides/proxy-multiplier-explained/',
    linkLabel: '了解 1倍、2倍、3倍流量区别',
  },
  {
    question: '100GB够用吗？',
    answer:
      '对于日常网页浏览、收发邮件和使用 ChatGPT 等文本 AI 工具，100GB/月非常充裕；但如果每天观看 1080p 或 4K 海外视频，100GB 可能在 1–2 周内耗尽，此时建议考虑 150GB–300GB 或更高配额。',
    href: '/guides/100gb-traffic-enough/',
    linkLabel: '使用月流量估算器与场景对比',
  },
  {
    question: '如何比较套餐性价比？',
    answer:
      '比较性价比不能只看月费低价，应统一换算“每 GB 成本 = 实际支付金额 ÷ 实际可用流量（已考虑倍率）”，同时结合付款周期风险、专线类型与设备数量限制综合评估。',
    href: '/tools/#cost-per-gb',
    linkLabel: '打开每 GB 成本计算器',
  },
  {
    question: '为什么晚上网络容易变慢？',
    answer:
      '每天 20:00–23:00 是家庭宽带国际出口与节点负载的高峰时段。普通公网中转线路容易在此时发生拥堵或丢包，而本地 Wi-Fi 干扰、运营商路由策略也会加剧延迟波动。',
    href: '/guides/why-slow-at-night-peak/',
    linkLabel: '排查晚高峰卡顿原因',
  },
  {
    question: '套餐到期和流量重置有什么区别？',
    answer:
      '流量重置是指在订阅有效期内每隔 30 天恢复一次可用流量；套餐到期则是整个订阅服务期限结束。如果套餐尚未到期但流量提前用完，通常需要等待下一个重置日或购买流量重置包。',
    href: '/guides/first-time-airport-checklist/',
    linkLabel: '查看新手购买前必读清单',
  },
  {
    question: '如何选择适合自己设备的软件？',
    answer:
      'Windows 与 macOS 桌面端新手可优先考虑 Clash Verge Rev 或 v2rayN；iPhone 用户多选择 App Store 的 Shadowrocket；Android 手机常用 v2rayNG 或 FlClash。选型前需确认机场订阅格式与客户端兼容。',
    href: '/software/',
    linkLabel: '进入翻墙软件中心',
  },
  {
    question: '长期订阅需要注意什么？',
    answer:
      '不建议新手首次购买就直接支付多年期套餐。更稳妥的做法是先月付测试本地网络与晚高峰表现，确认可用后再考虑季付或百元级年付，并尽量保留一个不限时流量包作为备用。',
    href: '/guides/why-avoid-multi-year-plans/',
    linkLabel: '阅读长期付款风险分析',
  },
  {
    question: '购买前需要检查哪些信息？',
    answer:
      '下单前建议核对五项基础信息：实际结算金额与续费周期、流量额度与倍率规则、同时在线设备上限、支持导入的客户端格式，以及优惠码在结算页是否实际生效。',
    href: '/start/',
    linkLabel: '进入新手入门中心',
  },
];
