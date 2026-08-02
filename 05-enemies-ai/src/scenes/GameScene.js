import Phaser from 'phaser';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
    this.levelCompleted = false;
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
    this.groundLayer.setCollisionByProperty({ collides: true });
    this.groundLayer.setCollisionByExclusion([-1]);
    const playerSpawn = map.findObject('Objects', object => object.name === 'PlayerSpawn');
    this.createPlaceholderTextures();
    this.createAnimations();
    this.player = new Player(this, playerSpawn.x, playerSpawn.y);
    this.physics.add.collider(this.player, this.groundLayer);
    this.createMapObjects(map);
    this.createEnemies(map);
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

  createPlaceholderTextures = () => {
    const coinGraphics = this.make.graphics({
      x: 0,
      y: 0,
      add: false,
    });

    coinGraphics.fillStyle(0xffd700, 1);
    coinGraphics.fillCircle(16, 16, 14);
    coinGraphics.generateTexture('coin', 32, 32);
    coinGraphics.destroy();

    const exitGraphics = this.make.graphics({
      x: 0,
      y: 0,
      add: false,
    });

    exitGraphics.fillStyle(0x22c55e, 1);
    exitGraphics.fillRect(0, 0, 32, 64);
    exitGraphics.generateTexture('level-exit', 32, 64);
    exitGraphics.destroy();

    if (!this.textures.exists('enemy')) {
      const graphics = this.make.graphics({
        x: 0,
        y: 0,
        add: false
      });

      graphics.fillStyle(0xef4444, 1);
      graphics.fillRect(0, 0, 32, 32);
      graphics.generateTexture('enemy', 32, 32);
      graphics.destroy();
    }
  };

  createMapObjects = map => {
    const objectLayer = map.getObjectLayer('Objects');

    if (!objectLayer) {
      throw new Error('Object layer "Objects" was not found.');
    }

    const coinObjects = objectLayer.objects.filter(object => object.name === 'Coin');
    this.totalCoins = coinObjects.length;
    this.collectedCoins = 0;
    this.coinText = this.add.text(20, 20, `Coins: 0/${this.totalCoins}`, {
      fontSize: '20px',
      color: '#ffffff',
      backgroundColor: '#00000099',
      padding: {
        x: 10,
        y: 6,
      }
    }
    );

    this.coinText.setScrollFactor(0);
    this.coinText.setDepth(1000);

    const exitObject = objectLayer.objects.find(object => object.name === 'LevelExit');

    if (!exitObject) {
      throw new Error(
        'Object "LevelExit" was not found.'
      );
    }

    this.coins = this.physics.add.staticGroup();

    coinObjects.forEach(coinObject => {
      this.coins.create(
        coinObject.x,
        coinObject.y,
        'coin'
      );
    });

    this.levelExit = this.physics.add.staticImage(
      exitObject.x,
      exitObject.y,
      'level-exit'
    );

    this.physics.add.overlap(
      this.player,
      this.coins,
      this.collectCoin,
      null,
      this
    );

    this.physics.add.overlap(
      this.player,
      this.levelExit,
      this.completeLevel,
      null,
      this
    );
  };

  createEnemies = map => {
    const objectLayer = map.getObjectLayer('Objects');

    if (!objectLayer) throw new Error('Object layer "Objects" was not found.');

    const enemySpawns = objectLayer.objects.filter(object => object.name === 'EnemySpawn');

    this.enemies = this.physics.add.group();

    enemySpawns.forEach(spawn => {
      const enemy = new Enemy(this, spawn.x, spawn.y);
      this.enemies.add(enemy);
    });

    this.physics.add.collider(
      this.enemies,
      this.groundLayer
    );

    this.physics.add.collider(
      this.enemies,
      this.enemies
    );
  };

  collectCoin = (player, coin) => {
    coin.disableBody(true, true);

    this.collectedCoins++;
    this.coinText.setText(`Coins: ${this.collectedCoins}/${this.totalCoins}`);
  };

  completeLevel = () => {
    if (this.levelCompleted) return;
    if (this.collectedCoins < this.totalCoins) {
      this.showTemporaryMessage('Collect all coins first!');
      return;
    }

    this.levelCompleted = true;

    this.player.setVelocity(0);
    this.player.body.enable = false;

    this.showCompletionMessage();
  };

  showTemporaryMessage = message => {
    if (this.statusText) this.statusText.destroy();

    this.statusText = this.add.text(this.scale.width / 2, 80, message, {
      fontSize: '24px',
      color: '#ffffff',
      backgroundColor: '#000000cc',
      padding: {
        x: 14,
        y: 8,
      }
    }
    );

    this.statusText
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(1000);

    this.time.delayedCall(1500, () => {
      this.statusText?.destroy();
      this.statusText = null;
    });
  };

  showCompletionMessage = () => {
    const completionText = this.add.text(this.scale.width / 2, this.scale.height / 2, 'Level Complete!\nPress R to restart', {
      fontSize: '32px',
      align: 'center',
      color: '#ffffff',
      backgroundColor: '#000000dd',
      padding: {
        x: 24,
        y: 18,
      }
    }
    );

    completionText
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(1000);

    this.input.keyboard.once('keydown-R', () => {
      this.scene.restart();
    });
  };
}
