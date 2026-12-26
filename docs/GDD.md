# Game Design Document (GDD) — Working Title: Seedkeeper

> An original game inspired by the reference game's concept and mechanics, with its own story, names, and artwork. Everything here is a proposal that you can change.

## One-Sentence Concept

A warrior carries a living "Seed of Light", the world's last hope, and fights her way through monsters to the edge of the world.

## Core Gameplay Loop

Fight through a stage (1–3 minutes) → Earn loot and XP → Upgrade equipment and skills → Face a harder stage → Fight a boss.

## Pillars

1. Fast, satisfying combat.
2. Tension created by protecting the seed.
3. Clear progress after every session.

## Controls

| Action | Keyboard | Touch (later) |
|---|---|---|
| Movement | Arrow keys | Left/right buttons |
| Attack (hold to perform a combo) | J | Attack button |
| Roll | Double-tap an arrow key or press K | Roll button |
| Skills | U I O L | Skill buttons |
| Interact / Door | Up arrow | Button shown near the door |

## Seed Mechanic

- A powerful hit may knock the seed onto the ground.
- Without the seed, the player cannot attack, but can still move and roll.
- Monsters target the seed. If its health reaches zero, the stage is lost.

## Enemies (First Release)

- Crawler: slow, with a close-range attack.
- Leaper: lunges after a warning cue.
- Ranged enemy: attacks from a distance.
- Chapter 1 boss: three attacks, each with a clear telegraph.

## Skills

Slash (powerful close-range attack), Dash (forward piercing attack), Ground Smash (knockdown), Projectile (fast ranged attack). Each skill has a cooldown and upgrades.

## Equipment and Progression

Weapons, armor, and rings. Rarities: Common, Rare, Legendary. Attributes: attack, defense, health. Save locally in the browser.

## Art and Audio

Pixel art. Use free assets under the CC0 license (such as Kenney) or assets whose itch.io license permits our use. Record each asset's source and license in `docs/ASSETS.md`.

## Out of Scope for the First Release

The mine, challenge tower, summoned monsters, costumes, puzzles, ads and purchases, and multiplayer.
