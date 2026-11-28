# 心碎净化 · 垃圾短信清理互动演示

一个移动优先、动漫粉紫夜空风格的纯前端互动页面。它把脱敏垃圾短信排成心形气泡；点击后通过裂纹、碎片、光晕和粒子模拟“净化”，但不会读取、修改或删除任何系统短信。

> 本页仅做演示，不会读取或删除您的短信。

## 功能

- 默认加载 24 条脱敏示例短信，覆盖贷款、中奖、刷单、博彩、快递异常、冒充客服、积分兑换等类型。
- 24 个短信气泡沿心形参数方程排布，支持呼吸、漂浮与逐个点击净化。
- 一键净化：抖动、SVG 裂纹、每气泡 3 片碎片、重力下落、旋转、淡出、净化光晕与星星。
- 实时剩余计数，使用 `aria-live="polite"` 播报；完成后展示治愈系完成画面。
- 文本粘贴导入、JSON 导入、恢复 24 条示例数据。
- 导出按发送号分组的纯文本“待删清单”并复制到剪贴板。
- 音效默认关闭，可在右上角开启 WebAudio 合成音；支持 `navigator.vibrate` 渐进增强。
- 支持 `prefers-reduced-motion`：关闭裂纹和碎片，仅做淡出。

## 文件结构

```text
index.html   页面结构与内联 SVG 插画
styles.css   视觉、响应式、动画和 reduced-motion 降级
app.js       模拟数据、心形排布、交互、导入导出、音效与无障碍
favicon.svg  本地图标
README.md    使用、部署、隐私和自测说明
```

项目没有框架、打包器、CDN、外部字体或运行时依赖。

## 本地打开

### 方式一：直接打开文件

双击 `index.html`，或在 PowerShell 执行：

```powershell
cd C:\Users\Administrator\Documents\codex-demo
Start-Process .\index.html
```

已验证通过 `file://` 直接打开时，页面只加载本目录内的 `index.html`、`styles.css`、`app.js`，可离线使用。

### 方式二：本地 HTTP 服务

```powershell
cd C:\Users\Administrator\Documents\codex-demo
python -m http.server 8000
```

浏览器打开 `http://localhost:8000/`。手机与电脑在同一局域网时，也可以访问 `http://<电脑局域网IP>:8000/`；如无法访问，请检查 Windows 防火墙。

## 部署为手机可访问链接

### 方案 A：GitHub Pages

先在 GitHub 创建一个空仓库（不要勾选自动生成 README），然后在本目录执行：

```powershell
cd C:\Users\Administrator\Documents\codex-demo
git init
git branch -M main
git add index.html styles.css app.js favicon.svg README.md
git commit -m "feat: add heart spam cleanup demo"
git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git push -u origin main
```

如果目录已经初始化过 Git，可跳过 `git init`；如果 `origin` 已存在，改为：

```powershell
git remote set-url origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git push -u origin main
```

开启 Pages：

1. 打开仓库的 `Settings` → `Pages`。
2. 在 `Build and deployment` 的 `Source` 选择 `Deploy from a branch`。
3. `Branch` 选择 `main`，目录选择 `/(root)`，点击 `Save`。
4. 等待部署完成，手机访问 `https://<你的GitHub用户名>.github.io/<仓库名>/`。

本项目不需要构建命令，GitHub Pages 会直接提供根目录的静态文件。

### 方案 B：Vercel 拖拽上传

1. 在电脑浏览器打开 <https://vercel.com/new> 并登录。
2. 找到 `Deploy without Git` / 拖拽上传区域（不同控制台版本的文案可能是 `Drag and drop`）。
3. 把包含 `index.html` 的整个 `codex-demo` 文件夹拖入上传区域。请确保 `index.html` 位于项目根目录。
4. 框架预设选择 `Other`；`Build Command`、`Output Directory` 留空；`Root Directory` 保持 `./`。
5. 点击 `Deploy`，等待完成后复制以 `https://` 开头的访问地址，用手机浏览器打开。

如果当前 Vercel 控制台没有拖拽入口，可使用等价的 CLI 上传：

```powershell
cd C:\Users\Administrator\Documents\codex-demo
npx vercel@latest login
npx vercel@latest --prod
```

首次部署时，按提示将 `Root Directory` 设为 `./`，Framework Preset 选择 `Other`，无需填写 Build Command 或 Output Directory。部署完成后，终端会输出手机可访问的 HTTPS 链接。

## 导入格式

### 粘贴文本

每行一条短信，支持两种格式：

```text
1069****|低息额度已到账，点击领取
955**|积分即将清零，请尽快兑换
您的快件因地址异常滞留，请核实
```

- 空行自动忽略。
- 不含 `|` 时整行作为短信内容。
- 单条内容最多保留 200 字。
- 最多导入 200 条；超出部分会忽略并提示。
- 发送号只作为演示文本保存，不做号码校验。

### JSON

支持直接粘贴数组，或包含 `sms` 数组的对象：

```json
[
  {
    "sender": "1069****",
    "content": "低息额度已到账，点击领取",
    "tag": "promo",
    "at": "2026-11-29T10:00:00+08:00"
  }
]
```

`tag` 可选，合法值为 `spam`、`promo`、`fraud`；缺失时会根据内容做简单分类。`at` 可选，无法解析为日期时会原样展示。

## 数据与隐私

- 内置 `demo-01` 至 `demo-24` 共 24 条短信全部为虚构演示数据。
- 发送号均为脱敏形式，例如 `1069****`、`955**`、`1068****`；没有真实手机号。
- 短信内容为通用垃圾短信场景文案，不包含真实用户、真实链接或真实个人信息。
- 用户粘贴或导入的数据只保存在当前页面的 JavaScript 内存中。
- 页面不使用 `localStorage`、`sessionStorage`、IndexedDB、Cookie 或任何后端存储。
- 刷新页面后，导入数据被清除，回到默认 24 条示例。
- 页面不发起 `fetch`、XHR、WebSocket 等网络请求，不加载外部资源。
- 页面不调用任何短信权限 API，不请求通信录、通知或存储权限。

### 免责声明说明

浏览器没有读取或删除系统短信的权限。页面刻意不申请此类权限，也不尝试绕过系统限制：

- “净化”是视觉和交互动效模拟，不对应任何真实短信操作。
- “导出待删清单”只是把按发送号分组的文本复制到剪贴板；用户需要自行前往短信 App 手动删除。
- 页面顶部始终显示“本页仅做演示，不会读取或删除您的短信。”

## 性能与兼容

- 移动优先，使用 `100dvh`，并为 `env(safe-area-inset-*)` 预留顶部、左右和底部安全区。
- 动画只使用 CSS `transform`、`opacity` 和 `requestAnimationFrame`。
- 粒子预算固定为 200：18 个背景星 + 8 个舞台星 + 174 个瞬时碎片/光点。
- 24 条默认数据每个气泡最多 3 片，实测同屏碎片 72 个、瞬时粒子 84 个，低于预算。
- 不使用 canvas；若后续改用 canvas，应按 `devicePixelRatio` 缩放。
- `prefers-reduced-motion: reduce` 下关闭裂纹与碎片，改为约 150ms 淡出。
- 面向 iOS Safari 16+ 与 Android Chrome 120+，使用标准 DOM、CSS、WebAudio、Clipboard API 和渐进增强能力检测。

## 自测结论

测试日期：2026-11-29。测试环境：Microsoft Edge 147.0.7727.149 无头模式，移动设备仿真，DPR 2，直接通过 `file://` 打开，无网络服务。375×667 与 390×844 两种视口均完成自动化交互测试。

| 测试项 | 实测结果 |
| --- | --- |
| 375px 横向滚动 | `innerWidth=375`，`scrollWidth=375`，无横向溢出 |
| 390px 横向滚动 | `innerWidth=390`，`scrollWidth=390`，无横向溢出 |
| 375px 底部按钮 | 底部栏 `bottom=660`，视口高 667；安全区另由 `env(safe-area-inset-bottom)` 追加 |
| 默认心形 | 24 个气泡，0 个越出舞台，底部提示与气泡无重叠 |
| 批量净化耗时 | 24 条从点击到完成画面 1463ms，低于 2 秒 |
| 计数归零 | 实时序列 24 → 23 → … → 1 → 0，完成画面显示 24 |
| 碎裂预算 | 同屏最多 72 个碎片、84 个瞬时粒子；加上 26 个常驻星点仍低于 200 |
| 再来一次 | 默认 24 条清空后点击，恢复 24 条 |
| 粘贴导入 | 粘贴 5 行后显示 5 条，计数为 5 |
| 单条净化 | 5 条中点击 1 条后剩余 4 条，`aria-live` 同步播报 |
| 导入数据清空 | 导入 5 条清空耗时 1115ms，完成画面显示 5 |
| 单条清空 | 仅 1 条时点击气泡，917ms 后完成画面显示 1 |
| 刷新复位 | 导入 5 条后刷新，恢复默认 24 条和首个示例发送号 |
| JSON 导入 | 导入 2 条成功；非法 JSON 显示错误 toast |
| 导出待删清单 | 点击后出现复制成功 toast，文本按发送号分组 |
| reduced-motion | 匹配为真；最大碎片数 0，裂纹层 `display:none`，507ms 完成淡出 |
| 离线与网络 | 仅请求本机 `index.html`、`styles.css`、`app.js`；非本地请求 0 |
| 运行时错误 | 控制台异常 0，未捕获错误 0 |
| 音效默认状态 | `aria-pressed=false`，默认关闭 |

说明：以上为桌面浏览器的移动仿真结果，不是实体 iPhone 测试。Safari 16+ 所需的安全区、动态视口、WebAudio、`inert` 和 `prefers-reduced-motion` 均有对应降级或标准支持；正式上线前仍建议在目标 iPhone 与 Android 真机各做一次快速冒烟测试。

## 验收清单

- [x] 375px 宽下无横向滚动，底部按钮位于视口内并使用安全区 padding。
- [x] 默认 24 条气泡能拼出可辨认的心形。
- [x] 点击清理后 2 秒内完成碎裂；实测 1463ms，计数从 24 正确减到 0。
- [x] 清空后出现完成画面；点“再来一次”恢复 24 条。
- [x] 粘贴导入 5 行文本后正确显示并可清理。
- [x] 运行期间除本页本地资源外无任何网络请求；刷新后恢复默认 24 条。
- [x] 代码中无真实手机号、无短信权限相关 API、无后端调用。
- [x] 页面始终包含免责声明：“本页仅做演示，不会读取或删除您的短信。”

## 已知限制

- 本页“清理”是视觉模拟，不能也不会删除系统短信。
- iOS Safari 不保证支持 `navigator.vibrate`，不支持时会静默跳过。
- 剪贴板 API 可能要求 HTTPS 和用户授权；失败时会尝试 `execCommand('copy')`，仍失败则显示警告 toast。
- 音效由 WebAudio 实时合成，不包含任何音频文件。
