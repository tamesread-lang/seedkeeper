---
name: combat-feel
description: Use when implementing or tuning attacks, combos, hitboxes, hit reactions, knockdown, dodge roll, or anything that affects how combat feels in this side-scrolling action game.
---
# Combat feel
- Every attack has three phases: startup, active, recovery. The hitbox exists only in the active phase.
- One swing hits each enemy once (keep a set of already-hit targets).
- Player and enemies use explicit state machines: idle, run, attack, roll, hurt, down, dead.
- Holding the attack button continues the combo; a press near the end of recovery is buffered.
- Feedback on hit: short hit-stop, knockback, flash, sound, small camera shake. Keep each tunable.
- Dodge roll has a few invulnerable frames and a cooldown. Knocked-down player is invulnerable until up.
- Enemies telegraph heavy attacks (flash or ground marker) before they become active.
- All timings and values go in src/data/combat.js. Starting values are guesses to be playtested.
- Change one value at a time when tuning.
