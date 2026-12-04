export default class Pez extends Phaser.Physics.Matter.Sprite{
    
    #controlFactor;
    #maxSpeedFactor;
    #drivingFrictionDivider;
    #frictionFactor;
    #marchaAtrasFrictionFactor;
    #marchaAtras;
    #stoppingFrictionDivider;
    #frenoDivider;
    #minSpeedForAuraFactor;
    #aceleracionDivider;
    #derrapeMargen;
    #ultimoChoque;
    #cooldownChoque;
    #maxPerdidaChoque;
    #velocidadPreChoque;



    constructor(scene, x, y, direccion, aceleracion, control, freno, multOverdrive) {
        super(scene, x, y);

        this.masa = aceleracion + control + freno;
        this.aceleracion = aceleracion;
        this.control = control;
        this.freno = freno;
        this.direccion = direccion;
        this.aura = 0;
        this.movido = false;
        this.multOverdrive = multOverdrive;
        this.margenOverdrive = 50000;

        this.#controlFactor = 4/6; // Sensibilidad de control, ajusta la velocidad de rotación del pez
        this.#maxSpeedFactor = 325; // Se divide este numero entre la masa para obtener la velocidad máxima del pez
        this.#drivingFrictionDivider = 900; // Se divide la masa entre este numero para obtener la fricción del pez al acelerar
        this.#frictionFactor = 0.035; // El valor máximo de fricción que puede tener el pez al no acelerar
        this.#marchaAtrasFrictionFactor = 0.04; // El valor máximo de fricción que puede tener el pez al ir marcha atrás
        this.#marchaAtras = -0.25; // Factor de aceleración al ir marcha atrás
        this.#stoppingFrictionDivider = 350; // Se divide el freno entre este numero para obtener la fricción del pez al frenar
        this.#frenoDivider = 2000; // Se divide la velocidad del pez entre este numero para obtener la fuerza de frenado
        this.#minSpeedForAuraFactor = 0.7; // Se multiplica este numero por la aceleración para obtener la velocidad mínima a partir de la cual el pez empieza a generar aura
        this.#aceleracionDivider = 11000; // Se divide la aceleración entre este numero para obtener la fuerza de aceleración del pez
        this.#derrapeMargen = 0.1; // Margen del derrape, el factor minimo por el que se multiplica la fricción del pez
        this.#ultimoChoque = 0; // Tiempo del último choque
        this.#cooldownChoque = 200; // Cooldown de perdida en ms 
        this.#maxPerdidaChoque = 40000; // Cantidad máxima de aura que puedes perder
        this.#velocidadPreChoque = { x: 0, y: 0 }; // Velocidad del pez antes del choque

        const { Bodies, Body } = Phaser.Physics.Matter.Matter;
        this.setScale(0.2);

        const cabeza = Bodies.circle(0, 0, 4, { isSensor: false, label: "cabeza" });
        const centro = Bodies.circle(-28, 0, 4, { isSensor: false, label: "centro" });
        const cola = Bodies.circle(28, 0, 4, { isSensor: false, label: "cola" });
        
        this.setExistingBody(Body.create({ parts: [cabeza, centro, cola] }));
        this.setPosition(x, y);
        this.setOrigin(0.5, 0.5);

        
        this.setFriction(0.01, 0.01, 30);
        this.setFixedRotation();
        this.setMass(this.masa);
        this.setBounce(0.4);

        this.keys = {
            a: this.scene.input.keyboard.addKey("A"),
            s: this.scene.input.keyboard.addKey("S"),
            w: this.scene.input.keyboard.addKey("W"),
            d: this.scene.input.keyboard.addKey("D"),
            space: this.scene.input.keyboard.addKey("SPACE"),
            left: this.scene.input.keyboard.addKey("LEFT"),
            right: this.scene.input.keyboard.addKey("RIGHT"),
            up: this.scene.input.keyboard.addKey("UP"),
            down: this.scene.input.keyboard.addKey("DOWN")
        };

        this.scene.add.existing(this);

        this.#configurarColisiones();
    }

    getSpeed() {
        const { x, y } = this.getVelocity();
        return Math.hypot(x, y);
    }

    getPolarRot(){
        return new Phaser.Math.Vector2().setToPolar(this.rotation);
    }

    getAura() {
        return this.aura;
    }

    getMovido() {
        return this.movido;
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);
        const velocidad = this.getVelocity();
        this.#velocidadPreChoque = { x: velocidad.x, y: velocidad.y };
    }

    actualizarPasoFisico() {

        const derrape = this.getDerrape();

        const giroIzq = this.keys.a.isDown || this.keys.left.isDown;
        const giroDch = this.keys.d.isDown || this.keys.right.isDown;
        const adelante = this.keys.w.isDown || this.keys.up.isDown;
        const atras = this.keys.s.isDown || this.keys.down.isDown;

        if (giroIzq) {
            this.rotar(-this.control * this.#controlFactor);
        }
        if (giroDch) {
            this.rotar(this.control * this.#controlFactor);
        }

        this.dirToAngle();

        const { x, y } = this.getVelocity();
        const rapidez = Math.hypot(x, y);

        if (rapidez > 0.01) {
            const rumboVelocidad = Math.atan2(y, x);
            const diferencia = Phaser.Math.Angle.Wrap(
                this.rotation - rumboVelocidad
            );

            const giroMaximo = Phaser.Math.DegToRad(this.#controlFactor);
            const giro = Phaser.Math.Clamp(diferencia, -giroMaximo, giroMaximo);

            const cos = Math.cos(giro);
            const sin = Math.sin(giro);

            this.setVelocity(
                x * cos - y * sin,
                x * sin + y * cos
            );
        }

        if (adelante) {
            if (this.getSpeed() < (this.#maxSpeedFactor / this.masa)) this.acelerar(1);
            this.setFrictionAir(derrape * this.masa / this.#drivingFrictionDivider);
            this.movido = true;
        } 
        else if (atras) {
            this.acelerar(this.#marchaAtras);
            this.setFrictionAir(derrape * this.#marchaAtrasFrictionFactor);
            this.movido = true;
        } 
        else {
            this.setFrictionAir(derrape * this.#frictionFactor);
        }

        if (this.keys.space.isDown) {
            if (this.getSpeed() > 0.1) this.frenar();
            this.setFrictionAir((this.freno + 2) / this.#stoppingFrictionDivider);
        }

        if (giroIzq && !giroDch) {
            this.play("pez_giroIzq", true);
            this.anims.timeScale = 1;
        } 
        else if (giroDch && !giroIzq) {
            this.play("pez_giroDch", true);
            this.anims.timeScale = 1;
        } 
        else if (adelante || atras) {
            this.play("pez_movimiento", true);
            this.anims.timeScale = Math.max(0.5, this.getSpeed() / 2);
        } 
        else {
            this.play("pez_idle", true);
            this.anims.timeScale = 1;
        }
    }


    actualizarAura(auraMax, dt) {
        const velocidad = this.getSpeed();
        const minVelocidad = 4 + this.#minSpeedForAuraFactor * (this.aceleracion + this.control - this.freno);

        const incrementoAura = Phaser.Math.Clamp(velocidad - minVelocidad, -minVelocidad, (this.masa)*(2/3)) * dt;

        this.aura = Math.max(0, Math.min(auraMax * this.multOverdrive + this.margenOverdrive, this.aura + incrementoAura));
    }

    acelerar(sentido){
        const fuerza = new Phaser.Math.Vector2()
                        .setToPolar(this.rotation, (21 +(this.aceleracion * this.masa)*0.72) * sentido / this.#aceleracionDivider);

        this.applyForce(fuerza);
    }

    frenar(){
        const antiderrape = (1 + this.#derrapeMargen*2) - this.getDerrape()

        const fuerza = new Phaser.Math.Vector2(this.getVelocity().x, this.getVelocity().y)
                                              .setLength(-this.freno* antiderrape * this.getSpeed()/this.#frenoDivider);

        this.applyForce(fuerza);
    }

    rotar(angulo) {
        this.direccion += angulo;
    }

    trasladarVelocidad(){
        ;

    }

    dirToAngle() {
        this.direccion %= 360;
        if (this.direccion > 180) {
            this.angle = this.direccion - 360;
        } 
        else {
            this.setAngle(this.direccion);
        }
    }

    getDerrape() {
        const { x, y } = this.getVelocity();
        const rapidez = Math.hypot(x, y);

        if (rapidez === 0) {
            return 0;
        }

        const seno = (
            Math.cos(this.rotation) * y -
            Math.sin(this.rotation) * x
        ) / rapidez;

        return Phaser.Math.Clamp(Math.abs(seno)+this.#derrapeMargen, 0, 1+this.#derrapeMargen);
    }

    getMaxSpeed() {
        return this.#maxSpeedFactor / this.masa;
    }

    getMultOverdrive() {
        return this.multOverdrive;
    }

    setAceleracion(aceleracion) {
        this.aceleracion = aceleracion;
        this.setMasa(this.aceleracion + this.control + this.freno);
    }

    setControl(control) {
        this.control = control;
        this.setMasa(this.aceleracion + this.control + this.freno);
    }

    setFreno(freno) {
        this.freno = freno;
        this.setMasa(this.aceleracion + this.control + this.freno);
    }
    
    setMasa(masa) {
        this.masa = masa;
        this.setMass(this.masa);
    }

    #configurarColisiones() {
        this.scene.matter.world.on('collisionstart', (e) => {
            e.pairs.forEach((p) => {

                if (p.bodyA.isSensor || p.bodyB.isSensor) return;

                const isPezA = p.bodyA.parent === this.body;
                const isPezB = p.bodyB.parent === this.body;

                if (isPezA || isPezB) {
                    const velocidad = this.#velocidadPreChoque;
                    const rapidez = Math.hypot(velocidad.x, velocidad.y);
                    const normal = p.collision.normal;
                    const factorIncidencia = rapidez > 0
                        ? Phaser.Math.Clamp(
                            Math.abs(velocidad.x * normal.x + velocidad.y * normal.y) / rapidez,
                            0,
                            1
                        )
                        : 0;

                    this.procesarChoque(factorIncidencia);
                }
            });
        });
    }

    procesarChoque(factorIncidencia = 1) {
        const tiempoActual = this.scene.time.now;
        if (tiempoActual - this.#ultimoChoque < this.#cooldownChoque) return;

        const rapidez = Math.hypot(this.#velocidadPreChoque.x, this.#velocidadPreChoque.y);
        const factorVelocidad = Phaser.Math.Clamp(rapidez / this.getMaxSpeed(), 0, 1);
        const auraPerdida = factorVelocidad * this.#maxPerdidaChoque * factorIncidencia;

        if (auraPerdida > 0) {
            this.aura = Math.max(0, this.aura - auraPerdida);
            this.#ultimoChoque = tiempoActual;
        }
    }
}