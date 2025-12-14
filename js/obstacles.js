import { inevitability } from "./inevitability.js";

export function Spike(x, y) {
  return {
    type: "spike",
    x,
    y,
    size: 20,

    collidesWith(hero) {
      return (
        hero.x + hero.size > this.x &&
        hero.x < this.x + this.size
      );
    },

    onCollide(hero, level) {
      inevitability.adapt(hero, this, level.inevitabilityBoost);
    }
  };
}
