# Simplecho 主题（龙龙老站深色无障碍版）

这是老站 `lq520.cn` 正在使用的 Typecho 主题，基于 [Simplecho 0.1.13](https://github.com/yanranxiaoxi/Simplecho) 修改而来。

## 特点

- **默认深色**：`header.php` 固定引用 `black.min.css`，装上即是深色页面，不用再去后台切换配色。
- **无障碍**：语义化标签、`aria-label`、跳转到正文/评论的快捷键、图片 `alt` 兜底。
- 自带分类、归档、友链、标签、相册等独立页面模板。

## 安装

1. 把本目录下的 `Simplecho-master` 整个文件夹上传到 Typecho 的 `usr/themes/` 下；
2. 后台“控制台 → 外观”，找到 **Simplecho**，点“启用”；
3. 打开站点首页，确认是深色；若仍是浅色，检查 `header.php` 是否引用了 `assets/css/black.min.css`。

## 说明

- 已剔除开发期的 `.bak` 备份文件与编辑器配置。
- 主题中的静态资源使用了 `/localcdn/` 本地镜像路径，换环境时可按需改回 CDN 原地址。
- `functions.php` 里百度推送地址仅为示例占位，不含任何真实密钥。

MIT License，随 Typecho 生态使用。
