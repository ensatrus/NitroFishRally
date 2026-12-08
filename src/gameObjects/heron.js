export default class Heron extends Phaser.Physics.Matter.Sprite {
    #pezDentro;
    #avisando;
    #fuerzaEmpuje;
    #imagen;
    #timer;

    constructor(scene, x, y, textura, pez, fuerzaEmpuje = 0, center, vertices, timerSegundos = 0.6) {
        super(scene.matter.world, x, y, textura, null)

        this.pez = pez;
        this.#pezDentro = false;
        this.#avisando = false;
        this.#fuerzaEmpuje = fuerzaEmpuje;
        if (!Number.isFinite(timerSegundos) || timerSegundos < 0) {
            throw new RangeError(`Timer no válido para la garza: ${timerSegundos}`);
        }
        this.#timer = timerSegundos * 1000;

        const body = scene.matter.add.fromVertices(center.x, center.y, vertices, {
            isSensor: true
        });
        this.setExistingBody(body);
        this.setStatic(true);
        this.setSensor(true);
        scene.add.existing(this);
        this.setVisible(false);
        this.#imagen = scene.game.gameManager.crearTexturaConMascara(scene, textura, vertices, this.depth);

        this.#configurarDeteccion();
    }

    #configurarDeteccion() {
        this.scene.matter.world.on('collisionstart', (e) => {
            e.pairs.forEach((p) => {
                const isHeron = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isHeron && isPez) {
                    this.#pezDentro = true;
                    this.#alEntrar();
                }
            });
        });

        this.scene.matter.world.on('collisionend', (e) => {
            e.pairs.forEach((p) => {
                const isHeron = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isHeron && isPez) {
                    this.#pezDentro = false;
                }
            });
        });
    }

    #alEntrar() {
        if (this.#avisando) return;
        this.#avisando = true;

        this.#establecerOpacidadImagen(0.5);

        this.scene.time.delayedCall(this.#timer, () => {
            this.#establecerOpacidadImagen(1);
            this.#avisando = false;

            if (this.#pezDentro) {
                const angulo = Phaser.Math.Angle.Between(this.x, this.y, this.pez.x, this.pez.y);
                this.pez.setVelocity(Math.cos(angulo) * this.#fuerzaEmpuje, Math.sin(angulo) * this.#fuerzaEmpuje);
                this.pez.procesarChoque();
            }
        });
    }

    #establecerOpacidadImagen(alpha) {
        this.#imagen.setAlpha(alpha);

        const geometriaMascara = this.#imagen.mask && this.#imagen.mask.geometryMask;
        if (geometriaMascara) {
            geometriaMascara.setAlpha(alpha);
        }
    }

    estaPezDentro() {
        return this.#pezDentro;
    }
}