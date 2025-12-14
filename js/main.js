import { hero, updateHero, resetHero } from "./gameState.js";
import { render } from "./renderer.js";
import { triggerFailure } from "./failureSystem.js";
import { levels } from "./levels.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const level = levels[0];

function loop() {
  updateHero(level);
  render(ctx, hero, level.obstacles);

  // Player "loses"
  if (hero.x > canvas.width) {
    triggerFailure(level);
    resetHero(); // inevitability persists
  }

  requestAnimationFrame(loop);
}

loop();
