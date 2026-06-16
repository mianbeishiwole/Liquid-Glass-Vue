# Liquid Glass Vue

> 让你的 Vue 应用拥有 iOS 26 同款液态玻璃质感 —— 纯 CSS 实现，零依赖，开箱即用。

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.4+-42b883" />
  <img src="https://img.shields.io/badge/Vite-5.x-646cff" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" />
  <img src="https://img.shields.io/badge/Components-30+-ff6b9d" />
</p>

## 预览

<video src="https://github.com/user-attachments/assets/bcf40b28-4f6b-4fee-a262-b0751e70cb62" controls width="100%"></video>

---

## 为什么选择 Liquid Glass？

当你的竞争对手还在用 `backdrop-filter: blur()` 时，你已经用上了会流动、会折射、有深度的玻璃组件库。

- **30+ 精心打磨的组件** —— 从按钮到对话框，从侧边栏到底部导航，一站配齐
- **纯 CSS 毛玻璃效果** —— 无 WebGL，无 Canvas，性能友好
- **暗色主题优先** —— 在深色背景上效果惊艳
- **高度可定制** —— 通过 CSS 变量轻松调整模糊度、饱和度、透明度
- **Vue 3 Composition API** —— 现代化架构，TypeScript 友好

## 组件一览

| 类别 | 组件 |
|------|------|
| **容器** | `GlassContainer` `GlassCard` `GlassPanel` |
| **交互** | `GlassButton` `GlassIconButton` `GlassChip` `GlassSwitch` `GlassSlider` `GlassSegmentedControl` `GlassPullDownButton` `GlassButtonGroup` |
| **输入** | `GlassTextField` `GlassTextArea` `GlassPasswordField` `GlassSearchBar` `GlassPicker` `GlassFormField` |
| **覆盖层** | `GlassDialog` `GlassSheet` `GlassMenu` `GlassMenuItem` |
| **导航** | `GlassAppBar` `GlassBottomBar` `GlassTabBar` `GlassSideBar` `GlassToolbar` |

## 快速开始

```bash
# 克隆项目
git clone https://github.com/你的用户名/liquid-glass-vue.git
cd liquid-glass-vue

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 使用方式

```vue
<script setup>
import { GlassCard, GlassButton } from './liquid-glass.js'
</script>

<template>
  <GlassCard :padding="24" interactive>
    <h3>Hello, Glass</h3>
    <GlassButton @click="handleClick">点击我</GlassButton>
  </GlassCard>
</template>
```

## 自定义主题

通过 CSS 变量调整玻璃效果：

```css
:root {
  --glass-blur: 20px;           /* 模糊强度 */
  --glass-saturation: 180%;     /* 饱和度 */
  --glass-bg-light: rgba(255, 255, 255, 0.08);
  --glass-bg-dark: rgba(0, 0, 0, 0.25);
  --glass-border: rgba(255, 255, 255, 0.12);
}
```

## 项目结构

```
src/
├── components/
│   ├── containers/    # 容器类组件
│   ├── interactive/   # 交互类组件
│   ├── input/         # 输入类组件
│   ├── overlays/      # 覆盖层组件
│   ├── surfaces/      # 导航类组件
│   └── shared/        # 共享基础组件
├── composables/       # Vue 组合式函数
├── styles/            # 全局样式与变量
└── liquid-glass.js    # 统一导出入口
```

## License

MIT

---

<p align="center">
  如果觉得不错，请给个 Star 支持一下
</p>
