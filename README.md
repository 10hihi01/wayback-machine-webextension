<img width="64px" align="left" src="webextension/images/app-icon/app-icon128.png">

# Wayback Machine 浏览器扩展

> 本仓库是 Internet Archive 官方 Wayback Machine 浏览器扩展的简体中文版本：界面文案已全部汉化，并新增了可自定义地址和端口的 HTTP 代理设置。

本扩展由 [Internet Archive](https://archive.org) 与 [Google Summer of Code](https://summerofcode.withgoogle.com) 合作推出。借助 Wayback Machine 的能力，你可以回到过去，查看某个 URL 在互联网历史中是如何变化与演进的！

![截图](graphics/screenshots/popups.png)


## 功能

- **立即保存页面** — 把当前浏览的页面立即保存到 Wayback Machine。在设置中开启*自动保存页面*可保存此前未被保存的页面，开启*自动保存书签*可在收藏页面时保存。未登录也能使用，登录后还有更多选项。
- **最早、最新与概览** — 查看页面在 Wayback Machine 中最早或最新的存档版本，或通过日历总览查看所有已存档页面。也可以在页面或链接上点击右键使用。
- **Wayback Machine 存档次数** — 在工具栏图标上显示当前页面在 Wayback Machine 中的快照数量，并在弹窗中显示最后保存的日期。
- **404 未找到** — 页面出错时自动检查是否有可用的存档副本，支持 4xx 与 5xx HTTP 错误码。
- **背景提示** — 检查来自事实核查机构和原始网站的背景信息。
- **相关资源** — 访问*维基百科*时查看研究论文与图书，访问*亚马逊图书*时查看已数字化的存档图书，访问新闻网站时查看推荐的*电视新闻片段*。
- **URL 与合集** — 显示当前网站下捕获的 URL 列表，以及它们保存在哪些合集中。
- **站点地图与词云** — 以旭日图展示当前域名，或根据所在页面的链接锚文本生成*词云*。
- **注释** — 列出当前网页与域名上的注释，由 [Hypothes.is](https://web.hypothes.is) 提供。
- **我的网络存档** — 把 URL 保存到你在 Internet Archive 上的公开存档页面。
- **推文与分享链接** — 在 Twitter 上搜索与当前页面相关的信息，或在社交媒体上分享存档链接。
- **HTTP 代理** — 在设置中填写代理地址与端口，仅本扩展访问 archive.org / hypothes.is 的请求走该代理，其他网站仍然直连。


## 安装扩展

推荐直接从本仓库的 **[`extension/`](extension/)** 目录加载扩展（即“最简拓展文件夹”，只包含运行所需的文件，已是最新汉化版本）。

请先下载或克隆本仓库到本地，然后在浏览器中按下面的步骤加载 `extension` 目录。

<img width="40px" align="left" src="webextension/images/about/chrome64.png">

### Chrome

1. 打开 Chrome，在地址栏访问 `chrome://extensions`。也可以点击右上角三个竖点菜单，依次选择**更多工具** → **扩展程序**。
2. 打开右上角的**开发者模式**开关。
3. 点击**加载已解压的扩展程序**，选择本仓库中的 `extension` 目录。
4. 点击工具栏上的扩展拼图图标。
5. 点击 *Wayback Machine* 旁的**固定**图标，把它固定到工具栏。
6. 点击新出现的扩展图标。
7. 阅读条款后点击**接受并启用**，再次点击图标即可使用扩展。

更多关于 Chrome 扩展的说明见 [什么是扩展程序？](https://developer.chrome.com/extensions)。

<img width="40px" align="left" src="webextension/images/about/edge64.png">

### Edge

1. 打开 Edge，在地址栏访问 `edge://extensions`。也可以点击右上角三个横点菜单，选择**扩展**。
2. 打开**开发人员模式**开关。
3. 点击**加载解压缩的扩展**，选择本仓库中的 `extension` 目录。
4. 点击工具栏上新出现的扩展图标。
5. 阅读条款后点击**接受并启用**，再次点击图标即可使用扩展。

<img width="40px" align="left" src="webextension/images/about/firefox64.png">

### Firefox

1. 打开 Firefox，在地址栏访问 `about:debugging`。也可以点击右上角菜单，选择**附加组件**，再点击右上角的齿轮按钮，选择**调试附加组件**。
2. 在左侧点击**此 Firefox**。
3. 点击**临时载入附加组件…**。
4. 打开本仓库中的 `extension` 目录，选择其中任意一个文件。
5. 点击工具栏上新出现的扩展图标。
6. 阅读条款后点击**接受并启用**，再次点击图标即可使用扩展。

更多关于 Firefox 扩展的说明见 [在 Firefox 中临时安装](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)。

> 注意：以“加载已解压”方式安装的扩展不会自动更新，更新代码后需要在扩展管理页面点击刷新按钮，或重新加载一次。


## 提供反馈

你的反馈能帮助我们改进这个扩展，非常感谢！

如果你有 GitHub 账号，请先查看[已有的 issue 列表](https://github.com/internetarchive/wayback-machine-webextension/issues)（bug 会用红色标签标出），然后新建 issue 提交 Bug 报告或功能建议。如果条件允许，建议先用本仓库的最新代码测试，确认该问题是否已经被修复。

如果没有账号，可以发邮件到 info@archive.org 反馈 Bug 或功能建议。请注明你使用的扩展版本（可在扩展的“关于”页面查看）、浏览器及其版本，以及出错页面的 URL 等相关信息。


## 参与代码贡献

感谢你对这个开源项目的关注！我们欢迎代码贡献，建议先阅读以下文档：

- [贡献指南](CONTRIBUTING.md)
- [代码风格指南](STYLE_GUIDE.md)
- [测试指南](TESTING_GUIDE.md)


## 仓库重命名说明

如果你以前用命令行克隆过本仓库，请注意仓库已经改名。可以在仓库目录下执行以下命令更新本地副本的远端地址：

*SSH：* `git remote set-url origin git@github.com:internetarchive/wayback-machine-webextension.git`

*HTTPS：* `git remote set-url origin https://github.com/internetarchive/wayback-machine-webextension.git`


## 致谢

按贡献代码行数排序（附参与年份）：

- Carl Gorringe [@cgorringe](https://github.com/cgorringe) (2020-22)
- Anish Kumar Sarangi [@anishsarangi](https://github.com/anishsarangi) (2018-22)
- Abhishek Das [@abhidas17695](https://github.com/abhidas17695) (2017-18)
- Vangelis Banos [@vbanos](https://github.com/vbanos) (2017-19)
- Max Reinisch [@maxreinisch](https://github.com/maxreinisch) (2018-19)
- Pushkit Kapoor [@tikhsuP](https://github.com/tikhsuP) (2020)
- Tanweer Anwar [@tanweer919](https://github.com/tanweer919) (2019)
- Zerichen [@Zerichen](https://github.com/Zerichen) (2019)
- Pranshu Kharkwal [@pranshukharkwal](https://github.com/pranshukharkwal) (2020)
- Chirag Vashist [@SerChirag](https://github.com/SerChirag) (2017)
- Kumar Yogesh [@kumarjyogesh](https://github.com/kumarjyogesh) (2017)
- Richard Caceres [@rchrd2](https://github.com/rchrd2) (2017)
- Shubham Rath [@sr6033](https://github.com/sr6033) (2019)
- Vishnu Raghavan [@VishnuRaghavan](https://github.com/VishnuRaghavan) (2022)
- Kerry Rodden [@kerryrodden](https://github.com/kerryrodden)
- Karim Ratib [@infojunkie](https://github.com/infojunkie) (2021-22) — 项目负责人
- Mark Graham [@markjgraham](https://github.com/markjgraham) — 主管


## 许可证

Copyright © 2017-2021 Internet Archive. All rights reserved.

依据 [GNU Affero 通用公共许可证第 3 版（AGPLv3）](LICENSE)的条款授权。
