import Phaser from 'phaser';

export default class Player {

  constructor(scene, x, y) {
    this.scene = scene;
    this.width = 48;
    this.height = 48;
    this.speed = 250;

    this.direction = new Phaser.Math.Vector2();
    
    this.gameObject = scene.add.rectangle(x, y, this.width, this.height, 0x3b82f6);
    

    this.keys = scene.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
    });
  };

  update = delta => {
    const deltaSeconds = delta / 1000;

    if (this.keys.left.isDown) {
      this.gameObject.x -= this.speed * deltaSeconds;
    }

    if (this.keys.right.isDown) {
      this.gameObject.x += this.speed * deltaSeconds;
    }

    if (this.keys.up.isDown) {
      this.gameObject.y -= this.speed * deltaSeconds;
    }

    if (this.keys.down.isDown) {
      this.gameObject.y += this.speed * deltaSeconds;
    }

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
}
