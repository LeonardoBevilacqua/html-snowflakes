const canvas = document.getElementById("square");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  // Reset + scale in one call (avoids cumulative scaling bugs)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
const observer = new ResizeObserver(resizeCanvas);
observer.observe(canvas);

const intervalMs = 1000 / 60;
const square = {
  x: 0,
  y: 0,
  size: 20,
  x_flow: 1,
  y_flow: 1,
  speed: 100,
  color: "red",
  update(delta) {
    this.x += this.speed * delta * this.x_flow;
    if (this.x >= canvas.width - this.size || this.x <= 0) this.x_flow *= -1;
    this.y += this.speed * delta * this.y_flow;
    if (this.y >= canvas.height - this.size || this.y <= 0) this.y_flow *= -1;
  },
  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  },
};
const square_2 = {
  ...square,
  color: "green",
};
square.x = getRandomInt(canvas.width - square.size);
square.y = getRandomInt(canvas.height - square.size);
square_2.x = getRandomInt(canvas.width - square_2.size);
square_2.y = getRandomInt(canvas.height - square_2.size);

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let lastTime = Date.now();
function get_delta() {
  const now = Date.now();
  const delta = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  return delta;
}

const square_interval = setInterval(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const delta = get_delta();

  square.update(delta);
  square_2.update(delta);

  square.draw(ctx);
  square_2.draw(ctx);
}, intervalMs);
