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
    const tileset = map.addTilesetImage('terrain', 'terrain');
    this.groundLayer = map.createLayer('Ground', tileset, 0, 0);
    this.groundLayer.setCollisionByProperty({ collides: true, });
    const playerSpawn = map.findObject('Objects', object => object.name === 'PlayerSpawn');
    this.createAnimations();
    this.player = new Player(this, playerSpawn.x, playerSpawn.y);
    this.physics.add.collider(this.player, this.groundLayer);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.map = map;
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
