<p align="center"><img src="assets\portal\logo.png" width="76" alt="大鸟"></p>
<h1 align="center">大鸟学习通助手</h1>
<p align="center">超星学习通 / 尔雅网页版 · 自动刷课、AI 答题、下载课件、导出复习卷</p>

<p align="center">
<a href="https://microsoftedge.microsoft.com/addons/detail/dhkohkpeengjjfjinjfehhpbjcmmgbli"><img src="assets\portal\install-0.svg" width="144" alt="从Edge 商店安装"></a> <a href="https://chromewebstore.google.com/detail/pgipkhiooppbcieklphpgigddlbbbgdp"><img src="assets\portal\install-1.svg" width="144" alt="从Chrome 商店安装"></a> <a href="https://addons.mozilla.org/zh-CN/firefox/addon/daniao-xuexitong/"><img src="assets\portal\install-2.svg" width="144" alt="从Firefox 商店安装"></a> <a href="https://scriptcat.org/zh-CN/script-show-page/8814"><img src="assets\portal\install-3.svg" width="144" alt="从脚本猫安装"></a>
</p>
<p align="center">
<a href="https://github.com/drip7boi/daniao-xuexitong-assistant/releases/latest">离线下载</a> · <a href="https://xxt.491746.xyz/docs/?utm_source=github&utm_medium=readme">安装教程</a> · <a href="CHANGELOG.md">更新记录</a> · <a href="https://github.com/drip7boi/daniao-xuexitong-assistant/issues/new/choose">反馈问题</a>
</p>

<p align="center">
<a href="assets\portal\study.png"><img src="assets\portal\study.png" width="370" alt="视频与文档自动学习"></a>
<a href="assets\portal\ai.png"><img src="assets\portal\ai.png" width="370" alt="AI 答题与图片题识别"></a>
<a href="assets\portal\paste.png"><img src="assets\portal\paste.png" width="370" alt="解除复制粘贴限制"></a>
<a href="assets\portal\files.png"><img src="assets\portal\files.png" width="370" alt="批量下载课件"></a>
</p>

## 第一次使用

只支持电脑浏览器。上方四个入口**任选一个**，Windows 用户推荐 Edge。手机和 iPad 暂不支持。

1. **安装后刷新学习通**，进入课程或章节页，点击右侧的大鸟图标。
2. **学习视频和文档**，点「开始挂机」，建议先用默认的 1× 速度。多门课可以加入队列，按顺序学习。
3. **需要答题时再开启 AI**，可以只填不交，核对答案和解析后再提交。

图文教程　[Edge](https://xxt.491746.xyz/docs/edge.html?utm_source=github&utm_medium=readme)　[Chrome](https://xxt.491746.xyz/docs/chrome.html?utm_source=github&utm_medium=readme)　[Firefox](https://xxt.491746.xyz/docs/firefox.html?utm_source=github&utm_medium=readme)　[脚本猫与篡改猴](https://xxt.491746.xyz/docs/learningtong-guide.html?utm_source=github&utm_medium=readme)

<details>
<summary><strong>商店打不开？下载离线包并校验文件</strong></summary>

打开 [最新公开版](https://github.com/drip7boi/daniao-xuexitong-assistant/releases/latest)，在 Assets 中选择对应文件。

- **Edge** 选 `-edge.zip`，**Chrome** 选 `-mv3.zip`。解压后在扩展管理页打开开发者模式，加载包含 `manifest.json` 的文件夹。
- **Firefox** 的 ZIP 只适合临时加载，日常使用推荐从商店安装。
- **脚本猫或篡改猴** 选 `.user.js` 文件，用脚本管理器安装。

如需校验，请同时下载同一版本的 `SHA256SUMS.txt`。在本仓库目录用 Node.js 运行以下命令，把两个路径换成实际下载路径。

```sh
node tools/verify-download.js "下载目录/SHA256SUMS.txt" "下载目录/daniao-xuexitong-v8.1.1-edge.zip"
```

</details>

## 功能与操作示例

视频、文档、课程队列、**解除复制粘贴限制**、下载课件和导出复习卷免费。展开查看操作界面。

<details>
<summary><strong>多门课排队，自动换章和切课</strong></summary>

在工作台里把课程按顺序加入队列。可以暂停换课，结束后查看还有哪些章节需要处理。[查看挂机与队列指南](docs/autostudy-guide.md)

<a href="assets\portal\queue.png"><img src="assets\portal\queue.png" width="760" alt="多门课排队，自动换章和切课"></a>

</details>

<details>
<summary><strong>章节测验、作业和考试的 AI 答题与解析</strong></summary>

DeepSeek 支持文字题和图片题。开启「显示答案解析」可查看解题思路，AI 结果需要自行核对。

<a href="assets\portal\answer.png"><img src="assets\portal\answer.png" width="760" alt="章节测验、作业和考试的 AI 答题与解析"></a>

</details>

<details>
<summary><strong>按文件类型筛选，跨章节下载课件</strong></summary>

在课件资料中勾选 PDF、PPT 或 Word 文件，批量下载。答题框无法粘贴时，也可以在工具箱开启允许粘贴。[查看工具箱指南](docs/toolbox-guide.md)

<a href="assets\portal\downloads.png"><img src="assets\portal\downloads.png" width="760" alt="按文件类型筛选，跨章节下载课件"></a>

</details>

<details>
<summary><strong>从作业和测验选题，导出 Word 或 PDF 复习卷</strong></summary>

可以先导出一份空白卷练习，再勾选已公布的答案和解析用于核对。也支持 Markdown 和纯文本。

<a href="assets\portal\review.png"><img src="assets\portal\review.png" width="760" alt="从作业和测验选题，导出 Word 或 PDF 复习卷"></a>

</details>

## 常见问题

**AI 怎么收费？** 同一学习通账号的扩展版和脚本版共用积分，无需另配 API Key。使用前请确认面板中的计费说明。

<details>
<summary>查看计费明细和请求超时处理方法</summary>

文字题每题 1 积分，图片题按面板显示的单价计费，AI 实践研讨每轮 1 积分，章节讨论每条 5 积分。实际费用和可选套餐以当前面板为准。

请求超时时，请先查看积分明细和扣费回执，避免连续重试。

</details>

**看不到面板？** 刷新课程页，确认扩展已启用，并关闭重复安装的脚本。[安装排障](docs/edge-install-faq.md) · [Edge 权限检查](https://xxt.491746.xyz/docs/edge.html?utm_source=github&utm_medium=readme#troubleshooting)

**切换窗口后视频暂停？** 检查后台挂机设置，先恢复默认 1× 再试。[查看排查步骤](https://xxt.491746.xyz/docs/video-pause-guide.html?utm_source=github&utm_medium=readme)

**还有问题？** 通过面板里的「联系作者」或 [GitHub Issues](https://github.com/drip7boi/daniao-xuexitong-assistant/issues/new/choose) 反馈。公开截图前请遮住姓名、学号和账号信息。

---

使用 AI 时，题目内容会发送至助手服务生成答案与解析。[查看隐私政策](https://xxt.491746.xyz/docs/drip-learning-helper-privacy.html?utm_source=github&utm_medium=readme)。请遵守学校与平台规定，助手不保证成绩或通过率。

本仓库仅用于产品介绍、下载、更新记录与反馈，不含产品源码。软件及界面设计保留所有权利，未经授权禁止二次开发、换壳打包或商业分发。
