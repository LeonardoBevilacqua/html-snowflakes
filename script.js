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
  render();
}
const observer = new ResizeObserver(resizeCanvas);
observer.observe(canvas);

const squares = [];
const intervalMs = 1000 / 60;
const base_square = {
  x: 0,
  y: 0,
  size: 20,
  x_flow: 1,
  y_flow: 1,
  speed: 200,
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

function render() {
  for (let i = 0; i < 200; i++) {
    const color = `#${getRandomInt(265)}${getRandomInt(165)}${getRandomInt(65)}`;
    const square = {
      ...base_square,
      color,
      x: getRandomInt(canvas.width - base_square.size),
      y: getRandomInt(canvas.height - base_square.size),
      speed: Math.max(getRandomInt(400), base_square.speed),
      x_flow: getRandomInt(100) + 1 > 50 ? 1 : -1,
      y_flow: getRandomInt(100) + 1 > 50 ? 1 : -1,
    };

    squares.push(square);
  }
}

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

function getFps(deltaMs) {
  if (deltaMs <= 0) return 0;
  return 1000 / deltaMs;
}

const square_interval = setInterval(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const delta = get_delta();

  squares.forEach((square) => {
    square.update(delta);
    square.draw(ctx);
  });

  console.log("FPS:", delta > 0 ? 1 / delta : 0);
}, intervalMs);
