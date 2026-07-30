import Phaser from 'phaser';
import { GameScene } from '../scenes/GameScene.js';

const gameConfig = {
  type: Phaser.AUTO,
  width: 960,
  height: 540,
  backgroundColor: '#1d1d1d',
  parent: 'game-container',
  physics: {
    default: 'arcade',
    arcade: {
      debug: true
    }
  },
  scene: [GameScene]
};

export default gameConfig;
