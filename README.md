# Tic-Tac-Toe Game

A modern, interactive Tic-Tac-Toe game built with React and styled with Tailwind CSS.

## Features

- 🎮 Classic 3x3 Tic-Tac-Toe gameplay
- 🎨 Clean, modern UI with Tailwind CSS
- 🏆 Winner detection with visual feedback
- 🔄 Play again functionality
- 💫 Smooth hover effects and transitions
- ⚡ Fast and responsive gameplay

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tic-tak-toe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## How to Play

1. The game starts with player X
2. Click on any empty square to place your mark (X or O)
3. Players alternate turns
4. The first player to get 3 marks in a row (horizontally, vertically, or diagonally) wins
5. When a player wins, a modal appears showing the winner
6. Click "Play Again" to start a new game

## Project Structure

```
tic-tak-toe/
├── src/
│   ├── components/
│   │   └── Square.jsx       # Individual square component
│   ├── App.jsx              # Main game logic and UI
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/
│   └── vite.svg
├── index.html
├── package.json
└── vite.config.js
```

## Game Logic

The game implements:
- **State Management**: Uses React's `useState` to track the game board and current player
- **Winner Detection**: Checks all possible winning combinations (rows, columns, diagonals)
- **Turn Management**: Alternates between X and O players
- **Reset Functionality**: Allows players to start a new game after a win

## License

This project is open source and available for personal and educational use.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
