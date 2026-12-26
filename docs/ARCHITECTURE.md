# Architecture

## Concepts

- **Scene**: A screen or game state (loading, menu, gameplay, HUD).
- **Entity**: An object in the game world (player character, monster, seed).
- **Component**: A reusable capability (health, hitbox).
- **State machine**: The character is in one state at a time (idle, running, attacking, etc.).
- **Data-driven**: Keep gameplay values in `src/data` so the game can be balanced without changing its logic.

## Scene Flow

Boot ← Preload ← Menu ← Game + HUD ← Result

## Rule

Keep calculation logic (damage, loot, XP, saving) in standalone functions independent of Phaser so it can be tested easily.
