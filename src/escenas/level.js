import CameraManager from "../managers/CameraManager.js";
import HUDManager from "../managers/HUDManager.js";
import Warning from "../gameObjects/warning.js";
import Meta from "../gameObjects/meta.js";

export default class Level extends Phaser.Scene {
    #nivelFinalizado = false;

    constructor(config) {
        const escalaMapa = config.escalaMapa === undefined ? 1 : config.escalaMapa;
        const auraMaxima = config.auraMaxima === undefined ? 5000 : config.auraMaxima;

        super({ key: config.key });

        this.configNivel = {
            key: config.key,
            nivel: config.nivel,
            mapa: config.mapa,
            fondo: config.fondo,
            escalaMapa: escalaMapa,
            auraMaxima: auraMaxima,
            escenaSalida: config.escenaSalida || "menuNiveles"
        };
    }

    create() {
        this.#nivelFinalizado = false;

        const {fondo, escalaMapa, mapa, auraMaxima, escenaSalida} = this.configNivel;

        if (fondo) {
            this.add.image(0, 0, fondo)
                .setScale(escalaMapa)
                .setOrigin(0, 0)
                .setDepth(-1);
        }

        const modoInversion = this.game.gameManager.getModoInversion();
        let hudescena;
        if (!modoInversion) {
            this.scene.launch("escenaHUD");
            this.scene.bringToTop("escenaHUD");
            hudescena = this.scene.get("escenaHUD");
        }

        this.auraMaxima = auraMaxima;
        this.game.gameManager.construirNivel(this, mapa, escalaMapa);
        this.auraOverdrive = this.auraMaxima * this.pez.getMultOverdrive();
        this.pez.setDepth(1);
        this.inicioTimer;
        this.timerIniciado = false;

        this.teclaGanar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F10);

        this.HUDManager = modoInversion
            ? null
            : new HUDManager(hudescena, this.pez.getMultOverdrive(), escenaSalida);
        this.CameraManager = new CameraManager(this);
        this.matter.world.debugConfig.showStaticBody = true;
        this.game.gameManager.applyDebugToScene(this);
        if (this.HUDManager) {
            this.HUDManager.actualizarAuraHUD(0, this.auraMaxima);
        }

        this.escenaPausa = this.scene.get("escenaPausa");
        this.escenaPausa.setEscena(this);

        this.escenaFin = this.scene.get("escenaFin");
        this.escenaFin.setEscena(this);

        const mundo = this.matter.world;
        this.actualizarPez = () => this.pez.actualizarPasoFisico();
        mundo.on("beforeupdate", this.actualizarPez);
        mundo.on("collisionstart", this.warningTrigger);
        mundo.on("collisionstart", this.winTrigger);

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            mundo.off("beforeupdate", this.actualizarPez);
            mundo.off("collisionstart", this.warningTrigger);
            mundo.off("collisionstart", this.winTrigger)
        });

        this.restart = this.input.keyboard.addKey("R");
        this.enter = this.input.keyboard.addKey("Enter");
        this.escape = this.input.keyboard.addKey("Esc");
    }

    update(t, dt) {
        this.pez.actualizarAura(this.auraMaxima, dt);
        let tiempoTranscurrido = this.timerIniciado ? this.sys.game.loop.time - this.inicioTimer : 0;

        if (this.pez.getMovido() && !this.timerIniciado) {
            this.inicioTimer = this.sys.game.loop.time;
            this.timerIniciado = true;
        }

        if (this.HUDManager) {
            this.HUDManager.actualizarHUD(this.pez.getAura(), this.auraMaxima, tiempoTranscurrido, this.pez.getSpeed());
        }
        this.CameraManager.update(t, dt);

        if (Phaser.Input.Keyboard.JustDown(this.restart)) {
            this.scene.stop("escenaHUD");
            this.scene.restart();
        }

        if (Phaser.Input.Keyboard.JustDown(this.enter) || Phaser.Input.Keyboard.JustDown(this.escape)) {
            this.pausar();
        }

        if (Phaser.Input.Keyboard.JustDown(this.teclaGanar) && !this.#nivelFinalizado) {
            this.#nivelFinalizado = true;
            // Si no te habías movido aún, simula un tiempo rápido de oro (ej. 10 segundos = 10000 ms)
            const tiempoFinal = this.timerIniciado ? (this.sys.game.loop.time - this.inicioTimer) : 10000;
    
            // Si quieres forzar también el aura al máximo para probar el Platino al instante, usa this.auraOverdrive en el 4º parámetro:
            this.game.gameManager.terminarNivel(
                this, 
                tiempoFinal, 
                this.configNivel.nivel, 
                this.auraMaxima*this.auraOverdrive + this.pez.getAura(), // <-- Cambia esto por this.auraOverdrive si quieres probar Platino sin llenar la barra
                this.auraMaxima, 
                this.auraOverdrive
            );
    
            this.scene.stop("escenaHUD");
            this.events.emit("finNivel");
        }
    }

    warningTrigger = ({ pairs }) => {
        for (const pair of pairs) {
            const objetoA = pair.bodyA.parent.gameObject;
            const objetoB = pair.bodyB.parent.gameObject;

            const warning = objetoA instanceof Warning? objetoA: 
                            objetoB instanceof Warning? objetoB
                            : null;

            const otroObjeto = warning === objetoA ? objetoB : objetoA;

            if (warning && otroObjeto === this.pez) {
                warning.actualizarWarning();
            }
        }
    }

    winTrigger = ({pairs}) =>{
        if (!this.#nivelFinalizado){
            for (const pair of pairs) {
                const objetoA = pair.bodyA.parent.gameObject;
                const objetoB = pair.bodyB.parent.gameObject;

                const meta = objetoA instanceof Meta? objetoA: 
                                objetoB instanceof Meta? objetoB
                                : null;

                const otroObjeto = meta === objetoA ? objetoB : objetoA;

                if (meta && otroObjeto === this.pez) {
                    this.#nivelFinalizado = true;
                    this.game.gameManager.terminarNivel(this, this.sys.game.loop.time - this.inicioTimer, meta.nivel, this.pez.getAura(), this.auraMaxima, this.auraOverdrive);
                    this.scene.stop("escenaHUD");
                    // this.scene.start(this.configNivel.escenaSalida);
                    this.events.emit("finNivel");
                    return;
                }
            }
        }
    }

    pausar() {
        this.scene.pause();
        this.scene.launch("escenaPausa");
    }

    reiniciar() {
        this.scene.stop("escenaHUD");
        this.scene.stop("escenaPausa");
        this.scene.restart();
    }
}