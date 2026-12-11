import { createElement, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Home, X } from "lucide-react";
import { BRAND } from "../app/brand";
import { TOOLS } from "../app/tools";
import type { ToolId } from "../app/tools";
import type { ColorPresetId, ThemePreference } from "../appearance";
import { ToolIcon } from "../components/ToolIcon";
import { ColorPresetMenu, DocsButton, ThemeModeMenu } from "./AppMenus";
import type { AppChrome } from "./useAppChrome";

export type AppearanceState = {
  theme: ThemePreference;
  colorId: ColorPresetId;
};

function TopBarActions({
  appearance,
  onColorChange,
  onThemeChange,
}: {
  appearance: AppearanceState;
  onColorChange: (colorId: ColorPresetId) => void;
  onThemeChange: (theme: ThemePreference) => void;
}) {
  return (
    <div className="top-bar-actions">
      <DocsButton />
      <ColorPresetMenu colorId={appearance.colorId} onSelect={onColorChange} />
      <ThemeModeMenu theme={appearance.theme} onSelect={onThemeChange} />
    </div>
  );
}

export function AppShell({
  tool,
  pageTitle,
  appearance,
  chrome,
  children,
  onNavigate,
  onHome,
  onColorChange,
  onThemeChange,
}: {
  tool: ToolId | "home";
  pageTitle: string;
  appearance: AppearanceState;
  chrome: AppChrome;
  children: ReactNode;
  onNavigate: (tool: ToolId) => void;
  onHome: () => void;
  onColorChange: (colorId: ColorPresetId) => void;
  onThemeChange: (theme: ThemePreference) => void;
}) {
  const menuButtonRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLElement | null>(null);
  const {
    drawerOpen,
    drawerCollapsed,
    isScrolled,
    scrollRef,
    appBarRef,
    mobileAppBarRef,
    openDrawer,
    closeDrawer,
    toggleCollapse,
  } = chrome;

  useEffect(() => {
    if (!drawerOpen) return;
    const previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : menuButtonRef.current;
    const frame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );
    return () => {
      window.cancelAnimationFrame(frame);
      previous?.focus();
    };
  }, [drawerOpen]);

  const navItems = TOOLS.map((item) => (
    <mdui-list-item
      key={item.id}
      active={tool === item.id}
      aria-current={tool === item.id ? "page" : undefined}
      onClick={() => onNavigate(item.id)}
      title={item.name}
    >
      <ToolIcon name={item.icon} />
      <span className="nav-label">
        <span>{item.name}</span>
        <small>{item.category}</small>
      </span>
    </mdui-list-item>
  ));

  const topBarActions = (
    <TopBarActions
      appearance={appearance}
      onColorChange={onColorChange}
      onThemeChange={onThemeChange}
    />
  );

  return (
    <div className={`app-shell${drawerCollapsed ? " drawer-collapsed" : ""}`}>
      <aside className="desktop-drawer" aria-label="工具导航">
        <button type="button" className="drawer-brand" onClick={onHome}>
          <mdui-avatar label={BRAND.shortName} className="brand-avatar">
            <Home size={20} />
          </mdui-avatar>
          <div className="brand-copy">
            <b>{BRAND.name}</b>
            <span>{BRAND.tagline}</span>
          </div>
        </button>
        <mdui-divider />
        <div className="drawer-section-label">工具</div>
        <mdui-list>{navItems}</mdui-list>
        <div className="drawer-footer">
          <mdui-button-icon
            aria-label={drawerCollapsed ? "展开导航栏" : "收起导航栏"}
            title={drawerCollapsed ? "展开导航栏" : "收起导航栏"}
            onClick={toggleCollapse}
          >
            {createElement(drawerCollapsed ? ChevronRight : ChevronLeft, {
              size: 20,
            })}
          </mdui-button-icon>
        </div>
      </aside>

      <div className="app-content-region">
        <mdui-top-app-bar
          ref={appBarRef}
          className={`desktop-app-bar${isScrolled ? " is-scrolled" : ""}`}
          variant="small"
        >
          {isScrolled && (
            <mdui-top-app-bar-title>{pageTitle}</mdui-top-app-bar-title>
          )}
          <div className="app-bar-spacer" />
          {topBarActions}
        </mdui-top-app-bar>

        <mdui-layout className="app-layout">
          <mdui-top-app-bar
            ref={mobileAppBarRef}
            className={`mobile-app-bar${isScrolled ? " is-scrolled" : ""}`}
            variant="small"
          >
            <mdui-button-icon
              ref={menuButtonRef}
              aria-label="打开工具菜单"
              aria-expanded={drawerOpen}
              onClick={openDrawer}
            >
              {createElement("mdui-icon-menu")}
            </mdui-button-icon>
            {isScrolled && (
              <mdui-top-app-bar-title>{pageTitle}</mdui-top-app-bar-title>
            )}
            <div className="app-bar-spacer" />
            {topBarActions}
          </mdui-top-app-bar>

          <button
            type="button"
            className={`mobile-drawer-backdrop${drawerOpen ? " is-open" : ""}`}
            aria-label="关闭工具菜单"
            aria-hidden={!drawerOpen}
            tabIndex={drawerOpen ? 0 : -1}
            onClick={closeDrawer}
          />

          <aside
            className={`mobile-navigation-drawer${drawerOpen ? " is-open" : ""}`}
            aria-label="工具导航"
            aria-hidden={!drawerOpen}
          >
            <div className="drawer-brand">
              <mdui-avatar label={BRAND.shortName}>
                <Home size={20} />
              </mdui-avatar>
              <div className="brand-copy">
                <b>{BRAND.name}</b>
                <span>{BRAND.tagline}</span>
              </div>
              <mdui-button-icon
                ref={closeButtonRef}
                className="mobile-drawer-close"
                aria-label="关闭工具菜单"
                title="关闭工具菜单"
                onClick={closeDrawer}
              >
                {createElement(X, { size: 20 })}
              </mdui-button-icon>
            </div>
            <mdui-divider />
            <mdui-list>{navItems}</mdui-list>
            <div className="drawer-footer drawer-footer-meta">
              <span>MDUI 2 · React 18 · TypeScript</span>
            </div>
          </aside>

          <mdui-layout-main
            id="app-scroll"
            className="app-main app-scroll"
            ref={scrollRef}
          >
            {children}
          </mdui-layout-main>
        </mdui-layout>
      </div>
    </div>
  );
}
