# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Phaser 4 game built with TypeScript and Vite. The game runs in a 1280x720 canvas inside an HTML container (`#game-container`). Uses Phaser's AUTO renderer (WebGL with Canvas fallback).

## Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server on http://localhost:8080 (with telemetry) |
| `npm run build` | Production build to `dist/` (terser minified, with telemetry) |
| `npm run dev-nolog` | Dev server without telemetry |
| `npm run build-nolog` | Production build without telemetry |

There are no tests, linter, or formatter configured.

## Architecture

### Scene Flow

The game follows a linear scene pipeline defined in `src/game/main.ts`:

```
Boot → Preloader → Login → Game
```

- **Boot** (`src/game/scenes/Boot.ts`): Loads the background image needed by the Preloader scene.
- **Preloader** (`src/game/scenes/Preloader.ts`): Displays background, loads remaining game assets (logo, etc.), then transitions.
- **Login** (`src/game/scenes/Login.ts`): Loads login-related assets (bg, logo, start button), then transitions.
- **Game** (`src/game/scenes/Game.ts`): Main gameplay scene. Currently a placeholder with a click handler that would start a "GameOver" scene.

### Entry Points

- `index.html` — loads `src/main.ts` which bootstraps the game.
- `src/main.ts` — waits for DOM ready, calls `StartGame('game-container')`.
- `src/game/main.ts` — defines the Phaser Game config and exports the `StartGame` factory function.

### Vite Configuration

Two separate config files in `vite/`:
- `config.dev.mjs` — dev server on port 8080, Phaser split into its own chunk.
- `config.prod.mjs` — production build with terser minification (2 compression passes, mangling enabled, comments stripped). Also includes a build lifecycle plugin (`phasermsg`).

### Assets

- `public/assets/` — static game assets (images) loaded via Phaser's loader using `this.load.setPath('assets')`.
- Assets can also be imported as JS modules via Vite's bundling.

## Key Conventions

- **Phaser 不是全局对象**。使用 Phaser 之前必须先导入：`import * as Phaser from 'phaser'` 或按需导入指定模块（如 `import { Scene, GameObjects } from 'phaser'`）。不要假设 Phaser 是全局可用的。
- TypeScript strict mode is enabled with `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch`.
- Phaser scenes are class-based, extending `Phaser.Scene` with a constructor that calls `super('SceneName')`.
- Scene names are string-based — when calling `this.scene.start('SceneName')`, the string must match the constructor's `super()` argument.
- `log.js` sends anonymous telemetry to Phaser Studio; use `-nolog` script variants to skip it.
