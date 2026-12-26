import Phaser from 'phaser';
import {
  ATTACK_ACTIVE_MS,
  ATTACK_COMBO_HITS,
  ATTACK_HITBOX_COLOR,
  ATTACK_HITBOX_HEIGHT,
  ATTACK_HITBOX_WIDTH,
  ATTACK_RECOVERY_MS,
  ATTACK_STARTUP_MS
} from './data/combat.js';
import {
  DOUBLE_TAP_MS,
  PLAYER_SPEED,
  ROLL_DURATION_MS,
  ROLL_SPEED
} from './data/player.js';

class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, 40, 'SEEDKEEPER', {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const groundHeight = 40;
    this.ground = this.add.rectangle(
      width / 2,
      height - groundHeight / 2,
      width,
      groundHeight,
      0x4a7c59
    );
    this.physics.add.existing(this.ground, true);

    const playerWidth = 40;
    const playerHeight = 60;
    this.player = this.add.rectangle(
      width / 2,
      height - groundHeight - playerHeight / 2,
      playerWidth,
      playerHeight,
      0xf2c14e
    );
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    this.physics.add.collider(this.player, this.ground);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.facing = 1;
    this.rollDirection = 0;
    this.rollEndsAt = 0;
    this.lastLeftTap = -Infinity;
    this.lastRightTap = -Infinity;

    this.attackPhase = 'none';
    this.attackStrike = 0;
    this.attackHold = false;
    this.attackPhaseEndsAt = 0;
    this.attackHitbox = null;

    this.rollKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.rollKey.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleRollKey());

    this.attackKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J);
    this.attackKey.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleAttackDown());
    this.attackKey.on(Phaser.Input.Keyboard.Events.UP, () => this.handleAttackUp());

    this.cursors.left.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleArrowTap(-1));
    this.cursors.right.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleArrowTap(1));

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.endAttack());
  }

  handleAttackDown() {
    if (this.rollDirection !== 0 || this.attackPhase !== 'none') {
      return;
    }

    this.attackPhase = 'startup';
    this.attackStrike = 1;
    this.attackHold = true;
    this.attackPhaseEndsAt = this.time.now + ATTACK_STARTUP_MS;
    this.player.body.setVelocityX(0);
  }

  handleAttackUp() {
    this.attackHold = false;
  }

  updateAttackFacing() {
    const left = this.cursors.left.isDown;
    const right = this.cursors.right.isDown;

    if (left !== right) {
      this.facing = left ? -1 : 1;
    }
  }

  createHitbox() {
    this.removeHitbox();

    const x = this.player.x + this.facing * (this.player.width / 2 + ATTACK_HITBOX_WIDTH / 2);
    this.attackHitbox = this.add.rectangle(
      x,
      this.player.y,
      ATTACK_HITBOX_WIDTH,
      ATTACK_HITBOX_HEIGHT,
      ATTACK_HITBOX_COLOR
    );
  }

  removeHitbox() {
    if (this.attackHitbox) {
      this.attackHitbox.destroy();
      this.attackHitbox = null;
    }
  }

  endAttack() {
    this.removeHitbox();
    this.attackPhase = 'none';
    this.attackStrike = 0;
    this.attackHold = false;
  }

  updateAttack(now) {
    while (this.attackPhase !== 'none') {
      this.player.body.setVelocityX(0);

      if (this.attackPhase === 'recovery') {
        this.updateAttackFacing();
      }

      if (now < this.attackPhaseEndsAt) {
        return true;
      }

      if (this.attackPhase === 'startup') {
        this.attackPhase = 'active';
        this.attackPhaseEndsAt += ATTACK_ACTIVE_MS;
        this.createHitbox();
        continue;
      }

      if (this.attackPhase === 'active') {
        this.removeHitbox();
        this.attackPhase = 'recovery';
        this.attackPhaseEndsAt += ATTACK_RECOVERY_MS;
        continue;
      }

      if (this.attackHold && this.attackKey.isDown && this.attackStrike < ATTACK_COMBO_HITS) {
        this.attackStrike += 1;
        this.attackPhase = 'startup';
        this.attackPhaseEndsAt += ATTACK_STARTUP_MS;
        continue;
      }

      this.endAttack();
    }

    return false;
  }

  handleRollKey() {
    if (this.rollDirection !== 0) {
      return;
    }

    const left = this.cursors.left.isDown;
    const right = this.cursors.right.isDown;

    if (left !== right) {
      this.facing = left ? -1 : 1;
    }

    this.startRoll(this.facing);
  }

  handleArrowTap(direction) {
    if (this.rollDirection !== 0) {
      return;
    }

    const now = this.time.now;
    const lastTap = direction < 0 ? this.lastLeftTap : this.lastRightTap;

    if (now - lastTap <= DOUBLE_TAP_MS) {
      this.startRoll(direction);
      return;
    }

    if (direction < 0) {
      this.lastLeftTap = now;
    } else {
      this.lastRightTap = now;
    }
  }

  startRoll(direction) {
    if (this.rollDirection !== 0) {
      return;
    }

    this.endAttack();
    this.rollDirection = direction;
    this.facing = direction;
    this.rollEndsAt = this.time.now + ROLL_DURATION_MS;
    this.lastLeftTap = -Infinity;
    this.lastRightTap = -Infinity;
  }

  update() {
    const now = this.time.now;

    if (this.rollDirection !== 0) {
      if (now < this.rollEndsAt) {
        this.player.body.setVelocityX(this.rollDirection * ROLL_SPEED);
        return;
      }

      this.rollDirection = 0;
    }

    if (this.attackPhase !== 'none' && this.updateAttack(now)) {
      return;
    }

    const left = this.cursors.left.isDown;
    const right = this.cursors.right.isDown;

    if (left === right) {
      this.player.body.setVelocityX(0);
    } else {
      this.facing = left ? -1 : 1;
      this.player.body.setVelocityX(this.facing * PLAYER_SPEED);
    }
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#1a1a2e',
  parent: 'game',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 1000 },
      debug: false
    }
  },
  scene: [GameScene]
};

new Phaser.Game(config);
