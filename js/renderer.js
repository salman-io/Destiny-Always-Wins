export function render(ctx, hero, obstacles) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Hero
  ctx.fillStyle = "dodgerblue";
  ctx.fillRect(hero.x, hero.y, hero.size, hero.size);

  // Obstacles
  ctx.fillStyle = "crimson";
  obstacles.forEach(o => {
    ctx.fillRect(o.x, o.y, o.size, o.size);
  });
}
