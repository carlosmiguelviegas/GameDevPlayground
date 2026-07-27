import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload = () => {
    // Os assets serão carregados aqui.
  };

  create = () => {
    this.add.text(480, 270, 'Projeto 02 - Assets and Camera', {
        fontFamily: 'Arial',
        fontSize: '32px',
        color: '#ffffff'
      })
      .setOrigin(0.5);
  };

  update = () => {
    // A lógica executada a cada frame ficará aqui.
  };
}
