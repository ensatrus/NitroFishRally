export default class Opciones extends Phaser.Scene{
    constructor(){
        super({key: "opciones"});
    }

    create(){
        this.game.musicManager.reproducir("musicaMenu");
        const colorbotones = 0xffd700;
        
        this.add.rectangle(400, 300, 800, 600, 0x000000);

        let boton1 = this.add.rectangle(400, 100, 200, 50, colorbotones);

        boton1.setInteractive();
        boton1.setScrollFactor(0);

        boton1.on("pointerdown", () => {
            this.game.gameManager.resetProgress();
            console.log("Progreso reiniciado.");
        });

        this.add.text(400, 100, "Reiniciar Progreso",{
            fontSize: "18px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5)

        this.botonDebug = this.add.rectangle(400, 200, 200, 50, 0x3287d1);

        this.botonDebug.setInteractive();
        this.botonDebug.setScrollFactor(0);

        this.botonDebug.on("pointerdown", () =>{
            this.game.gameManager.toggleDebug(this.game);
            this.actualizarBotonDebug();
        });

        this.textoDebug = this.add.text(400, 200, "",{
            fontSize: "18px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5)
        this.actualizarBotonDebug();

        this.botonModoInversion = this.add.rectangle(400, 300, 300, 50, 0xd13232);

        this.botonModoInversion.setInteractive();
        this.botonModoInversion.setScrollFactor(0);

        this.botonModoInversion.on("pointerdown", () => {
            this.game.gameManager.toggleModoInversion();
            this.actualizarBotonModoInversion();
        });

        this.textoModoInversion = this.add.text(400, 300, "",{
            fontSize: "16px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5)
        this.actualizarBotonModoInversion();

        let botonVolver = this.add.rectangle(50, 70, 200, 50, 0xffd700);
        
        botonVolver.setInteractive();
        botonVolver.setScrollFactor(0);

        botonVolver.on("pointerdown", () => this.scene.start("menuPrincipal"));

        this.add.text(100, 70, "Volver",{
            fontSize: "25px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
            
        }).setOrigin(0.5).setAbove(botonVolver).setScrollFactor(0, 0);
        
        this.cameras.main.fadeIn(200, 0, 0, 0); 
    }
    actualizarBotonDebug(){
        const debugActivo = this.game.gameManager.getDebug();
        this.botonDebug.setFillStyle(debugActivo ? 0x00d0d0 : 0xd13232);
        this.textoDebug.setText(`Debug: ${debugActivo ? "Activado" : "Desactivado"}`);
    }

    actualizarBotonModoInversion() {
        const modoInversionActivo = this.game.gameManager.getModoInversion();
        this.botonModoInversion.setFillStyle(modoInversionActivo ? 0x00d0d0 : 0xd13232);
        this.textoModoInversion.setText(`Modo inversivo: ${modoInversionActivo ? "Activado" : "Desactivado"}`);
    }
};


        