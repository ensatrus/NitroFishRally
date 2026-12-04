import Level from "../level.js";

export default class Nivel3 extends Level {
static config = {
        nivel: 3,
        key: "nivel3",
        mapa: "Mapa3",
        escalaMapa: 5.4,
        fondo: "fondoPrueba3",
        auraMaxima: 460000,
        escenaSalida: "menuNiveles",
        requisitos: {oro: 120, plata: 140, bronce: 160},
        multOverdrive: 1.6
    }

    constructor() {
        super(Nivel3.config);
    }
}