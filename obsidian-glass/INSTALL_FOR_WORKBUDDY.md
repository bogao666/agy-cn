# 给 WorkBuddy 的安装指南 (Antigravity 黑曜液态玻璃全界面美化插件)

本压缩包为 **独立** 的 **Antigravity 黑曜液态玻璃全界面美化插件（极简零浮窗正式版）**，与已安装的流体挡位插件、中文汉化包 100% 独立共存，互不覆盖。

## 固定预设效果（零多余按钮，安装即生效）
- 磨砂模糊：`14px` · 黑滤镜：`61%` · 暗夜烟紫 × 烟熏深蓝独立流体：`14%`
- 左侧边栏黑滤镜重磨砂毛玻璃、全界面去白高光边、底部聊天框右上角极简彩虹光开关（**默认关闭**，点击开启 `1px` 视差/顺时针彩虹边框）。

## 一键安装步骤（二选一，零外部依赖）

### 方式一：运行 PowerShell 一键安装脚本
```powershell
powershell -ExecutionPolicy Bypass -File ".\install.ps1"
```

### 方式二：直接用 Node.js 独立注入 `app.asar`
```bash
node patch-asar.mjs install "C:\Users\glb\AppData\Local\Programs\antigravity\resources\app.asar"
```

> **注意**：请先**完全退出 Antigravity 进程**（包括系统托盘），避免 `app.asar` 被占用（EBUSY），安装后再重新启动 Antigravity 即可生效。

## 独立卸载（绝不影响流体挡位插件与汉化包）
```powershell
powershell -ExecutionPolicy Bypass -File ".\uninstall.ps1"
```
