export interface ClientSoftware {
  id: string;
  name: string;
  kind: '桌面客户端' | '移动端客户端' | '网络内核';
  platforms: string[];
  role: string;
  difficulty: '新手友好' | '中等' | '进阶向';
  compatibility: string;
  officialChannel: string;
  officialUrl: string;
  guideHref: string;
  summary: string;
  checkedAt: string;
}

export const CLIENTS: ClientSoftware[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kind: '桌面客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    role: '基于 Tauri 与 Mihomo 内核的跨平台桌面图形客户端',
    difficulty: '新手友好',
    compatibility: '支持 Clash / Mihomo YAML 订阅、规则模式与 TUN 虚拟网卡',
    officialChannel: 'GitHub 官方开源仓库',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    guideHref: '/guides/clash-verge-rev-guide/',
    summary: '目前 Windows 与 macOS 上活跃维护的桌面客户端之一，界面直观，适合配合订阅链接快速上手。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    kind: '移动端客户端',
    platforms: ['iOS', 'iPadOS', 'tvOS'],
    role: 'iPhone 与 iPad 常用付费代理客户端（俗称小火箭）',
    difficulty: '新手友好',
    compatibility: '兼容主流 SS、VMess、VLESS、Trojan、Hysteria2 等订阅格式',
    officialChannel: 'Apple App Store（非国区商店）',
    officialUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    guideHref: '/guides/shadowrocket-guide/',
    summary: 'App Store 一次性买断制应用（约 2.99 美元），需要非中国大陆区 Apple ID 购买下载，协议兼容性广。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    kind: '桌面客户端',
    platforms: ['Windows', 'Linux', 'macOS'],
    role: '支持 Xray 与 sing-box 多内核的经典桌面端代理工具',
    difficulty: '中等',
    compatibility: '支持 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria2',
    officialChannel: 'GitHub 官方开源仓库',
    officialUrl: 'https://github.com/2dust/v2rayN',
    guideHref: '/guides/v2rayn-vs-clash-verge-rev/',
    summary: '长期维护的开源客户端，支持切换 Xray-core 与 sing-box 内核，适合需要多协议或自定义路由的用户。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    kind: '移动端客户端',
    platforms: ['Android'],
    role: '安卓端轻量开源代理客户端',
    difficulty: '新手友好',
    compatibility: '支持 Xray / v2fly 核心协议及常见 Base64 订阅导入',
    officialChannel: 'GitHub 官方发布页 / Google Play',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    guideHref: '/guides/v2rayng-vs-flclash/',
    summary: '体积小巧、省电且稳定，是安卓手机连接 VLESS、VMess、Trojan 节点的主流选择。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'flclash',
    name: 'FlClash',
    kind: '桌面客户端',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    role: '基于 Flutter 与 ClashMeta(Mihomo) 内核的多端客户端',
    difficulty: '新手友好',
    compatibility: '支持 Clash YAML 订阅与跨端一致的规则配置',
    officialChannel: 'GitHub 官方开源仓库',
    officialUrl: 'https://github.com/chen08209/FlClash',
    guideHref: '/guides/v2rayng-vs-flclash/',
    summary: '电脑与安卓界面风格统一，适合同时在手机和桌面使用同一套 Clash 规则订阅的用户。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    kind: '网络内核',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    role: '新一代通用代理平台与网络内核（亦提供官方移动应用）',
    difficulty: '进阶向',
    compatibility: '原生支持多种现代传输协议、JSON 配置与高性能分流',
    officialChannel: 'SagerNet 官方文档与 GitHub',
    officialUrl: 'https://sing-box.sagernet.org/',
    guideHref: '/guides/sing-box-vs-mihomo/',
    summary: '既是底层网络内核，也在 iOS/Android 提供官方客户端；配置以 JSON 为主，多由第三方前端或转换工具配合使用。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    kind: '网络内核',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'OpenWrt'],
    role: '原 Clash.Meta 开源代理内核（非独立图形界面）',
    difficulty: '进阶向',
    compatibility: '驱动 Clash Verge Rev、FlClash、OpenClash 等主流客户端',
    officialChannel: 'MetaCubeX GitHub 官方仓库',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    guideHref: '/guides/sing-box-vs-mihomo/',
    summary: '负责实际流量转发、DNS 解析与规则匹配的底层内核，普通用户通常通过 Clash Verge Rev 等图形界面调用。',
    checkedAt: '2026-12-15',
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    kind: '移动端客户端',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    role: '支持精细分流规则与脚本重写的高级 iOS 网络工具（俗称圈X）',
    difficulty: '进阶向',
    compatibility: '需配合对应格式的节点或订阅转换规则使用',
    officialChannel: 'Apple App Store（非国区商店）',
    officialUrl: 'https://apps.apple.com/app/quantumult-x/id1443988620',
    guideHref: '/guides/iphone-proxy-clients/',
    summary: '规则与脚本能力强，一次性买断价格高于 Shadowrocket，更适合熟悉分流配置与重写规则的进阶用户。',
    checkedAt: '2026-12-15',
  },
];
