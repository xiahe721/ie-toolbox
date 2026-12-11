export type ToolStatus = "可用" | "内测" | "规划中";

export function StatusBadge({ status }: { status: ToolStatus }) {
  const tone =
    status === "可用" ? "success" : status === "内测" ? "warning" : "neutral";
  return <span className={`status ${tone}`}>{status}</span>;
}
