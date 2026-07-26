export default class DebugOverlay {

    constructor(scene) {

        this.text = scene.add.text(10, 10, '',
            {
                fontFamily: 'monospace',
                fontSize: '16px',
                color: '#ffffff',
                backgroundColor: '#000000'
            }
        );

        this.text.setDepth(1000);
    }

    update = (player, fps) => {

        this.text.setText([
            `FPS: ${fps}`,
            '',
            `Position: (${player.gameObject.x.toFixed(2)}, ${player.gameObject.y.toFixed(2)})`,
            '',
            `Direction: (${player.direction.x.toFixed(2)}, ${player.direction.y.toFixed(2)})`,
            '',
            `Speed: ${player.speed} px/s`
        ]);

    };

}
