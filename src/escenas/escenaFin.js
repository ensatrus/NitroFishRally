export default class escenaFin extends Phaser.Scene{
    constructor(){
        super({key : 'escenaFin'});
    }

    create(){
        this.escenaActual;
        const bg = this.add.rectangle(0, 0, 800, 600, 0x000000, 0.5);
        bg.setDisplaySize(800, 600);
        bg.setOrigin(0, 0);
        bg.setDepth(-1);

        let botonSiguiente = this.add.rectangle(400, 200, 200, 50, 0xfff700);
        botonSiguiente.setInteractive();
        botonSiguiente.setScrollFactor(0);

        botonSiguiente.on("pointerdown", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start(this.escenaActual.configNivel.escenaSalida);
        });

        let botonReintentar = this.add.rectangle(400, 300, 200, 50, 0xfff700);
        botonReintentar.setInteractive();
        botonReintentar.setScrollFactor(0);

        botonReintentar.on("pointerdown", () => {
            this.escenaActual.scene.resume();
            this.scene.stop();
        });

        let botonMenu = this.add.rectangle(400, 400, 200, 50, 0xfff700);
        botonMenu.setInteractive();
        botonMenu.setScrollFactor(0);

        botonMenu.on("pointerdown", () => {
            this.escenaActual.scene.stop();
            this.escenaActual.scene.stop("escenaHUD");
            this.scene.stop();
            this.scene.start("menuPrincipal");
        });

        this.add.text(400, 200, "SIGUIENTE",{
            fontSize: "18px",
            fill: "#000000",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5).setAbove(botonSiguiente).setScrollFactor(0);

        this.add.text(400, 300, "REINTENTAR",{
            fontSize: "18px",
            fill: "#000000",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5).setAbove(botonReintentar).setScrollFactor(0);

        this.add.text(400, 400, "MENU PRINCIPAL",{
            fontSize: "18px",
            fill: "#000000",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5).setAbove(botonMenu).setScrollFactor(0);
    }

    setEscena(escena){
        this.escenaActual = escena;
    }
}