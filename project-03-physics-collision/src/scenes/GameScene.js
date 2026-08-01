import Phaser from 'phaser';
import Player from '../entities/Player.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => {
    this.load.spritesheet('player', 'assets/player/player-walk.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    const graphics = this.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0xffd700, 1);
    graphics.fillCircle(16, 16, 16);
    graphics.generateTexture('coin', 32, 32);
    graphics.destroy();
  };

  create = () => {
    this.createAnimations();
    this.player = new Player(this, 480, 270);
    this.ground = this.physics.add.staticImage(480, 520, 'ground');
    this.platform = this.physics.add.staticImage(600, 350, 'platform');
    this.coin = this.physics.add.staticImage(750, 450, "coin");
    this.platform.setDisplaySize(250, 30).refreshBody();
    this.physics.add.collider(this.player, this.platform);
    this.physics.add.collider(this.player, this.ground);
    this.physics.add.overlap(this.player, this.coin, this.collectCoin, null, this);
    this.cursors = this.input.keyboard.createCursorKeys();
  };

  update = (time, delta) => this.player.update(this.cursors, time);

  createAnimations = () => {
    if (this.anims.exists('player-walk')) return;

    this.anims.create({
      key: 'player-walk',
      frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
      frameRate: 8,
      repeat: -1
    });
  };

  collectCoin = (player, coin) => coin.disableBody(true, true);
}
