import { Scene, Math } from "phaser";

export default class KeyboardScene extends Scene {
  constructor() {
    super("KeyboardScene");
  }

  create() {
    this.isKeyPressed = false;

    this.cameras.main.setBackgroundColor("#0a0a0a");

    const keyboard = this.add.container(
      this.scale.width / 2,
      this.scale.height * 0.6,
    );
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x1f1f1f, 0x1f1f1f, 0x151515, 0x151515, 1);
    bg.fillRoundedRect(-540, -250, 1050, 440, 20);
    bg.lineStyle(2, 0xd4af37, 1);
    bg.strokeRoundedRect(-540, -250, 1050, 440, 20);
    keyboard.add(bg);

    const createKey = (
      label,
      x,
      y,
      width = 75,
      height = 70,
      keyCode = null,
    ) => {
      const halfWidth = width / 2;
      const halfHeight = height / 2;

      const container = this.add.container(x, y);

      const keyGraphics = this.add.graphics();

      const drawNormal = () => {
        keyGraphics.clear();

        keyGraphics.fillStyle(0x000000, 0.45);

        keyGraphics.fillRoundedRect(
          -halfWidth + 4,
          -halfHeight + 6,
          width,
          height,
          5,
        );

        // Main body
        keyGraphics.fillGradientStyle(
          0x2a2a2a,
          0x2a2a2a,
          0x1f1f1f,
          0x1f1f1f,
          1,
        );

        keyGraphics.fillRoundedRect(-halfWidth, -halfHeight, width, height, 5);

        // Top shine
        keyGraphics.fillGradientStyle(
          0x333333,
          0x333333,
          0x252525,
          0x252525,
          1,
        );

        keyGraphics.fillRoundedRect(-halfWidth, -halfHeight, width, height, 5);

        // Border
        keyGraphics.lineStyle(1, 0x3f3f3f, 1);

        keyGraphics.strokeRoundedRect(
          -halfWidth,
          -halfHeight,
          width,
          height,
          5,
        );

        // Bottom glow line
        keyGraphics.fillStyle(0xd4af37, 1);

        keyGraphics.fillRoundedRect(
          -halfWidth + 1,
          halfHeight - 4,
          width - 2,
          4,
          2,
        );
      };

      const drawHover = () => {
        keyGraphics.clear();

        // Shadow
        keyGraphics.fillStyle(0x000000, 0.5);

        keyGraphics.fillRoundedRect(
          -halfWidth + 4,
          -halfHeight + 8,
          width,
          height,
          5,
        );

        // Main body
        keyGraphics.fillGradientStyle(
          0x333333,
          0x333333,
          0x252525,
          0x252525,
          1,
        );

        keyGraphics.fillRoundedRect(-halfWidth, -halfHeight, width, height, 5);

        // Border
        keyGraphics.lineStyle(1, 0xffd700, 1);

        keyGraphics.strokeRoundedRect(
          -halfWidth,
          -halfHeight,
          width,
          height,
          5,
        );

        // Glow line
        keyGraphics.fillStyle(0xffd700, 1);

        keyGraphics.fillRoundedRect(
          -halfWidth + 1,
          halfHeight - 4,
          width - 2,
          4,
          2,
        );
      };

      const drawPressed = () => {
        keyGraphics.clear();

        keyGraphics.fillStyle(0x161616, 1);

        keyGraphics.fillRoundedRect(
          -halfWidth,
          -halfHeight + 2,
          width,
          height,
          5,
        );

        keyGraphics.lineStyle(1, 0xffd700, 1);

        keyGraphics.strokeRoundedRect(
          -halfWidth,
          -halfHeight + 2,
          width,
          height,
          5,
        );

        keyGraphics.fillStyle(0xffd700, 1);

        keyGraphics.fillRoundedRect(
          -halfWidth + 1,
          halfHeight - 2,
          width - 2,
          4,
          2,
        );
      };

      drawNormal();

      container.physicalKeyCode = keyCode;
      container.drawNormal = drawNormal;
      container.drawHover = drawHover;
      container.drawPressed = drawPressed;

      container.add(keyGraphics);

      const displayText = label === "SHIFT" ? "SHIFT" : label;
      const text = this.add.text(0, 0, displayText, {
        fontSize: displayText.length > 1 ? "20px" : "24px",
        fontFamily: "Helvetica, Arial, sans-serif",
        fontStyle: "bold",
        color: "#f0f0f0",
      });
      text.setOrigin(0.5);
      container.add(text);

      const hitArea = this.add.rectangle(0, 0, width, height, 0x000000, 0);

      hitArea.setInteractive({ useHandCursor: true });

      hitArea.on("pointerover", () => {
        this.tweens.add({
          targets: container,
          y: y - 2,
          duration: 100,
          ease: "Power2",
        });

        drawHover();
      });

      hitArea.on("pointerout", () => {
        this.tweens.add({
          targets: container,
          y: y,
          duration: 100,
          ease: "Power2",
        });

        drawNormal();
      });

      hitArea.on("pointerdown", () => {
        this.tweens.add({
          targets: container,
          y: y + 2,
          scaleX: 0.96,
          scaleY: 0.96,
          duration: 60,
        });

        drawPressed();
      });

      hitArea.on("pointerup", () => {
        this.tweens.add({
          targets: container,
          y: y,
          scaleX: 1,
          scaleY: 1,
          duration: 100,
          ease: "Back.Out",
        });

        drawNormal();
      });

      container.add(hitArea);

      keyboard.add(container);

      return container;
    };

    const row1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
    row1.forEach((k, i) => {
      createKey(k, -450 + i * 90, -170);
    });
    const row2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";"];
    row2.forEach((k, i) => {
      createKey(k, -420 + i * 90, -80);
    });
    const row3 = ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"];
    row3.forEach((k, i) => {
      createKey(k, -390 + i * 90, 10);
    });

    createKey("SHIFT", -410, 110, 150, 70, "ShiftLeft");
    createKey(" ", -50, 110, 540, 70, "Space");
    createKey("SHIFT", 315, 110, 160, 70, "ShiftRight");

    this.input.keyboard.on("keydown", (event) => {
      let pressed;
      switch (event.code) {
        case "Space":
          pressed = " ";
          break;
        default:
          pressed = event.key.toUpperCase();
      }

      keyboard.iterate((child) => {
        if (this.isKeyPressed) return;
        if (child.list && child.physicalKeyCode) {
          const textObj = child.list.find((c) => c.type === "Text");
          if (!textObj) return;
          const pressedCode = event.code;
          if (child.physicalKeyCode === pressedCode) {
            this.isKeyPressed = true;
            child.drawPressed();
            this.tweens.add({
              targets: child,
              scaleX: 0.9,
              scaleY: 0.9,
              duration: 80,
              yoyo: true,
              onComplete: () => {
                child.drawNormal();
                this.isKeyPressed = false;
              },
            });
          }
        } else {
          if (!child.list) return;
          const textObj = child.list.find((c) => c.type === "Text");
          if (!textObj) return;

          console.log(`Key text: "${textObj.text}" | Pressed: "${pressed}"`);

          if (textObj.text === pressed) {
            this.isKeyPressed = true;
            child.drawPressed();
            this.tweens.add({
              targets: child,
              scaleX: 0.9,
              scaleY: 0.9,
              duration: 80,
              yoyo: true,
              onComplete: () => {
                child.drawNormal();
                this.isKeyPressed = false;
              },
            });
          }
        }
      });
    });
  }
}
