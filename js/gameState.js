export const hero = {
  x: 50,
  y: 300,
  size: 20,
  speed: 2,
  message: ""
};

export function resetHero() {
  hero.x = 50;
}

export function updateHero(level) {
  hero.x += hero.speed;

  level.obstacles.forEach(obs => {
    if (obs.collidesWith(hero)) {
      obs.onCollide(hero, level);
    }
  });
}
