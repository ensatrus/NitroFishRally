import Level from "../level.js";

export default class Nivel1 extends Level {
    static config = {
        nivel: 1,
        key: "nivel1",
        mapa: "Mapa1",
        escalaMapa: 5,
        fondo: "fondoNivel1",
        auraMaxima: 400000,
        escenaSalida: "menuNiveles",
        requisitos: {oro: 85, plata: 100, bronce: 115},
        multOverdrive: 1.6
    }

    constructor() {
        super(Nivel1.config);
    }
}