import Phaser from 'phaser';

import { PLAYER } from './config/player';

export default class Player {

  constructor(scene, x, y) {
    this.scene = scene;
    this.width = PLAYER.WIDTH;
    this.height = PLAYER.HEIGHT;
    this.speed = PLAYER.SPEED;

    this.direction = new Phaser.Math.Vector2();

    this.gameObject = scene.add.rectangle(x, y, this.width, this.height, PLAYER.COLOR);


    this.keys = scene.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
    });
  };

  update = delta => {
    const deltaSeconds = delta / 1000;

    this.direction.set(0, 0);

    if (this.keys.left.isDown) {
      this.direction.x = -1;
    }

    if (this.keys.right.isDown) {
      this.direction.x = 1;
    }

    if (this.keys.up.isDown) {
      this.direction.y = -1;
    }

    if (this.keys.down.isDown) {
      this.direction.y = 1;
    }

    if (this.direction.lengthSq() > 0) {
      this.direction.normalize();
    }

    this.gameObject.x +=
      this.direction.x * this.speed * deltaSeconds;

    this.gameObject.y +=
      this.direction.y * this.speed * deltaSeconds;

    this.clampToWorld(this.scene);
  };

  clampToWorld = scene => {

    const halfWidth = this.width / 2;
    const halfHeight = this.height / 2;

    this.gameObject.x = Phaser.Math.Clamp(
      this.gameObject.x,
      halfWidth,
      scene.scale.width - halfWidth
    );

    this.gameObject.y = Phaser.Math.Clamp(
      this.gameObject.y,
      halfHeight,
      scene.scale.height - halfHeight
    );

  };

  isMoving = () => this.direction.lengthSq() > 0;
}
