export default class HUDManager {
    preload() {
    }

    constructor(escena, multOverdrive, escenaSalida = "menuPruebas") {
        this.escena = escena;
        this.temporizadoresSenal = new Map();

        const anchoPantalla = escena.sys.game.config.width;
        const altoPantalla = escena.sys.game.config.height;

        this.auraX = 20;
        this.auraY = 40;

        const tiempoX = anchoPantalla - 20; 
        const tiempoY = 20;

        const velHUDX = anchoPantalla/2;
        const velHUDY = 20;

        const señalX = anchoPantalla / 2;
        const señalY = altoPantalla - 20;
        const señalDim = 64;
        const señalEscala = 1.5;
        const señalOffset = 50;

        this.auraAncho = 210;
        this.auraAlto = 20;

        this.textoTiempo = escena.add.text(tiempoX, tiempoY, "00:00:000", {
            fontSize: "20px",
            fill: "#13e800", // Color del texto
            fontStyle: "bold",
            fontFamily: "Reloj Digital",
            stroke: '#000000', // Color del borde 
            strokeThickness: 5 
        });

        this.textoAura = escena.add.text(this.auraX, this.auraY - this.auraAlto, "AURA", {
            fontSize: "12px",
            fill: "#ffc800", // Color del texto
            fontStyle: "bold",
            fontFamily: "Velocidad",
            stroke: '#000000', // Color del borde 
            strokeThickness: 4
        });

        this.textoVelocidad = escena.add.text(velHUDX, velHUDY, this.velPez, {
            fontSize: "60px",
            fill: "#ffffff", // Color del texto
            fontStyle: "bold",
            fontFamily: "Velocidad",
            stroke: '#000000', // Color del borde 
            strokeThickness: 6
        });

        this.textoKMH = escena.add.text(velHUDX + 25, velHUDY, "km/h", {
            fontSize: "10px",
            fill: "#ffffff", // Color del texto
            fontStyle: "bold",
            fontFamily: "Velocidad",
            stroke: '#000000', // Color del borde 
            strokeThickness: 5
        });

        this.señalDerecha = escena.add.image(señalX + señalDim + señalOffset, señalY, "señalDch");
        this.señalDerecha.setVisible(false);
        this.señalDerecha.setOrigin(0.5, 1);
        this.señalDerecha.setScrollFactor(0);
        this.señalDerecha.setDepth(10);

        this.señalIzquierda = escena.add.image(señalX - señalDim - señalOffset, señalY, "señalIzq");
        this.señalIzquierda.setVisible(false);
        this.señalIzquierda.setOrigin(0.5, 1);
        this.señalIzquierda.setScrollFactor(0);
        this.señalIzquierda.setDepth(10);

        this.señalObstaculo = escena.add.image(señalX, señalY, "señalObs");
        this.señalObstaculo.setVisible(false);
        this.señalObstaculo.setOrigin(0.5, 1);
        this.señalObstaculo.setScrollFactor(0);
        this.señalObstaculo.setDepth(11);

        this.señalMultiple = escena.add.image(señalX, señalY, "señalMultiple");
        this.señalMultiple.setVisible(false);
        this.señalMultiple.setOrigin(0.5, 1);
        this.señalMultiple.setScrollFactor(0);
        this.señalMultiple.setDepth(10);

        this.señalDerecha.setDisplaySize(señalDim * señalEscala, señalDim * señalEscala);
        this.señalIzquierda.setDisplaySize(señalDim * señalEscala, señalDim * señalEscala);
        this.señalObstaculo.setDisplaySize(señalDim * señalEscala, señalDim * señalEscala);
        this.señalMultiple.setDisplaySize(señalDim * señalEscala, señalDim * señalEscala);

        this.barraAura = escena.add.graphics();
        this.barraAura.setScrollFactor(0, 0); 
        this.barraAura.setDepth(10);

        this.overdrive = escena.add.image(this.auraX, this.auraY, "auraOverride");
        this.overdrive.setScale(0.43, 0.4);
        this.overdrive.setOrigin(0.02, 0.3);
        this.overdrive.setScrollFactor(0, 0);
        this.overdrive.setDepth(10);
        this.multOverdrive = multOverdrive;
                
        this.sparkOverdrive = escena.add.sprite(this.auraX + 106 , this.auraY + 10, "sparkOverdrive");
        this.sparkOverdrive.setScale(1.5, 1);
        this.sparkOverdrive.setScrollFactor(0, 0);
        this.sparkOverdrive.setDepth(11);
        this.sparkOverdrive.setVisible(false);

        this.textoAura.setOrigin(0, 0);
        this.textoAura.setScrollFactor(0, 0); 
        this.textoAura.setDepth(10);
        this.textoAura.scaleX = 1.5;

        this.textoTiempo.setOrigin(1, 0);
        this.textoTiempo.setScrollFactor(0, 0); 
        this.textoTiempo.setDepth(10);
        this.textoTiempo.scaleX = 0.7;

        this.textoVelocidad.setOrigin(0.5, 0);
        this.textoVelocidad.setScrollFactor(0, 0); 
        this.textoVelocidad.setDepth(10);
        this.textoVelocidad.scaleX = 1.2;

        this.textoKMH.setScrollFactor(0, 0);
        this.textoKMH.setDepth(10);
        this.textoKMH.scaleX = 1.2;
    }

    actualizarHUD(auraActual, auraMaxima, tiempo, velPez) {
        this.actualizarAuraHUD(auraActual, auraMaxima);
        this.actualizarTimerHUD(tiempo);
        this.actualizarVelocidadHUD(velPez);
    }

    actualizarSenalHUD(type){
        //Señal de obstáculos múltiples
        if (type === "start") {
            this.escena.tweens.killTweensOf(this.señalMultiple);
            this.señalMultiple.setVisible(true);
            this.señalMultiple.setAlpha(1);
            this.escena.tweens.add({
                targets: this.señalMultiple,
                alpha: 0,
                duration: 90,
                yoyo: true,
                repeat: -1
            });
            return;
        }

        if (type === "end") {
            this.escena.tweens.killTweensOf(this.señalMultiple);
            this.señalMultiple.setVisible(false);
            this.señalMultiple.setAlpha(1);
            return;
        }

        if (type === "multiple") {
            return;
        }

        //Señales que desaparecen con el tiempo
        const señales = {
            left: this.señalIzquierda,
            right: this.señalDerecha,
            obstacle: this.señalObstaculo
        };
        const señal = señales[type];

        const temporizadorAnterior = this.temporizadoresSenal.get(type);
        if (temporizadorAnterior) {
            this.escena.time.removeEvent(temporizadorAnterior);
        }

        señal.setVisible(true);
        señal.setAlpha(1);

        this.escena.tweens.killTweensOf(señal);
        this.escena.tweens.add({
            targets: señal,
            alpha: 0,
            duration: 90,
            yoyo: true,
            repeat: -1
        });

        const temporizador = this.escena.time.delayedCall(2000, () => {
            this.escena.tweens.killTweensOf(señal);
            señal.setVisible(false);
            señal.setAlpha(1);
            this.temporizadoresSenal.delete(type);
        });
        this.temporizadoresSenal.set(type, temporizador);
    }
    
    // Cuando el aura llegue a overdrive, tendremos un sprite con la barra en 3D y fueguito y tal
    // Mientras tanto he hecho un texto para el overdrive.
    actualizarAuraHUD(auraPez, auraMaxima) {
        this.barraAura.clear();
        const enOverdrive = auraPez >= auraMaxima * this.multOverdrive;

        if (enOverdrive) {
            if (!this.sparkOverdrive.visible) {
                this.overdrive.setVisible(true);
                this.overdrive.setAlpha(0);
                this.overdrive.setScale(0.55, 0.55);

                this.escena.tweens.killTweensOf(this.overdrive);
                    this.escena.tweens.add({
                    targets: this.overdrive,
                    alpha: 1,
                    scaleX: 0.43,
                    scaleY: 0.4,
                    duration: 250,
                    ease: 'Back.easeOut'
                });

                this.sparkOverdrive.setVisible(true);
                this.sparkOverdrive.setAlpha(0);
                this.sparkOverdrive.play("sparkOverdrive_animacion");

                this.escena.tweens.killTweensOf(this.sparkOverdrive);
                this.escena.tweens.add({
                    targets: this.sparkOverdrive,
                    alpha: 1,
                    duration: 200,
                    ease: 'Power2'
                });
            }
        } else {
            if (this.sparkOverdrive.visible || this.overdrive.visible) {
                this.escena.tweens.killTweensOf([this.overdrive, this.sparkOverdrive]);
                this.overdrive.setVisible(false);
                this.sparkOverdrive.stop();
                this.sparkOverdrive.setVisible(false);
            }
        }


        // Relleno de la barra
        const porcentaje = auraPez / auraMaxima;
        let anchoRelleno = this.auraAncho * porcentaje;

        if (anchoRelleno < this.auraAncho * this.multOverdrive) {
            this.barraAura.fillStyle(0x333333, 1);
            this.barraAura.fillRect(this.auraX, this.auraY, this.auraAncho, this.auraAlto);

            if (anchoRelleno > 0 && anchoRelleno <= this.auraAncho) {
                this.barraAura.fillStyle(0x00ffff, 1); 
                this.barraAura.fillRect(this.auraX + 2, this.auraY + 2, anchoRelleno - 4, this.auraAlto - 4);
            }
            else if (anchoRelleno > this.auraAncho) {
                this.barraAura.fillStyle(0x00ffff, 1); 
                this.barraAura.fillRect(this.auraX + 2, this.auraY + 2, this.auraAncho - 4, this.auraAlto - 4);

                anchoRelleno = (porcentaje - 1) * this.auraAncho * (1 / (this.multOverdrive - 1));
                this.barraAura.fillStyle(0x9d00ff, 1);
                this.barraAura.fillRect(this.auraX + 2, this.auraY + 2, anchoRelleno - 4, this.auraAlto - 4);
            }
        }
    }

    actualizarTimerHUD(tiempo) {
        const tiempoMs = Math.floor(tiempo);
        const minutos = Math.floor(tiempoMs / 60000);
        const segundos = Math.floor(tiempoMs / 1000) % 60;
        const milisegundos = tiempoMs % 1000;

        this.textoTiempo.setText(
            `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}:${String(milisegundos).padStart(3, "0")}`
        );
    }

    actualizarVelocidadHUD(velPez){
        const multVel = 6;
        let vel = velPez * multVel;
        this.velPez = vel.toFixed(0);
        this.textoVelocidad.setText(this.velPez);
    }
}
