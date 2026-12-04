import Level from "../level.js";

export default class Nivel2 extends Level {
    static config = {
        nivel: 2,
        key: "nivel2",
        mapa: "Mapa2",
        escalaMapa: 5.4,
        fondo: "fondoPrueba2",
        auraMaxima: 420000,
        escenaSalida: "menuNiveles",
        requisitos: {oro: 90, plata: 105, bronce: 120},
        multOverdrive: 1.6
    }

    constructor() {
        super(Nivel2.config);
    }
}