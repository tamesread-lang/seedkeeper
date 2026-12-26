# Development Roadmap (Studio Workflow)

Each phase has a definition of done. Do not move to the next phase until it has been met.

## 0. Preparation (Pre-production)

- [ ] Read and revise the GDD.
- [ ] Install Node.js, then run `npm init -y`, `npm install phaser@4.3.0`, and `npm install -D vite vitest`.
- [ ] Push the project to GitHub.

**Definition of Done:** A page with an empty Phaser scene runs locally.

## 1. Prototype (Colored Shapes)

- [ ] Movement and rolling.
- [ ] Attack, combo, and hitbox.
- [ ] One enemy that attacks and can be defeated.
- [ ] Drop and recover the seed.

**Definition of Done:** Combat feels fun even without artwork. If it does not, improve it before doing anything else.

## 2. Vertical Slice

- [ ] One complete stage with art and audio.
- [ ] Three enemy types, one boss, and two skills.
- [ ] HUD, menu, and results screen.

**Definition of Done:** Someone else can play from start to finish without your explanation.

## 3. Production

- [ ] XP, equipment, loot, and saving.
- [ ] All four skills and their upgrades.
- [ ] Chapter 1 with five stages.

**Definition of Done:** The chapter's content is complete (feature complete).

## 4. Alpha, Then Beta

- [ ] Playtesting and bug fixing.
- [ ] Balance gameplay values and improve performance.
- [ ] Touch controls.

**Definition of Done:** No bugs that prevent the game from being played.

## 5. Release and Beyond

- [ ] Publish on GitHub Pages or itch.io.
- [ ] (Optional) Build an Android version with Capacitor.
- [ ] Gather feedback and release updates.

## Workflow for Every Task

Write it in `docs/tasks` → Plan → Create a Git branch → Implement in small steps → Test → Review → Commit → Merge.
