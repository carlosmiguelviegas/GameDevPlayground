import Phaser from 'phaser';
import './style.css';

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  create = () => {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.player = this.add.rectangle(centerX, centerY, 48, 48, 0x3b82f6);
  };

  update = () => {
    this.player.rotation += 0.01;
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
