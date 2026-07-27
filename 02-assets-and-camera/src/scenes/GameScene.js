import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => this.load.image('player', 'assets/player/player.png');

  create = () => {
    this.add.image(200,270,'player');

this.add.image(480,270,'player')
    .setScale(2);

this.add.image(760,270,'player')
    .setRotation(0.5);
  };

  update = () => {
    // A lógica executada a cada frame ficará aqui.
  };
}
