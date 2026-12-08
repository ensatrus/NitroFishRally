export default class Waterflow extends Phaser.Physics.Matter.Sprite {
    #pezDentro;
    #fuerza;
    #direccion;
    #actualizarCorriente;
    #animarTextura;
    #imagen;

    constructor(scene, x, y, textura, pez, fuerza, direccion = 0, center, vertices,) {

        super(scene.matter.world, x, y, textura, null);

        this.pez = pez;
        this.#pezDentro = false;

        const body = scene.matter.add.fromVertices(center.x, center.y, vertices, {
            isSensor: true
        });
        this.setExistingBody(body);
        this.setStatic(true);
        this.setSensor(true);
        scene.add.existing(this);
        this.setVisible(false);
        this.#imagen = scene.game.gameManager.crearTexturaConMascara(scene, textura, vertices, this.depth, true);

        this.#fuerza = fuerza;
        this.#direccion = direccion;
        const angulo = Phaser.Math.DegToRad(direccion);
        this.#animarTextura = (_time, delta) => {
            const distancia = this.#fuerza * delta * 200;
            this.#imagen.tilePositionX -= Math.cos(angulo) * distancia;
            this.#imagen.tilePositionY -= Math.sin(angulo) * distancia;
        };
        scene.events.on(Phaser.Scenes.Events.UPDATE, this.#animarTextura);
        this.#imagen.setAlpha(0.45);
        this.#configurarDeteccion();
    }

    #aplicarCorriente() {
        if (this.#pezDentro && this.pez) {
            this.pez.setAwake(true);

            const rad = Phaser.Math.DegToRad(this.#direccion);
            const vectorFuerza = new Phaser.Math.Vector2()
                .setToPolar(rad, this.#fuerza * this.pez.masa);

            this.pez.applyForce(vectorFuerza);
        }
    }
   
    #configurarDeteccion() {
        const mundo = this.scene.matter.world;
        const alEmpezarColision = (e) => {
            for (const p of e.pairs) {
                const isWaterflow = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isWaterflow && isPez) {
                    this.#pezDentro = true;
                }
            }
        };

        const alTerminarColision = (e) => {
            for (const p of e.pairs) {
                const isWaterflow = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isWaterflow && isPez) {
                    this.#pezDentro = false;
                }
            }
        };

        this.#actualizarCorriente = () => this.#aplicarCorriente();
        const sceneEvents = this.scene.events;
        const actualizarCorriente = this.#actualizarCorriente;
        const animarTextura = this.#animarTextura;

        mundo.on('collisionstart', alEmpezarColision);
        mundo.on('collisionend', alTerminarColision);
        mundo.on('beforeupdate', actualizarCorriente);

        sceneEvents.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            mundo.off('collisionstart', alEmpezarColision);
            mundo.off('collisionend', alTerminarColision);
            mundo.off('beforeupdate', actualizarCorriente);
            sceneEvents.off(Phaser.Scenes.Events.UPDATE, animarTextura);
        });
    }

    estaPezDentro() {
        return this.#pezDentro;
    }
}
