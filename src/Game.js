import MenuPrincipal from './escenas/menuPrincipal.js';
import TituloInicio from './escenas/tituloInicio.js';
import MenuNiveles from './escenas/menuNiveles.js';
import MenuPruebas from './escenas/menuPruebas.js';
import Palmares from './escenas/palmares.js';
import Debut from './escenas/debut.js';
import PruebaHUD from "./escenas/escenasPrueba/pruebaHUD.js";
import PruebaPiezas from './escenas/escenasPrueba/pruebaPiezas.js';
import GameManager from './managers/GameManager.js';
import MusicManager from './managers/MusicManager.js';
import PruebaConstructorNiveles from './escenas/escenasPrueba/pruebaConstructorNiveles.js';
import Garaje from './escenas/garaje.js';
import EscenaHUD from './escenas/escenaHUD.js';
import Nivel1 from './escenas/niveles/nivel1.js';
import Nivel2 from './escenas/niveles/nivel2.js';
import Nivel3 from './escenas/niveles/nivel3.js';
import EscenaPausa from './escenas/escenaPausa.js';
import MenuFinal from './escenas/menuFinal.js';
import Opciones from './escenas/opciones.js';
import FinJuego from './escenas/finJuego.js';


const debugPhysics = false;
const gameManager = new GameManager(debugPhysics);

const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scale: {
    parent: 'juego-seccion',
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
scene: [Debut, TituloInicio, MenuPrincipal, MenuNiveles, MenuPruebas, Palmares, PruebaHUD, PruebaPiezas, PruebaConstructorNiveles, Garaje, EscenaHUD, Nivel1, Nivel2, Nivel3, EscenaPausa, MenuFinal, Opciones, FinJuego],
physics: {
    default: 'matter',
    matter:{
      debug: debugPhysics,
      gravity: { y: 0, x:0}
    }
  },
  roundPixels: true
});

game.gameManager = gameManager;
game.musicManager = new MusicManager(game.sound);