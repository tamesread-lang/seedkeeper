import Phaser from 'phaser';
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

    this.rollKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.rollKey.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleRollKey());

    this.cursors.left.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleArrowTap(-1));
    this.cursors.right.on(Phaser.Input.Keyboard.Events.DOWN, () => this.handleArrowTap(1));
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

    this.rollDirection = direction;
    this.facing = direction;
    this.rollEndsAt = this.time.now + ROLL_DURATION_MS;
    this.lastLeftTap = -Infinity;
    this.lastRightTap = -Infinity;
  }

  update() {
    if (this.rollDirection !== 0) {
      if (this.time.now < this.rollEndsAt) {
        this.player.body.setVelocityX(this.rollDirection * ROLL_SPEED);
        return;
      }

      this.rollDirection = 0;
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
