import { ArrowRight, ExternalLink } from "lucide-react";
import { BRAND } from "../../app/brand";
import { HOME_FEATURES, TOOLS } from "../../app/tools";
import { ToolIcon } from "../../components/ToolIcon";
import heroShot from "../../assets/gearsense-home.png";

export function HomePage({ onEnter }: { onEnter: () => void }) {
  const externalEntry = import.meta.env.VITE_TOOLBOX_ENTRY;
  const enter = () => {
    if (externalEntry) {
      window.location.assign(externalEntry);
      return;
    }
    onEnter();
  };

  return (
    <main className="home-page">
      <header className="home-nav">
        <a className="home-brand" href="/" aria-label="IE 工具箱首页">
          <span className="home-mark">IE</span>
          <span>{BRAND.name}</span>
        </a>
        <nav className="home-nav-links" aria-label="首页导航">
          <a href="#tools">工具</a>
          <a href="#features">特点</a>
          <a href={BRAND.docsUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={15} />
            文档
          </a>
        </nav>
      </header>

      <section className="home-hero">
        <div className="home-eyebrow">IE TOOLBOX</div>
        <h1>
          一组内部工具，
          <br />
          <span>一个入口。</span>
        </h1>
        <p>
          GearSense、信号浏览、数据检查和接口调试都从这里进入。
          每个工具都有自己的介绍、截图和链接。
        </p>
        <div className="home-actions">
          <button type="button" className="home-primary" onClick={enter}>
            进入工具箱
            <ArrowRight size={17} />
          </button>
          <mdui-button
            variant="outlined"
            onClick={() =>
              document
                .getElementById("tools")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            查看工具
          </mdui-button>
        </div>
        <div className="home-meta">
          <span>无需登录</span>
          <span>MDUI design token</span>
          <span>桌面与移动</span>
        </div>
        <div className="home-preview">
          <img src={heroShot} alt="GearSense 概览页面" />
        </div>
      </section>

      <section id="tools" className="home-section">
        <div className="home-section-head">
          <h2>工具</h2>
          <p>先看简介，再打开完整页面。</p>
        </div>
        <div className="home-tool-grid">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              className="home-tool-card"
              onClick={enter}
            >
              <span className="home-tool-icon">
                <ToolIcon name={tool.icon} />
              </span>
              <span className="home-tool-copy">
                <b>{tool.name}</b>
                <small>{tool.subtitle}</small>
              </span>
              <span className="home-tool-category">{tool.category}</span>
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
      </section>

      <section id="features" className="home-section">
        <div className="home-section-head">
          <h2>特点</h2>
          <p>与 GearSense 前端使用同一套样式规则。</p>
        </div>
        <div className="feature-grid">
          {HOME_FEATURES.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-icon">
                <ToolIcon name={feature.icon} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div>
          <h2>准备进入？</h2>
          <p>导航页保留侧边栏、主题切换器、工具介绍和截图。</p>
        </div>
        <button type="button" className="home-primary" onClick={enter}>
          进入工具箱
          <ArrowRight size={17} />
        </button>
      </section>

      <footer className="home-footer">
        <span>{BRAND.name}</span>
        <span>内部使用 · 不收集登录信息</span>
      </footer>
    </main>
  );
}
