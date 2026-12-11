export default class menuFinal extends Phaser.Scene {
    constructor() {
        super({ key: 'menuFinal' });
    }

    setDatos(escena, resultado, medalla , tiempo) {
        this.escenaActual = escena;
        this.resultado = resultado;
        this.medalla = medalla;
        this.tiempo = tiempo;
    }

    create() {
        this.game.musicManager.reproducir("musicaMenu");
        // Fondo semitransparente detrás 
        const bg = this.add.rectangle(0, 0, 800, 600, 0x000000, 0.5);
        bg.setOrigin(0, 0);

        const cuadro = this.add.rectangle(400, 320, 420, 420, 0x333333, 0.95);

        // Victoria o Derrota
        this.add.text(400, 160, this.resultado ? "VICTORIA" : "DERROTA", {
            fontSize: "30px",
            fill: this.resultado ? "#4ade80" : "#ef4444",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5);

        // Tiempo
        const minutos = String(Math.floor(this.tiempo / 60000)).padStart(2, "0");
        const segundos = String(Math.floor(this.tiempo / 1000) % 60).padStart(2, "0");
        const milisegundos = String(Math.floor(this.tiempo % 1000)).padStart(3, "0");

        this.add.text(400, 210, "Tiempo: " + minutos + ":" + segundos + ":" + milisegundos, {
            fontSize: "20px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5);

        // Solo aparece si hay alguna medalla obtenida
        if (this.medalla) {
            let colorMedalla = "#cd7f32"; // Bronce
            if (this.medalla === "MEDALLA DE PLATA") colorMedalla = "#e2e8f0"; // Plata
            else if (this.medalla === "MEDALLA DE ORO") colorMedalla = "#ffd700"; // Oro
            else if (this.medalla === "TROFEO DE PLATINO") colorMedalla = "#E5E4E2"; // Platino

            this.add.text(400, 260, this.medalla, {
                fontSize: "20px",
                fill: colorMedalla,
                fontStyle: "bold",
                fontFamily: "Arial"
            }).setOrigin(0.5);
        }

        const crearBoton = (y, texto, accion) => {
            const boton = this.add.rectangle(400, y, 220, 50, 0x3287d1);
            boton.setInteractive();
            boton.on("pointerdown", accion);
            this.add.text(400, y, texto, {
                fontSize: "18px",
                fill: "#ffffff",
                fontStyle: "bold",
                fontFamily: "Arial"
            }).setOrigin(0.5);
        };

        crearBoton(340, "SIGUIENTE", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start(this.escenaActual.configNivel.escenaSalida);
        });

        crearBoton(405, "REINTENTAR", () => {
            this.scene.stop();
            this.escenaActual.reiniciar();
        });

        crearBoton(470, "MENÚ PRINCIPAL", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start("menuPrincipal");
        });
    }
}