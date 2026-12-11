import { createElement } from "react";
import { ArrowUpRight, ExternalLink, ImageOff } from "lucide-react";
import { BRAND } from "../../app/brand";
import type { Tool } from "../../app/tools";
import { StatusBadge } from "../../components/StatusBadge";
import { ToolIcon } from "../../components/ToolIcon";

export function ToolPage({ tool }: { tool: Tool }) {
  const screenshot = tool.screenshots[0];

  return (
    <section className="page tool-page">
      <div className="heading">
        <div>
          <div className="tool-eyebrow">
            <span className="tool-mark">
              <ToolIcon name={tool.icon} />
            </span>
            <span>{tool.category}</span>
            <StatusBadge status={tool.status} />
          </div>
          <h2>{tool.name}</h2>
          <p>{tool.subtitle}</p>
        </div>
        <div className="heading-actions">
          {tool.links.map((link) => (
            <mdui-button
              key={link.label}
              variant={link.kind === "primary" ? "filled" : "outlined"}
              onClick={() => {
                if (link.href !== "#") {
                  window.open(link.href, "_blank", "noopener,noreferrer");
                }
              }}
            >
              {link.kind === "primary"
                ? createElement("mdui-icon-open-in-new", { slot: "icon" })
                : null}
              {link.label}
            </mdui-button>
          ))}
        </div>
      </div>

      <div className="tool-layout">
        <div className="tool-main">
          <mdui-card variant="outlined" className="panel">
            <div className="panel-head">
              <h3>工具介绍</h3>
            </div>
            <p className="tool-description">{tool.description}</p>
            <div className="tool-highlights">
              {tool.highlights.map((item) => (
                <div className="tool-highlight" key={item}>
                  <span className="tool-dot" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </mdui-card>

          <div className="tool-gallery">
            {screenshot ? (
              <figure className="tool-shot">
                <a
                  className="tool-shot-image"
                  href={screenshot.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`查看原图：${screenshot.caption}`}
                >
                  <img
                    src={screenshot.src}
                    alt={screenshot.caption}
                    loading="lazy"
                  />
                </a>
                <figcaption>
                  <span>{screenshot.caption}</span>
                  <span className="tool-shot-hint">点击查看原图</span>
                </figcaption>
              </figure>
            ) : (
              <div className="tool-empty">
                <ImageOff size={22} />
                <b>截图待补充</b>
                <span>
                  接入工具后，把截图放进 public/tools/ 并在 tools.ts 中引用。
                </span>
              </div>
            )}
          </div>
        </div>

        <aside className="tool-aside">
          <mdui-card variant="outlined" className="panel">
            <div className="panel-head">
              <h3>入口</h3>
            </div>
            <div className="tool-links">
              {tool.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href === "#" ? undefined : link.href}
                  target={link.href === "#" ? undefined : "_blank"}
                  rel={link.href === "#" ? undefined : "noreferrer"}
                  className={link.href === "#" ? "is-disabled" : ""}
                  aria-disabled={link.href === "#"}
                >
                  {link.label}
                  {link.href === "#" ? (
                    <span>待接入</span>
                  ) : (
                    <ExternalLink size={15} />
                  )}
                </a>
              ))}
            </div>
            <p className="muted">{tool.note}</p>
          </mdui-card>

          <mdui-card variant="outlined" className="panel">
            <div className="panel-head">
              <h3>接入方式</h3>
            </div>
            <ol className="tool-steps">
              <li>
                <b>准备链接</b>
                <span>把工具地址写进 src/app/tools.ts 的 links。</span>
              </li>
              <li>
                <b>准备截图</b>
                <span>截图放进 public/tools/，尺寸建议 1440×900。</span>
              </li>
              <li>
                <b>补充说明</b>
                <span>填写 description、highlights 和 note。</span>
              </li>
            </ol>
            <a
              className="tool-doc-link"
              href={BRAND.docsUrl}
              target="_blank"
              rel="noreferrer"
            >
              查看模板文档
              <ArrowUpRight size={15} />
            </a>
          </mdui-card>
        </aside>
      </div>
    </section>
  );
}
