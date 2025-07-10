[English](./README.md) | [中文](./README_zh.md)

# Preact 贪吃蛇游戏

一个使用 Preact、TypeScript 和 Vite 构建的经典贪吃蛇游戏。

## 功能特性

- 经典贪吃蛇玩法
- 分数追踪
- 响应式控制
- 使用现代 Web 技术构建

## 技术栈

- **Preact** - 快速的 3kB React 替代方案
- **TypeScript** - 类型安全的 JavaScript
- **Vite** - 极速的构建工具
- **CSS** - 自定义样式

## 快速开始

### 前置要求

- Node.js (v14 或更高版本)
- npm 或 yarn

### 安装

1. 克隆仓库
```bash
git clone https://github.com/zym9863/preact-snake.git
cd preact-snake
```

2. 安装依赖
```bash
npm install
```

### 开发

启动开发服务器：

```bash
npm run dev
```

在浏览器中打开 [http://localhost:5173](http://localhost:5173) 查看应用。

### 构建

构建生产版本：

```bash
npm run build
```

构建文件将位于 `dist` 目录中。

### 预览

预览生产版本构建：

```bash
npm run preview
```

## 游戏玩法

- 使用方向键控制蛇的移动
- 吃到食物可以增长并增加分数
- 避免撞到墙壁或自己的身体
- 尝试获得最高分！

## 项目结构

```
src/
├── app.css          # 主应用样式
├── app.tsx          # 主应用组件
├── assets/          # 静态资源
├── components/      # React 组件
│   ├── Snake.css    # 贪吃蛇游戏样式
│   └── Snake.tsx    # 贪吃蛇游戏组件
├── index.css        # 全局样式
├── main.tsx         # 应用入口点
└── vite-env.d.ts    # TypeScript 声明
```

## 许可证

MIT 许可证