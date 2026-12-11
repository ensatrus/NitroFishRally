/**
 * Escena principal.
 * @extends Phaser.Scene
 */

export default class MenuPrincipal extends Phaser.Scene{
    constructor(){
        super({key: "menuPrincipal"});
    }

    preload(){
	   
	}

    create(){
        this.add.image(50, 50, "titulo640x480").setOrigin(0, 0).setScale(0.7);

        let botonJugar = this.add.rectangle(300, 250, 250, 50, 0x000000, 0);
        let botonGaraje = this.add.rectangle(260, 325, 250, 50, 0x000000, 0);
        let botonPalmares = this.add.rectangle(220, 400, 250, 50, 0x000000, 0);
        let botonOpciones = this.add.rectangle(180, 475, 250, 50, 0x000000, 0);

        botonJugar.setInteractive();
        botonGaraje.setInteractive();
        botonPalmares.setInteractive();
        botonOpciones.setInteractive();

        botonJugar.on("pointerdown", () => {
            this.scene.start("menuNiveles"); 
        });

        botonGaraje.on("pointerdown", () => {
            this.scene.start("garaje"); 
        });

        botonPalmares.on("pointerdown", () => {
            this.scene.start("palmares"); 
        });

        botonOpciones.on("pointerdown", () => {
            this.scene.start("opciones"); 
        });

        const textoJugar = this.add.text(300, 250, "JUGAR",{
            fontSize: "40px",
            fill: "#a0a0a0",
            fontFamily: "WRC_Roman"
            //fontFamily: "Velocidad"
        }).setOrigin(0.5)

        const textoGaraje = this.add.text(260, 325, "GARAJE",{
            fontSize: "40px",
            fill: "#a0a0a0",
            fontFamily: "WRC_Roman"
            //fontFamily: "Velocidad"
        }).setOrigin(0.5)

        const textoPalmares = this.add.text(220, 400, "PALMARÉS",{
            fontSize: "40px",
            fill: "#a0a0a0",
            fontFamily: "WRC_Roman"
            //fontFamily: "Velocidad"
        }).setOrigin(0.5)

        const textoOpciones = this.add.text(180, 475, "OPCIONES",{
            fontSize: "40px",
            fill: "#a0a0a0",
            fontFamily: "WRC_Roman"
            //fontFamily: "Velocidad"
        }).setOrigin(0.5)

        const textos = [textoJugar, textoGaraje, textoPalmares, textoOpciones];

        const seleccionarTexto = (textoActivo) => {
            textos.forEach(texto => {
                texto.setColor('#7a7a7a');
                texto.setScale(1);
            });
            textoActivo.setColor('#ffd700');
            textoActivo.setScale(1.15);
        };

        botonJugar.on("pointerover", () => {
            seleccionarTexto(textoJugar);
            if (!secuenciaActiva) {
                secuenciaActiva = true;
                indiceNivel = 0;
                reproducirSiguienteNivel();
            }
        });

        botonJugar.on("pointerout", () => {
            secuenciaActiva = false;
            videosNiveles.forEach(vid => {
                vid.off("complete");
                this.tweens.killTweensOf(vid);
                this.tweens.add({
                    targets: vid,
                    alpha: 0,
                    duration: 300,
                    onComplete: () => vid.stop()
                });
            });
        });

        botonGaraje.on("pointerover", () => {
            seleccionarTexto(textoGaraje);
            this.tweens.killTweensOf(garajeVideo);
            garajeVideo.play(true);

            this.tweens.add({
                targets: garajeVideo,
                alpha: 1,
                duration: 300,
                ease: 'Power2'
            });
        });

        botonGaraje.on("pointerout", () => {
            this.tweens.killTweensOf(garajeVideo);

            this.tweens.add({
                targets: garajeVideo,
                alpha: 0,
                duration: 300,
                ease: 'Power2',
                onComplete: () => {
                    garajeVideo.stop();
                }
            });
        });

        botonPalmares.on("pointerover", () => {
            seleccionarTexto(textoPalmares);
            this.tweens.killTweensOf(palmaresVideo);
            palmaresVideo.play(true);

            this.tweens.add({
                targets: palmaresVideo,
                alpha: 1,
                duration: 300,
                ease: 'Power2'
            });
        });

        botonPalmares.on("pointerout", () => {
            this.tweens.killTweensOf(palmaresVideo);

            this.tweens.add({
                targets: palmaresVideo,
                alpha: 0,
                duration: 300,
                ease: 'Power2',
                onComplete: () => {
                    palmaresVideo.stop();
                }
            });
        });

        botonOpciones.on("pointerover", () => {
            seleccionarTexto(textoOpciones);
            this.tweens.killTweensOf(settingsVideo);
            settingsVideo.play(true);

            this.tweens.add({
                targets: settingsVideo,
                alpha: 1,
                duration: 300,
                ease: 'Power2'
            });
        });

        botonOpciones.on("pointerout", () => {
            this.tweens.killTweensOf(settingsVideo);
    
            this.tweens.add({
                targets: settingsVideo,
                alpha: 0,
                duration: 300,
                ease: 'Power2',
                onComplete: () => {
                    settingsVideo.stop(); 
                }
            });
        });

        seleccionarTexto(textoJugar);

        //fondo
        const fondoRect = this.add.rectangle(-110, this.scale.height / 2, 700, this.scale.height * 2, 0x000000);
        fondoRect.setDepth(-10);
        fondoRect.setAngle(30);

         const videoEjemplo = this.add.video(this.scale.width / 2, this.scale.height / 2, "videoEjemplo");
        videoEjemplo.setDisplaySize(this.scale.width, this.scale.height);
        videoEjemplo.setDepth(-11);

        videoEjemplo.play(true);

        const clavesNiveles = ["Nivel1Video", "Nivel2Video", "Nivel3Video"];
        const videosNiveles = clavesNiveles.map(clave => {
            const vid = this.add.video(this.scale.width / 2, this.scale.height / 2, clave);
            vid.setMute(true);
            vid.setDepth(-10.5);
            vid.setAlpha(0);
            vid.on("play", () => vid.setScale(0.72));
            return vid;
        });

        let indiceNivel = 0;
        let secuenciaActiva = false;

        const reproducirSiguienteNivel = () => {
            if (!secuenciaActiva) return;

            const actual = videosNiveles[indiceNivel];
            actual.play(false);

            this.tweens.killTweensOf(actual);
            this.tweens.add({ targets: actual, alpha: 1, duration: 300 });

            actual.once("complete", () => {
                if (!secuenciaActiva) return;

                this.tweens.add({
                    targets: actual,
                    alpha: 0,
                    duration: 300,
                    onComplete: () => actual.stop()
                });

                indiceNivel = (indiceNivel + 1) % videosNiveles.length;
                reproducirSiguienteNivel();
            });
        };

        const garajeVideo = this.add.video(this.scale.width / 2, this.scale.height / 2, "garajeVideo");
        garajeVideo.setMute(true);
        garajeVideo.on("play", () => {
            garajeVideo.setDisplaySize(this.scale.width, this.scale.height);
            garajeVideo.setScale(0.6);
        });
        garajeVideo.setDepth(-11);
        garajeVideo.setAlpha(0);

        const palmaresVideo = this.add.video(this.scale.width / 2, this.scale.height / 2, "palmaresVideo");
        palmaresVideo.setMute(true);
        palmaresVideo.on("play", () => {
            palmaresVideo.setDisplaySize(this.scale.width, this.scale.height);
            palmaresVideo.setScale(0.6);
        });
        palmaresVideo.setDepth(-11);
        palmaresVideo.setAlpha(0);
       

        const settingsVideo = this.add.video(this.scale.width / 2, this.scale.height / 2, "settingsVideo");
        settingsVideo.setDisplaySize(this.scale.width, this.scale.height);
        settingsVideo.on("play", () => {
            settingsVideo.setScale(0.6);
        });
        settingsVideo.setDepth(-11);
        settingsVideo.setAlpha(0);

        this.cameras.main.fadeIn(500, 0, 0, 0); 
    }
};