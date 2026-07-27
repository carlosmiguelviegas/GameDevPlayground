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
    this.player = new Player(this, 480, 270);
    this.player.setFrame(0);
  };

  update = () => {
    // A lógica executada a cada frame ficará aqui.
  };
}
