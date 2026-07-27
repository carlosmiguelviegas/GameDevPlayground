import Phaser from 'phaser';
import { Player } from '../entities/Player.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => this.load.image('player', 'assets/player/player.png');

  create = () => {
    this.player = new Player(this, 480, 270);
  };

  update = () => {
    // A lógica executada a cada frame ficará aqui.
  };
}
