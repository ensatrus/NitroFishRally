export default class MenuNiveles extends Phaser.Scene{
    constructor(){
        super({key: "menuNiveles"});
    }

    create(){

        this.desbloqueados = this.game.gameManager.desbloqueados;

        this.coloresDesbloqueado = [0x3287d1, 0x404040]; 

        this.add.rectangle(400, 300, 800, 600, 0x333333);

        this.keys = {
            f1: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F1),
            f4: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F4),
            f5: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F5)
        }
        
        

        this.boton1 = this.add.rectangle(400, 100, 200, 50, this.coloresDesbloqueado[this.desbloqueados[0] ? 0 : 1]);

        this.boton1.setInteractive();
        this.boton1.setScrollFactor(0);

        this.boton1.on("pointerdown", () => this.scene.start("nivel1"));

        this.add.text(400, 100, "Nivel 1",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

        this.boton2 = this.add.rectangle(400, 200, 200, 50, this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1]);

        this.boton2.setInteractive();
        this.boton2.setScrollFactor(0);

        this.boton2.on("pointerdown", () => {
            if (this.desbloqueados[1]) {
                this.scene.start("nivel2");
            }
            else{
                console.log("Nivel 2 bloqueado. Completa el nivel 1 para desbloquearlo. (f1 para desbloquar todo)");
            }
        });

        this.add.text(400, 200, "Nivel 2",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

        this.boton3 = this.add.rectangle(400, 300, 200, 50, this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1]);

        this.boton3.setInteractive();
        this.boton3.setScrollFactor(0);

        this.boton3.on("pointerdown", () => {
            if (this.desbloqueados[2]) {
                this.scene.start("nivel3");
            }
            else{
                console.log("Nivel 3 bloqueado. Completa el nivel 2 para desbloquearlo. (f1 para desbloquar todo)");
            }
        });

        this.add.text(400, 300, "Nivel 3",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
        }).setOrigin(0.5)

        this.botonVolver = this.add.rectangle(100, 100, 150, 50, 0x3287d1);
        
        this.botonVolver.setInteractive();
        this.botonVolver.setScrollFactor(0);

        this.botonVolver.on("pointerdown", () => this.scene.start("menuPrincipal"));

        this.add.text(100, 100, "Volver",{
            fontSize: "18px",
            fill: "#ffffff",
            fontStyle: "bold",
            fontFamily: "Arial"
            
        }).setOrigin(0.5).setAbove(this.botonVolver).setScrollFactor(0, 0);
        
        this.cameras.main.fadeIn(200, 0, 0, 0); 
    }

    update(){
        if (Phaser.Input.Keyboard.JustDown(this.keys.f1)) {
            this.desbloqueados = [true, true, true];
            this.game.gameManager.desbloqueados = this.desbloqueados;
            console.log("Todos los niveles desbloqueados.");
        }

        this.boton2.fillColor = this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1];
        this.boton3.fillColor = this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1];
    }
};


        