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
    this.load.image('terrain', 'assets/tilesets/terrain.png');
    this.load.tilemapTiledJSON('level-01', 'assets/maps/level-01.json');
  };

  create = () => {
    const map = this.make.tilemap({ key: 'level-01' });
    this.createAnimations();
    const tileset = map.addTilesetImage('terrain', 'terrain');
    const groundLayer = map.createLayer('Ground', tileset, 0, 0);
    this.player = new Player(this, 480, 270);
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
