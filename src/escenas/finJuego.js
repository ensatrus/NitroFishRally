export default class finJuego extends Phaser.Scene{
    constructor(){
        super({key: "finJuego"});
    }

    create(){
        this.game.musicManager.reproducir("musicaMenu");
        const colorbotones = 0xffd700;
        
        this.add.rectangle(400, 300, 800, 600, 0x000000);

        let outline1 = this.add.rectangle(400, 100, 200, 50, colorbotones);

        outline1.setScrollFactor(0);

        this.add.text(400, 100, "Ganaste",{
            fontSize: "18px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5)

        this.botonMenuPrincipal = this.add.rectangle(400, 400, 200, 50, 0x3287d1);

        this.botonMenuPrincipal.setInteractive();
        this.botonMenuPrincipal.setScrollFactor(0);

        this.botonMenuPrincipal.on("pointerdown", () =>{
            this.scene.start("menuPrincipal");
        });

        this.textoDebug = this.add.text(400, 400, "Volver al \nMenú Principal",{
            fontSize: "18px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5)
        
        this.cameras.main.fadeIn(200, 0, 0, 0); 
    }
};


        