export default class Rock extends Phaser.Physics.Matter.Sprite {
    static #verticesCollider = new Map();

    #fuerzaEmpuje;
    #empujar;
    #scale;

    constructor(scene, x, y, textura, pez) {

        super(scene.matter.world, x, y, textura, null);

        this.#scale = 0.15 + (Math.abs(Math.floor(x)) % 5) / 40;
        const body = scene.matter.add.fromVertices(
            x,
            y,
            this.#obtenerVerticesCollider(scene, textura),
            { friction: 0 }
        );
        this.setExistingBody(body);
        this.pez = pez;
        this.#empujar = false;
        this.#fuerzaEmpuje = 6; // Fuerza aplicada

        this.setScale(this.#scale);
        this.setOrigin(0.5, 0.5);
        this.setStatic(true);

        this.scene.add.existing(this);

        this.#configurarColisiones();
    }

    #obtenerVerticesCollider(scene, textura) {
        const colliderKey = `${textura}Collider`;
        const tilemapData = scene.cache.tilemap.get(colliderKey);

        const imageLayer = tilemapData.data.layers.find((layer) => layer.type === "imagelayer");
        const objectLayer = tilemapData.data.layers.find((layer) => layer.type === "objectgroup");
        const collider = objectLayer && objectLayer.objects.find((object) => Array.isArray(object.polygon));

        const rotacion = Phaser.Math.DegToRad(collider.rotation || 0);
        const cos = Math.cos(rotacion);
        const sin = Math.sin(rotacion);
        const origenX = (objectLayer.x || 0) + collider.x - imageLayer.x - imageLayer.imagewidth / 2;
        const origenY = (objectLayer.y || 0) + collider.y - imageLayer.y - imageLayer.imageheight / 2;

        let verticesCollider = collider.polygon.map((punto) => {
            const x = origenX + punto.x;
            const y = origenY + punto.y;

            return {
                x: x * cos - y * sin,
                y: x * sin + y * cos
            };
        });

        return verticesCollider;
    }

    #configurarColisiones() {
        this.scene.matter.world.on('collisionstart', (e) => {
            e.pairs.forEach((p) => {
                const isRoca = p.bodyA.parent === this.body || p.bodyB.parent === this.body;
                const isPez = p.bodyA.parent === this.pez.body || p.bodyB.parent === this.pez.body;

                if (isRoca && isPez) {
                    this.#empujar = true;
                }
            });
        });

        this.scene.matter.world.on('afterupdate', () => {
            if (this.#empujar) {
                this.#empujar = false;
                this.#empujarPez(this.#fuerzaEmpuje);
            }
        });
    }

    #empujarPez(fuerza) {
        if (!this.pez) return;
        const angulo = Phaser.Math.Angle.Between(this.x, this.y, this.pez.x, this.pez.y);
        this.pez.setVelocity(Math.cos(angulo) * fuerza, Math.sin(angulo) * fuerza);
    }

    setFuerzaEmpuje(fuerza) {
        this.#fuerzaEmpuje = fuerza;
    }
}
