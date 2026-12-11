export default class escenaPausa extends Phaser.Scene{
    constructor(){
        super({key : 'escenaPausa'});
    }

    create(){
        this.escenaActual;
        const bg = this.add.rectangle(0, 0, 800, 600, 0x000000, 0.5);
        bg.setDisplaySize(800, 600);
        bg.setOrigin(0, 0);
        bg.setDepth(-1);

        let botonReanudar = this.add.rectangle(400, 200, 200, 50, 0xfff700);
        botonReanudar.setInteractive();
        botonReanudar.setScrollFactor(0);

        botonReanudar.on("pointerdown", () => {
            this.escenaActual.scene.resume();
            this.scene.stop();
        });

        let botonReintentar = this.add.rectangle(400, 300, 200, 50, 0xfff700);
        botonReintentar.setInteractive();
        botonReintentar.setScrollFactor(0);

        botonReintentar.on("pointerdown", () => {
            this.escenaActual.reiniciar();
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

        this.add.text(400, 200, "REANUDAR",{
            fontSize: "20px",
            fill: "#000000",
            fontFamily: "WRC_Bold"
        }).setOrigin(0.5).setAbove(botonReanudar).setScrollFactor(0);

        this.add.text(400, 300, "REINTENTAR",{
            fontSize: "20px",
            fill: "#000000",
            fontFamily: "WRC_Bold"
        }).setOrigin(0.5).setAbove(botonReintentar).setScrollFactor(0);

        this.add.text(400, 400, "MENU PRINCIPAL",{
            fontSize: "20px",
            fill: "#000000",
            fontFamily: "WRC_Bold"
        }).setOrigin(0.5).setAbove(botonMenu).setScrollFactor(0);
        
        this.enter = this.input.keyboard.addKey("Enter");
        this.escape = this.input.keyboard.addKey("Esc");
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.enter) || Phaser.Input.Keyboard.JustDown(this.escape)) {
            this.escenaActual.scene.resume();
            this.scene.stop();
        }
    }

    setEscena(escena){
        this.escenaActual = escena;
    }
}