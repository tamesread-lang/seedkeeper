# Task 002 — Player Rolling

**Phase:** Phase 1 – Prototype (Colored Shapes)

**Roadmap item:** Movement and rolling.

## Goal

Add a basic roll/dodge action to the existing player movement prototype. The action must be usable with either:
- The `K` key.
- A double-tap of the left or right movement arrow, rolling in the tapped direction.

The existing left/right movement must continue to work when the player is not rolling.

## Before implementation

The GDD specifies the roll controls but does not yet define the roll's gameplay values or detailed behavior. During planning, review the GDD and the relevant game-design and Phaser 4 skills, then propose a small, testable prototype behavior for:
- Roll distance or duration and movement speed.
- Whether normal horizontal input is temporarily ignored during a roll.
- How repeated roll input is handled.
- How the player returns to normal movement.

Do not invent additional mechanics such as invulnerability, stamina, cooldown UI, animation, or effects unless the owner explicitly approves them. Present any decisions that affect gameplay for approval before coding.

## Acceptance criteria

- [ ] Pressing `K` triggers a roll in the player's current facing direction.
- [ ] Double-tapping Left triggers a roll to the left.
- [ ] Double-tapping Right triggers a roll to the right.
- [ ] A single arrow press continues to perform normal walking movement.
- [ ] The roll has a clear, consistent start and end.
- [ ] The player remains within the game world's horizontal bounds during a roll.
- [ ] Normal walking works again after the roll ends.
- [ ] Existing Task 001 movement behavior remains correct outside a roll.
- [ ] No Phaser 3 APIs are used; the project remains on Phaser 4.3.0.
- [ ] No browser Console errors occur during testing.

## Scope limits

- Modify only what is necessary for the roll behavior.
- Keep the current temporary colored-shape presentation.
- No attacks, combos, hitboxes, enemies, Seed of Light, animations, audio, touch controls, or new dependencies.
- Do not refactor unrelated code.

## Workflow

1. Review the current `main` implementation and relevant skills.
2. Prepare a plan and identify gameplay decisions that need owner approval.
3. Wait for approval before implementation.
4. Implement in small steps and test.
5. Review the diff and report results.
6. Commit on a dedicated feature branch; do not merge until reviewed and approved.

## Manual test outline

1. Walk left and right using single arrow presses.
2. Double-tap Left and verify a left roll.
3. Double-tap Right and verify a right roll.
4. Press `K` while facing each direction and verify the roll follows the facing direction.
5. Try rolling near both horizontal world bounds.
6. Verify walking resumes after each roll.
7. Check the browser Console for errors.
