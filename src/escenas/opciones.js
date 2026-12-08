export default class Opciones extends Phaser.Scene{
    constructor(){
        super({key: "opciones"});
    }

    create(){

    

        this.add.rectangle(400, 300, 800, 600, 0x333333);
        
        

        let boton1 = this.add.rectangle(400, 100, 200, 50, 0x3287d1);

        boton1.setInteractive();
        boton1.setScrollFactor(0);

        boton1.on("pointerdown", () => {
            this.game.gameManager.resetProgress();
            console.log("Progreso reiniciado.");
        });

        this.add.text(400, 100, "Reiniciar Progreso",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

        let boton2 = this.add.rectangle(400, 200, 200, 50, 0x3287d1);

        boton2.setInteractive();
        boton2.setScrollFactor(0);

        boton2.on("pointerdown", () =>{});

        this.add.text(400, 200, "",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

        let boton3 = this.add.rectangle(400, 300, 200, 50, 0x3287d1);

        boton3.setInteractive();
        boton3.setScrollFactor(0);

        boton3.on("pointerdown", () => {});

        this.add.text(400, 300, "",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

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
};


        