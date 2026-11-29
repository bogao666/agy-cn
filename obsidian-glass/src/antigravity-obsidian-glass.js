/**
 * Antigravity Pure Black Obsidian Liquid Glass UI Theme (反重力 · 纯黑黑曜液态玻璃全界面美化插件 · 极简零浮窗版)
 *
 * 独立美化插件，与 antigravity-gear-shifter 流体挡位插件 & 中文汉化包 100% 和平共存：
 * 1. 固定黄金默认参数（零多余浮窗与调节面板）：磨砂模糊 14px / 黑滤镜 61% / 紫蓝金属流体 14%。
 * 2. 会话背景：#000000 纯黑底谷 + 独立自主流动的低饱和烟熏深蓝 × 暗夜烟紫双流束流体（无背景视差）。
 * 3. 左侧边栏：黑滤镜重磨砂毛玻璃（blur 28px + 纯黑熏黑压暗滤镜，隐约透出底层暗流光，无白高光边）。
 * 4. 底部聊天输入框：纯黑液态玻璃舱 + 右上角极简彩虹光开关（默认关闭；开启后呈现 1px 视差 / 14s 顺时针循环彩虹边框）；模型按钮、下拉菜单、气泡、代码块与滚动条一体化黑曜玻璃。
 * 5. 严格避让流体挡位条（.ag-gear-shifter-host）与静默切档状态（html.ag-gear-stealth-switching），零冲突、零抖动。
 */

(function () {
  'use strict';

  if (window.__ANTIGRAVITY_OBSIDIAN_GLASS_LOADED__) return;
  window.__ANTIGRAVITY_OBSIDIAN_GLASS_LOADED__ = true;

  const PRISM_STORAGE_KEY = 'ag_obsidian_prism_enabled_v1';

  function loadPrismEnabled() {
    try {
      return localStorage.getItem(PRISM_STORAGE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  const PRESET = {
    enabled: true,
    blur: 14,             // 模糊：14px
    alpha: 0.61,          // 黑滤镜：61%
    ambient: 0.14,        // 紫蓝金属流体：14%
    prismComposer: false  // 输入框 1px 视差/顺时针彩虹边框（默认关闭，可通过右上角开关切换）
  };

  let config = {
    ...PRESET,
    prismComposer: loadPrismEnabled()
  };

  let prismBtnSeq = 0;

  function setAttrIfDiff(el, name, val) {
    if (el && el.getAttribute(name) !== val) {
      el.setAttribute(name, val);
    }
  }

  function injectStyles() {
    if (document.getElementById('ag-obsidian-glass-styles')) return;
    const style = document.createElement('style');
    style.id = 'ag-obsidian-glass-styles';
    style.textContent = `
      :root {
        --ag-glass-blur: 14px;
        --ag-glass-alpha: 0.61;
        --ag-glass-ambient: 0.14;
        --ag-glass-edge: rgba(255, 255, 255, 0.08);
        --ag-glass-soft: rgba(255, 255, 255, 0.055);
      }

      /* ===== Layer 0：纯黑底幕 + WebGL 淡淡液态金属彩虹流体循环 ===== */
      #ag-obsidian-backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.4s ease;
        background: #000000;
        overflow: hidden;
      }

      #ag-obsidian-fluid-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        pointer-events: none;
      }

      @keyframes ag-obsidian-fallback-drift {
        0% { transform: translate3d(-4%, -3%, 0) rotate(0deg) scale(1.12); }
        50% { transform: translate3d(4%, 3%, 0) rotate(180deg) scale(1.18); }
        100% { transform: translate3d(-4%, -3%, 0) rotate(360deg) scale(1.12); }
      }

      #ag-obsidian-backdrop.is-css-fallback::before {
        content: '';
        position: absolute;
        inset: -25%;
        background:
          radial-gradient(ellipse 46% 36% at 32% 38%, rgba(28, 76, 198, calc(0.14 * var(--ag-glass-ambient))) 0%, transparent 68%),
          radial-gradient(ellipse 44% 48% at 68% 62%, rgba(108, 34, 178, calc(0.15 * var(--ag-glass-ambient))) 0%, transparent 70%),
          radial-gradient(ellipse 40% 34% at 52% 24%, rgba(56, 38, 168, calc(0.11 * var(--ag-glass-ambient))) 0%, transparent 66%);
        filter: blur(44px);
        animation: ag-obsidian-fallback-drift 30s linear infinite;
      }

      html.ag-obsidian-glass-on #ag-obsidian-backdrop {
        opacity: 1;
      }

      html.ag-obsidian-glass-on,
      html.ag-obsidian-glass-on body {
        background-color: #000000 !important;
      }

      /* 让主应用根层位于底层液态流体（z-index: 0）之上，同时绝不干扰 Radix 固定定位浮层 */
      html.ag-obsidian-glass-on [data-ag-glass-root-layer="true"] {
        position: relative !important;
        z-index: 1 !important;
      }

      /* 让会话主区与大面积暗底布局骨架彻底透明，完整透出底层紫蓝液态金属流体 */
      html.ag-obsidian-glass-on [data-ag-glass-shell="true"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      /* 清除聊天区底部输入框上方/顶栏下方的原生黑色渐变遮罩横条（去掉大黑边） */
      html.ag-obsidian-glass-on [data-ag-glass-fade-strip="true"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
        -webkit-mask-image: none !important;
        mask-image: none !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-no-pseudo="true"]::before,
      html.ag-obsidian-glass-on [data-ag-glass-no-pseudo="true"]::after {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      /* ===== 1. 左侧边栏：黑滤镜重磨砂毛玻璃（透明度低于主聊天区，但柔和透出一点底层模糊紫蓝色彩） ===== */
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] {
        background: linear-gradient(
          180deg,
          rgba(0, 0, 0, calc(var(--ag-glass-alpha) * 0.52)) 0%,
          rgba(0, 0, 0, calc(var(--ag-glass-alpha) * 0.64)) 100%
        ) !important;
        backdrop-filter: blur(calc(var(--ag-glass-blur) + 14px)) brightness(0.88) saturate(132%) contrast(105%) !important;
        -webkit-backdrop-filter: blur(calc(var(--ag-glass-blur) + 14px)) brightness(0.88) saturate(132%) contrast(105%) !important;
        border-right: 1px solid var(--ag-glass-edge) !important;
        box-shadow: 14px 0 46px rgba(0, 0, 0, 0.72) !important;
        transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease !important;
      }

      /* 侧边栏内部子包装去实底色，避免遮挡玻璃通透度 */
      html.ag-obsidian-glass-on [data-ag-glass-sidebar-inner="true"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }

      /* 侧边栏对话条与操作项：低反光纯黑磨砂胶囊 */
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] a,
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] button:not(.ag-glass-ctrl-btn),
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="listitem"],
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="treeitem"],
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="option"] {
        border-radius: 9px !important;
        transition: background 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] a:hover,
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] button:not(.ag-glass-ctrl-btn):hover,
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="listitem"]:hover,
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="treeitem"]:hover,
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [role="option"]:hover {
        background: rgba(255, 255, 255, 0.055) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.40) !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [aria-selected="true"],
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [aria-current="page"],
      html.ag-obsidian-glass-on [data-ag-glass-sidebar="true"] [data-active="true"] {
        background: rgba(255, 255, 255, 0.085) !important;
        box-shadow:
          inset 0 0 0 1px rgba(255, 255, 255, 0.06),
          0 4px 14px rgba(0, 0, 0, 0.50) !important;
      }

      /* ===== 2. 顶部栏：极简纯黑磨砂条 ===== */
      html.ag-obsidian-glass-on [data-ag-glass-topbar="true"] {
        background: linear-gradient(
          180deg,
          rgba(8, 8, 8, calc(var(--ag-glass-alpha) - 0.04)) 0%,
          rgba(2, 2, 2, calc(var(--ag-glass-alpha) + 0.06)) 100%
        ) !important;
        backdrop-filter: blur(var(--ag-glass-blur)) contrast(104%) !important;
        -webkit-backdrop-filter: blur(var(--ag-glass-blur)) contrast(104%) !important;
        border-bottom: 1px solid var(--ag-glass-soft) !important;
        box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.65) !important;
      }

      /* ===== 3. 底部聊天输入框：纯黑液态玻璃舱 + 1px 视差/顺时针彩虹边框（不改动布局高度，100% 兼容流体挡位条） ===== */
      html.ag-obsidian-glass-on [data-ag-glass-rel="true"] {
        position: relative !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-composer="true"] {
        background: linear-gradient(
          180deg,
          rgba(14, 14, 14, calc(var(--ag-glass-alpha) + 0.04)) 0%,
          rgba(3, 3, 3, calc(var(--ag-glass-alpha) + 0.20)) 100%
        ) !important;
        backdrop-filter: blur(calc(var(--ag-glass-blur) + 4px)) contrast(108%) !important;
        -webkit-backdrop-filter: blur(calc(var(--ag-glass-blur) + 4px)) contrast(108%) !important;
        border: 0 !important;
        border-radius: 18px !important;
        box-shadow:
          inset 0 0 0 1px rgba(255, 255, 255, 0.065),
          0 18px 48px rgba(0, 0, 0, 0.86),
          0 2px 12px rgba(0, 0, 0, 0.65) !important;
        transition: box-shadow 0.22s ease, background 0.22s ease !important;
      }

      /* 视差彩虹光 Layer A：1px 极细刀锋棱镜色散外框（inset:0 永不被 overflow:hidden 裁切） */
      html.ag-obsidian-glass-on:not(.ag-obsidian-no-prism) [data-ag-glass-composer="true"]::before {
        content: '' !important;
        position: absolute !important;
        inset: 0 !important;
        border-radius: inherit !important;
        padding: 1px !important;
        pointer-events: none !important;
        z-index: 4 !important;
        background:
          radial-gradient(
            180px 92px at var(--ag-prism-x, 50%) var(--ag-prism-y, 0%),
            rgba(255, 255, 255, 0.94) 0%,
            rgba(165, 243, 252, 0.62) 26%,
            rgba(196, 181, 253, 0.28) 52%,
            transparent 76%
          ),
          conic-gradient(
            from var(--ag-prism-angle, 0deg) at var(--ag-prism-cx, 50%) var(--ag-prism-cy, 50%),
            rgba(255, 255, 255, 0.90) 0deg,
            rgba(103, 232, 249, 0.92) 22deg,
            rgba(96, 165, 250, 0.86) 50deg,
            rgba(168, 85, 247, 0.84) 82deg,
            rgba(244, 114, 182, 0.86) 114deg,
            rgba(251, 191, 36, 0.78) 146deg,
            rgba(52, 211, 153, 0.74) 178deg,
            rgba(255, 255, 255, 0.08) 216deg,
            rgba(255, 255, 255, 0.03) 310deg,
            rgba(125, 211, 252, 0.62) 340deg,
            rgba(255, 255, 255, 0.90) 360deg
          ),
          radial-gradient(
            165px 86px at var(--ag-prism-opp-x, 50%) var(--ag-prism-opp-y, 100%),
            rgba(244, 114, 182, 0.44) 0%,
            rgba(129, 140, 248, 0.30) 38%,
            rgba(56, 189, 248, 0.16) 64%,
            transparent 82%
          ) !important;
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0) !important;
        -webkit-mask-composite: xor !important;
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0) !important;
        mask-composite: exclude !important;
        opacity: var(--ag-prism-boost, 0.86) !important;
        transition: opacity 0.25s ease !important;
      }

      /* 视差彩虹光 Layer B：极克制内沿微光色散（不增粗线条，仅保留极细微玻璃厚感） */
      html.ag-obsidian-glass-on:not(.ag-obsidian-no-prism) [data-ag-glass-composer="true"]::after {
        content: '' !important;
        position: absolute !important;
        inset: 0 !important;
        border-radius: inherit !important;
        pointer-events: none !important;
        z-index: 0 !important;
        background:
          radial-gradient(
            190px 48px at var(--ag-prism-x2, 50%) var(--ag-prism-y2, 4%),
            rgba(103, 232, 249, 0.075) 0%,
            rgba(168, 85, 247, 0.05) 34%,
            rgba(244, 114, 182, 0.025) 58%,
            transparent 78%
          ),
          radial-gradient(
            150px 40px at var(--ag-prism-opp-x, 50%) var(--ag-prism-opp-y, 100%),
            rgba(251, 191, 36, 0.045) 0%,
            rgba(52, 211, 153, 0.025) 45%,
            transparent 76%
          ) !important;
        opacity: calc(var(--ag-prism-boost, 0.86) * 0.85) !important;
        transition: opacity 0.25s ease !important;
      }

      html.ag-obsidian-glass-on.ag-obsidian-no-prism [data-ag-glass-composer="true"] {
        box-shadow:
          inset 0 0 0 1px rgba(255, 255, 255, 0.085),
          0 18px 48px rgba(0, 0, 0, 0.86),
          0 2px 12px rgba(0, 0, 0, 0.65) !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-composer="true"]:focus-within {
        box-shadow:
          inset 0 0 0 1px rgba(255, 255, 255, 0.115),
          0 20px 56px rgba(0, 0, 0, 0.92) !important;
      }

      html.ag-obsidian-glass-on:not(.ag-obsidian-no-prism) [data-ag-glass-composer="true"]:focus-within::before {
        opacity: 1 !important;
      }

      /* 输入框右上角极简彩虹光开关（默认关闭，仅一个轻巧图标，无任何额外面板） */
      .ag-prism-toggle-btn {
        position: absolute !important;
        top: 9px !important;
        right: 10px !important;
        z-index: 6 !important;
        width: 22px !important;
        height: 22px !important;
        padding: 0 !important;
        margin: 0 !important;
        border-radius: 7px !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        background: rgba(255, 255, 255, 0.035) !important;
        color: rgba(255, 255, 255, 0.44) !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        cursor: pointer !important;
        outline: none !important;
        box-shadow: none !important;
        backdrop-filter: blur(8px) !important;
        -webkit-backdrop-filter: blur(8px) !important;
        transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease, box-shadow 0.22s ease, transform 0.15s ease !important;
        user-select: none !important;
      }

      .ag-prism-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.085) !important;
        border-color: rgba(255, 255, 255, 0.18) !important;
        color: rgba(255, 255, 255, 0.88) !important;
      }

      .ag-prism-toggle-btn:active {
        transform: scale(0.92) !important;
      }

      .ag-prism-toggle-btn svg {
        width: 12px !important;
        height: 12px !important;
        display: block !important;
        pointer-events: none !important;
      }

      .ag-prism-toggle-btn .ag-prism-ico-on {
        display: none !important;
      }

      .ag-prism-toggle-btn .ag-prism-ico-off {
        display: block !important;
      }

      .ag-prism-toggle-btn.is-on {
        background: rgba(16, 14, 24, 0.72) !important;
        border-color: rgba(165, 243, 252, 0.36) !important;
        box-shadow:
          0 0 10px rgba(139, 92, 246, 0.26),
          inset 0 0 6px rgba(103, 232, 249, 0.16) !important;
      }

      .ag-prism-toggle-btn.is-on:hover {
        border-color: rgba(196, 181, 253, 0.56) !important;
        box-shadow:
          0 0 14px rgba(139, 92, 246, 0.38),
          inset 0 0 8px rgba(103, 232, 249, 0.24) !important;
      }

      .ag-prism-toggle-btn.is-on .ag-prism-ico-on {
        display: block !important;
      }

      .ag-prism-toggle-btn.is-on .ag-prism-ico-off {
        display: none !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-composer-inner="true"] {
        background: transparent !important;
        background-color: transparent !important;
      }

      /* ===== 4. 模型选择按钮：低反光纯黑磨砂胶囊（无顶部白高光边） ===== */
      html.ag-obsidian-glass-on [data-ag-glass-model-btn="true"] {
        background: rgba(255, 255, 255, 0.045) !important;
        border: 1px solid var(--ag-glass-edge) !important;
        border-radius: 9px !important;
        padding-left: 9px !important;
        padding-right: 9px !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.50) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-model-btn="true"]:hover {
        background: rgba(255, 255, 255, 0.085) !important;
        border-color: rgba(255, 255, 255, 0.14) !important;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.62) !important;
      }

      /* ===== 5. 模型选择下拉弹窗 / 级联子菜单 / 各类浮层：深度纯黑磨砂玻璃 ===== */
      /* 绝不触碰 opacity / pointer-events，确保与流体挡位条的 ag-gear-stealth-switching 100% 兼容！ */
      html.ag-obsidian-glass-on [role="menu"]:not(.ag-gear-ctx-menu),
      html.ag-obsidian-glass-on [role="listbox"],
      html.ag-obsidian-glass-on [data-ag-glass-popup="true"] {
        background: linear-gradient(
          180deg,
          rgba(14, 14, 14, calc(var(--ag-glass-alpha) + 0.16)) 0%,
          rgba(3, 3, 3, calc(var(--ag-glass-alpha) + 0.26)) 100%
        ) !important;
        backdrop-filter: blur(calc(var(--ag-glass-blur) + 6px)) contrast(108%) !important;
        -webkit-backdrop-filter: blur(calc(var(--ag-glass-blur) + 6px)) contrast(108%) !important;
        border: 1px solid var(--ag-glass-edge) !important;
        border-radius: 14px !important;
        box-shadow:
          0 24px 64px rgba(0, 0, 0, 0.88),
          0 4px 18px rgba(0, 0, 0, 0.68) !important;
      }

      html.ag-obsidian-glass-on [role="menu"] [role="menuitem"],
      html.ag-obsidian-glass-on [role="menu"] [role="menuitemradio"],
      html.ag-obsidian-glass-on [role="listbox"] [role="option"],
      html.ag-obsidian-glass-on [data-ag-glass-popup="true"] button,
      html.ag-obsidian-glass-on [data-ag-glass-popup="true"] [role="menuitem"] {
        border-radius: 8px !important;
        transition: background 0.14s ease, box-shadow 0.14s ease !important;
      }

      html.ag-obsidian-glass-on [role="menu"] [role="menuitem"]:hover,
      html.ag-obsidian-glass-on [role="menu"] [role="menuitem"][data-highlighted],
      html.ag-obsidian-glass-on [role="menu"] [role="menuitemradio"]:hover,
      html.ag-obsidian-glass-on [role="listbox"] [role="option"]:hover,
      html.ag-obsidian-glass-on [data-ag-glass-popup="true"] button:hover {
        background: rgba(255, 255, 255, 0.075) !important;
      }

      /* ===== 6. 聊天区代码块与气泡卡片：轻盈纯黑磨砂卡片（无顶部白高光边） ===== */
      html.ag-obsidian-glass-on pre {
        background: linear-gradient(
          180deg,
          rgba(12, 12, 12, calc(var(--ag-glass-alpha) + 0.08)) 0%,
          rgba(4, 4, 4, calc(var(--ag-glass-alpha) + 0.18)) 100%
        ) !important;
        backdrop-filter: blur(14px) !important;
        -webkit-backdrop-filter: blur(14px) !important;
        border: 1px solid var(--ag-glass-soft) !important;
        border-radius: 12px !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.65) !important;
      }

      html.ag-obsidian-glass-on [data-ag-glass-bubble="true"] {
        background: linear-gradient(
          180deg,
          rgba(16, 16, 16, calc(var(--ag-glass-alpha) - 0.02)) 0%,
          rgba(6, 6, 6, calc(var(--ag-glass-alpha) + 0.10)) 100%
        ) !important;
        backdrop-filter: blur(16px) contrast(105%) !important;
        -webkit-backdrop-filter: blur(16px) contrast(105%) !important;
        border: 1px solid var(--ag-glass-soft) !important;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.58) !important;
      }

      /* ===== 7. 极细纯黑玻璃滚动条 ===== */
      html.ag-obsidian-glass-on ::-webkit-scrollbar {
        width: 6px !important;
        height: 6px !important;
      }
      html.ag-obsidian-glass-on ::-webkit-scrollbar-track {
        background: transparent !important;
      }
      html.ag-obsidian-glass-on ::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.14) !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255, 255, 255, 0.06) !important;
      }
      html.ag-obsidian-glass-on ::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.28) !important;
      }
    `;
    document.head.appendChild(style);
  }

  let liquidMetalController = null;

  function ensureBackdrop() {
    let el = document.getElementById('ag-obsidian-backdrop');
    if (!el && document.body) {
      liquidMetalController = null;
      el = document.createElement('div');
      el.id = 'ag-obsidian-backdrop';
      el.setAttribute('aria-hidden', 'true');
      const canvas = document.createElement('canvas');
      canvas.id = 'ag-obsidian-fluid-canvas';
      el.appendChild(canvas);
      document.body.insertBefore(el, document.body.firstChild);
    }
    if (el && !liquidMetalController) {
      const canvas = el.querySelector('#ag-obsidian-fluid-canvas');
      if (canvas) {
        liquidMetalController = initLiquidMetalFluid(el, canvas);
      }
    }
  }

  function initLiquidMetalFluid(host, canvas) {
    const gl =
      canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });

    if (!gl) {
      host.classList.add('is-css-fallback');
      return { active: false };
    }

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSrc = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_res;
      uniform float u_time;
      uniform float u_intensity;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // C2 五次插值平滑噪声（丝滑无棱角）
      float smoothNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // 仅 2 层极柔和低频平滑噪声：无碎点、无直线条纹
      float softFbm(vec2 p) {
        float v = 0.68 * smoothNoise(p);
        v += 0.32 * smoothNoise(mat2(0.80, -0.60, 0.60, 0.80) * p * 1.65 + vec2(3.7, 1.9));
        return v;
      }

      // 有机旋涡流体扭曲场：柔和卷曲流动，形成丝绸般平滑的流体过渡
      vec2 curlFluid(vec2 p, float t) {
        float n1 = softFbm(p * 0.85 + vec2(t * 0.13, -t * 0.09));
        float n2 = softFbm(p * 0.85 + vec2(-t * 0.10, t * 0.12) + vec2(5.3, 2.9));
        vec2 q = p + vec2(n1 - 0.5, n2 - 0.5) * 1.05;
        float ang = softFbm(q * 0.95 - vec2(t * 0.11, t * 0.08)) * 6.2831853;
        return q + vec2(cos(ang), sin(ang)) * 0.36;
      }

      // 120° 均衡三态势流体场：保证任意时刻 黑曜暗谷 / 烟熏深蓝 / 暗夜烟紫 三者自然衔接、均衡分布
      vec4 sampleBalancedFluid(vec2 p, float t) {
        vec2 wp = curlFluid(p, t);

        // 三个成 120° 互锁缓慢旋转的柔和势场（绝不同时挤向一侧导致大片死黑或大片亮紫）
        float a0 = t * 0.18;
        float a1 = a0 + 2.0943951;
        float a2 = a0 + 4.1887902;

        float fDark = dot(wp, vec2(cos(a0), sin(a0))) * 0.72 + (softFbm(wp * 0.92 + vec2(t * 0.12, 1.4)) - 0.5) * 1.55;
        float fBlue = dot(wp, vec2(cos(a1), sin(a1))) * 0.72 + (softFbm(wp * 0.92 + vec2(-t * 0.11, 5.8)) - 0.5) * 1.55;
        float fPurp = dot(wp, vec2(cos(a2), sin(a2))) * 0.72 + (softFbm(wp * 0.92 + vec2(3.2, -t * 0.12)) - 0.5) * 1.55;

        // 温柔温度系数 Softmax（1.85）：让三种色调像丝绒水墨一样极顺滑地无缝衔接过渡！
        float eD = exp(fDark * 1.85 + 0.12); // 深黑曜略占约 38% 沉稳打底
        float eB = exp(fBlue * 1.85);
        float eP = exp(fPurp * 1.85);
        float invSum = 1.0 / (eD + eB + eP);

        float wD = eD * invSum;
        float wB = eB * invSum;
        float wP = eP * invSum;
        float height = wB * 0.48 + wP * 0.52 + (fBlue - fDark) * 0.12;
        return vec4(wD, wB, wP, height);
      }

      void main() {
        if (u_intensity <= 0.002) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
          return;
        }

        vec2 centered = v_uv - 0.5;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = vec2(centered.x * aspect, centered.y) * 1.12;
        float t = u_time;

        vec4 f0 = sampleBalancedFluid(p, t);
        float eps = 0.036;
        float hx = sampleBalancedFluid(p + vec2(eps, 0.0), t).w;
        float hy = sampleBalancedFluid(p + vec2(0.0, eps), t).w;
        vec3 N = normalize(vec3((f0.w - hx) / eps * 0.72, (f0.w - hy) / eps * 0.72, 1.0));
        vec3 V = vec3(0.0, 0.0, 1.0);

        float wDark = f0.x;
        float wBlue = f0.y;
        float wPurp = f0.z;
        float blendBP = smoothstep(0.03, 0.25, wBlue * wPurp);

        // 极致顺滑低饱和四色调色板（黑曜深谷 ⇄ 烟熏深蓝 ⇄ 雾靛衔接 ⇄ 暗夜烟紫）
        vec3 colObsidian = vec3(0.014, 0.015, 0.022); // 深邃黑曜（有质感，不死黑断层）
        vec3 colBlue     = vec3(0.042, 0.088, 0.175); // 低饱和烟熏深蓝
        vec3 colPurple   = vec3(0.115, 0.046, 0.168); // 低饱和暗夜烟紫
        vec3 colIndigo   = vec3(0.072, 0.064, 0.180); // 蓝紫交界丝滑雾靛

        vec3 baseCol = colObsidian * wDark + colBlue * wBlue + colPurple * wPurp;
        baseCol = mix(baseCol, colIndigo, blendBP * 0.42);

        // 极柔和液态丝绸流动折光（只做细微立体光泽，绝不发亮刺眼）
        vec3 L1 = normalize(vec3(cos(t * 0.17) * 0.70, sin(t * 0.14) * 0.58, 0.76));
        float silk = pow(max(dot(N, normalize(L1 + V)), 0.0), 8.0);
        float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 1.45);
        vec3 sheenTint = mix(colBlue, colPurple, wPurp / max(wBlue + wPurp, 0.001));
        vec3 liquidSheen = mix(sheenTint, vec3(0.24, 0.26, 0.34), 0.36) * (silk * 0.14 + fresnel * 0.16) * (1.0 - wDark * 0.65);

        // 极轻均衡边缘压暗，不产生四周黑框
        vec2 vigVec = vec2(centered.x * 0.48, centered.y * 0.68);
        float vig = 1.0 - 0.16 * dot(vigVec, vigVec);

        // 适配默认 14% 强度：整体稳定落在沉稳优雅的 RGB 4~42 区间，绝无大片死黑或鲜艳色块
        float gain = clamp(u_intensity * 6.2, 0.0, 1.35);
        vec3 col = (baseCol + liquidSheen) * max(vig, 0.78) * gain;
        col = min(col, vec3(0.135, 0.115, 0.185));

        // 1/255 微抖动彻底消除暗部渐变色带
        float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        col = max(col + dither, 0.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      host.classList.add('is-css-fallback');
      return { active: false };
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      host.classList.add('is-css-fallback');
      return { active: false };
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'a_pos');
    const locRes = gl.getUniformLocation(prog, 'u_res');
    const locTime = gl.getUniformLocation(prog, 'u_time');
    const locIntensity = gl.getUniformLocation(prog, 'u_intensity');

    let lastW = 0;
    let lastH = 0;
    function syncSize() {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      // 低频柔和流体采用 384x240 平滑采样 + GPU 双线性放大（视觉与 560x360 完全无差别，片元开销减半）
      const scale = Math.min(0.30, 384 / Math.max(vw, 1), 240 / Math.max(vh, 1));
      const cw = Math.max(144, Math.round(vw * scale));
      const ch = Math.max(90, Math.round(vh * scale));
      if (cw !== lastW || ch !== lastH) {
        canvas.width = cw;
        canvas.height = ch;
        lastW = cw;
        lastH = ch;
        gl.viewport(0, 0, cw, ch);
      }
    }

    syncSize();

    // 绑定固定顶点属性，无需每帧重复绑定
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const startTime = performance.now();
    let clearedBlack = false;
    let frameTimer = 0;
    let rafId = 0;
    let isFocused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
    let alive = true;

    function cancelPending() {
      if (frameTimer) {
        clearTimeout(frameTimer);
        frameTimer = 0;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function cleanup() {
      if (!alive) return;
      alive = false;
      cancelPending();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVisChange);
    }

    function scheduleNext(immediate) {
      if (!alive || !canvas.isConnected) {
        cleanup();
        return;
      }
      cancelPending();
      if (document.hidden || !config.enabled) return;
      // 高刷屏无损限帧：前台 24fps（41ms），失焦 6fps（166ms），彻底避免 240/255Hz 满帧重算多层 backdrop-filter
      const delayMs = immediate ? 0 : isFocused ? 41 : 166;
      if (delayMs === 0) {
        rafId = requestAnimationFrame(render);
      } else {
        frameTimer = setTimeout(() => {
          frameTimer = 0;
          if (!alive || document.hidden || !config.enabled) return;
          rafId = requestAnimationFrame(render);
        }, delayMs);
      }
    }

    function render(now) {
      rafId = 0;
      if (!alive || !canvas.isConnected) {
        cleanup();
        return;
      }
      if (document.hidden || !config.enabled) return;

      const intensity = Number(config.ambient) || 0;
      if (intensity <= 0.004) {
        if (!clearedBlack) {
          gl.clearColor(0, 0, 0, 1);
          gl.clear(gl.COLOR_BUFFER_BIT);
          clearedBlack = true;
        }
        return;
      }

      clearedBlack = false;
      gl.useProgram(prog);
      gl.uniform2f(locRes, lastW, lastH);
      gl.uniform1f(locTime, (now - startTime) * 0.001);
      gl.uniform1f(locIntensity, intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      scheduleNext(false);
    }

    function onResize() {
      if (!alive || !canvas.isConnected) return cleanup();
      syncSize();
      scheduleNext(true);
    }

    function onFocus() {
      isFocused = true;
      scheduleNext(true);
    }

    function onBlur() {
      isFocused = false;
    }

    function onVisChange() {
      if (!document.hidden && config.enabled) {
        scheduleNext(true);
      } else {
        cancelPending();
      }
    }

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('focus', onFocus, { passive: true });
    window.addEventListener('blur', onBlur, { passive: true });
    document.addEventListener('visibilitychange', onVisChange, { passive: true });

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      cleanup();
      host.classList.add('is-css-fallback');
    });

    scheduleNext(true);
    return { active: true, wake: () => scheduleNext(true) };
  }

  function syncPrismToggleButtons() {
    const isOn = !!config.prismComposer;
    const btns = document.querySelectorAll('.ag-prism-toggle-btn');
    for (const btn of btns) {
      btn.classList.toggle('is-on', isOn);
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      const label = isOn ? '关闭输入框彩虹光' : '开启输入框彩虹光';
      btn.setAttribute('title', label);
      btn.setAttribute('aria-label', label);
    }
  }

  let wakePrismLoop = () => {};

  function setPrismEnabled(next) {
    config.prismComposer = !!next;
    try {
      localStorage.setItem(PRISM_STORAGE_KEY, config.prismComposer ? '1' : '0');
    } catch (_) {}
    applyConfigToDOM();
    syncPrismToggleButtons();
    if (config.prismComposer) {
      wakePrismLoop();
    }
  }

  function ensurePrismToggleButton(composer) {
    if (!composer || composer.querySelector(':scope > .ag-prism-toggle-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ag-prism-toggle-btn';
    const gradId = `ag-prism-grad-${++prismBtnSeq}`;
    btn.innerHTML = `
      <svg class="ag-prism-ico-off" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 1.75L9.85 6.15L14.25 8L9.85 9.85L8 14.25L6.15 9.85L1.75 8L6.15 6.15L8 1.75Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
      </svg>
      <svg class="ag-prism-ico-on" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="1.5" y1="1.5" x2="14.5" y2="14.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#67e8f9"/>
            <stop offset="38%" stop-color="#a78bfa"/>
            <stop offset="72%" stop-color="#f472b6"/>
            <stop offset="100%" stop-color="#fbbf24"/>
          </linearGradient>
        </defs>
        <path d="M8 1.5L9.95 6.05L14.5 8L9.95 9.95L8 14.5L6.05 9.95L1.5 8L6.05 6.05L8 1.5Z" fill="url(#${gradId})" fill-opacity="0.22" stroke="url(#${gradId})" stroke-width="1.35" stroke-linejoin="round"/>
      </svg>
    `;
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setPrismEnabled(!config.prismComposer);
    });
    composer.appendChild(btn);
    syncPrismToggleButtons();
  }

  function applyConfigToDOM() {
    const root = document.documentElement;
    root.classList.toggle('ag-obsidian-glass-on', !!config.enabled);
    root.classList.toggle('ag-obsidian-no-prism', !config.prismComposer);
    root.style.setProperty('--ag-glass-blur', `${config.blur}px`);
    root.style.setProperty('--ag-glass-alpha', String(config.alpha));
    root.style.setProperty('--ag-glass-ambient', String(config.ambient));
  }

  // 通用 CSS Color 4 解析器：兼容 rgb/rgba/oklch/oklab/color(srgb)/color-mix/hsl 等所有现代色值
  const colorParseCache = new Map();
  let colorParseCtx = null;

  function parseCssColor(cssColor) {
    if (!cssColor || cssColor === 'transparent' || cssColor === 'none') {
      return { r: 0, g: 0, b: 0, a: 0 };
    }
    const cached = colorParseCache.get(cssColor);
    if (cached) return cached;

    const m = cssColor.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
    if (m) {
      let a = 1;
      if (m[4] !== undefined) {
        a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      }
      const res = { r: parseFloat(m[1]), g: parseFloat(m[2]), b: parseFloat(m[3]), a };
      colorParseCache.set(cssColor, res);
      return res;
    }

    try {
      if (!colorParseCtx) {
        const c = document.createElement('canvas');
        c.width = 1;
        c.height = 1;
        colorParseCtx = c.getContext('2d', { willReadFrequently: true });
      }
      if (colorParseCtx) {
        colorParseCtx.clearRect(0, 0, 1, 1);
        colorParseCtx.fillStyle = 'rgba(0,0,0,0)';
        colorParseCtx.fillStyle = cssColor;
        colorParseCtx.fillRect(0, 0, 1, 1);
        const d = colorParseCtx.getImageData(0, 0, 1, 1).data;
        const res = { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
        colorParseCache.set(cssColor, res);
        return res;
      }
    } catch (_) {}

    const fallback = { r: 0, g: 0, b: 0, a: 0 };
    colorParseCache.set(cssColor, fallback);
    return fallback;
  }

  function isOpaqueDarkSurface(el) {
    if (!el || el.nodeType !== 1) return false;
    const bg = window.getComputedStyle(el).backgroundColor;
    const c = parseCssColor(bg);
    // 仅识别深色背景面（绝不破坏浅色高亮按钮、白色发送圆按钮或彩色状态徽章）
    return c.a > 0.25 && c.r < 68 && c.g < 72 && c.b < 88;
  }

  function hasDarkGradientVeil(el) {
    if (!el || el.nodeType !== 1) return false;
    const bgImg = window.getComputedStyle(el).backgroundImage;
    return !!(bgImg && bgImg !== 'none' && /gradient\(/i.test(bgImg));
  }

  function tagObsidianGlassSurfaces() {
    if (!config.enabled) return;

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    // 0. 将 body 下的主应用根层提到 z-index: 1（位于底层紫蓝流体 z-index: 0 之上）
    if (document.body) {
      for (const child of document.body.children) {
        if (
          child.id === 'ag-obsidian-backdrop' ||
          child.tagName === 'SCRIPT' ||
          child.tagName === 'STYLE' ||
          child.tagName === 'LINK'
        ) {
          continue;
        }
        const cs = window.getComputedStyle(child);
        const rect = child.getBoundingClientRect();
        if (rect.width >= vw * 0.65 && rect.height >= vh * 0.65) {
          if (cs.position === 'static') {
            setAttrIfDiff(child, 'data-ag-glass-root-layer', 'true');
          }
          if (isOpaqueDarkSurface(child) || hasDarkGradientVeil(child)) {
            setAttrIfDiff(child, 'data-ag-glass-shell', 'true');
          }
        }
      }
    }

    // 1. 先识别底部聊天输入框（优先复用流体挡位条已标记的 data-ag-expanded-composer，未装档位条也能独立识别！）
    const composers = [];
    const editors = document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]');
    for (const editor of editors) {
      if (editor.closest('[role="dialog"]')) continue;
      let composer = editor.closest('[data-ag-expanded-composer="true"]');
      if (!composer) {
        let cur = editor.parentElement;
        for (let depth = 0; depth < 8 && cur && cur !== document.body; depth++) {
          const cs = window.getComputedStyle(cur);
          const br = parseFloat(cs.borderRadius) || 0;
          const hasBorderOrBg = br >= 10 && (isOpaqueDarkSurface(cur) || parseFloat(cs.borderTopWidth) > 0);
          const rect = cur.getBoundingClientRect();
          if (hasBorderOrBg && rect.width >= 260 && rect.width <= vw * 0.96 && rect.height >= 64 && rect.height <= 420) {
            composer = cur;
            break;
          }
          cur = cur.parentElement;
        }
      }
      if (composer) {
        composers.push(composer);
        setAttrIfDiff(composer, 'data-ag-glass-composer', 'true');
        if (window.getComputedStyle(composer).position === 'static') {
          setAttrIfDiff(composer, 'data-ag-glass-rel', 'true');
        }
        ensurePrismToggleButton(composer);
        // 清理输入框内部挡住玻璃的深色内层包装（避开按钮与流体挡位条）
        let p = editor.parentElement;
        while (p && p !== composer) {
          if (isOpaqueDarkSurface(p) && !p.closest('.ag-gear-shifter-host')) {
            setAttrIfDiff(p, 'data-ag-glass-composer-inner', 'true');
          }
          p = p.parentElement;
        }
      }
    }

    // 2. 识别左侧边栏（语义标签 + 左侧停靠几何双重识别，全面清除内部所有布局容器实底色确保透出模糊彩光）
    function clearSidebarOpaqueWrappers(sidebarEl) {
      if (!sidebarEl) return;
      const sbRect = sidebarEl.getBoundingClientRect();
      const innerNodes = sidebarEl.querySelectorAll('div, section, ul, nav, aside, header, footer');
      for (const sub of innerNodes) {
        if (
          sub.matches(
            'a, button, input, textarea, svg, img, [role="listitem"], [role="treeitem"], [role="option"], [aria-selected="true"], [aria-current="page"], [data-active="true"]'
          ) ||
          sub.closest('a, button, [aria-selected="true"], [aria-current="page"], [data-active="true"]')
        ) {
          continue;
        }
        const r = sub.getBoundingClientRect();
        // 避开小胶囊/小图标徽章，只透明化侧边栏内部较宽或较高的布局包装与底部渐变遮罩
        if (r.width < sbRect.width * 0.55 && r.height < 64) continue;
        if (isOpaqueDarkSurface(sub) || hasDarkGradientVeil(sub)) {
          setAttrIfDiff(sub, 'data-ag-glass-sidebar-inner', 'true');
        }
      }
    }

    function checkAndClearPseudoFade(el) {
      if (!el || el.matches('[data-ag-glass-composer="true"], [data-ag-glass-sidebar="true"], [data-ag-glass-topbar="true"]')) {
        return;
      }
      for (const pseudo of ['::before', '::after']) {
        const pcs = window.getComputedStyle(el, pseudo);
        if (!pcs || !pcs.content || pcs.content === 'none' || pcs.content === 'normal') continue;
        const hasGrad = pcs.backgroundImage && pcs.backgroundImage !== 'none' && /gradient\(/i.test(pcs.backgroundImage);
        const bgC = parseCssColor(pcs.backgroundColor);
        const hasDarkBg = bgC.a > 0.2 && bgC.r < 68 && bgC.g < 72 && bgC.b < 88;
        if (hasGrad || hasDarkBg) {
          setAttrIfDiff(el, 'data-ag-glass-no-pseudo', 'true');
          break;
        }
      }
    }

    function clearAncestorsToBody(el) {
      let anc = el && el.parentElement;
      while (anc && anc !== document.body) {
        if (
          !anc.matches(
            '[data-ag-glass-sidebar="true"], [data-ag-glass-topbar="true"], [data-ag-glass-composer="true"], [role="dialog"], [role="menu"]'
          )
        ) {
          if (isOpaqueDarkSurface(anc) || hasDarkGradientVeil(anc)) {
            setAttrIfDiff(anc, 'data-ag-glass-shell', 'true');
          }
          checkAndClearPseudoFade(anc);
        }
        anc = anc.parentElement;
      }
    }

    let sidebarFound = false;
    const semanticSidebars = document.querySelectorAll(
      'aside, nav, [role="navigation"], [data-testid*="sidebar" i], [class*="sidebar" i]'
    );
    for (const el of semanticSidebars) {
      if (el.closest('.ag-gear-shifter-host, [role="menu"], [role="dialog"], [data-ag-glass-sidebar="true"]')) continue;
      if (el.querySelector('[data-ag-glass-composer="true"], textarea, [contenteditable="true"]')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.left <= 24 && rect.width >= 140 && rect.width <= 480 && rect.height >= vh * 0.50) {
        setAttrIfDiff(el, 'data-ag-glass-sidebar', 'true');
        sidebarFound = true;
        clearSidebarOpaqueWrappers(el);
        clearAncestorsToBody(el);
      }
    }

    if (!sidebarFound) {
      const candidates = document.querySelectorAll('div, section');
      for (const el of candidates) {
        if (el.closest('.ag-gear-shifter-host, [role="menu"], [role="dialog"], [data-ag-glass-sidebar="true"]')) continue;
        if (el.querySelector('[data-ag-glass-composer="true"], textarea, [contenteditable="true"]')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.left <= 20 && rect.width >= 140 && rect.width <= 460 && rect.height >= vh * 0.55) {
          if (el.querySelector('a, button, [role="listitem"], [role="treeitem"]')) {
            setAttrIfDiff(el, 'data-ag-glass-sidebar', 'true');
            clearSidebarOpaqueWrappers(el);
            clearAncestorsToBody(el);
            break;
          }
        }
      }
    }

    // 3. 识别顶部栏（兼容 header 与全 div 顶栏：贴顶、高 30~64px、宽 >= 40% 视口）
    const topbarNodes = document.querySelectorAll('header, [role="banner"], [data-testid*="header" i], [data-testid*="topbar" i], div');
    for (const h of topbarNodes) {
      if (
        h.closest(
          '[role="dialog"], [role="menu"], [data-ag-glass-sidebar="true"], [data-ag-glass-composer="true"], [data-ag-glass-topbar="true"], .ag-gear-shifter-host'
        )
      ) {
        continue;
      }
      const rect = h.getBoundingClientRect();
      if (rect.top <= 10 && rect.height >= 30 && rect.height <= 64 && rect.width >= vw * 0.40) {
        if (h.querySelector('[data-ag-glass-composer="true"], textarea, [contenteditable="true"]')) continue;
        if (isOpaqueDarkSurface(h) || h.matches('header, [role="banner"]')) {
          setAttrIfDiff(h, 'data-ag-glass-topbar', 'true');
          clearAncestorsToBody(h);
        }
      }
    }

    // 4. 全层级透底扫描：沿输入框一路向上直达 body + 扫描所有大面积暗底布局/滚动容器 + 清除底部/顶部黑渐变遮罩横条
    const composerRects = [];
    for (const composer of composers) {
      clearAncestorsToBody(composer);
      composerRects.push(composer.getBoundingClientRect());
    }

    const layoutNodes = document.querySelectorAll('#root, #app, main, section, div');
    for (const el of layoutNodes) {
      if (
        el.id === 'ag-obsidian-backdrop' ||
        el.matches(
          '[data-ag-glass-sidebar="true"], [data-ag-glass-topbar="true"], [data-ag-glass-composer="true"], [data-ag-glass-popup="true"], [data-ag-glass-bubble="true"], [role="dialog"], [role="menu"], [role="listbox"]'
        ) ||
        el.closest(
          '.ag-gear-shifter-host, .ag-gear-ctx-menu, [data-ag-glass-sidebar="true"], [data-ag-glass-composer="true"], [data-ag-glass-topbar="true"], [data-ag-glass-popup="true"], [role="dialog"], [role="menu"], [role="listbox"], pre'
        )
      ) {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width < vw * 0.28 || rect.height < 6) continue;

      // 4a. 大面积主容器或会话滚动区域（宽 >= 32% 且 高 >= 30% 视口）
      if (rect.width >= vw * 0.32 && rect.height >= vh * 0.30) {
        const cs = window.getComputedStyle(el);
        const br = parseFloat(cs.borderRadius) || 0;
        const isLargePane = rect.height >= vh * 0.48 || br < 10;
        if (isLargePane && (isOpaqueDarkSurface(el) || hasDarkGradientVeil(el))) {
          setAttrIfDiff(el, 'data-ag-glass-shell', 'true');
        }
        checkAndClearPseudoFade(el);
        continue;
      }

      // 4b. 专门清除输入框上方 / 顶栏下方的原生黑色渐变遮罩横条（含空 div、pointer-events:none 与伪元素大黑边）
      if (rect.height <= 240) {
        const cs = window.getComputedStyle(el);
        const hasInteractiveChild = !!el.querySelector('button, a, input, textarea, [role="button"], svg, img, canvas');
        const isEmptyOrPassThrough =
          cs.pointerEvents === 'none' || ((el.textContent || '').trim().length === 0 && !hasInteractiveChild);
        const isGradientStrip = hasDarkGradientVeil(el) && !hasInteractiveChild;
        if ((isEmptyOrPassThrough && (isOpaqueDarkSurface(el) || hasDarkGradientVeil(el))) || isGradientStrip) {
          const nearTop = rect.top <= 100;
          let nearComposer = false;
          for (const cr of composerRects) {
            if (rect.bottom >= cr.top - 180 && rect.top <= cr.bottom + 40) {
              nearComposer = true;
              break;
            }
          }
          if (nearComposer || nearTop) {
            setAttrIfDiff(el, 'data-ag-glass-fade-strip', 'true');
          }
        }
        checkAndClearPseudoFade(el);
      }
    }

    // 5. 识别模型选择按钮（兼容已装/未装流体挡位条）
    const modelBtns = document.querySelectorAll(
      '[data-ag-model-btn="true"], [data-ag-glass-composer="true"] button, [data-ag-expanded-composer="true"] button'
    );
    for (const btn of modelBtns) {
      if (btn.closest('.ag-gear-shifter-host, .ag-prism-toggle-btn, [role="menu"], [role="listbox"]')) continue;
      const text = (btn.textContent || '').trim();
      const isModelBtn =
        btn.getAttribute('data-ag-model-btn') === 'true' ||
        (/^\s*(?:Gemini|Claude|GPT|Orchestrator|Argon|Neon|Carbon|Hydrogen)\b/i.test(text) && text.length < 48);
      if (isModelBtn) {
        setAttrIfDiff(btn, 'data-ag-glass-model-btn', 'true');
      }
    }

    // 6. 识别模型下拉弹窗等自定义无 ARIA role 的绝对/固定定位浮层（避开静默切档）
    const popWrappers = document.querySelectorAll(
      '[data-radix-popper-content-wrapper] > *, [data-floating-ui-portal] > *, [data-state="open"]'
    );
    for (const pop of popWrappers) {
      if (pop.closest('.ag-gear-shifter-host, .ag-gear-ctx-menu')) continue;
      if (pop.matches('button, [role="button"], svg')) continue;
      const rect = pop.getBoundingClientRect();
      if (rect.width >= 140 && rect.height >= 80 && isOpaqueDarkSurface(pop)) {
        setAttrIfDiff(pop, 'data-ag-glass-popup', 'true');
      }
    }

    // 7. 识别用户消息气泡卡片（聊天主区域内的圆角暗底气泡）
    const msgCards = document.querySelectorAll('[data-testid*="message" i], [data-role="user"], [class*="user-message" i]');
    for (const card of msgCards) {
      if (card.closest('[data-ag-glass-sidebar="true"], [data-ag-glass-composer="true"]')) continue;
      if (isOpaqueDarkSurface(card)) {
        const br = parseFloat(window.getComputedStyle(card).borderRadius) || 0;
        const rect = card.getBoundingClientRect();
        if (br >= 8 && rect.height < vh * 0.45) setAttrIfDiff(card, 'data-ag-glass-bubble', 'true');
      }
    }
  }

  function startComposerPrismParallax() {
    let pointerX = (window.innerWidth || 1280) * 0.42;
    let pointerY = (window.innerHeight || 800) * 0.72;
    let hasPointer = false;
    let lastMoveAt = 0;

    // 顺滑阻尼插值 + 静置匀速顺时针巡航（14秒一圈，优雅不刺眼）
    const ORBIT_RAD_PER_SEC = (Math.PI * 2) / 14;
    let orbitTheta = -Math.PI * 0.5; // 从顶部中点起顺时针出发
    let wasIdle = true;
    let lastTickAt = performance.now();

    let curPx = 50;
    let curPy = -10;
    let curAngle = 0;
    let curBoost = 0.86;
    let cachedRect = null;
    let cachedEl = null;
    let lastRectAt = 0;
    let prismTimer = 0;
    let prismRaf = 0;
    let isFocused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;

    function cancelPrismPending() {
      if (prismTimer) {
        clearTimeout(prismTimer);
        prismTimer = 0;
      }
      if (prismRaf) {
        cancelAnimationFrame(prismRaf);
        prismRaf = 0;
      }
    }

    function schedulePrism(immediate, activePointer) {
      cancelPrismPending();
      // 彩虹光默认关闭时完全零定时器、零 rAF、0% 占用！
      if (!config.enabled || !config.prismComposer || document.hidden) return;
      const delayMs = immediate ? 0 : !isFocused ? 125 : activePointer ? 22 : 42;
      if (delayMs === 0) {
        prismRaf = requestAnimationFrame(tick);
      } else {
        prismTimer = setTimeout(() => {
          prismTimer = 0;
          if (!config.enabled || !config.prismComposer || document.hidden) return;
          prismRaf = requestAnimationFrame(tick);
        }, delayMs);
      }
    }

    wakePrismLoop = () => {
      lastTickAt = performance.now();
      schedulePrism(true, false);
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        if (!config.prismComposer) return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        hasPointer = true;
        lastMoveAt = performance.now();
      },
      { passive: true }
    );

    window.addEventListener(
      'focus',
      () => {
        isFocused = true;
        if (config.prismComposer) wakePrismLoop();
      },
      { passive: true }
    );

    window.addEventListener(
      'blur',
      () => {
        isFocused = false;
      },
      { passive: true }
    );

    document.addEventListener(
      'visibilitychange',
      () => {
        if (!document.hidden && config.prismComposer) {
          wakePrismLoop();
        } else {
          cancelPrismPending();
        }
      },
      { passive: true }
    );

    function clamp(v, min, max) {
      return v < min ? min : v > max ? max : v;
    }

    function tick(now) {
      prismRaf = 0;
      if (!config.enabled || !config.prismComposer || document.hidden) return;

      const dt = Math.min(0.12, Math.max(0, (now - lastTickAt) / 1000));
      lastTickAt = now;

      let activePointer = false;
      if (!cachedEl || !cachedEl.isConnected || now - lastRectAt > 360) {
        cachedEl = document.querySelector('[data-ag-glass-composer="true"]');
        cachedRect = cachedEl ? cachedEl.getBoundingClientRect() : null;
        lastRectAt = now;
      }

      if (cachedEl && cachedRect && cachedRect.width > 40 && cachedRect.height > 20) {
        let targetPx;
        let targetPy;
        let targetAngle;
        let targetBoost;

        activePointer = hasPointer && now - lastMoveAt < 1800;
        if (activePointer) {
          wasIdle = false;
          const cx = cachedRect.left + cachedRect.width * 0.5;
          const cy = cachedRect.top + cachedRect.height * 0.5;
          const dx = pointerX - cx;
          const dy = pointerY - cy;
          const rawPx = ((pointerX - cachedRect.left) / cachedRect.width) * 100;
          const rawPy = ((pointerY - cachedRect.top) / cachedRect.height) * 100;
          targetPx = clamp(rawPx, -14, 114);
          targetPy = clamp(rawPy, -45, 145);

          // 视差色散角 = 光标方位角 + 视角位移视差偏移
          const baseDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
          const parallaxShift = clamp(dx / cachedRect.width, -1.5, 1.5) * 52 - clamp(dy / 280, -1.5, 1.5) * 30;
          targetAngle = baseDeg + parallaxShift;

          const dist = Math.hypot(
            Math.max(0, Math.abs(dx) - cachedRect.width * 0.5),
            Math.max(0, Math.abs(dy) - cachedRect.height * 0.5)
          );
          targetBoost = clamp(1.0 - dist / 520, 0.78, 1.0);
        } else {
          // 鼠标静置：从当前停靠角度无缝接管，匀速顺时针循环（上→右→下→左）
          if (!wasIdle) {
            orbitTheta = ((curAngle - 90) * Math.PI) / 180;
            wasIdle = true;
          }
          orbitTheta = (orbitTheta + dt * ORBIT_RAD_PER_SEC) % (Math.PI * 2);
          targetPx = 50 + Math.cos(orbitTheta) * 56;
          targetPy = 50 + Math.sin(orbitTheta) * 62;
          targetAngle = ((orbitTheta * 180) / Math.PI + 90 + 360) % 360;
          targetBoost = 0.84;
        }

        // 按 dt 归一化阻尼插值，在不同帧率下顺滑手感完全一致
        const deltaAngle = ((targetAngle - curAngle + 540) % 360) - 180;
        const rate = activePointer ? 9.5 : 5.5;
        const lerpFactor = 1 - Math.exp(-rate * dt);
        curAngle = (curAngle + deltaAngle * lerpFactor + 360) % 360;
        curPx += (targetPx - curPx) * lerpFactor;
        curPy += (targetPy - curPy) * lerpFactor;
        curBoost += (targetBoost - curBoost) * lerpFactor;

        // 双平面视差错位：次级内折光移动幅度为外框的 0.62x
        const px2 = 50 + (curPx - 50) * 0.62;
        const py2 = 50 + (curPy - 50) * 0.52;
        const cxGrad = 50 + (curPx - 50) * 0.55;
        const cyGrad = 50 + (curPy - 50) * 0.42;

        const s = cachedEl.style;
        s.setProperty('--ag-prism-x', `${curPx.toFixed(1)}%`);
        s.setProperty('--ag-prism-y', `${curPy.toFixed(1)}%`);
        s.setProperty('--ag-prism-cx', `${cxGrad.toFixed(1)}%`);
        s.setProperty('--ag-prism-cy', `${cyGrad.toFixed(1)}%`);
        s.setProperty('--ag-prism-x2', `${px2.toFixed(1)}%`);
        s.setProperty('--ag-prism-y2', `${py2.toFixed(1)}%`);
        s.setProperty('--ag-prism-opp-x', `${(100 - curPx).toFixed(1)}%`);
        s.setProperty('--ag-prism-opp-y', `${(100 - curPy).toFixed(1)}%`);
        s.setProperty('--ag-prism-angle', `${curAngle.toFixed(1)}deg`);
        s.setProperty('--ag-prism-boost', curBoost.toFixed(3));
      }

      schedulePrism(false, activePointer);
    }

    if (config.prismComposer) {
      wakePrismLoop();
    }
  }

  function boot() {
    injectStyles();
    ensureBackdrop();
    applyConfigToDOM();
    tagObsidianGlassSurfaces();
    startComposerPrismParallax();

    // 兼容 React 异步水合、侧边栏折叠动画与窗口缩放
    setTimeout(tagObsidianGlassSurfaces, 350);
    setTimeout(tagObsidianGlassSurfaces, 1200);
    setTimeout(tagObsidianGlassSurfaces, 2800);
    window.addEventListener('resize', tagObsidianGlassSurfaces, { passive: true });
    let clickTimer = 0;
    document.addEventListener(
      'click',
      (e) => {
        if (document.documentElement.classList.contains('ag-gear-stealth-switching')) return;
        if (e.target && e.target.closest && e.target.closest('.ag-prism-toggle-btn')) return;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
          tagObsidianGlassSurfaces();
          setTimeout(tagObsidianGlassSurfaces, 260);
        }, 120);
      },
      { passive: true }
    );

    let scanTimer = 0;
    const observer = new MutationObserver((mutations) => {
      if (!config.enabled || scanTimer) return;
      if (document.documentElement.classList.contains('ag-gear-stealth-switching')) return;

      let relevant = false;
      for (const m of mutations) {
        const t = m.target && m.target.nodeType === 1 ? m.target : m.target && m.target.parentElement;
        if (!t) continue;
        if (
          t.closest(
            '#ag-obsidian-backdrop, .ag-gear-shifter-host, .ag-gear-ctx-menu, .ag-prism-toggle-btn, [contenteditable="true"], [role="textbox"], textarea, input'
          )
        ) {
          continue;
        }
        relevant = true;
        break;
      }
      if (!relevant) return;

      // 节流至 280ms 扫描一次，避免 AI 流式输出吐字时每帧重扫全树
      scanTimer = setTimeout(() => {
        scanTimer = 0;
        if (!config.enabled || document.hidden) return;
        ensureBackdrop();
        tagObsidianGlassSurfaces();
      }, 280);
    });

    observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.AntigravityObsidianGlass = {
    getPreset: () => ({ ...PRESET }),
    getConfig: () => ({ ...config }),
    setPrism: setPrismEnabled,
    togglePrism: () => setPrismEnabled(!config.prismComposer),
    rescan: tagObsidianGlassSurfaces
  };
})();
