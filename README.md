<div align="center">

<img src="https://xxt.491746.xyz/assets/daniao-logo-256.png" alt="大鸟学习通助手" width="88" height="88" />

# 学习通（超星）刷课与 AI 答题助手 · 大鸟学习通助手

**专做超星学习通 / 尔雅网页版自动刷课与学习辅助插件**

视频与文档 **1× 稳妥自动刷课**、后台挂机、多门课程队列、工具箱课件批量下载与复习卷导出 **永久免费**；<br/>
章节测验、作业、考试及 AI 实践研讨接入 **DeepSeek 实时答题带解析**，拒绝老旧死题库。<br/>
**Edge 扩展商店国内直连一键安装 · 新号直赠 50 积分 · 免注册 · 免填 API Key**

[![官网与图文教程](https://img.shields.io/badge/官网与图文教程-xxt.491746.xyz-8a6412?style=for-the-badge)](https://xxt.491746.xyz/docs/?utm_source=github&utm_medium=readme)
[![Edge 商店（国内直连推荐）](https://img.shields.io/badge/Edge_扩展商店-国内直连推荐-0078d4?style=for-the-badge)](https://microsoftedge.microsoft.com/addons/detail/dhkohkpeengjjfjinjfehhpbjcmmgbli)
[![Chrome 商店](https://img.shields.io/badge/Chrome_商店-一键添加-4285f4?style=for-the-badge)](https://chromewebstore.google.com/detail/pgipkhiooppbcieklphpgigddlbbbgdp)
[![Firefox 商店](https://img.shields.io/badge/Firefox_商店-官方扩展-ff7139?style=for-the-badge)](https://addons.mozilla.org/zh-CN/firefox/addon/daniao-xuexitong/)
[![脚本猫 ScriptCat](https://img.shields.io/badge/脚本猫-ScriptCat-1d4ed8?style=for-the-badge)](https://scriptcat.org/zh-CN/script-show-page/8814)

</div>

---

## 快速安装（1 分钟开箱即用）

**[下载 v7.5.0 离线包和用户脚本](https://github.com/drip7boi/daniao-xuexitong-assistant/releases/tag/v7.5.0)**。Chrome 选 `-mv3.zip`，Edge 选 `-edge.zip`，解压后在扩展管理页加载包含 `manifest.json` 的目录。油猴或脚本猫用户选 `chaoxing-deepseek-assistant.user.js`。Firefox ZIP 用于临时加载，日常安装请用下方 Firefox 商店入口。

Release 正文列出四个文件的 SHA-256。将其中的校验文本保存为 `SHA256SUMS.txt` 后，可用仓库中的 Node.js 工具核对下载文件。将最后一个参数换成实际文件路径。

```sh
node tools/verify-download.js "下载目录/SHA256SUMS.txt" "下载目录/daniao-xuexitong-v7.5.0-edge.zip"
```

> 仅支持电脑版 **Edge / Chrome / Firefox** 及脚本管理器（脚本猫 / 篡改猴），**暂不支持手机或 iPad**。四渠道功能一致，同一学习通账号积分互通。

| 渠道 | 安装入口 | 图文教程 |
| :--- | :--- | :--- |
| **Edge 扩展商店**（Windows 国内直连推荐） | [前往微软商店获取](https://microsoftedge.microsoft.com/addons/detail/dhkohkpeengjjfjinjfehhpbjcmmgbli) | [Edge 安装教程与排障](https://xxt.491746.xyz/docs/edge.html?utm_source=github&utm_medium=readme) |
| **Chrome 商店** | [前往谷歌商店添加](https://chromewebstore.google.com/detail/pgipkhiooppbcieklphpgigddlbbbgdp) | [Chrome 安装教程](https://xxt.491746.xyz/docs/chrome.html?utm_source=github&utm_medium=readme) |
| **Firefox 商店** | [前往火狐商店添加](https://addons.mozilla.org/zh-CN/firefox/addon/daniao-xuexitong/) | [Firefox 安装教程](https://xxt.491746.xyz/docs/firefox.html?utm_source=github&utm_medium=readme) |
| **脚本猫 ScriptCat**（油猴/脚本版） | [前往脚本站安装](https://scriptcat.org/zh-CN/script-show-page/8814) | [学习通脚本使用指南](https://xxt.491746.xyz/docs/learningtong-guide.html?utm_source=github&utm_medium=readme) |

### 三步上手（无需装油猴，无需自己申请 API Key）

1. **安装扩展**：Windows 电脑推荐直接点击上方 **Edge 扩展商店** 链接，点「获取」一键装好（不想装扩展也可选脚本猫）。
2. **打开课程页**：登录超星学习通网页端，进入任意课程首页或章节学习页，页面右侧会自动出现 **大鸟悬浮图标**。
3. **开始挂机或答题**：点击「开始挂机」即可免费自动完成视频与文档任务点；需要做章节测验、作业或考试时，打开「AI 作答」即可实时生成答案与简短解析（支持只填不交）。

---

## 专题指南与排障文档

遇到安装失败、面板不显示，或想了解刷课防检测与免费工具箱用法，可直接看对应文档：

| 专题 | 文档入口 | 包含内容 |
| :--- | :--- | :--- |
| **安装与排障** | [docs/edge-install-faq.md](docs/edge-install-faq.md) | Edge / Chrome / Firefox 扩展安装、面板不显示排查、脚本版开启「允许用户脚本」 |
| **刷课与 AI 答题** | [docs/autostudy-guide.md](docs/autostudy-guide.md) | 1× 稳妥挂机原理、后台保活、多门课程队列、暂停与恢复、AI 答题只填不交 |
| **免费工具箱** | [docs/toolbox-guide.md](docs/toolbox-guide.md) | 课程 PDF/PPT/Word 课件一键批量下载、导出 Word/PDF 复习卷、解除禁止粘贴 |
| **版本记录** | [CHANGELOG.md](CHANGELOG.md) | 近期重要功能与稳定性更新日志 |

---

## 核心功能一览

### 永久免费能力（0 积分）

- **自动刷课 & 后台挂机**：自动完成视频与文档任务点并跳入下一节；切到其他窗口或最小化不中断（推荐保持默认 **1× 稳妥挂机**，防止平台检测异常倍速清空进度）。
- **多门课程队列**：一次勾选多门网课，刷完一门自动进入下一门，卡住课程自动跳过并在结束时汇总结果。
- **工具箱 · 课程资料批量下载**：自动扫描整门课章节里的 PDF / PPT / Word 课件附件，按类型筛选、跨章节多选一键批量下载。
- **工具箱 · 导出题目复习卷**：提取本页或整门课章节测验/作业，自由挑题并独立开关已公布答案与解析，一键导出 **Word（`.docx`）/ PDF 打印卷 / Markdown / 纯文本**。
- **实用学习辅助**：答题框检测到禁止粘贴时可按需允许粘贴，支持全课待办作业汇总与章节任务点查漏（随版本持续更新，以当前商店/脚本站实装为准）。

### DeepSeek 实时 AI 能力（拒绝老旧死题库）

- **全题型实时推理**：覆盖单选、多选、判断、填空与简答，不依赖过期静态题库。
- **每题自带简短解析**：题目下方显示蓝色 AI 答案 + 墨绿色解析，右侧悬浮面板同步留档，方便核对原因。
- **可只填不交**：重要作业与考试支持先选填，对照解析复核后再由你自己确认提交。
- **AI 实践研讨自选轮数**：开聊前自由指定轮数并明示扣分，确认后围绕主题自动聊完。
- **章节讨论自动回复**：开启 AI 后自动处理章节讨论。

---

## 真实界面实景

> 以下截图均基于真实界面渲染并使用脱敏示例数据，不含任何个人账号或学校信息。

**大鸟学习中心（课程进度 · 1× 稳妥挂机 · 后台保活）**

![大鸟学习中心](https://xxt.491746.xyz/assets/v6.14/course-center.png)

**DeepSeek AI 答题带解析（蓝答绿解 + 右侧面板同步记录）**

![AI 答题带解析](https://xxt.491746.xyz/assets/v6.14/ai-answer-explain.png)

**多门课程队列（免费自动连刷）**

![多门课程队列](https://xxt.491746.xyz/assets/v6.14/course-queue.png)

**工具箱 · 课程资料批量下载 & 导出 Word / PDF 复习卷（免费）**

<table>
  <tr>
    <td align="center" width="50%">
      <img src="https://xxt.491746.xyz/assets/v6.14/toolbox-materials.png" alt="工具箱课程资料下载" /><br/>
      <sub>工具箱 · 课程资料一键批量下载</sub>
    </td>
    <td align="center" width="50%">
      <img src="https://xxt.491746.xyz/assets/v6.14/toolbox-review.png" alt="工具箱导出复习卷" /><br/>
      <sub>工具箱 · 导出 Word / PDF 复习卷</sub>
    </td>
  </tr>
</table>

---

## 透明计费与账号机制

| 项目 | 收费标准 |
| :--- | :--- |
| 视频 / 文档刷课、跳章、后台挂机、课程队列、工具箱下载与导卷 | **永久免费** |
| AI 答题（测验 / 作业 / 考试，含简短解析） | **1 积分 / 题**（作答失败不扣分） |
| AI 实践对话研讨 | **1 积分 / 轮**（开聊前自选轮数） |
| 章节讨论自动回复 | **5 积分 / 条** |

- **新号赠送**：首次使用自动送 **50 积分**，无需注册账号、无需配置第三方 API Key。
- **公开套餐**：**5 元 500 积分** · **9.90 元 1300 积分（最受欢迎）** · **20 元 3000 积分**（面板内支持支付宝 / 微信扫码充值，亦支持卡密兑换；实际可选规格以对应渠道实时页面为准）。
- **积分跟着学习通号走**：借电脑给同学不会扣你的积分；换电脑或重装浏览器后登录同一学习通账号自动找回；扩展版与脚本版积分完全通用。

---

## 常见问题速查

- **装好后没看到大鸟面板？**
  请确认处于学习通课程或章节页面并刷新一次；如同时安装了其他刷课脚本请先关闭避免冲突。完整步骤见 [安装与排障指南](docs/edge-install-faq.md) 或 [官网 Edge 排障页](https://xxt.491746.xyz/docs/edge.html?utm_source=github&utm_medium=readme#troubleshooting)。
- **为什么建议默认保持 1× 挂机？切屏就暂停怎么办？**
  超星学习通会对高于 1× 的倍速进行风控检测并可能清空进度，日常挂机强烈建议保持默认 `1×` 并开启「后台挂机」。详见 [刷课与挂机指南](docs/autostudy-guide.md) 或 [官网视频切屏暂停排查页](https://xxt.491746.xyz/docs/video-pause-guide.html?utm_source=github&utm_medium=readme)。
- **遇到问题或有功能建议如何反馈？**
  可在本仓库提交 [Issue 反馈](https://github.com/drip7boi/daniao-xuexitong-assistant/issues/new/choose)，或直接点击助手面板底部「联系作者」。如果这份文档或工具帮到了你，欢迎右上角点个 **Star** 收藏防走丢。

---

## 使用须知与版权声明

- 本工具仅支持电脑版 Chrome / Edge / Firefox 及脚本管理器，暂不支持手机或 iPad。
- AI 与网页识别均可能出错，**不承诺成绩、通过率或平台结果**；重要作业与考试请务必开启答案解析并自行核对后再提交。
- 使用 AI 功能时题目内容会发送至助手服务用于生成答案与解析，详见 [隐私政策](https://xxt.491746.xyz/docs/drip-learning-helper-privacy.html?utm_source=github&utm_medium=readme)。请遵守所在学校与学习平台规定。
- **版权声明**：本仓库仅作为「大鸟学习通助手」的公开介绍、更新日志与问题反馈门户，不包含产品源代码。软件本体及界面设计**保留所有权利（All Rights Reserved）**，禁止未经授权的二次开发、换壳打包或商业分发。
