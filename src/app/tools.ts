export type ToolId =
  | "gearsense"
  | "signal-viewer"
  | "dataset-check"
  | "request-lab"
  | "release-notes";

export type Tool = {
  id: ToolId;
  name: string;
  subtitle: string;
  icon: string;
  category: "平台" | "数据" | "调试" | "文档";
  description: string;
  highlights: string[];
  screenshots: { src: string; caption: string }[];
  links: { label: string; href: string; kind: "primary" | "secondary" }[];
  note: string;
  status: "可用" | "内测" | "规划中";
  primary?: boolean;
};

const GEARSENSE_BASE = "https://xiahe721.github.io/GearSenseDocs/";

export const TOOLS: Tool[] = [
  {
    id: "gearsense",
    name: "GearSense",
    subtitle: "旋转机械故障诊断平台",
    icon: "gearsense",
    category: "平台",
    description:
      "GearSense 用于登记旋转机械数据集、配置诊断模型训练、查看评估结果并运行在线预测。数据和模型文件都保存在可追溯的任务记录中。",
    highlights: [
      "数据集版本、类别分布和信号预览",
      "按步骤配置预处理、特征、切分和模型",
      "训练任务进度、评估指标和模型注册",
      "在线预测与多标签复合故障报告",
    ],
    screenshots: [
      {
        src: "/tools/gearsense-overview.jpg",
        caption: "项目概览：数据集、任务和最近活动",
      },
      {
        src: "/tools/gearsense-datasets.jpg",
        caption: "数据总览：版本、类别和样本数量",
      },
      {
        src: "/tools/gearsense-workflow.jpg",
        caption: "训练工作流：按步骤配置参数",
      },
      {
        src: "/tools/gearsense-models.jpg",
        caption: "模型列表：评估结果与启用状态",
      },
    ],
    links: [
      { label: "打开 GearSense", href: GEARSENSE_BASE, kind: "primary" },
      { label: "使用手册", href: GEARSENSE_BASE, kind: "secondary" },
    ],
    note: "当前入口指向 GearSense 文档站。部署独立应用后，替换 src/app/tools.ts 中的链接即可。",
    status: "可用",
    primary: true,
  },
  {
    id: "signal-viewer",
    name: "Signal Viewer",
    subtitle: "振动信号浏览器",
    icon: "signal",
    category: "数据",
    description:
      "用于快速查看振动、电流和转速信号。支持按通道切换、框选时间范围、叠加包络谱，并在同一视图里对比多段样本。",
    highlights: [
      "多通道时域波形与频谱联动",
      "框选区间后直接生成包络谱",
      "样本标签和采集参数并排显示",
    ],
    screenshots: [
      { src: "/tools/gearsense-datasets.jpg", caption: "信号列表与预览入口" },
    ],
    links: [
      { label: "打开工具", href: "#", kind: "primary" },
      { label: "接口说明", href: "#", kind: "secondary" },
    ],
    note: "内部工具，链接和截图待接入。当前页面只展示信息结构。",
    status: "内测",
  },
  {
    id: "dataset-check",
    name: "Dataset Check",
    subtitle: "数据集合规检查",
    icon: "check",
    category: "数据",
    description:
      "导入前检查目录结构、采样率、通道命名和标签文件。检查结果按阻断项和警告项分组，并给出可复现的修复命令。",
    highlights: [
      "目录结构和文件名规则检查",
      "采样率、通道数和缺失值统计",
      "阻断项、警告项和修复建议",
    ],
    screenshots: [
      { src: "/tools/gearsense-datasets.jpg", caption: "数据集版本与导入状态" },
    ],
    links: [{ label: "打开工具", href: "#", kind: "primary" }],
    note: "内部工具，链接待接入。",
    status: "内测",
  },
  {
    id: "request-lab",
    name: "Request Lab",
    subtitle: "接口调试与回放",
    icon: "terminal",
    category: "调试",
    description:
      "保存常用 API 请求，回放训练和预测接口的请求体，查看响应时间与错误详情。适合排查前后端字段不一致的问题。",
    highlights: [
      "请求集合与环境变量",
      "请求体校验和响应 diff",
      "失败请求一键复制为 curl",
    ],
    screenshots: [],
    links: [{ label: "打开工具", href: "#", kind: "primary" }],
    note: "规划中的内部工具。",
    status: "规划中",
  },
  {
    id: "release-notes",
    name: "Release Notes",
    subtitle: "版本与变更记录",
    icon: "notes",
    category: "文档",
    description:
      "按版本汇总平台、数据集和模型的变更，标记影响范围和迁移动作。发布前从这里生成变更摘要。",
    highlights: [
      "按版本和模块筛选",
      "破坏性变更单独标记",
      "发布摘要 Markdown 导出",
    ],
    screenshots: [],
    links: [{ label: "打开工具", href: "#", kind: "primary" }],
    note: "规划中的内部工具。",
    status: "规划中",
  },
];

export function findTool(id: string | undefined): Tool | undefined {
  return TOOLS.find((tool) => tool.id === id);
}

export const HOME_FEATURES = [
  {
    icon: "grid",
    title: "统一入口",
    text: "平台、数据、调试和文档工具放在同一侧边栏，按类别分组。",
  },
  {
    icon: "palette",
    title: "跟随主题",
    text: "浅色、深色和跟随系统共用一套 MDUI design token。",
  },
  {
    icon: "layout",
    title: "桌面与移动",
    text: "960px 以下切换为移动抽屉，工具页内容改为单列。",
  },
  {
    icon: "image",
    title: "截图与链接",
    text: "每个工具页说明用途、能力、截图和入口，不包含业务表单。",
  },
];
