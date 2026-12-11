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

        const cuadro = this.add.ellipse(550, 210, 280, 200, 0xfffce3, 1);
        const triangle = this.add.triangle(400, 200,
                                           120, 30,
                                           140, 70,
                                           -30, 100,
                                           0xfffce3, 1);

        // Victoria o Derrota
        this.add.text(550, 160, this.resultado ? "VICTORIA" : "DERROTA", {
            fontSize: "30px",
            fill: this.resultado ? "#4ade80" : "#ef4444",
            fontFamily: "WRC_Bold"
        }).setOrigin(0.5);

        // Tiempo
        const minutos = String(Math.floor(this.tiempo / 60000)).padStart(2, "0");
        const segundos = String(Math.floor(this.tiempo / 1000) % 60).padStart(2, "0");
        const milisegundos = String(Math.floor(this.tiempo % 1000)).padStart(3, "0");

        this.add.text(550, 210, "Tiempo: " + minutos + ":" + segundos + ":" + milisegundos, {
            fontSize: "20px",
            fill: "#000000",
            fontFamily: "WRC_Bold"
        }).setOrigin(0.5);

        // Solo aparece si hay alguna medalla obtenida
        if (this.medalla) {
            let colorMedalla = "#cd7f32"; // Bronce
            if (this.medalla === "MEDALLA DE PLATA") colorMedalla = "#616161"; // Plata
            else if (this.medalla === "MEDALLA DE ORO") colorMedalla = "#ffd700"; // Oro
            else if (this.medalla === "TROFEO DE PLATINO") colorMedalla = "#0040ff"; // Platino

            this.add.text(550, 260, this.medalla, {
                fontSize: "20px",
                fill: colorMedalla,
                fontFamily: "WRC_Bold"
            }).setOrigin(0.5);
        }

        const crearBoton = (y, texto, accion) => {
            const boton = this.add.rectangle(550, y, 220, 50, 0xfff700);
            boton.setInteractive();
            boton.on("pointerdown", accion);
            this.add.text(550, y, texto, {
                fontSize: "18px",
                fill: "#000000",
                fontFamily: "WRC_Bold"
            }).setOrigin(0.5);
        };

        crearBoton(380, "SIGUIENTE", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start(this.escenaActual.configNivel.escenaSalida);
        });

        crearBoton(445, "REINTENTAR", () => {
            this.scene.stop();
            this.escenaActual.reiniciar();
        });

        crearBoton(510, "MENÚ PRINCIPAL", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start("menuPrincipal");
        });

        const peggy = this.add.image(200, 650, "peggy").setScale(0.7);

        this.tweens.add({
            targets: peggy,
            y: 500,
            duration: 300,
            ease: "Back.Out",
        });
    }
}