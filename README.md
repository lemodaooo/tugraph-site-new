# TuGraph V22 目录说明

用于 TuGraph 官网静态站点与本地文档内容展示。

## 快速使用

- 启动预览：`python3 -m http.server 8080`
- 访问地址：`http://localhost:8080`

## 核心目录

- `index.html`：站点入口页面
- `assets/`：前端打包产物（JS/CSS）
- `src/`：站点源码（用于维护页面逻辑）
- `images/`：图片资源
- `video/`：视频资源
- `blog/`：博客相关资源
- `embedded/`：嵌入式子页面/子模块产物
- `scripts/`：辅助脚本

## 文档目录

- `docs/`：文档总目录
- `docs/docs-local/`：英文本地文档
- `docs/docs-local-zh/`：中文本地文档
- `docs/docs-assets/`：文档共用静态资源

## 兼容入口（请保留）

- `docs-local/` -> `docs/docs-local/`
- `docs-local-zh/` -> `docs/docs-local-zh/`
- `docs-assets/` -> `docs/docs-assets/`

这些兼容入口用于保持现有文档路径可访问，避免页面出现空白或资源丢失。

## 临时目录（可忽略）

临时目录已收敛到 `workspace-temp/`，用于存放实验、缓存和中间产物：

- `workspace-temp/temp_animation/`
- `workspace-temp/tmp-doc-images/`
- `workspace-temp/.tmp-card-module/`
- `workspace-temp/.tmp-circle-effect/`
- `workspace-temp/.tmp-skills/`
- `workspace-temp/.video-tools/`

> `workspace-temp/` 已在 `.cursorignore` 中隐藏，不影响页面样式与动效。

## 目录变更注意事项

- 可直接整理：`workspace-temp/` 下的临时目录与缓存目录
- 谨慎整理：`docs/`、`assets/`、`images/`、`video/`（变更前先确认引用路径）
- 必须保留兼容入口：`docs-local/`、`docs-local-zh/`、`docs-assets/`
- 调整文档结构时，优先先做兼容映射，再逐步替换旧路径
- 每次目录变更后，至少验证：
  - `http://localhost:8080/`
  - `http://localhost:8080/docs-local/3.5.1/`
  - `http://localhost:8080/docs-local-zh/3.5.1/`
