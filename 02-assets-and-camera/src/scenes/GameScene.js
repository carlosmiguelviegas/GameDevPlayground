import Phaser from 'phaser';
import { Player } from '../entities/Player.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => this.load.spritesheet('player', 'assets/player/player-walk.png', {
    frameWidth: 32,
    frameHeight: 32
  });

  create = () => {
    const worldWidth = 3000;
    const worldHeight = 1500;
    this.anims.create({
      key: 'player-walk',
      frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
      frameRate: 8,
      repeat: -1
    });
    this.player = new Player(this, 480, 270);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.cameras.main.startFollow(this.player);
    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setZoom(2);
    this.add.rectangle(200, 200, 80, 80, 0xff0000);
    this.add.rectangle(900, 600, 80, 80, 0x00ff00);
    this.add.rectangle(1800, 400, 80, 80, 0x0000ff);
    this.add.rectangle(2600, 1000, 80, 80, 0xffff00);
  };

  update = () => this.player.update(this.cursors);
}
