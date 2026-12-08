import Level from "../level.js";

export default class Nivel3 extends Level {
static config = {
        nivel: 3,
        key: "nivel3",
        mapa: "Mapa3",
        escalaMapa: 4.2,
        fondo: "fondoNivel3",
        auraMaxima: 430000,
        escenaSalida: "menuNiveles",
        requisitos: {oro: 120, plata: 140, bronce: 160},
        multOverdrive: 1.5
    }

    constructor() {
        super(Nivel3.config);
    }
}