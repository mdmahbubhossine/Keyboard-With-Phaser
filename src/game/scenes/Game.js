import { Scene, Math } from "phaser";

export class Game extends Scene {
  constructor() {
    super("Game");
  }

  preload() {
    this.load.setPath("assets");
  }

  create() {
    this.scene.start("KeyboardScene");
  }
}
