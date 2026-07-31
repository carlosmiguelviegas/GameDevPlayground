import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setGravityY(500);
    this.speed = 200;
  }

  update = cursors => {
    this.handleMovement(cursors);
    this.handleJump(cursors);
    this.handleAnimations();
  };

  handleMovement = cursors => {
    this.setVelocity(0);

    if (cursors.left.isDown) {
      this.setVelocityX(-this.speed);
      this.setFlipX(true);
    }

    if (cursors.right.isDown) {
      this.setVelocityX(this.speed);
      this.setFlipX(false);
    }
  };

  handleJump = cursors => {
    if (Phaser.Input.Keyboard.JustDown(cursors.up) && this.body.touching.down) this.setVelocityY(-350);
  };

  handleAnimations = () => {
    if (this.body.velocity.x) {
      this.play('player-walk', true);
    } else {
      this.stop();
      this.setFrame(0);
    }
  };

}
