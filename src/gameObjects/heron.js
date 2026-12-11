export default class Heron extends Phaser.Physics.Matter.Sprite {
    #pezDentro;
    #avisando;
    #fuerzaEmpuje;
    #imagen;
    #spriteAnim;
    #timer;

        constructor(scene, x, y, textura, pez, fuerzaEmpuje = 0, center, vertices, timerSegundos = 0.05) {
        super(scene.matter.world, x, y, textura, null);

        this.pez = pez;
        this.#pezDentro = 0;
        this.#avisando = false;
        this.#fuerzaEmpuje = fuerzaEmpuje;
        if (!Number.isFinite(timerSegundos) || timerSegundos < 0) {
            throw new RangeError(`Timer no válido para la garza: ${timerSegundos}`);
        }
        this.#timer = 50;

        const body = scene.matter.add.fromVertices(center.x, center.y, vertices, {
            isSensor: true
        });
        this.setExistingBody(body);
        this.setStatic(true);
        this.setSensor(true);
        scene.add.existing(this);
        this.setVisible(false);
        this.#imagen = scene.game.gameManager.crearTexturaConMascara(scene, textura, vertices, this.depth);
        this.#spriteAnim = scene.add.sprite(center.x, center.y, "heron_anim", 0);

        this.#spriteAnim.setScale(3);

        this.#spriteAnim.setDepth(this.#imagen.depth + 10);
        this.#spriteAnim.setVisible(false);

        this.#establecerOpacidadImagen(0.6);

        this.#configurarDeteccion();
    }

    #configurarDeteccion() {
        this.scene.matter.world.on('collisionstart', (e) => {
            e.pairs.forEach((p) => {
                const isHeron = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isHeron && isPez) {
                    this.#pezDentro++;
                    this.#alEntrar();
                }
            });
        });

        this.scene.matter.world.on('collisionend', (e) => {
            e.pairs.forEach((p) => {
                const isHeron = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isHeron && isPez) {
                    this.#pezDentro = Math.max(0, this.#pezDentro - 1);
                }
            });
        });
    }

    #alEntrar() {
        if (this.#avisando) return;
        this.#avisando = true;
        this.scene.time.delayedCall(this.#timer, () => {
            this.#establecerOpacidadImagen(0.7);
            this.#spriteAnim.setVisible(true);
            this.#spriteAnim.play("heron_animacion");

            const midAnim = 1400;

            this.scene.time.delayedCall(midAnim, () => {
                if (this.estaPezDentro()) {
                    const angulo = Phaser.Math.Angle.Between(this.x, this.y, this.pez.x, this.pez.y);

                    this.pez.setAwake(); 

                    this.pez.setVelocity(Math.cos(angulo) * this.#fuerzaEmpuje, Math.sin(angulo) * this.#fuerzaEmpuje);
                    this.pez.procesarChoque();
                }
            });

            this.#spriteAnim.once("animationcomplete-heron_animacion", () => {
                this.#spriteAnim.setVisible(false);
                this.#imagen.setVisible(true);
                this.#establecerOpacidadImagen(0.6);
                this.#avisando = false;
            });    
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
        return this.#pezDentro > 0;
    }
}