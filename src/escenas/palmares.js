import Medalla from "../gameObjects/medalla.js";

export default class Palmares extends Phaser.Scene {
     constructor() {
        super({ key: "palmares" });
     }

     create(){
          this.game.musicManager.reproducir("musicaMenu");
          const bg = this.add.image(0, 0, 'fondoPalmares');
          bg.setDisplaySize(800, 600);
          bg.setOrigin(0, 0);
          bg.setDepth(-1);

          const gameManager = this.game.gameManager;

          this.mejoresTiempos = [undefined, undefined, undefined];

          this.botones = [];
          this.textosTiempos = [];

          this.medallas = [];

          for (let i = 0; i < this.mejoresTiempos.length; i++) {
               this.mejoresTiempos[i] = gameManager.getTiempoNivel(i + 1);
               const tiempo = this.mejoresTiempos[i];
               let textoTiempo;

               if (Number.isFinite(tiempo)) {
                    const minutos = Math.floor(tiempo / 60000);
                    const segundos = Math.floor(tiempo / 1000) % 60;
                    const milisegundos = Math.floor(tiempo % 1000);

                    textoTiempo = this.add.text(150 + i * 250, 400, `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}:${String(milisegundos).padStart(3, "0")}`, {
                         fontSize: "18px",
                         fill: "#ffffff",
                         fontStyle: "bold",
                         fontFamily: "Arial",
                         backgroundColor: "#000000", 
                         padding: {                
                              left: 10,
                              right: 10,
                              top: 5,
                              bottom: 5
                         }
                    }).setOrigin(0.5).setAlpha(0);
               }
               this.textosTiempos.push(textoTiempo);

               this.medallas.push(new Medalla (this, 150 + i * 250, 300));
               this.botones.push(undefined);
               this.botones[i] = this.add.rectangle(150 + i * 250, 300, 150, 150, 0xffffff, 0);
               this.botones[i].setInteractive();
               
               if (Number.isFinite(tiempo)) {
                    this.ponerMedalla(tiempo, i + 1);
               }
          }

          let botonVolver = this.add.rectangle(50, 70, 200, 50, 0xffd700);

          botonVolver.setInteractive();

          botonVolver.on("pointerdown", () => this.scene.start("menuPrincipal"));

          this.add.text(100, 70, "Volver",{
               fontSize: "25px",
               fill: "#000000",
               fontFamily: "WRC_Roman"
          }).setOrigin(0.5).setAbove(botonVolver).setScrollFactor(0, 0);

          this.cameras.main.fadeIn(400, 0, 0, 0);
     }

     cambiarOpacidad = (i, alpha) => {
          const texto = this.textosTiempos[i];
          if (!texto) return;

          this.tweens.killTweensOf(texto);
          this.tweens.add({
               targets: texto,
               alpha,
               duration: 100,
               ease: "Linear"
          });
     }

     ponerMedalla (tiempo, nivel) {
          const medalla = this.game.gameManager.getMedallaNivel(nivel);

          if (medalla == 3) {
               this.medallas[nivel - 1].setScale(0.6);
               this.medallas[nivel - 1].play("trofeoPlatino_idle", true);
          }
          else if (medalla == 2) this.medallas[nivel - 1].play("medallaOro_idle", true);
          else if (medalla == 1) this.medallas[nivel - 1].play("medallaPlata_idle", true);
          else if (medalla == 0) this.medallas[nivel - 1].play("medallaBronce_idle", true);

          this.botones[nivel-1].on("pointerover", () => {
               this.cambiarOpacidad(nivel - 1, 1);
               this.medallas[nivel-1].setScale(0.7);

               if (medalla == 3) {
                    this.medallas[nivel - 1].setScale(0.6);
                    this.medallas[nivel - 1].play("trofeoPlatino_animacion", true);
               }
               else if (medalla == 2) this.medallas[nivel - 1].play("medallaOro_animacion", true);
               else if (medalla == 1) this.medallas[nivel - 1].play("medallaPlata_animacion", true);
               else if (medalla == 0) this.medallas[nivel-1].play("medallaBronce_animacion", true);
          });
          
          this.botones[nivel-1].on("pointerout", () => {
               this.cambiarOpacidad(nivel - 1, 0);
               this.medallas[nivel-1].setScale(0.5);

               if (medalla == 3) {
                    this.medallas[nivel - 1].setScale(0.6);
                    this.medallas[nivel - 1].play("trofeoPlatino_idle", true);
               }
               else if (medalla == 2) this.medallas[nivel - 1].play("medallaOro_idle", true);
               else if (medalla == 1) this.medallas[nivel - 1].play("medallaPlata_idle", true);
               else if (medalla == 0) this.medallas[nivel-1].play("medallaBronce_idle", true);
          });
     }
}