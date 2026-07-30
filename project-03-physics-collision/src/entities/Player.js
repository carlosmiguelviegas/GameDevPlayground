import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
      super(scene, x, y, 'player');
      scene.add.existing(this);
      scene.physics.add.existing(this);
      this.setCollideWorldBounds(true);
      this.setGravityY(500);
      this.speed = 3;
  }

  update = cursors => {
    let isMoving = false;
    this.setVelocity(0);

    if (cursors.left.isDown) {
      this.setVelocityX(-200);
      this.setFlipX(true);
      isMoving = true;
    }

    if (cursors.right.isDown) {
      this.setVelocityX(200);
      this.setFlipX(false);
      isMoving = true;
    }

    if (Phaser.Input.Keyboard.JustDown(cursors.up) && this.body.touching.down) this.setVelocityY(-350);

    if (isMoving) {
      this.play('player-walk', true);
    } else {
      this.stop();
      this.setFrame(0);
    }
  };

}
