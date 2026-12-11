import { createElement } from "react";
import type { ReactNode } from "react";
import {
  Activity,
  BookOpenText,
  CheckCircle2,
  Grid2X2,
  Image,
  LayoutPanelTop,
  Palette,
  TerminalSquare,
} from "lucide-react";

const ICONS: Record<string, ReactNode> = {
  gearsense: createElement("mdui-icon-analytics", { slot: "icon" }),
  signal: createElement(Activity, { size: 20 }),
  check: createElement(CheckCircle2, { size: 20 }),
  terminal: createElement(TerminalSquare, { size: 20 }),
  notes: createElement(BookOpenText, { size: 20 }),
  grid: createElement(Grid2X2, { size: 20 }),
  palette: createElement(Palette, { size: 20 }),
  layout: createElement(LayoutPanelTop, { size: 20 }),
  image: createElement(Image, { size: 20 }),
};

export function ToolIcon({ name }: { name: string }) {
  return ICONS[name] ?? null;
}
