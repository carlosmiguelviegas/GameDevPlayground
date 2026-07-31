import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.moveSpeed = 200;
    this.jumpSpeed = 350;
    this.coyoteTime = 100;
    this.lastGroundedTime = Number.NEGATIVE_INFINITY;
    this.setCollideWorldBounds(true);
    this.setGravityY(500);
  }

  update = (cursors, time) => {
    this.updateGroundedState(time);
    this.handleMovement(cursors);
    this.handleJump(cursors);
    this.handleAnimations();
  };

  updateGroundedState = time => {
    const isGrounded = this.body.touching.down || this.body.blocked.down;

    if (isGrounded) {
      this.lastGroundedTime = time;
    }
  };

  handleMovement = cursors => {
    this.setVelocityX(0);

    if (cursors.left.isDown) {
      this.setVelocityX(-this.moveSpeed);
      this.setFlipX(true);
    }

    if (cursors.right.isDown) {
      this.setVelocityX(this.moveSpeed);
      this.setFlipX(false);
    }
  };

  handleJump = (cursors, time) => {
    const jumpPressed = Phaser.Input.Keyboard.JustDown(cursors.up);

    if (jumpPressed && this.canJump(time)) {
      this.setVelocityY(-this.jumpSpeed);
      this.lastGroundedTime = Number.NEGATIVE_INFINITY;
    }
  };

  canJump = time => Number.isFinite(time) && time - this.lastGroundedTime <= this.coyoteTime;

  handleAnimations = () => {
    if (this.body.velocity.x) {
      this.play('player-walk', true);
    } else {
      this.stop();
      this.setFrame(0);
    }
  };

}
