import Phaser from 'phaser';

const PLAYER_SPEED = 250;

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
  }

  update() {
    const left = this.cursors.left.isDown;
    const right = this.cursors.right.isDown;

    if (left === right) {
      this.player.body.setVelocityX(0);
    } else {
      this.player.body.setVelocityX(left ? -PLAYER_SPEED : PLAYER_SPEED);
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
