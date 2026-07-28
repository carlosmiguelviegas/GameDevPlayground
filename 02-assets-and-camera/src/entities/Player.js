import Phaser from 'phaser';

export class Player extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y) {
      super(scene, x, y, 'player');
      scene.add.existing(this);
      this.play('player-walk');
      this.speed = 3;
  }

  update = cursors => {
    if (cursors.left.isDown) {
        this.x -= this.speed;
    }
    if (cursors.right.isDown) {
        this.x += this.speed;
    }
  };

}
