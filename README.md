# 无障碍博客（Cloudflare Workers + D1）

一个跑在 Cloudflare Workers 上的极简博客，单文件后端（`src/index.js`），数据存在 D1，图片存在 KV。
天生为读屏软件优化：语义化标签、跳转链接、按钮都有 `aria-label`，文章页带"朗读全文"按钮，桌面和手机两套布局。

## 功能

- 首页文章列表、分类、分页、搜索
- 文章页：标题、摘要、正文、上/下篇、评论（可选审核）
- 后台：登录、发文、编辑、删除、置顶、草稿、分类、改密码
- 图片上传（存 KV）
- 可选：向老站（Typecho）同步发布，走 XML-RPC
- 可选：老站发文回推到新站（`/hook/ingest`，带 token 校验 + 去重）

## 部署步骤

1. 装依赖并登录 Cloudflare

```bash
npm i -g wrangler
wrangler login
```

2. 建 D1 数据库和 KV

```bash
wrangler d1 create my-blog
wrangler kv namespace create BLOG_IMG
```

把输出的 `database_id` 和 KV `id` 填进 `wrangler.toml`。

3. 初始化表结构

```bash
wrangler d1 execute my-blog --remote --file=schema.sql
```

4. 配置环境变量（密钥不进代码）

```bash
wrangler secret put ADMIN_PASS      # 后台登录密码
wrangler secret put SESSION_SECRET  # 会话签名用的随机串，随便长一点
wrangler secret put INGEST_TOKEN    # 老站回推新站时用的 token，可留空关闭
wrangler secret put LQ_USER         # 可选：老站 XML-RPC 用户名
wrangler secret put LQ_PASS         # 可选：老站 XML-RPC 密码
```

5. 改 `wrangler.toml` 里的域名、站点名，然后发布

```bash
wrangler deploy
```

## 后台

- 地址：`https://你的域名/admin`
- 只输密码，不需要用户名
- 改密码入口：`/admin/password`

## 老站同步（可选）

1. 打开 `src/index.js` 顶部的 `REMOTE_RPC`，改成你自己老站的 XML-RPC 地址；
2. 配好 `LQ_USER` / `LQ_PASS`；
3. 发文时勾选"同时发布到老站"即可。
4. 反向同步用 `typecho-plugin/CFSync`：把 `CFSync` 目录丢进 Typecho 的 `usr/plugins/`，启用后填新站地址和 `INGEST_TOKEN`。

> 不想同步就不配，代码不会报错，只是发文只落在新站。

## 注意

- 数据库里没有预置任何文章，`schema.sql` 只建表和六个默认分类。
- `wrangler.toml` 里的 ID 都是占位符，必须换成你自己的。
- 密码、token 一律走 `wrangler secret`，不要写进代码或提交到仓库。

## 许可

MIT
