import Pez from "../gameObjects/pez.js";

export default class Garaje extends Phaser.Scene{
    constructor(){
        super({key: "garaje"});
    }

    init(){

    }

    create(){
        this.game.musicManager.reproducir("musicaMenu");
        const bg = this.add.image(0, 0, 'pezgaraje');
        bg.setDisplaySize(800, 600);
        bg.setOrigin(0, 0);
        bg.setDepth(-1);

        const rat = this.add.image(0, 380, 'rat');
        rat.setOrigin(0, 0);
        rat.setDepth(1);
        rat.setScale(0.15);
        
        const stats = this.game.gameManager.getStatsPez();
        this.aceleracion = stats.aceleracion;
        this.control = stats.control;
        this.freno = stats.freno;
        const masaInicial = this.game.gameManager.calcMasa();

        const colorLibre = 0x000000;
        const colorMin = 0x59FF00;   
        const colorMid = 0xFFD900;   
        const colorMax = 0xFF0000;   

        const anchoBotones = 100;
        const altoBotones = 50;

        let boton = this.add.rectangle(50, 70, 200, 50, 0xffd700);
        
        boton.setInteractive();
        boton.setScrollFactor(0);

        boton.on("pointerdown", () => {
            this.scene.start("menuPrincipal"); 
        });

        this.add.text(100, 70, "Volver",{
            fontSize: "25px",
            fill: "#000000",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setAbove(boton).setScrollFactor(0);

        this.add.text(130, 560, "Aceleración",{
            fontSize: "14px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0);

        this.add.text(250, 560, "Freno",{
            fontSize: "14px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0);

        this.add.text(370, 560, "Control",{
            fontSize: "14px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0);

        let txtAcMin = this.add.text(130, 520, "MIN",{
            fontSize: "14px",
            fill: this.aceleracion === 3 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let txtAcMed = this.add.text(130, 470, "MED",{
            fontSize: "14px",
            fill: this.aceleracion === 5 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let txtAcMax = this.add.text(130, 420, "MAX",{
            fontSize: "14px",
            fill: this.aceleracion === 7 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);
        
        let txtFrMin = this.add.text(250, 520, "MIN",{
            fontSize: "14px",
            fill: this.freno === 3 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);
        
        let txtFrMed = this.add.text(250, 470, "MED",{
            fontSize: "14px",
            fill: this.freno === 5 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let txtFrMax = this.add.text(250, 420, "MAX",{
            fontSize: "14px",
            fill: this.freno === 7 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);
        
        let txtCtrMin = this.add.text(370, 520, "MIN",{
            fontSize: "14px",
            fill: this.control === 3 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let txtCtrMed = this.add.text(370, 470, "MED",{
            fontSize: "14px",
            fill: this.control === 5 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let txtCtrMax = this.add.text(370, 420, "MAX",{
            fontSize: "14px",
            fill: this.control === 7 ? "#000000" : "#ffffff",
            fontFamily: "WRC_Roman"
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2);

        let acMin = this.add.rectangle(130, 520, anchoBotones, altoBotones, this.aceleracion === 3 ? colorMin : colorLibre);
        
        acMin.setInteractive();
        acMin.setScrollFactor(0);

        acMin.on("pointerdown", () => {
            this.aceleracion = 3;
            acMin.setFillStyle(colorMin);
            acMid.setFillStyle(colorLibre);
            acMax.setFillStyle(colorLibre);

            txtAcMin.setColor("#000000");
            txtAcMed.setColor("#ffffff");
            txtAcMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let acMid = this.add.rectangle(130, 470, anchoBotones, altoBotones, this.aceleracion === 5 ? colorMid : colorLibre);
        
        acMid.setInteractive();
        acMid.setScrollFactor(0);

        acMid.on("pointerdown", () => {
            this.aceleracion = 5;
            acMid.setFillStyle(colorMid);
            acMin.setFillStyle(colorLibre);
            acMax.setFillStyle(colorLibre);

            txtAcMed.setColor("#000000");
            txtAcMin.setColor("#ffffff");
            txtAcMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let acMax = this.add.rectangle(130, 420, anchoBotones, altoBotones, this.aceleracion === 7 ? colorMax : colorLibre);
        
        acMax.setInteractive();
        acMax.setScrollFactor(0);

        acMax.on("pointerdown", () => {
            this.aceleracion = 7;
            acMax.setFillStyle(colorMax);
            acMid.setFillStyle(colorLibre);
            acMin.setFillStyle(colorLibre);

            txtAcMax.setColor("#000000");
            txtAcMed.setColor("#ffffff");
            txtAcMin.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let frMin = this.add.rectangle(250, 520, anchoBotones, altoBotones, this.freno === 3 ? colorMin : colorLibre);
        
        frMin.setInteractive();
        frMin.setScrollFactor(0);

        frMin.on("pointerdown", () => {
            this.freno = 3;
            frMin.setFillStyle(colorMin);
            frMid.setFillStyle(colorLibre);
            frMax.setFillStyle(colorLibre);

            txtFrMin.setColor("#000000");
            txtFrMed.setColor("#ffffff");
            txtFrMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let frMid = this.add.rectangle(250, 470, anchoBotones, altoBotones, this.freno === 5 ? colorMid : colorLibre);
        
        frMid.setInteractive();
        frMid.setScrollFactor(0);

        frMid.on("pointerdown", () => {
            this.freno = 5;
            frMid.setFillStyle(colorMid);
            frMin.setFillStyle(colorLibre);
            frMax.setFillStyle(colorLibre);

            txtFrMed.setColor("#000000");
            txtFrMin.setColor("#ffffff");
            txtFrMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let frMax = this.add.rectangle(250, 420, anchoBotones, altoBotones, this.freno === 7 ? colorMax : colorLibre);
        
        frMax.setInteractive();
        frMax.setScrollFactor(0);

        frMax.on("pointerdown", () => {
            this.freno = 7;
            frMax.setFillStyle(colorMax);
            frMid.setFillStyle(colorLibre);
            frMin.setFillStyle(colorLibre);

            txtFrMax.setColor("#000000");
            txtFrMed.setColor("#ffffff");
            txtFrMin.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let ctrMin = this.add.rectangle(370, 520, anchoBotones, altoBotones, this.control === 3 ? colorMin : colorLibre);
        
        ctrMin.setInteractive();
        ctrMin.setScrollFactor(0);

        ctrMin.on("pointerdown", () => {
            this.control = 3;
            ctrMin.setFillStyle(colorMin);
            ctrMid.setFillStyle(colorLibre);
            ctrMax.setFillStyle(colorLibre);

            txtCtrMin.setColor("#000000");
            txtCtrMed.setColor("#ffffff");
            txtCtrMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let ctrMid = this.add.rectangle(370, 470, anchoBotones, altoBotones, this.control === 5 ? colorMid : colorLibre);
        
        ctrMid.setInteractive();
        ctrMid.setScrollFactor(0);

        ctrMid.on("pointerdown", () => {
            this.control = 5;
            ctrMid.setFillStyle(colorMid);
            ctrMin.setFillStyle(colorLibre);
            ctrMax.setFillStyle(colorLibre);

            txtCtrMed.setColor("#000000");
            txtCtrMin.setColor("#ffffff");
            txtCtrMax.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        let ctrMax = this.add.rectangle(370, 420, anchoBotones, altoBotones, this.control === 7 ? colorMax : colorLibre);
        
        ctrMax.setInteractive();
        ctrMax.setScrollFactor(0);

        ctrMax.on("pointerdown", () => {
            this.control = 7;
            ctrMax.setFillStyle(colorMax);
            ctrMid.setFillStyle(colorLibre);
            ctrMin.setFillStyle(colorLibre);

            txtCtrMax.setColor("#000000");
            txtCtrMed.setColor("#ffffff");
            txtCtrMin.setColor("#ffffff");

            this.game.gameManager.setStatsPez(this.aceleracion, this.control, this.freno);
        });

        this.masaHUD = this.add.text(600, 450, `Masa: ${masaInicial.toFixed(1)}`, {
            fontSize: "18px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman",
            backgroundColor: "#000000",
            padding: {                  
                left: 15,
                right: 15,
                top: 8,
                bottom: 8
            }
        }).setOrigin(0.5).setScrollFactor(0);

        this.maxSpeedHUD = this.add.text(600, 500, `Velocidad Máxima: ${((Pez.maxSpeedFactor * 6) / masaInicial).toFixed(0)} km/h`, {
            fontSize: "18px",
            fill: "#ffffff",
            fontFamily: "WRC_Roman",
            backgroundColor: "#000000", 
            padding: {                
                left: 15,
                right: 15,
                top: 8,
                bottom: 8
            }
        }).setOrigin(0.5).setScrollFactor(0);

        this.cameras.main.fadeIn(400, 0, 0, 0); 
    }

    update() {
        const masaActual = this.game.gameManager.calcMasa();

        this.masaHUD.setText(`Masa: ${masaActual.toFixed(1)}`);
        this.maxSpeedHUD.setText(`Velocidad Máxima: ${((Pez.maxSpeedFactor * 6) / masaActual).toFixed(0)} km/h`);
    }
}