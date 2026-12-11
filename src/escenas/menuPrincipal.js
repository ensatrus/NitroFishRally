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
        this.game.musicManager.reproducir("musicaMenu");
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
        let textoSeleccionado = null;

        const seleccionarTexto = (textoActivo) => {
            if (textoSeleccionado === textoActivo) return false;

            textoSeleccionado = textoActivo;
            textos.forEach(texto => {
                texto.setColor('#7a7a7a');
                texto.setScale(1);
            });
            textoActivo.setColor('#ffd700');
            textoActivo.setScale(1.15);
            return true;
        };

        //fondo
        const fondoRect = this.add.rectangle(-110, this.scale.height / 2, 700, this.scale.height * 2, 0x000000);
        fondoRect.setDepth(-10);
        fondoRect.setAngle(30);

        const videoEjemplo = this.add.video(this.scale.width / 2, this.scale.height / 2, "videoEjemplo");
        videoEjemplo.setDisplaySize(this.scale.width, this.scale.height);
        videoEjemplo.setDepth(-11);
        videoEjemplo.setAlpha(0);

        const anguloMascara = Phaser.Math.DegToRad(fondoRect.angle);
        const coseno = Math.cos(anguloMascara);
        const seno = Math.sin(anguloMascara);
        const puntosMascara = [
            { x: -fondoRect.width / 2, y: -fondoRect.height / 2 },
            { x: fondoRect.width / 2, y: -fondoRect.height / 2 },
            { x: fondoRect.width / 2, y: fondoRect.height / 2 },
            { x: -fondoRect.width / 2, y: fondoRect.height / 2 }
        ].map(punto => ({
            x: fondoRect.x + punto.x * coseno - punto.y * seno,
            y: fondoRect.y + punto.x * seno + punto.y * coseno
        }));
        const graficoMascaraVideo = this.make.graphics({ x: 0, y: 0, add: false });
        graficoMascaraVideo.fillStyle(0xffffff, 1);
        graficoMascaraVideo.fillPoints(puntosMascara, true);
        const esWebGL = this.sys.game.renderer.type === Phaser.WEBGL;
        let mascaraVideo = null;
        let videoEnPanelNegro = false;
        const aplicarMascaraVideo = () => {
            if (esWebGL) {
                videoEjemplo.enableFilters();
                mascaraVideo = videoEjemplo.filters.external.addMask(
                    graficoMascaraVideo,
                    false,
                    this.cameras.main
                );
            } else {
                mascaraVideo = graficoMascaraVideo.createGeometryMask();
                videoEjemplo.setMask(mascaraVideo);
            }
        };
        const quitarMascaraVideo = () => {
            if (!mascaraVideo) return;

            if (esWebGL) {
                if (videoEjemplo.filters && videoEjemplo.filters.external) {
                    videoEjemplo.filters.external.remove(mascaraVideo);
                }
            } else {
                videoEjemplo.clearMask(false);
                mascaraVideo.destroy();
            }
            mascaraVideo = null;
        };

        const detenerVideoEjemplo = () => {
            videoEnPanelNegro = false;
            videoEjemplo.stop();
            videoEjemplo.setAlpha(0);
            quitarMascaraVideo();
            videoEjemplo.setDepth(-11);
            fondoRect.setVisible(true);
        };

        const teclaB = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.B);
        teclaB.on("down", () => {
            videoEnPanelNegro = !videoEnPanelNegro;
            if (videoEnPanelNegro) {
                aplicarMascaraVideo();
                videoEjemplo.setDepth(-9.5);
                fondoRect.setVisible(false);
                videoEjemplo.setAlpha(1);
                videoEjemplo.play(true);
            } else {
                detenerVideoEjemplo();
            }
        });

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            detenerVideoEjemplo();
            graficoMascaraVideo.destroy();
        });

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

        const videosMenu = [garajeVideo, palmaresVideo, settingsVideo];
        const detenerVideos = () => {
            secuenciaActiva = false;
            videosNiveles.forEach(video => {
                video.off("complete");
                this.tweens.killTweensOf(video);
                video.setAlpha(0);
                video.stop();
            });
            videosMenu.forEach(video => {
                this.tweens.killTweensOf(video);
                video.setAlpha(0);
                video.stop();
            });
        };

        const activarVideoMenu = (video) => {
            video.play(true);
            this.tweens.add({
                targets: video,
                alpha: 1,
                duration: 300,
                ease: 'Power2'
            });
        };

        const seleccionarOpcion = (texto, opcion) => {
            if (!seleccionarTexto(texto)) return;

            detenerVideos();
            if (opcion === "jugar") {
                indiceNivel = 0;
                secuenciaActiva = true;
                reproducirSiguienteNivel();
            } else {
                activarVideoMenu(opcion);
            }
        };

        botonJugar.on("pointerover", () => seleccionarOpcion(textoJugar, "jugar"));
        botonGaraje.on("pointerover", () => seleccionarOpcion(textoGaraje, garajeVideo));
        botonPalmares.on("pointerover", () => seleccionarOpcion(textoPalmares, palmaresVideo));
        botonOpciones.on("pointerover", () => seleccionarOpcion(textoOpciones, settingsVideo));

        seleccionarOpcion(textoJugar, "jugar");

        this.cameras.main.fadeIn(500, 0, 0, 0); 
    }
};