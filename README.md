# gemxin.com · 阿鑫的个人主页

单页个人主页，蓝天渐变视觉（纯 CSS 实现，无云层贴图），用于集中展示联系方式。

**在线地址**：https://gemxin.com

## 技术栈

- 原生 HTML + CSS + JavaScript，无构建步骤
- 交互逻辑集中在 `assets/js/main.js`（入场动画、弹窗无障碍、邮箱一键复制、移动端手势）
- 基于 [HTML5 UP「Aerial」](https://html5up.net/aerial) 模板改造（CCA 3.0 许可，见 `LICENSE.txt`）
- 图标：[Font Awesome 5](https://fontawesome.com/)
- 字体：Source Sans Pro（Google Fonts）
- 托管：GitHub Pages（自定义域名见 `CNAME`）

## 目录结构

```
index.html          页面结构
404.html            自定义 404 页面
favicon.ico         站点图标
robots.txt          搜索引擎抓取规则
sitemap.xml         站点地图
CNAME               自定义域名
README.md           本文件
LICENSE.txt         模板许可协议
assets/css/         样式（main.css 为本站定制样式）
assets/js/          交互脚本（main.js 为本站交互，anti-debug.js 为可选反调试）
assets/js/vendor/   本地化的第三方库（disable-devtool 固定版本，不走 CDN）
assets/webfonts/    Font Awesome 5 字体
assets/fonts/       模板自带字体
image/              页面用图（公众号二维码等）
```

> `assets/css/style.css` 是上游模板的产物，本站未引用。

## 本地预览

页面资源使用相对路径，**建议通过 HTTP 服务访问**。直接双击 `index.html` 时，部分浏览器会因本地文件协议限制而拒绝加载脚本或样式，导致回到「白屏等待动画」的初始状态：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 部署

推送到 `main` 分支后由 GitHub Pages 自动部署，约 1~2 分钟生效。

## 许可

模板部分遵循 [CCA 3.0](https://html5up.net/license)（见 `LICENSE.txt`）；本站内容版权归作者所有。
