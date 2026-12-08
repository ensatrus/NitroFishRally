export default class MenuNiveles extends Phaser.Scene{
    constructor(){
        super({key: "menuNiveles"});
    }

    create(){

        this.desbloqueados = this.game.gameManager.desbloqueados;

        this.coloresDesbloqueado = [0xffd700, 0xa0a0a0]; 

        const fondo = this.add.rectangle(400, 300, 800, 600, 0x2E41B3);
        fondo.setDepth(-1);

        this.add.image(0, 0, "mapaJapon").setOrigin(0, 0);

        this.keys = {
            f1: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F1),
            f4: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F4),
            f5: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F5)
        }

        this.boton1 = this.add.rectangle(325, 500, 90, 50, this.coloresDesbloqueado[this.desbloqueados[0] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);

        this.boton1.on("pointerdown", () => this.scene.start("nivel1"));

        this.texto1 = this.add.text(325, 500, "Nivel 1", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setVisible(false);

        this.boton2 = this.add.rectangle(300, 275, 90, 50, this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);
            
        this.boton2.on("pointerdown", () => {
            if (this.desbloqueados[1]) this.scene.start("nivel2");
        });

        this.texto2 = this.add.text(300, 275, "Nivel 2", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setVisible(false);

        this.boton3 = this.add.rectangle(650, 160, 90, 50, this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);

        this.boton3.on("pointerdown", () => {
            if (this.desbloqueados[2]) this.scene.start("nivel3");
        });

        this.texto3 = this.add.text(650, 160, "Nivel 3", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setVisible(false);

        this.botones = [
            { boton: this.boton1, texto: this.texto1 },
            { boton: this.boton2, texto: this.texto2 },
            { boton: this.boton3, texto: this.texto3 }
        ];

        this.zona1 = this.add.circle(235, 440, 10, this.coloresDesbloqueado[this.desbloqueados[0] ? 0 : 1]);
        this.zona1.setDepth(10);
        this.zona2 = this.add.circle(450, 340, 10, this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1]);
        this.zona2.setDepth(10);
        this.zona3 = this.add.circle(550, 85, 10, this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1]);
        this.zona3.setDepth(10);

        const zonas = [this.zona1, this.zona2, this.zona3];

        this.zonaActiva = -1;

        zonas.forEach((zona, indice) => {
            if (this.desbloqueados[indice]) {
                zona.setInteractive({ useHandCursor: true });
            }

            zona.on('pointerover', () => {
                if (this.zonaActiva !== indice) {
                    zona.setScale(1.2);
                    zona.setFillStyle(0xffffff);
                }
            });

            zona.on('pointerout', () => {
                if (this.zonaActiva !== indice) {
                    zona.setScale(1);
                    zona.setFillStyle(this.coloresDesbloqueado[0]);
                }
            });

            zona.on('pointerdown', () => {
                const pulsada = (this.zonaActiva === indice);

                this.botones.forEach(grupo => {
                    grupo.boton.setVisible(false);
                    grupo.texto.setVisible(false);
                });

                zonas.forEach((z, i) => {
                    if (this.desbloqueados[i]) {
                        z.setScale(1);
                        z.setFillStyle(this.coloresDesbloqueado[0]);
                    }
                });

                if (pulsada) {
                    this.zonaActiva = -1;
                } else {
                    this.zonaActiva = indice;
                    zona.setScale(1.3);             
                    zona.setFillStyle(0xffffff);    
                    this.botones[indice].boton.setVisible(true);
                    this.botones[indice].texto.setVisible(true);
                }
            });
        });

        this.botonVolver = this.add.rectangle(100, 70, 100, 50, 0x3287d1);
        
        this.botonVolver.setInteractive();
        this.botonVolver.setScrollFactor(0);

        this.botonVolver.on("pointerdown", () => this.scene.start("menuPrincipal"));

        this.add.text(100, 70, "Volver",{
            fontSize: "25px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman"
            
        }).setOrigin(0.5).setAbove(this.botonVolver).setScrollFactor(0, 0);
        
        this.cameras.main.fadeIn(1000, 0, 0, 0); 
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


        