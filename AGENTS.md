# Seedkeeper (working title): project rules
Side-scrolling 2D action RPG for the web. Phaser 4.3.0, JavaScript, Vite.
Owner: Tamer (beginner-to-intermediate). Reply in Arabic; code in English.

## Always
- Read docs/GDD.md and docs/ROADMAP.md before working. Work on one task at a time.
- Phaser 4 only. Load the `phaser4-core` skill before writing Phaser code; do not use Phaser 3 APIs.
- Skills are in .claude/skills/. Load only the ones the task needs.
- Commit after each working step.

## Which skill when
| Situation | Skill |
|---|---|
| any explanation | beginner-mentor |
| new or changed gameplay | game-design-keeper |
| new feature, not yet specified | spec-driven-development, then planning-and-task-breakdown |
| building | incremental-implementation + the Phaser skill for that topic |
| combat | combat-feel |
| pure logic (damage, loot, XP, saves) | test-driven-development |
| bug | debugging-and-error-recovery |
| before merging | code-review-and-quality |
| commits and branches | git-workflow-and-versioning |
| testing in the browser | browser-testing-with-devtools (needs Chrome DevTools MCP) |
| slow game | performance-optimization |

## Layout
src/scenes (screens), src/entities (player, enemies), src/components (health, hitbox),
src/systems (combat, spawning, loot, save), src/data (numbers), src/ui, src/utils,
public/assets (art and audio), tests, docs/tasks.
