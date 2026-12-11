export default class Debut extends Phaser.Scene {
    constructor() {
        super({ key: "preloader" });
    }

    preload() {
        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();
        progressBox.fillStyle(0xffffff, 0.1);
        progressBox.fillRect(140, 270, 520, 50);
        this.load.on('progress', function (value) {
            progressBar.clear();
            progressBar.fillStyle(0xFFD700, 1);
            progressBar.fillRect(150, 280, 500 * value, 30);
        });

        var percentText = this.make.text({
            x: this.scale.width / 2,
            y: this.scale.height / 2 - 5,
            text: '0%',
            style: {
                font: '18px monospace',
                fill: '#ffffff'
            }
        });

        percentText.setOrigin(0.5, 0.5);

        var assetText = this.make.text({
            x: this.scale.width / 2,
            y: this.scale.height / 2 + 50,
            text: '',
            style: {
                font: '18px monospace',
                fill: '#ffd700'
            }
        });
        assetText.setOrigin(0.5, 0.5);


        this.load.image("titulo640x480", "./assets/sprites/titulo640x480.png");
        this.load.image("pezquesemueve", "./assets/sprites/pezquesemueve.png"); // esto borrar cuando esté la animacion del pez
        this.load.image("señalIzq", "./assets/sprites/signalIzq.png");
        this.load.image("señalDch", "./assets/sprites/signalDch.png");
        this.load.image("señalObs", "./assets/sprites/signalObs.png");
        this.load.image("señalMultiple", "./assets/sprites/singalMult.png");
        this.load.image("auraOverride", "./assets/sprites/auraOverride.png");
        this.load.spritesheet("pez", "./assets/sprites/pez_spritesheet.png", {
            frameWidth: 512,  
            frameHeight: 512  
        });
        this.load.spritesheet("medallaBronce", "./assets/sprites/medallaBronce_spritesheet.png", {
            frameWidth: 512,  
            frameHeight: 512  
        });
        this.load.spritesheet("medallaPlata", "./assets/sprites/medallaPlata_spritesheet.png", {
            frameWidth: 512,  
            frameHeight: 512  
        });
        this.load.spritesheet("medallaOro", "./assets/sprites/medallaOro_spritesheet.png", {
            frameWidth: 512,  
            frameHeight: 512  
        });
        this.load.spritesheet("trofeoPlatino", "./assets/sprites/trofeoPlatino_spritesheet.png", {
            frameWidth: 512,  
            frameHeight: 512
        });
        this.load.spritesheet("sparkOverdrive", "./assets/sprites/sparkOverdrive_spritesheet.png", {
            frameWidth: 220,
            frameHeight: 40
        });
        this.load.spritesheet("heron_anim", "./assets/sprites/heron_spritesheet.png", {
            frameWidth: 1100,
            frameHeight: 190
        });

        this.load.video("videoEjemplo", "./assets/videos/bad apple.mp4", true); //true para que esté muteado      
        this.load.audio("musicaMenu", "./assets/musica/astronautflute-racing-music-554675.mp3");
        this.load.audio("musicaCarrera", "./assets/musica/kulakovka-drum-and-bass-277921.mp3");
        this.load.video("Nivel1Video", "./assets/videos/Nivel1-Preview.mp4", true);
        this.load.video("Nivel2Video", "./assets/videos/Nivel2-Preview.mp4", true);
        this.load.video("Nivel3Video", "./assets/videos/Nivel3-Preview.mp4", true);
        this.load.video("garajeVideo", "./assets/videos/garaje.mp4", true);
        this.load.video("palmaresVideo", "./assets/videos/palmares.mp4", true);
        this.load.video("settingsVideo", "./assets/videos/blueSettings.mp4", true);
        this.load.image("fih", "./assets/sprites/fih.png");
        this.load.image("blancoNegro", "./assets/sprites/blancoNegro.jpg");
        this.load.image("fondoNivel1", "./assets/niveles/level1.png");
        this.load.image("fondoNivel2", "./assets/niveles/level2.png");
        this.load.image("fondoNivel3", "./assets/niveles/level3.png");
        this.load.image("campoPreview", "./assets/sprites/campo_preview.png");
        this.load.image("ciudadPreview", "./assets/sprites/ciudad_preview.png");
        this.load.image("montanaPreview", "./assets/sprites/montana_preview.png");
        this.load.image("mapaJapon", "./assets/sprites/mapaJapon.png");
        this.load.image("placeholderBackground", "./assets/sprites/background-placeholder.png")
        this.load.image("fondoPrueba1", "./assets/sprites/Esquema-Circuito1.png");
        this.load.image("fondoPrueba2", "./assets/sprites/Nivel_2.png");
        this.load.image("fondoPrueba3", "./assets/sprites/Nivel_3.png")
        this.load.font("Reloj Digital", "./assets/fonts/CursedTimerUlil-Aznm.ttf", "truetype");
        this.load.font("Velocidad", "./assets/fonts/AmericanCaptainPatrius02Fre-PvPd.ttf", "truetype");
        this.load.font("WRC_Bold", "./assets/fonts/WRCCleanBold.ttf", "truetype");
        this.load.font("WRC_Roman", "./assets/fonts/WRCCleanRoman.ttf", "truetype");
        this.load.image('Circuit', './assets/sprites/Circuit.png');
        this.load.json('Circuit_t', './assets/json/circuit.json');
        this.load.tilemapTiledJSON('Mapa1', './assets/json/Mapa1.tmj');
        this.load.tilemapTiledJSON('Mapa2', './assets/json/Mapa2.tmj');
        this.load.tilemapTiledJSON('Mapa3', './assets/json/Mapa3.tmj');
        this.load.image('fondoPalmares', './assets/sprites/fondoPalmares.jpg');
        this.load.image('tronco', './assets/sprites/tronco.png');
        this.load.tilemapTiledJSON("troncoCollider", "./assets/json/tronco.tmj");
        this.load.image("roca1", "./assets/sprites/roca1.png");
        this.load.image("roca2", "./assets/sprites/roca2.png");
        this.load.tilemapTiledJSON("roca1Collider", "./assets/json/roca1.tmj");
        this.load.tilemapTiledJSON("roca2Collider", "./assets/json/roca2.tmj");
        this.load.image('espuma', './assets/sprites/Espuma.jpg');
        this.load.image('waterflow', './assets/sprites/waterflow.png');
        this.load.json("waterflow_t", "./assets/json/waterflow.json");
        this.load.image('heron', './assets/sprites/heron.png');
        this.load.image('algae', './assets/sprites/algas.jpg');
        this.load.json("heron_t", "./assets/json/heron.json");
        this.load.image('pezgaraje', './assets/sprites/pezgaraje(buena).png');
        this.load.image('peggy', './assets/sprites/Peggy.png');
        this.load.image('rat', './assets/sprites/Rat.png');
        this.load.audio("musica_menu", "./assets/musica/astronautflute-racing-music-554675.mp3");
        this.load.audio("musica_carrera", "./assets/musica/kulakovka-drum-and-bass-277921.mp3");

        this.load.on("loaderror", (archivo) => {
            console.error(`No se pudo cargar el asset: ${archivo.key}`, archivo.src);
        });

        this.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
        });

        this.load.on('fileprogress', function (file) {
            assetText.setText('Loading asset: ' + file.src);
        });
        this.load.on('complete', function () {
            percentText.destroy();
            assetText.destroy();
            progressBar.destroy();
            progressBox.destroy();
        });
    }

    create() {
        this.createAnims();
        this.scene.start("tituloInicio");
        
    }

    createAnims(){
        // Animaciones Pez
        this.anims.create({
            key: "pez_idle",
            frames: this.anims.generateFrameNumbers("pez", {start: 0, end:0}),
            frameRate: 9
        })

        this.anims.create({
            key: "pez_movimiento",
            frames: this.anims.generateFrameNumbers("pez", {start: 0, end:11}),
            frameRate: 9, 
            repeat: -1 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "pez_giroIzq",
            frames: this.anims.generateFrameNumbers("pez", {start: 0, end:5}),
            frameRate: 15, 
            repeat: -1 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "pez_giroDch",
            frames: this.anims.generateFrameNumbers("pez", {start: 6, end:11}),
            frameRate: 15, 
            repeat: -1 // -1 para bucle, 0 para no bucle
        })

        // Animaciones medallas
        this.anims.create({
            key: "medallaBronce_idle",
            frames: this.anims.generateFrameNumbers("medallaBronce", {start: 0, end:0}),
            frameRate: 9
        })

        this.anims.create({
            key: "medallaBronce_animacion",
            frames: this.anims.generateFrameNumbers("medallaBronce", {start: 0, end:29}),
            frameRate: 15, 
            repeat: 0 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "medallaPlata_idle",
            frames: this.anims.generateFrameNumbers("medallaPlata", {start: 0, end:0}),
            frameRate: 9
        })

        this.anims.create({
            key: "medallaPlata_animacion",
            frames: this.anims.generateFrameNumbers("medallaPlata", {start: 0, end:29}),
            frameRate: 15, 
            repeat: 0 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "medallaOro_idle",
            frames: this.anims.generateFrameNumbers("medallaOro", {start: 0, end:0}),
            frameRate: 9
        })

        this.anims.create({
            key: "medallaOro_animacion",
            frames: this.anims.generateFrameNumbers("medallaOro", {start: 0, end:29}),
            frameRate: 15, 
            repeat: 0 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "trofeoPlatino_idle",
            frames: this.anims.generateFrameNumbers("trofeoPlatino", {start: 0, end:0}),
            frameRate: 9
        })

        this.anims.create({
            key: "trofeoPlatino_animacion",
            frames: this.anims.generateFrameNumbers("trofeoPlatino", {start: 0, end:72}),
            frameRate: 30, 
            repeat: 0 // -1 para bucle, 0 para no bucle
        })

        this.anims.create({
            key: "sparkOverdrive_animacion",
            frames: this.anims.generateFrameNumbers("sparkOverdrive", { start: 0, end: 4 }), 
            frameRate: 15,
            repeat: -1
        });

        this.anims.create({
            key: "heron_animacion",
            frames: this.anims.generateFrameNumbers("heron_anim", { start: 0, end: 42 }), 
            frameRate: 15,
            repeat: 0
        });
    }
}