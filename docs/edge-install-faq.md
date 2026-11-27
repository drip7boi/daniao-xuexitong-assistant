# Edge / Chrome / Firefox 安装与排障指南

> 返回 [仓库首页](../README.md) · 查看官网图文教程：[Edge 教程](https://xxt.491746.xyz/docs/edge.html?utm_source=github&utm_medium=docs) / [Chrome 教程](https://xxt.491746.xyz/docs/chrome.html?utm_source=github&utm_medium=docs) / [Firefox 教程](https://xxt.491746.xyz/docs/firefox.html?utm_source=github&utm_medium=docs)

大鸟学习通助手同时提供 **浏览器扩展版** 与 **脚本版**，两者功能一致、同一学习通账号积分互通。如果你是 Windows 电脑用户，**优先推荐直接安装 Edge 扩展版**，无需额外装脚本管理器，国内网络可直接打开微软商店。

---

## 一、推荐安装方式：浏览器扩展版（一步到位）

### 1. Microsoft Edge（Windows 推荐，国内直连）

1. 打开 [Microsoft Edge 扩展商店页面](https://microsoftedge.microsoft.com/addons/detail/dhkohkpeengjjfjinjfehhpbjcmmgbli)。
2. 点击页面右侧的 **「获取」**，在弹窗中确认 **「添加扩展」**。
3. 登录超星学习通网页端并进入任意课程或章节页面，页面右侧即可看到大鸟悬浮图标。

### 2. Google Chrome

1. 打开 [Chrome 网上应用店页面](https://chromewebstore.google.com/detail/pgipkhiooppbcieklphpgigddlbbbgdp)。
2. 点击 **「添加至 Chrome」** 完成安装。
3. 打开学习通课程页面刷新一次即可使用。

### 3. Mozilla Firefox

1. 打开 [Firefox 附加组件商店页面](https://addons.mozilla.org/zh-CN/firefox/addon/daniao-xuexitong/)。
2. 点击 **「添加到 Firefox」** 并确认权限。
3. 打开学习通课程页面刷新一次即可使用。

---

## 二、脚本版安装（脚本猫 / 篡改猴）

如果你习惯使用脚本管理器（ScriptCat 脚本猫或 Tampermonkey 篡改猴）：

1. 先在浏览器商店安装 **ScriptCat（脚本猫）** 或 **Tampermonkey（篡改猴）**。
2. **重要**：新版 Edge / Chrome 中，需要在浏览器扩展管理页（`edge://extensions` 或 `chrome://extensions`）进入脚本管理器的「详细信息」，打开 **「允许用户脚本」**（或「开发者模式」），否则脚本不会生效。
3. 前往 [ScriptCat 脚本页](https://scriptcat.org/zh-CN/script-show-page/8814) 点击安装，再刷新学习通课程页面即可。

---

## 三、常见安装与显示问题排查

### 1. 装好扩展后，页面上没看到大鸟悬浮图标？
- **确认页面位置**：扩展只在学习通课程首页、章节学习页、作业/测验/考试等相关页面加载；在普通空白页或登录前页面不会显示。
- **刷新页面**：刚装完扩展时，之前已经打开的学习通标签页需要按 `F5` 刷新一次才会注入面板。
- **检查冲突脚本**：如果你同时装了其他学习通刷课脚本或扩展，可能会互相抢占页面接管，建议先在扩展管理页暂时关闭其他同类插件再刷新重试。
- **确认扩展已启用**：在 `edge://extensions` 或 `chrome://extensions` 确认「大鸟超星学习通助手 / 学习通助手 - 大鸟超星」处于开启状态。

### 2. 手机或 iPad 能安装吗？
**暂不支持手机或 iPad。** 本工具目前仅针对电脑版 Edge、Chrome、Firefox 及桌面脚本管理器适配与测试。

### 3. 换电脑或重装浏览器后，原来的积分会丢吗？
**不会。** 积分绑定在你的学习通账号上，而不是绑定某一台电脑或浏览器。换设备后安装任意官方渠道版本（扩展版或脚本版），登录同一个学习通账号即可自动找回余额。

---

仍未解决？欢迎在 [GitHub Issues](https://github.com/drip7boi/daniao-xuexitong-assistant/issues/new/choose) 提交反馈（请附上浏览器名称、版本号和问题现象，勿上传个人账号密码或卡密），或点击面板底部「联系作者」。
