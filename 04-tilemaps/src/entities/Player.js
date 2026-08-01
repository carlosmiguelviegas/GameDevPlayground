import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.moveSpeed = 200;
    this.jumpSpeed = 350;
    this.coyoteTime = 100;
    this.jumpBufferTime = 120;
    this.lastGroundedTime = Number.NEGATIVE_INFINITY;
    this.lastJumpPressedTime = Number.NEGATIVE_INFINITY;
    this.setCollideWorldBounds(true);
    this.setGravityY(500);
    this.setBodySize(18, 28);
    this.setOffset(7, 4);
    this.setDebugBodyColor(0xff00ff);
    this.body.debugShowVelocity = true;
  }

  update = (cursors, time) => {
    this.updateGroundedState(time);
    this.updateJumpBuffer(cursors, time);
    this.handleMovement(cursors);
    this.handleJump(time);
    this.handleAnimations();
  };

  updateGroundedState = time => {
    const isGrounded = this.body.touching.down || this.body.blocked.down;

    if (isGrounded) {
      this.lastGroundedTime = time;
    }
  };

  updateJumpBuffer = (cursors, time) => {
    if (Phaser.Input.Keyboard.JustDown(cursors.up)) {
      this.lastJumpPressedTime = time;
    }
  };

  hasBufferedJump = time => time - this.lastJumpPressedTime <= this.jumpBufferTime;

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

  handleJump = time => {
    if (this.hasBufferedJump(time) && this.canJump(time)) {
      this.setVelocityY(-this.jumpSpeed);
      this.lastJumpPressedTime = Number.NEGATIVE_INFINITY;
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
