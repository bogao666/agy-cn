# Antigravity 反重力增强套件

[![Version](https://img.shields.io/badge/version-v1.8-4A9EFF)](../../releases)
[![Platform](https://img.shields.io/badge/platform-Windows-blue)](#安装)
[![Antigravity](https://img.shields.io/badge/Antigravity-v2.37.0-A98BFF)](https://antigravity.google)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

给 **Google Antigravity 桌面版** 做界面增强。一个仓库，三个可独立使用、彼此共生的组件：

| 组件 | 作用 | 当前版本 |
| --- | --- | --- |
| **① 顶部额度电池 + 汉化** | 标题栏实时显示 Claude / Gemini 剩余额度，界面整体汉化 | v1.6.1 |
| **② 流体挡位插件** | 模型选择器右侧的 WebGL2 粒子流体四档调节器 | v1.7.3 |
| **③ 黑曜液态玻璃** | 纯黑黑曜 + 暗紫蓝流体的全界面视觉美化 | 1.0.0 |

> 三个组件都通过修改 `resources/app.asar` 里的 `dist/preload.js` 注入，各自有独立标记。
> **安装顺序很重要**（见下方），卸载则反过来。

![额度电池](preview-glass.png)

## 效果一览

黑曜液态玻璃全界面（会话区纯黑 + 暗紫蓝流体，输入框彩虹边框已按新版默认关闭）：

![黑曜液态玻璃全界面](assets/obsidian-full.png)

底部输入框与流体挡位条特写（模型选择器右侧 LOW / MED / HIGH / EXTRA 四档）：

![输入框与挡位条](assets/composer-gear.png)

---


## 组件一：顶部额度电池 + 汉化（agy-cn）

- 顶栏右上角显示 **Claude（暖珊瑚）** 与 **Gemini（淡紫）** 两块小电池，**淡紫玻璃质感**（半透明渐变 + 背景模糊 + 柔光），填充比例即真实剩余额度，悬停看明细，点击立刻刷新。
- 数据来自应用自己的 `GetUserStatus` 接口：优先读 `clientModelConfigs[].quotaInfo.remainingFraction`，没有独立模型额度时回退到共享积分。每 60 秒自动刷新；启动后 4 秒 / 12 秒补刷一次，避免显示上一会话的旧快照。
- Neon / Argon / Hydrogen / Flash 额度合并后，组件会**自动隐藏重复的 Argon 电池**；以后拆分又会自动恢复。GPT 电池已按需求移除。
- 附带**界面汉化**：顶栏菜单、侧栏、输入框、设置页（通用 / 外观 / 快捷键 / 模型 / 自定义 / 浏览器 / 对话 / 反馈 / 账号）、额度提示、常用按钮。对话正文、代码、输入框内容不翻译，产品名与模型名保留英文。
- 安装时**关闭后台自动更新检查**，避免新版本覆盖补丁；菜单里的手动「检查更新」仍可用。

文件：`inject.js` / `inject.css` / `install.py` / `install.bat` / `restore.bat`。详细变更见 [CHANGELOG.md](CHANGELOG.md)。

## 组件二：流体挡位插件（gear-shifter）

- 打开反重力后自动在**模型选择器右侧**挂载 `176px × 22px` 的四档流体滑轨：`LOW` / `MED` / `HIGH` / `EXTRA`。
- WebGL2 粒子流体引擎：单向从左向右流动，Domain-Warped 流体基底 + 星芒闪烁；原生弹簧阻尼手感（Stiffness 520 / Damping 38）。
- 默认配色 **LOW 白 / MED 白 / HIGH 黑 / EXTRA 暗夜紫**；右键换色循环为 紫 / 黑 / 白 / 红 / 星云 / 星渊视界，支持恢复默认、本地持久化。
- 静默切换档位时有严格模型身份守卫，不会误点 Orchestrator 等其他模型；自动增高输入框并剥离模型按钮的档位后缀。

完整说明见 [gear-shifter/README.md](gear-shifter/README.md)，独立预览页面 [gear-shifter/preview.html](gear-shifter/preview.html)。

## 组件三：黑曜液态玻璃（obsidian-glass）

- **纯黑黑曜液态玻璃**全界面美化：磨砂模糊 `14px`、黑滤镜 `61%`、紫蓝金属流体 `14%`，顶部白高光边关闭，无调节浮窗、零干扰。
- 会话区纯黑底 + 低饱和烟熏深蓝 × 暗夜烟紫双流束；左侧栏黑滤镜重磨砂；底部输入框为纯黑液态玻璃舱，带 `1px` 视差彩虹边框（静置自动巡航，与挡位条兼容）。
- 模型选择按钮、下拉弹窗、顶栏、消息气泡、代码块与 6px 滚动条统一磨砂。
- 使用**专属注入标记**，安装 / 卸载都不会破坏已装的挡位插件或中文汉化包。

完整说明见 [obsidian-glass/README.md](obsidian-glass/README.md)。

---

## 安装

从 [Releases](../../releases) 下载需要的 zip，分别解压。建议按顺序装：

```powershell
# ① 额度电池 + 汉化：解压后双击 install.bat，或
python install.py

# ② 流体挡位：解压后
powershell -ExecutionPolicy Bypass -File .\install.ps1
# 或零依赖 Node 方式
node patch-asar.mjs install "C:\Users\glb\AppData\Local\Programs\antigravity\resources\app.asar"

# ③ 黑曜液态玻璃：解压后
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

> **① 必须在最前**：额度电池的安装器会基于官方 `app.asar` 备份重建 `preload.js`，先装另外两个再装电池会把它们的注入冲掉。
> ② 和 ③ 各有独立标记，彼此顺序不敏感，但都排在电池之后。

装完从**托盘完整退出 Antigravity**（关窗口不算）再打开。

## 卸载

按相反顺序：

```powershell
# ③ 黑曜玻璃
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
# ② 流体挡位
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
# ① 额度电池（还原官方 app.asar）
restore.bat   # 或 python install.py --restore
```

`python install.py --check` 可查看电池包版本、补丁状态和自动更新状态。

## 兼容性

- 适配 Windows 桌面版 Antigravity **v2.37.0**（2.36 / 2.35 / 2.33 / 2.25 / 2.24 也验证过）。
- 应用自动更新或重装会覆盖 `app.asar`，补丁都会失效 —— 按上面的顺序重装即可。
- 三个组件只改客户端 `app.asar`，不碰对话记录、工作区和 Google 账号数据。

## 目录

```
README.md                     本说明
inject.js / inject.css        额度电池 + 汉化的注入脚本与样式
install.py / install.bat      电池包安装器（备份 / 补丁 / 关自动更新）
restore.bat                   电池包卸载
preview-glass.png / preview.png / preview-settings.png  效果预览
CHANGELOG.md                  电池包变更日志
gear-shifter/                 流体挡位插件完整源码与安装脚本
obsidian-glass/               黑曜液态玻璃插件完整源码与安装脚本
```

MIT License.
