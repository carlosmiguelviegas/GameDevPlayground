import Phaser from 'phaser';
import './style.css';

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
    this.speed = 4;
  }

  create = () => {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.player = this.add.rectangle(centerX, centerY, 48, 48, 0x3b82f6);

    this.cursors = this.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D'
    });
  };

  update = () => {
    if (this.cursors.left.isDown) {
        this.player.x -= this.speed;
    }

    if (this.cursors.right.isDown) {
        this.player.x += this.speed;
    }

    if (this.cursors.up.isDown) {
        this.player.y -= this.speed;
    }

    if (this.cursors.down.isDown) {
        this.player.y += this.speed;
    }
  };
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#1f2937',
  scene: MainScene,
};

new Phaser.Game(config);
