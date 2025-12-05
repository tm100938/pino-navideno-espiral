const tree = document.getElementById("tree");
const scene = document.querySelector(".scene");
const leds = [];

// Parámetros del árbol (tamaño base)
const totalPoints = 180;
const height = 320;
const baseRadius = 120;
const turns = 5;
const strands = 4;

// ----- ESPIRAL DE 4 HILERAS -----
for (let i = 0; i < totalPoints; i++) {
  const t = i / (totalPoints - 1);
  const y = -t * height;           // 0 (base) a -height (punta)
  const radius = baseRadius * (1 - t);
  const baseAngle = turns * 2 * Math.PI * t;

  for (let s = 0; s < strands; s++) {
    const angleOffset = (s - 1.5) * 0.12;
    const radiusOffset = (s - 1.5) * -4;

    const angle = baseAngle + angleOffset;
    const r = radius + radiusOffset;

    const x = r * Math.cos(angle);
    const z = r * Math.sin(angle);

    const led = document.createElement("div");
    led.className = "led";
    led.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;

    led.dataset.hue = Math.floor(Math.random() * 360);
    leds.push(led);
    tree.appendChild(led);
  }
}

// ----- ESTRELLA EN LA PUNTA -----
const star = document.createElement("div");
star.className = "star";
star.style.transform = `translate3d(-50%, ${-height - 50}px, 40px)`;
tree.appendChild(star);

// ----- ANIMACIÓN DE COLORES -----
function animateColors() {
  for (const led of leds) {
    let hue = parseFloat(led.dataset.hue);
    hue = (hue + 2) % 360;
    led.dataset.hue = hue;

    const color = `hsl(${hue}, 100%, 60%)`;
    led.style.backgroundColor = color;
    led.style.boxShadow = `0 0 6px ${color}, 0 0 12px ${color}`;
  }
  requestAnimationFrame(animateColors);
}
animateColors();

// ----- ESCALADO AUTOMÁTICO A CUALQUIER PANTALLA -----
function resizeTree() {
  // Suponemos un tamaño base grande del árbol
  const baseWidth = 800;   // como si la escena “natural” fuera 800x1200
  const baseHeight = 1200;

  // Calculamos cuánto hay que encoger para que quepa
  const scaleX = window.innerWidth  / (baseWidth  + 40);
  const scaleY = window.innerHeight / (baseHeight + 80);

  // Solo queremos reducir (no agrandar), por eso el 1
  let scale = Math.min(scaleX, scaleY, 1);

  // Seguridad: si por algo sale muy chiquito, ponemos un mínimo
  if (scale < 0.3) scale = 0.3;

  // Actualizamos la variable CSS que usa la animación
  scene.style.setProperty("--scale", scale);
}

// Ejecutar al inicio y cuando se cambie el tamaño o la orientación
resizeTree();
window.addEventListener("resize", resizeTree);
window.addEventListener("orientationchange", resizeTree);

// ----- MÚSICA -----
const audio = document.getElementById("carol");
audio.play().catch(() => {});

document.addEventListener(
  "click",
  () => {
    if (audio.paused) audio.play().catch(() => {});
  },
  { once: true }
);
