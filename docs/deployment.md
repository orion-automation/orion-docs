# ORION Docs（Astro + Starlight）生产部署与版本更新指南

本文档记录 `orion-docs` 在 `oriorion.cn` 服务器上的部署拓扑、**构建与发布步骤**、**Nginx 子路径配置参考**、**回滚方案**及**常见问题排障**。

> [!NOTE]
> 本文件位于仓库根目录 `docs/deployment.md`，**不要**放进 `src/content/docs/`——Starlight 会把 `src/content/docs/` 下的所有文件当作公开产品文档构建发布。

## 架构与部署参数总览

本项目是 **Astro + Starlight 纯静态文档站点**：
- 构建时将 `src/content/docs/` 与 `public/` 编译为静态文件，输出到本地 `./dist/` 目录。
- 生产环境由 `oriorion.cn` 上的 Nginx 直接读盘返回，**无 Node 运行时**、**无 systemd 服务**、**无 `.env` 密钥**。
- 与官网主站（`site-nuxt`，位于 `/usr/share/nginx/oriorion/new/`）共用同一台服务器与同一个 HTTPS `server` 块，文档站挂载在 `/docs/` 子路径下。

| 项目 | 生产配置值 / 说明 |
| --- | --- |
| 目标服务器 | `oriorion.cn` |
| 公网访问地址 | `https://www.oriorion.cn/docs/`（`https://oriorion.cn/docs/` 会 301 跳转至 `www.oriorion.cn`） |
| Nginx 配置文件 | `/etc/nginx/conf.d/homepage.conf`（与官网主站 `site-nuxt` 共用 HTTPS `server` 块） |
| 服务器静态目录 | `/usr/share/nginx/oriorion/docs` |
| 本地构建产物目录 | `./dist/` |
| Astro 子路径 `base` | `'/docs/'`（位于 [astro.config.mjs](../astro.config.mjs)） |
| Astro 站点 `site` | 应为 `'https://www.oriorion.cn'`（或 `'https://www.oriorion.cn/docs'`） |

> [!WARNING]
> **当前配置提醒**：[astro.config.mjs](../astro.config.mjs) 第 15 行当前为 `site: 'https://oriorioin.cn/docs'`（域名多了一个 `i`，应为 `oriorion.cn`），会导致构建产物中的 `<link rel="canonical">`、`hreflang` 以及 `sitemap-index.xml` / `sitemap-0.xml` 指向错误域名。建议发版前先修正 `site` 并重新执行 `npm run build`。

### `/docs/` 子路径兼容机制

文档站挂载在子路径 `/docs/` 下，以下三处共同保证站内路径不跳回域名根部：
1. **[astro.config.mjs](../astro.config.mjs)**：`const base = '/docs/';`，负责 Starlight 自动生成的侧边栏、上下页、`_astro/` 资源、`pagefind/` 搜索与 favicon 等路径前缀。
2. **[remark-base-links.mjs](../remark-base-links.mjs)**：在 Markdown/MDX 构建阶段为正文中的站内绝对路径自动补 `/docs` 前缀，覆盖 Markdown 链接/图片、原生 HTML 字符串以及 MDX 静态 JSX 属性（如 `src/content/docs/reference/api.mdx` 中的 `data-url="/openapi_cn.json"` 与 `src="/js/scalar.js"`）。
3. **[src/starlightRouteData.ts](../src/starlightRouteData.ts)**：路由数据中间件，为 frontmatter 中不经过 Markdown 管线的站内链接（如首页 Hero 按钮）补 `/docs` 前缀。

> 只要修改了 `astro.config.mjs` 中的 `base` 或 `site`，都**必须重新执行 `npm run build`** 后再上传。

> [!CAUTION]
> - **严禁**对父目录 `/usr/share/nginx/oriorion/` 执行 `rsync --delete`，该目录下同时存放着官网主站 `new/` 及备份目录 `backups/`。`--delete` 只能作用于 `/usr/share/nginx/oriorion/docs/` 子目录本身。
> - **不要**将临时构建目录或压缩包（如 `orion_doc_dist/`、`orion_doc_dist.zip`、`orion-docs-dist.tar.gz`）提交到 Git；发布时请使用全新构建的 `./dist/`，避免误传旧产物。

---

## 一、构建与发布步骤（初次部署 & 常规更新）

### 1. 本地前置检查

```bash
git pull

# 若 package-lock.json 有变更，先安装锁定依赖
# npm ci

# 可选：类型检查 / 单篇文档 Diátaxis 规则检查
# npm run check
# npm run docs:lint src/content/docs/<path>.mdx
```

确认 [astro.config.mjs](../astro.config.mjs) 中的 `base` 为 `'/docs/'`，`site` 为正确域名（`https://www.oriorion.cn` 或 `https://www.oriorion.cn/docs`）。

### 2. 本地构建与产物核对

```bash
npm run build
```

核对关键产物是否完整生成：

```bash
ls -la dist/index.html \
       dist/en/index.html \
       dist/ja/index.html \
       dist/404.html \
       dist/pagefind \
       dist/_astro \
       dist/js/scalar.js \
       dist/openapi_cn.json \
       dist/sitemap-index.xml
```

如需在上传前本地确认渲染效果与 `/docs/` 路径：

```bash
npm run preview
```

### 3. 服务器建目录 / 更新前备份

**初次部署**时在 `oriorion.cn` 上创建目标目录：

```bash
sudo mkdir -p /usr/share/nginx/oriorion/docs
```

**常规更新**时建议先备份当前线上版本，便于异常时快速回滚：

```bash
TS=$(date +%Y%m%d_%H%M%S)
sudo mkdir -p /usr/share/nginx/oriorion/backups/docs-$TS
sudo cp -a /usr/share/nginx/oriorion/docs/. /usr/share/nginx/oriorion/backups/docs-$TS/
```

### 4. 上传 `dist/` 到 `oriorion.cn:/usr/share/nginx/oriorion/docs`

以下两种方式任选其一（请将 `<user>` 替换为实际 SSH 登录用户）：

**方式 A：`rsync` 增量同步（推荐）**

```bash
rsync -av --delete dist/ <user>@oriorion.cn:/usr/share/nginx/oriorion/docs/
```

- 仅针对 `/usr/share/nginx/oriorion/docs/` 使用 `--delete`，可清理已删除页面、旧 `_astro/*` 哈希文件与过期 `pagefind/` 分片索引。
- 源路径 `dist/` 与目标路径 `docs/` **末尾斜杠都要保留**，避免同步成 `docs/dist/`。

**方式 B：`tar` 打包上传 + 临时目录切换**

```bash
# 本地打包
tar -czf orion-docs-dist.tar.gz -C dist .

# 上传到服务器
scp orion-docs-dist.tar.gz <user>@oriorion.cn:/tmp/

# 服务器解压到临时目录后切换，并清理压缩包
sudo rm -rf /tmp/orion-docs-stage && sudo mkdir -p /tmp/orion-docs-stage
sudo tar -xzf /tmp/orion-docs-dist.tar.gz -C /tmp/orion-docs-stage
sudo rm -rf /usr/share/nginx/oriorion/docs
sudo mv /tmp/orion-docs-stage /usr/share/nginx/oriorion/docs
sudo rm -f /tmp/orion-docs-dist.tar.gz

# 清理本地临时压缩包
rm -f orion-docs-dist.tar.gz
```

> 常规纯静态文档更新**无需**重启任何 Node 服务，也**无需** reload Nginx；仅在修改 Nginx 配置后需要校验并重载 Nginx。

---

## 二、Nginx 子路径配置参考（`/etc/nginx/conf.d/homepage.conf`）

在 `www.oriorion.cn` 的 HTTPS `server` 块中，于主站 `location /` 之前（或同级更长前缀位置）配置以下 `location` 块：

```nginx
# 1) 不带末尾斜杠的 /docs 统一 301 跳转到 /docs/，
#    防止落入主站 site-nuxt 的 @orion_ssr 并返回 JSON 404
location = /docs {
    return 301 /docs/;
}

# 2) 带内容哈希的构建产物：长缓存
location /docs/_astro/ {
    alias /usr/share/nginx/oriorion/docs/_astro/;
    try_files $uri =404;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

# 3) 文档站 HTML、pagefind 索引与 public/ 静态资源
location /docs/ {
    alias /usr/share/nginx/oriorion/docs/;
    index index.html;
    try_files $uri $uri/ $uri.html =404;
    error_page 404 /docs/404.html;

    # HTML 不做长缓存：重新部署后刷新即可生效
    add_header Cache-Control "public, max-age=0, must-revalidate";
}
```

> **注意**：`location /docs/` 与 `alias /usr/share/nginx/oriorion/docs/;` **末尾斜杠必须成对出现**（`/docs/_astro/` 同理），否则 Nginx 会拼接出错误路径导致 404。

修改 Nginx 配置后校验并重载：

```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## 三、上线验证清单

每次发布或调整 Nginx 后按以下清单抽查：

1. **多语言首页与资源加载**：访问以下地址，确认均返回 `200`，样式、图标、图片无 404：
   - `https://www.oriorion.cn/docs/`
   - `https://www.oriorion.cn/docs/en/`
   - `https://www.oriorion.cn/docs/ja/`
2. **域名与末尾斜杠跳转**：
   - `curl -sI https://oriorion.cn/docs/` 返回 `301` 并跳转到 `https://www.oriorion.cn/docs/`。
   - `curl -sI https://www.oriorion.cn/docs` 返回 `301` 并跳转到 `https://www.oriorion.cn/docs/`。
3. **站内搜索（Pagefind）**：在文档页打开搜索框，输入关键词，确认可返回结果且点击后 URL 正确携带 `/docs/` 前缀。
4. **REST API 参考页**：打开 `https://www.oriorion.cn/docs/reference/api/`，确认 `/docs/js/scalar.js` 与 `/docs/openapi_cn.json` 均返回 `200` 且接口文档正常渲染。
5. **SEO 元信息与 Sitemap**：
   - 查看 `https://www.oriorion.cn/docs/sitemap-index.xml` 与首页 `<link rel="canonical">`，确认域名为 `oriorion.cn`（而非拼写错误的 `oriorioin.cn`）。

---

## 四、快速回滚步骤

若新版本上线异常，从备份目录恢复 `/usr/share/nginx/oriorion/docs`（无需重启任何服务）：

```bash
# 替换为实际备份时间戳目录
BACKUP=/usr/share/nginx/oriorion/backups/docs-YYYYMMDD_HHMMSS

sudo rm -rf /usr/share/nginx/oriorion/docs
sudo cp -a "$BACKUP" /usr/share/nginx/oriorion/docs
```

回滚后重新访问 `https://www.oriorion.cn/docs/` 并强制刷新确认。

---

## 五、常见问题与排障速查

| 现象 / 报错 | 原因 | 解决方法 |
| --- | --- | --- |
| 访问 `/docs`（无末尾斜杠）返回 `404 Page not found: /docs`（JSON） | 请求未命中 `/docs/` 规则，落入主站 `site-nuxt` 的 `@orion_ssr` | 在 `/etc/nginx/conf.d/homepage.conf` 添加 `location = /docs { return 301 /docs/; }` 并 `nginx -t && systemctl reload nginx` |
| 站内链接、图片或 `openapi_cn.json` 跳到域名根部报 404 | `base` 未设为 `'/docs/'`，或静态路径未经过 `remark-base-links.mjs` / `src/starlightRouteData.ts` | 核对 [astro.config.mjs](../astro.config.mjs)、[remark-base-links.mjs](../remark-base-links.mjs)、[src/starlightRouteData.ts](../src/starlightRouteData.ts)，修改后重新 `npm run build` |
| `sitemap-index.xml` 或 `<link rel="canonical">` 显示 `oriorioin.cn` | [astro.config.mjs](../astro.config.mjs) 中 `site` 字段存在拼写错误 | 修正 `site` 为 `https://www.oriorion.cn`（或 `https://www.oriorion.cn/docs`），重新 `npm run build` 并同步 `dist/` |
| Nginx 配置后整个 `/docs/` 都返回 404 | `location /docs/` 与 `alias` 末尾斜杠不匹配，或目录权限不足 | 确保 `location /docs/` 和 `alias /usr/share/nginx/oriorion/docs/;` 均以 `/` 结尾，检查目录及文件对 Nginx 运行用户可读 |
| 上传后仍看到旧内容或旧资源 404 | 误传了旧的 `orion_doc_dist/` 目录，未使用 `--delete` 清理旧哈希文件，或浏览器缓存了 HTML | 确认上传的是最新 `npm run build` 生成的 `dist/`；用 `rsync -av --delete` 同步到 `docs/`；确认 HTML 响应头包含 `Cache-Control: public, max-age=0, must-revalidate` |
