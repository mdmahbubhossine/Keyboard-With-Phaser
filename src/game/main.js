import { Game as MainGame } from "./scenes/Game";
import { AUTO, Scale, Game } from "phaser";
import KeyboardScene from "./scenes/KeyboardScene";

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config = {
  type: AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  parent: "game-container",
  backgroundColor: "#1a1a1a",
  scale: {
    mode: Scale.FIT,
    autoCenter: Scale.CENTER_BOTH,
  },
  scene: [MainGame, KeyboardScene],
};

const StartGame = (parent) => {
  return new Game({ ...config, parent });
};

export default StartGame;
