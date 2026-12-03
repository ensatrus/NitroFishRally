import Level from "../level.js";

export default class Nivel3 extends Level {
static config = {
        key: "nivel3",
        mapa: "Mapa3",
        escalaMapa: 5,
        fondo: "fondoPrueba3",
        auraMaxima: 450000,
        escenaSalida: "menuNiveles",
        requisitos: {oro: 120, plata: 140, bronce: 160}
    }

    constructor() {
        super(Nivel3.config);
    }
}