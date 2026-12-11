export default class MenuNiveles extends Phaser.Scene{
    constructor(){
        super({key: "menuNiveles"});
    }

    create(){
        this.game.musicManager.reproducir("musicaMenu");
        this.desbloqueados = this.game.gameManager.desbloqueados;

        this.coloresDesbloqueado = [0xffd700, 0xa0a0a0]; 

        const colorfondo = 0x2E41B3;

        const fondo = this.add.rectangle(this.scale.width + 85, this.scale.height / 2, 700, this.scale.height * 2.5, colorfondo);
        fondo.setDepth(-3);
        fondo.setAngle(40);

        const fondoIzq = this.add.rectangle(-25, this.scale.height / 2, 700, this.scale.height * 2.5, colorfondo);
        fondoIzq.setDepth(-2);
        fondoIzq.setAngle(40);

        const campo = this.add.image(0, 0, "campoPreview");
        const ciudad = this.add.image(0, 0, "ciudadPreview");
        const montana = this.add.image(0, 0, "montanaPreview");

        

        campo.setDisplaySize(1920, 1080);
        campo.setOrigin(0, 0);
        campo.setDepth(-4);
        campo.setScale(0.6);
        campo.x = -150;

        ciudad.setDisplaySize(1920, 1080);
        ciudad.setOrigin(1, 1);
        ciudad.setDepth(-4);
        ciudad.setScale(0.6);
        ciudad.x = this.scale.width + 350;
        ciudad.y = this.scale.height;

        montana.setDisplaySize(1920, 1080);
        montana.setOrigin(0, 0);
        montana.setDepth(-4);
        montana.setScale(0.6);
        montana.x = -150 ;

        this.add.image(0, 0, "mapaJapon").setOrigin(0, 0).setDepth(-1);

        this.keys = {
            f1: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F1),
            f4: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F4),
            f5: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F5)
        }

        this.boton1 = this.add.rectangle(680, 530, 260, 50, this.coloresDesbloqueado[this.desbloqueados[0] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);

        this.boton1.on("pointerdown", () => this.scene.start("nivel1"));

        this.texto1 = this.add.text(350, 500, "Campo", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman",
            backgroundColor: "#000000", 
            padding: {                
                left: 12,
                right: 12,
                top: 6,
                bottom: 6
            }
        }).setOrigin(0.5).setVisible(false);

        this.boton2 = this.add.rectangle(680, 530, 260, 50, this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);
            
        this.boton2.on("pointerdown", () => {
            if (this.desbloqueados[1]) this.scene.start("nivel2");
        });

        this.texto2 = this.add.text(300, 275, "Ciudad", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman",
            backgroundColor: "#000000", 
            padding: {                
                left: 12,
                right: 12,
                top: 6,
                bottom: 6
            }
        }).setOrigin(0.5).setVisible(false);

        this.boton3 = this.add.rectangle(680, 530, 260, 50, this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1])
            .setInteractive({ useHandCursor: true })
            .setScrollFactor(0)
            .setVisible(false);

        this.boton3.on("pointerdown", () => {
            if (this.desbloqueados[2]) this.scene.start("nivel3");
        });

        this.texto3 = this.add.text(650, 160, "Montaña", {
            fontSize: "22px", 
            fill: "#ffffff", 
            fontFamily: "WRC_Roman",
            backgroundColor: "#000000", 
            padding: {                
                left: 12,
                right: 12,
                top: 6,
                bottom: 6
            }
        }).setOrigin(0.5).setVisible(false);

        this.textoJugar = this.add.text(610, 530, "JUGAR", {
            fontSize: "26px", 
            fill: "#000000", 
            fontFamily: "WRC_Roman",
            //stroke: '#000000', // Color del borde 
            //strokeThickness: 5 
        }).setOrigin(0.5).setVisible(false);

        this.botones = [
            { boton: this.boton1, texto: this.texto1, zona: fondoIzq, imagen: campo },
            { boton: this.boton2, texto: this.texto2, zona: fondo, imagen: ciudad },
            { boton: this.boton3, texto: this.texto3, zona: fondoIzq, imagen: montana  }
        ];

        this.zona1 = this.add.circle(235, 440, 10, this.coloresDesbloqueado[this.desbloqueados[0] ? 0 : 1]);
        this.zona1.setDepth(10);
        this.zona2 = this.add.circle(450, 340, 10, this.coloresDesbloqueado[this.desbloqueados[1] ? 0 : 1]);
        this.zona2.setDepth(10);
        this.zona3 = this.add.circle(550, 85, 10, this.coloresDesbloqueado[this.desbloqueados[2] ? 0 : 1]);
        this.zona3.setDepth(10);

        const zonas = [this.zona1, this.zona2, this.zona3];
        this.zonas = zonas;
        this.estadoDesbloqueos = [...this.desbloqueados];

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
                if (!this.desbloqueados[indice]) return;

                const pulsada = (this.zonaActiva === indice);

                this.botones.forEach(grupo => {
                    grupo.boton.setVisible(false);
                    grupo.texto.setVisible(false);                  
                    this.textoJugar.setVisible(false);
                });

                zonas.forEach((z, i) => {
                    if (this.desbloqueados[i]) {
                        z.setScale(1);
                        z.setFillStyle(this.coloresDesbloqueado[0]);
                    }
                });

                if (pulsada) {
                    this.zonaActiva = -1;
                    [fondo, fondoIzq].forEach(rect => {
                        this.tweens.killTweensOf(rect);
                        rect.setVisible(true);
                        this.tweens.add({
                            targets: rect,
                            alpha: 1,
                            duration: 250,
                            ease: 'Power2'
                        });
                    });
                } 
                else {
                    this.zonaActiva = indice;
                    zona.setScale(1.3);             
                    zona.setFillStyle(0xffffff);    
                    this.botones[indice].boton.setVisible(true);
                    this.botones[indice].texto.setVisible(true);
                    this.textoJugar.setVisible(true);

                    const oRect = (this.botones[indice].zona == fondoIzq) ? fondo : fondoIzq;
                    const aRect = this.botones[indice].zona;

                    const mostrarNuevo = () => {
                        this.botones.forEach((grupo, i) => {
                            grupo.imagen.setVisible(i === indice);
                        });

                        this.tweens.killTweensOf(aRect);
                        this.tweens.add({
                            targets: aRect,
                            alpha: 0,
                            duration: 250,
                            ease: 'Power2',
                            onComplete: () => {
                                aRect.setVisible(false);
                            }
                        });
                    };

                    
                    if (oRect.alpha < 1 || !oRect.visible) {
                        this.tweens.killTweensOf(oRect);
                        oRect.setVisible(true);
                        this.tweens.add({
                            targets: oRect,
                            alpha: 1,
                            duration: 250,
                            ease: 'Power2',
                            onComplete: () => {
                                mostrarNuevo();
                            }
                        });
                    } 
                    else if (aRect.alpha < 1 || !aRect.visible) {
                        this.tweens.killTweensOf(aRect);
                        aRect.setVisible(true);
                        this.tweens.add({
                            targets: aRect,
                            alpha: 1,
                            duration: 250,
                            ease: 'Power2',
                            onComplete: () => {
                                mostrarNuevo();
                            }
                        });
                    }                     
                    else {                        
                        mostrarNuevo();
                    }
                }
            });
        });

        this.botonVolver = this.add.rectangle(50, 70, 200, 50, 0xffd700);
        
        this.botonVolver.setInteractive();
        this.botonVolver.setScrollFactor(0);

        this.botonVolver.on("pointerdown", () => this.scene.start("menuPrincipal"));

        this.add.text(100, 70, "Volver",{
            fontSize: "25px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
            
        }).setOrigin(0.5).setAbove(this.botonVolver).setScrollFactor(0, 0);
        
        this.cameras.main.fadeIn(1000, 0, 0, 0); 
    }

    update(){
        if (Phaser.Input.Keyboard.JustDown(this.keys.f1)) {
            this.game.gameManager.desbloqueados = [true, true, true];
            console.log("Todos los niveles desbloqueados.");
        }

        this.desbloqueados = this.game.gameManager.desbloqueados;

        this.botones.forEach(({ boton }, indice) => {
            const desbloqueado = this.desbloqueados[indice];
            boton.setFillStyle(this.coloresDesbloqueado[desbloqueado ? 0 : 1]);

            if (desbloqueado !== this.estadoDesbloqueos[indice]) {
                if (this.zonaActiva !== indice) {
                    this.zonas[indice].setFillStyle(this.coloresDesbloqueado[desbloqueado ? 0 : 1]);
                }
                this.estadoDesbloqueos[indice] = desbloqueado;
            }

            const zona = this.zonas[indice];
            const interactiva = zona.input && zona.input.enabled;
            if (desbloqueado && !interactiva) {
                zona.setInteractive({ useHandCursor: true });
            } else if (!desbloqueado && interactiva) {
                zona.disableInteractive();
            }
        });
    }
};


        