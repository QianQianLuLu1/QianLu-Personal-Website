---
title: '喵星图 3.0：一次彻底的重写'
description: '从一张花愿镇的原片，看喵星图 3.0 如何离线读取镜头参数、标记足迹和生成年报。图解 Electron 41 + React 19 架构与插件体系，附 7 种插槽和 13 项权限。'
pubDate: 2026-12-16
updatedDate: 2026-12-28
lang: zh
translationKey: 'meowstarmap-3-0'
category: '开源工具'
tags: ['喵星图', 'Electron', '插件架构']
cover: '/projects/nikki-cover.webp'
---

翻到花愿镇的一张合影，想再拍一次，先得找回当时站在哪儿、用了多长的焦距。用喵星图 3.0 打开游戏原片，照片右侧就能看到这些线索。

[试用画廊和参数预览](/tools/meowstarmap/#overview) · [查看正式版与开发进展](/tools/meowstarmap/#changelog)

## 为什么要重写

喵星图（MeowStarMap，前身 NikkiGallery）是《无限暖暖》的 Windows 本地相册。2.x 把扫描、界面和工具写在一起。加一张地图，往往得同时改图库、导航和文件读取。

**3.0 把相册内核和插件分开了。** 同一份拍摄地点，照片详情可以直接显示，足迹地图可以拿来落点，时光绘卷可以用来统计这一年最常去的城市。

## 新架构一览

桌面端采用 Electron 41、React 19 和 TypeScript。主进程管理本地 SQLite 数据库、扫描、媒体、更新和插件。默认界面与 Nikki 离线解码器随客户端安装，始终启用。

<!-- meow:architecture -->

<details>
<summary>界面怎样调用内核和后台插件</summary>

预加载桥通过 `contract:call` 发起调用，用 `contract:event` 接收事件。主进程按 Zod 契约校验请求，界面通过 `ctx.invoke` 调用约定的能力。

- `renderer` 复用宿主的 React，负责页面、画廊视图和媒体动作。
- `hybrid` 同时提供界面和后台。`main-process` 只提供后台，二者都要声明 `background` 入口。
- 插件在 `activate(ctx)` 中注册能力。宿主读取页面的菜单信息，按层级、图标和顺序生成导航。后台通过 `deactivate` 收尾。
</details>

## 一张原片的去向

扫描器自动查找游戏相册、截图和录屏，也能登记自选文件夹。登记目录时，**原件留在原处**。画廊按需读取缩略图，录屏用首帧预览。

<!-- meow:scan -->

3.0.0 内置的解码器 **1.1.0** 从带有拍摄数据的原片读取地点、游戏时间、焦距、光圈和角色动作。游戏内拍照保存的 `GamePlayPhotos` 原图最合适，系统截图和低清副本一般没有相同信息。

<!-- meow:photo -->

<details>
<summary>离线解码、搭配码与参数归档</summary>

`decode` 读取单张原片和 EXIF。`decode-many` 批量获取地点，支持进度、取消和续读。`share-code-parse` 解析搭配码和家园码，有本地原文时还能读出服饰、图案和配饰。

`params-export` 和 `params-import` 用于导出与校验归档。默认 v1 省略照片 UID 和账号字节，搭配原文仍可能保留。`info` 用于自检，`cache-clear` 清理内存缓存。
</details>

<details>
<summary>12 月 27 日主分支增加了哪些能力</summary>

解码器 **1.2.0** 能区分普通、打卡、拼图和 DIY 照片。拼图可保留模板、布局和最多 128 张子图的参数。除镜头、滤镜和光源外，还能识别多人状态、任务与编辑标记、服饰、染色、特效、武器、交互物、坐骑和载具。已知项目附中文名。

没有 UID 时先尝试通用相机解析。缺少有效数据时会查找同名高清副本，账号不明确时不自动选择。原有 7 个处理器保留，另增加以下 7 个接口。

| 输入 | 新接口 |
| --- | --- |
| 相机与分享原文 | `camera-params-parse`、`share-payload-parse` |
| 二维码与分享历史 | `share-qr-parse`、`share-history-parse` |
| ParamBox 清单 | `parambox-import`、`parambox-export` |
| 分段结果 | `result-read` |

其他插件通过 `ctx.handlers.callOther` 调用。单张默认返回详情，批量调用需用 `includeDetails` 开启详情，按 `pendingIds` 继续处理剩余项。

v2 参数归档支持相机参数，默认递归移除账号、角色 ID、路径和原文。分享码、地名和名称仍需自行检查。ParamBox 接口只转换清单，默认省略原图路径。含封面和路径的目录备份请妥善保管。

[查看解码器 1.2.0 说明](https://github.com/QianQianLuLu1/MeowStarMap/blob/b5aacc4f280c2716db4bbcfcc6c481edc90083ea/meow-star-map/plugins/nikki-decoder-plugin/README.md)
</details>

### 主动删除与移除目录

两种操作都先保留磁盘原件。清空图库回收站只处理主动删除项，默认送入 Windows 回收站。勾选跳过系统回收站后会直接删除文件。

<!-- meow:trash -->

## 现在有哪些插件

[选装插件导览](/tools/meowstarmap/#plugins) 按五种用途列出 14 款工具。市场版、作者独立签名包和源码参考插件分别标注，插件版本号与客户端各自独立。

<details>
<summary>按任务查找对应插件</summary>

| 插件 | 可以做什么 |
| --- | --- |
| FlashGaze、相册查重 | 离线评分、比较连拍和重复文件 |
| 大喵相机工坊、影像编辑器 | 拼图、加参数卡、修图和多轨剪辑 |
| 足迹地图、时光绘卷 | 按拍摄点看图，生成月报与年度封面 |
| 大喵相机助手、NikkiSync | 手机相册与穿搭灵感、局域网只读浏览 |
| 跨网分享、暖立方 | 设备直传、连接网页相册 |
| C 盘清理、宿主检查 | 空间分析、运行诊断 |
| 插件市场、自定义更新源 | 获取插件、配置客户端更新地址 |

影像编辑器独立包 1.4.0 需要支持 200 MB 插件包的客户端，3.0.0 正式版还不能安装。NikkiSync 为需自行构建的参考插件。
</details>

### 安装、验签与启动

在「设置 → 插件管理」中选择 ZIP。宿主检查清单、文件路径、入口和兼容版本。安装后只加载已登记的扩展。

<!-- meow:install -->

<details>
<summary>作者签名、升级与健康监测</summary>

市场和作者插件通过 `ctx.install.requestPackage` 提交安装包，宿主检查并由用户确认。同名扩展无法替换内置界面和解码器。

市场认证与作者签名分别显示。宿主离线核对 Ed25519 签名，市场使用预置公钥。首次验证作者签名时按插件名记录公钥指纹，后续同名包要匹配。遇到未签名包，请核对来源和权限。

界面和混合插件激活时有 20 秒就绪窗口。超时后会询问是否等待，继续 30 秒未响应时，第三方扩展会停用，内置界面会重载。

<!-- meow:lifecycle -->

覆盖升级需要更高的版本号，会保留启用状态、设置和私有文件。部分网络权限需重新确认。卸载扩展会清除它的私有数据、授权、密钥和身份，已经导入图库的媒体会保留。
</details>

## 插槽与权限

插件用 `manifest.json` 中的 `slots` 声明入口。以选片工具为例，用户多选照片后需要一个操作按钮，就可以选用 `media.actions`。

<!-- meow:slots -->

读取照片、写入星级与彻底删除是不同授权。下面的图可以逐项核对，网络请求还要遵守域名和端点授权。

<!-- meow:permissions -->

<details>
<summary>窗口、主题和动效怎样跟随宿主</summary>

`ctx.ui.openOverlay` 与 `closeOverlay` 控制单层浮窗，`openMediaDetail` 复用全屏详情。用 `ctx.storage` 保存插件设置。`core:` 前缀留给内置界面。

`ctx.registerTheme` 注册主题。自绘控件通过 `ctx.ui.motion` 读取并订阅动效偏好，分别处理控件、导航、浮层、加载和图库五组动效。减少透明度时使用实底，强制配色时使用系统颜色。
</details>

<details>
<summary>后台任务、事件与托盘常驻</summary>

后台支持一次性任务、按 `intervalMinutes` 定时执行和常驻服务。同类插件共享后台进程，权限清单不提供进程隔离。只安装可信来源的扩展。

`ctx.handlers.call` 调用自己的后台，`callOther` 调用获授权的其他插件。`ctx.events.emit` 发送消息，界面用 `ctx.events.on` 接收。

`ctx.task.report` 报告进度，`onCancel` 或 `isCancelled()` 处理取消。常驻服务运行时关闭主窗口会隐藏界面，托盘中的定时器和直连仍可工作。
</details>

<details>
<summary>媒体库、私有文件与视频合成</summary>

插件通过 `ctx.library` 读写图库，用 `ctx.files` 管理暂存文件。界面通过 `plugin://` 加载安装资源，通过 `__files__` 显示私有图片。调用 `ctx.library.import` 时宿主按内容去重，重名加序号，自动识别尺寸，写入失败会回滚。成功后默认移走暂存文件，也可以保留副本。

工坊可以预览或安装字体，把透明 PNG 叠加到录屏，输出保留原声的 MP4。首次合成按需获取 FFmpeg，可用 `MSM_FFMPEG_SOURCES` 配置候选下载源。
</details>

## 设备怎样连接

同步页随客户端提供。以 NikkiSync 参考插件为例，首次连接时在局域网扫码配对，一次性配对码默认 5 分钟内有效。设备可浏览媒体和接收变更通知，不能写回图库。

<!-- meow:pair -->

<details>
<summary>联网、密钥与点对点传输</summary>

- `ctx.net.request` 通过宿主访问获准的 HTTPS 端点。`ctx.secrets` 支持写入、检查和移除密钥，宿主按需注入，插件无法读回明文。
- `ctx.net.ws` 管理 WSS 连接和断线重连，`ctx.net.probe` 只读检查连接条件和上传用量。
- `ctx.identity.summary()` 返回插件公钥和指纹，`sign()` 按用途请求签名。
- `ctx.net.p2p` 申请 WebRTC 数据通道，按插件版本单独授权。能否直连取决于双方网络。
</details>

<details>
<summary>局域网监听与浏览器本地服务</summary>

后台在清单中声明 `listeners`，取得 `net.listen` 授权后用 `ctx.net.serve()` 提供 HTTPS 或 WebSocket 服务。局域网默认监听端口 27124。浏览器服务只监听本机，发现端点为 `127.0.0.1:27126`。配对与鉴权由插件负责。

`ctx.tls.identity()` 读取证书和指纹。浏览器服务安装本地根证书需另行同意，该证书与应用签名和 NikkiSync 证书各自独立，卸载插件后仍会保留。
</details>

## 插件配额速查

**3.0.0 正式版**与 **3.0.1 源码**的安装容量不同。[对照容量变化图](/tools/meowstarmap/#changelog)，或展开下列三组查具体数值。

<details>
<summary>安装包、存储与后台调用</summary>

| 项目 | 范围与上限 |
| --- | --- |
| 3.0.0 安装包 | ZIP 和包内单文件各 20 MB，解压总量 100 MB |
| 3.0.1 源码 | ZIP、包内单文件和解压总量各 200 MB |
| 文件和入口 | 每包 1,000 个文件，渲染入口 10 MB，图标 512 KB |
| 插件存储 | 单值及每插件总量各 512 KB，键名 128 个字符 |
| 后台调用 | 入参和返回值各 1 MB，时限 30 秒，单个事件 256 KB |
| 签名、定时与更新 | 每次签名 64 KB，间隔 1–1,440 分钟，每插件最多 5 个更新源 |
</details>

<details>
<summary>媒体库、文件与离线解码</summary>

| 项目 | 范围与上限 |
| --- | --- |
| 列表与批量操作 | 默认每页 200 项，最多 500 项。批量文件操作 1–500 项，导入每批最多 50 项 |
| 私有文件 | 读取 16 MB，单次写入或追加 8 MB，分块暂存文件 2 GB |
| 图片和视频 | 另存图片或合成用的透明 PNG 各 48 MB |
| 解码与归档 | 单图 10 MB，每批 200 个 ID，目标 25 秒。导出 200 项，导入 500 项，归档 512 KB |
| 1.2.0 开发进展 | 照片或二维码文件 10 MiB，分享文本、原文和历史各 256 KiB。超过 1 MiB 的结果可在 120 秒内按 512 KiB 分段读取，单份上限 32 MiB，最多 8 份共 48 MiB |
</details>

<details>
<summary>请求、监听与上传确认</summary>

| 项目 | 范围与上限 |
| --- | --- |
| HTTPS | 每插件 4 个并发请求，单次请求体 5 MB，普通响应 20 MB，最多 20 个固定域名 |
| 市场下载 | 3.0.1 源码将指定安装包响应上限提高至 200 MB |
| WSS 与监听 | 默认 8 条连接，单条文本 1 MB。最多 8 个监听器，每个 20 个网页来源，入站请求体 1 MB |
| 直连上传 | 默认 20 Mbps。预计当天超过 10 GB 或当月超过 600 GB 时需确认 |
</details>

## 依然本地优先

原片、索引和缩略图保存在本机，选装分享插件时请核对接收人和共享范围。客户端使用随机设备标识统计日活，安装器记录安装、卸载和失败诊断。失败报告包括安装目录、错误摘要和日志末行，路径可能包含 Windows 用户名。

<details>
<summary>日活统计和管理端能看到哪些数据？</summary>

客户端按随机设备标识和本地日期去重，日活事件不含游戏账号、图像和图库路径。独立管理端按角色授权，管理员可选日期范围，查看每日活跃、安装、卸载和安装异常统计。客户端的崩溃转储留在本机。
</details>

启动客户端或安装器前，可以设置环境变量关闭上述上报。

```powershell
$env:MSM_TELEMETRY_DISABLED = "1"
```

## 获取方式

[下载 3.0.0 正式版](https://github.com/QianQianLuLu1/MeowStarMap/releases/tag/MeowStarMap-3.0.0) · [查看 2.x 迁移步骤](/tools/meowstarmap/#quickstart) · [阅读插件开发指南](https://github.com/QianQianLuLu1/MeowStarMap/blob/main/docs/PLUGIN-DEVELOPMENT.md)

截至 2026 年 12 月 28 日，3.0.1 尚无公开正式安装包。柔和材质和容量调整已进入源码，12 月 27 日主分支又加入启动时检查更新的提示与解码器 1.2.0。
