import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => this.load.image('player', 'assets/player/player.png');

  create = () => {
    this.add.image(480, 270,'player');
  };

  update = () => {
    // A lógica executada a cada frame ficará aqui.
  };
}
