# IE 工具箱

内部工具导航。左侧栏列出工具，右侧显示该工具的介绍、截图和入口。首页是独立的产品介绍页，点击“进入工具箱”后进入导航页面；不包含登录。

样式复用 `GearSense-Frontend-Template` 的壳层、间距和 MDUI design token。所有颜色、圆角、阴影和动效都通过 token 取值。

## 运行

```bash
npm ci
npm run dev
```

开发端口为 `5174`。生产构建：

```bash
npm run build
npm run preview
```

部署到静态服务器时，需要把 `/tools/*` 回退到 `index.html`。如果首页和导航页分开部署，把 `HomePage` 构建产物放到根路径，并让“进入工具箱”跳转到导航页地址。

## 结构

```text
public/tools/          工具截图（GearSense 示例）
src/app/tools.ts       工具列表：名称、说明、截图、链接
src/pages/home/        首页
src/pages/tool/        工具详情页
src/shell/             侧边栏、顶部应用栏、主题菜单
src/styles.css         全局样式
```

## 添加工具

1. 在 `src/app/tools.ts` 的 `TOOLS` 中添加一项，填写 `id`、`name`、`subtitle`、`category`、`description`、`highlights`、`links`。
2. 截图放进 `public/tools/`，尺寸建议 1440×900，并在 `screenshots` 中引用。
3. 如果工具地址已经存在，把 `links` 里的 `href` 换成实际地址；`#` 会显示为“待接入”。
4. 运行 `npm run build`，检查 `/tools/<id>`。

## 当前工具

- GearSense：入口指向 GearSense 文档站，截图来自本地示例。
- Signal Viewer、Dataset Check：内测占位，链接和截图待接入。
- Request Lab、Release Notes：规划中占位。

## 替换首页

首页在 `src/pages/home/HomePage.tsx`。如果只需要导航页，把 `App.tsx` 中 `/` 的 `HomePage` 改成一个重定向：

```tsx
<Route path="/" element={<Navigate to="/tools/gearsense" replace />} />
```

## 设计约束

- 壳层、侧边栏、app bar 和主题切换来自模板，不在工具页重复实现。
- 工具页只包含页头、介绍卡、截图和入口卡，不放业务表单。
- 文本、背景、边框和状态色使用 `--mdui-color-*`，不写死颜色。
- 960px 以下切换移动抽屉，页面改为单列。
