[English](./README.md) | [中文](./README_zh.md)

# Preact Snake Game

A classic Snake game built with Preact, TypeScript, and Vite.

## Features

- Classic snake gameplay
- Score tracking
- Responsive controls
- Built with modern web technologies

## Technologies

- **Preact** - Fast 3kB alternative to React
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning fast build tool
- **CSS** - Custom styling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/zym9863/preact-snake.git
cd preact-snake
```

2. Install dependencies
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview

Preview the production build:

```bash
npm run preview
```

## How to Play

- Use arrow keys to control the snake
- Eat the food to grow and increase your score
- Avoid hitting the walls or your own tail
- Try to achieve the highest score!

## Project Structure

```
src/
├── app.css          # Main app styles
├── app.tsx          # Main app component
├── assets/          # Static assets
├── components/      # React components
│   ├── Snake.css    # Snake game styles
│   └── Snake.tsx    # Snake game component
├── index.css        # Global styles
├── main.tsx         # Application entry point
└── vite-env.d.ts    # TypeScript declarations
```

## License

MIT License