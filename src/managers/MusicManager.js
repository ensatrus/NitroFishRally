export default class MusicManager {
    constructor(soundManager) {
        this.soundManager = soundManager;
        this.pistas = new Map();
        this.pistaActual = null;
    }

    reproducir(clave) {
        if (this.pistaActual === clave) {
            const pistaActual = this.pistas.get(clave);
            if (pistaActual && !pistaActual.isPlaying && !pistaActual.isPaused) {
                pistaActual.play();
            }
            return;
        }

        const pistaAnterior = this.pistas.get(this.pistaActual);
        if (pistaAnterior && pistaAnterior.isPlaying) {
            pistaAnterior.stop();
        }

        let pista = this.pistas.get(clave);
        if (!pista) {
            pista = this.soundManager.add(clave, { loop: true, volume: 0.4 });
            this.pistas.set(clave, pista);
        }

        this.pistaActual = clave;
        if (!pista.isPlaying && !pista.isPaused) {
            pista.play();
        }
    }
}
