import Phaser from 'phaser';
import './style.css';
import Player from './Player.js';

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  create = () => {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.player = new Player(this, centerX, centerY);
  };

  update = (time, delta) => this.player.update(delta);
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
