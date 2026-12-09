import Rock from "../gameObjects/rocks.js";
import Log from "../gameObjects/logs.js";
import Pez from "../gameObjects/pez.js";
import Warning from "../gameObjects/warning.js";
import Waterflow from "../gameObjects/waterflow.js";
import Meta from "../gameObjects/meta.js";
import Heron from "../gameObjects/heron.js";
import Nivel1 from "../escenas/niveles/nivel1.js";
import Nivel2 from "../escenas/niveles/nivel2.js";
import Nivel3 from "../escenas/niveles/nivel3.js";

export default class GameManager {

    #multAc;
    #multCon;
    #multFr;

    constructor() {
        this.#multAc = 1.8;
        this.#multCon = 0.8;
        this.#multFr = 0.4;

        this.almacenamiento = window.localStorage;
        
        this.tNivel = [undefined, undefined, undefined];
        this.medallasNivel = [undefined, undefined, undefined];
        this.rNivel = [Nivel1.config.requisitos, Nivel2.config.requisitos, Nivel3.config.requisitos];
        this.multOverdrives = [Nivel1.config.multOverdrive, Nivel2.config.multOverdrive, Nivel3.config.multOverdrive];
        this.desbloqueados = [true, false, false];
        if(this.almacenamiento.getItem("desbloqueados") === null){
            this.almacenamiento.setItem("desbloqueados", 1);
        }
        else{
            console.log("Desbloqueados: " + this.almacenamiento.getItem("desbloqueados"));
            for (let i = 0; i < this.almacenamiento.getItem("desbloqueados"); i++) {
                this.desbloqueados[i] = true;
            }
        }

        this.statsPez = {
            aceleracion: 5,
            control: 5,
            freno: 5,
            masa: 15
        };
    }

    setStatsPez(aceleracion, control, freno) {
        this.statsPez = { aceleracion, control, freno, masa: this.calcMasa() };

        localStorage.setItem("ConfigAc", aceleracion);
        localStorage.setItem("ConfigFr", control);
        localStorage.setItem("ConfigCon", freno);
    }

    getStatsPez() {
        return this.statsPez;
    }

    setTiempoNivel(nivel, tiempo) {
        this.tNivel[nivel - 1] = tiempo;

        switch (nivel){
            case 1:
                if(localStorage.getItem("Record1") != null){
                    if(localStorage.getItem("Record1") < tiempo){
                        localStorage.removeItem("Record1");
                        localStorage.setItem("Record1", tiempo);
                    }
                }
                else localStorage.setItem("Record1", tiempo);
                break;

            case 2:
                if(localStorage.getItem("Record2") != null){
                    if(localStorage.getItem("Record2") < tiempo){
                        localStorage.removeItem("Record2");
                        localStorage.setItem("Record2", tiempo);
                    }
                }
                else localStorage.setItem("Record2", tiempo);
                break;

            case 3:
                if(localStorage.getItem("Record3") != null){
                    if(localStorage.getItem("Record3") < tiempo){
                        localStorage.removeItem("Record3");
                        localStorage.setItem("Record3", tiempo);
                    }
                }
                else localStorage.setItem("Record3", tiempo);
                break;
        }
    }

    getTiempoNivel(nivel) {
        return this.tNivel[nivel - 1];
    }
    getRequisitosNivel(nivel) {
        return this.rNivel[nivel - 1];
    }

    terminarNivel(scene, tiempo, nivel, aura, auraMin, auraOverdrive){
        

        let resultado = false;
        let medalla;
        let numMedalla = -1;
        

        if (aura > auraMin) {
            resultado = true;
        
            const tSec = Math.floor(tiempo / 1000);
            const req = this.getRequisitosNivel(nivel);
            
            if (tSec <= req.oro && aura >= auraOverdrive) {              
                medalla = "TROFEO DE PLATINO";
                numMedalla = 3;
            } else if (tSec <= req.oro) {
                medalla = "MEDALLA DE ORO";
                numMedalla = 2;
            } else if (tSec <= req.plata) {
                medalla = "MEDALLA DE PLATA";
                numMedalla = 1;
            } else if (tSec <= req.bronce) {
                medalla = "MEDALLA DE BRONCE";
                numMedalla = 0;
            }

            console.log("Tiempo:", tSec, "Req Oro:", req.oro, "Aura pez:", aura, "Meta Overdrive:", auraOverdrive);

            if ((this.tNivel[nivel - 1] === undefined || tiempo < this.tNivel[nivel - 1])) {
                this.setTiempoNivel(nivel , tiempo, aura, auraMin, auraOverdrive);
            }

            if (this.medallasNivel[nivel - 1] === undefined || numMedalla > this.medallasNivel[nivel - 1]) {
                this.medallasNivel[nivel - 1] = numMedalla;
            }

            this.desbloqueados[nivel] = true;
            this.almacenamiento.setItem("desbloqueados", nivel+1);
        }
 
        scene.scene.pause();
        scene.scene.launch("menuFinal");
        scene.scene.get("menuFinal").setDatos(scene, resultado, medalla, tiempo);

    }

    getMedallaNivel(nivel) { return this.medallasNivel[nivel - 1]; }

    calcMasa() {
        return this.statsPez.aceleracion * this.#multAc +
               this.statsPez.control * this.#multCon +
               this.statsPez.freno * this.#multFr;
    }

    resetProgress() {
        this.desbloqueados = [true, false, false];
        this.almacenamiento.setItem("desbloqueados", 1);
        this.almacenamiento.setItem("Record1", null);
        this.almacenamiento.setItem("Record2", null);
        this.almacenamiento.setItem("Record3", null);
        this.almacenamiento.setItem("ConfigAc", 5);
        this.almacenamiento.setItem("ConfigFr", 5);
        this.almacenamiento.setItem("ConfigCon", 5);
    }

    crearTexturaConMascara(scene, textura, vertices, depth = 0, repetirTextura = false) {

        let minX = vertices[0].x;
        let maxX = vertices[0].x;
        let minY = vertices[0].y;
        let maxY = vertices[0].y;

        for (const vertice of vertices) {
            minX = Math.min(minX, vertice.x);
            maxX = Math.max(maxX, vertice.x);
            minY = Math.min(minY, vertice.y);
            maxY = Math.max(maxY, vertice.y);
        }

        const ancho = maxX - minX;
        const alto = maxY - minY;

        const centroX = (minX + maxX) / 2;
        const centroY = (minY + maxY) / 2;
        const puntosLocales = vertices.map((vertice) => ({
            x: vertice.x - centroX,
            y: vertice.y - centroY
        }));

        const graficoMascara = scene.make.graphics({
            x: centroX,
            y: centroY,
            add: false
        });
        graficoMascara.fillStyle(0xffffff, 1);
        graficoMascara.fillPoints(puntosLocales, true);

        const imagen = repetirTextura
            ? scene.add.tileSprite(centroX, centroY, ancho, alto, textura).setOrigin(0.5).setDepth(depth)
            : scene.add.image(centroX, centroY, textura).setDisplaySize(ancho, alto).setDepth(depth);
        let mascara;

        if (scene.sys.game.renderer.type === Phaser.WEBGL) {
            imagen.enableFilters();
            mascara = imagen.filters.external.addMask(graficoMascara, false, scene.cameras.main);
        } else {
            mascara = graficoMascara.createGeometryMask();
            imagen.setMask(mascara);
        }

        scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            if (imagen.mask) {
                imagen.clearMask(false);
            }
            mascara.destroy();
            graficoMascara.destroy();
        });

        return imagen;
    }

    construirNivel(scene, nivel, escala = 1) {
        const map = scene.make.tilemap({ key: nivel});

        if (!Array.isArray(map.objects) || map.objects.length === 0) {
            throw new Error(`El mapa "${nivel}" no contiene capas de objetos.`);
        }

        const objects = [];

        for (const layer of map.objects) {
            for (const object of layer.objects) {
                objects.push(object);
            }
        }

        //Creamos primero el pez porque los obstáculos dependen de que exista
        let puntoPez;
        let direction = 0;
        for (const object of objects) {
            if (object.point && object.name === "pez") {
                puntoPez = object;
                break;
            }
        }
        const statsPez = this.getStatsPez();

        if (Array.isArray(puntoPez.properties)) {
            for (const property of puntoPez.properties) {
                if (property.name === "direction") {
                    direction = property.value-90;
                }
            }
        }
        scene.pez = new Pez(scene.matter.world, puntoPez.x * escala, puntoPez.y * escala, direction,
                            statsPez.aceleracion, statsPez.control, statsPez.freno, statsPez.masa, this.multOverdrives[scene.configNivel.nivel - 1]);


        for (const object of objects) {
            const name = object.name;

            if (Array.isArray(object.polygon)) {
                switch(name){
                    case "circuit":{
                        const vertices = [];

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x) * escala,
                                y: (object.y + point.y) * escala
                            });
                        }

                        const matterVertices = scene.matter.vertices;


                        const center = matterVertices.centre(vertices);
                        const circuitBody = scene.matter.add.fromVertices(center.x, center.y, vertices );

                        scene.matter.body.setStatic(circuitBody, true);
                        break;
                    }
                    case "shadow":{
                        const rotation = Phaser.Math.DegToRad(object.rotation);
                        const cos = Math.cos(rotation);
                        const sin = Math.sin(rotation);
                        const vertices = [];

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x * cos - point.y * sin) * escala,
                                y: (object.y + point.x * sin + point.y * cos) * escala
                            });
                        }

                        const shadow = scene.add.graphics();
                        shadow.fillStyle(0x000000, 0.4);
                        shadow.fillPoints(vertices, true);
                        shadow.setDepth(1000);
                        break;
                    }
                    case"warning":{

                        const rotation = Phaser.Math.DegToRad(object.rotation);
                        const cos = Math.cos(rotation);
                        const sin = Math.sin(rotation);
                        const vertices = [];

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x * cos - point.y * sin) * escala,
                                y: (object.y + point.x * sin + point.y * cos) * escala
                            });
                        }

                        const center = scene.matter.vertices.centre(vertices);

                        new Warning(scene, object.x * escala, object.y * escala, null, center, vertices, object.type);
                        break;
                    }
                    case "waterflow":{
                        const rotation = Phaser.Math.DegToRad(object.rotation);
                        const cos = Math.cos(rotation);
                        const sin = Math.sin(rotation);
                        const vertices = [];
                        let force;

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x * cos - point.y * sin) * escala,
                                y: (object.y + point.x * sin + point.y * cos) * escala
                            });
                        }

                        if (Array.isArray(object.properties)) {
                            for (const property of object.properties) {
                                if (property.name === "direction") {
                                    direction = property.value-90;
                                }
                                if (property.name === "force"){
                                    force = property.value/7000;
                                }
                            }
                        }

                        const center = scene.matter.vertices.centre(vertices);

                        new Waterflow(scene, object.x * escala, object.y * escala, "espuma", scene.pez, force, direction, center, vertices);
                        break;
                    }
                    case "heron":{
                        const rotation = Phaser.Math.DegToRad(object.rotation);
                        const cos = Math.cos(rotation);
                        const sin = Math.sin(rotation);
                        const vertices = [];
                        let force;

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x * cos - point.y * sin) * escala,
                                y: (object.y + point.x * sin + point.y * cos) * escala
                            });
                        }

                        if (Array.isArray(object.properties)) {
                            for (const property of object.properties) {
                                if (property.name === "force"){
                                    force = property.value;
                                }
                            }
                        }

                        const center = scene.matter.vertices.centre(vertices);

                        new Heron(scene, object.x * escala, object.y * escala, "heron", scene.pez, force, center, vertices);
                        break;
                    }
                    case "meta":{
                        const rotation = Phaser.Math.DegToRad(object.rotation);
                        const cos = Math.cos(rotation);
                        const sin = Math.sin(rotation);
                        const vertices = [];
                        let nivel;

                        for (const point of object.polygon) {
                            vertices.push({
                                x: (object.x + point.x * cos - point.y * sin) * escala,
                                y: (object.y + point.x * sin + point.y * cos) * escala
                            });
                        }

                        if (Array.isArray(object.properties)) {
                            for (const property of object.properties) {
                                if (property.name === "nivel") {
                                    nivel = property.value;
                                }
                            }
                        }

                        const center = scene.matter.vertices.centre(vertices);

                        new Meta(scene, object.x * escala, object.y * escala, null, center, vertices, nivel);
                        break;
                    }
                }
            }
            else if (object.point) {
                switch(name){
                    case "rock":{
                        const textura = Math.abs(Math.floor(object.x)) % 2 === 0 ? "roca1" : "roca2";
                        new Rock(scene, object.x * escala, object.y * escala, textura, scene.pez);
                        break;
                    }
                    case "log": {
                    direction = 0;
                    let velocity;
                    let distance;
                    if (Array.isArray(object.properties)) {
                        for (const property of object.properties) {
                            if (property.name === "direction") {
                                direction = property.value - 90;
                            }
                            if (property.name === "velocity"){
                                velocity = property.value;
                            }
                            if (property.name === "distance"){
                                distance = property.value*escala;
                            }
                        }
                    }
                    new Log(scene, object.x * escala, object.y * escala, "tronco", scene.pez, velocity, direction, distance);
                    break;
                    }
                }
            }
        }
    }
}