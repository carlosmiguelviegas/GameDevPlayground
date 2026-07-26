export default class Player {

  constructor(scene, x, y) {
    this.gameObject = scene.add.rectangle(x, y, 48, 48, 0x3b82f6);

    this.speed = 250;

    this.keys = scene.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
    });
  };

  update = (delta) => {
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
  };
}
