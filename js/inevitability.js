export const inevitability = {
  level: 0,

  adapt(hero, obstacle, boost) {
    this.level += boost;

    switch (obstacle.type) {
      case "spike":
        hero.speed += 0.4;
        hero.message = "Pain is temporary.";
        break;
    }
  }
};
