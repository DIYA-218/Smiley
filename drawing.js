const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const colorInput = document.getElementById("color");
const widthInput = document.getElementById("width");
const widthValue = document.getElementById("widthValue");

let tool = "pen";
let drawing = false;
let startX = 0;
let startY = 0;
let snapshot = null; // canvas state before the current shape (for live preview)
const history = []; // for undo

/* ---------- Setup ---------- */
function fillWhite() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function saveState() {
  history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  if (history.length > 30) history.shift();
}

fillWhite();
ctx.lineCap = "round";
ctx.lineJoin = "round";

/* ---------- Helpers ---------- */
function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function applyStyle() {
  ctx.lineWidth = Number(widthInput.value);
  ctx.strokeStyle = tool === "eraser" ? "#ffffff" : colorInput.value;
}

/* ---------- Drawing ---------- */
canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  const { x, y } = getPos(e);
  saveState();
  drawing = true;
  startX = x;
  startY = y;
  snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
  applyStyle();

  if (tool === "pen" || tool === "eraser") {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y + 0.01); // makes a dot on single click
    ctx.stroke();
  }
});

canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  const { x, y } = getPos(e);
  applyStyle();

  if (tool === "pen" || tool === "eraser") {
    ctx.lineTo(x, y);
    ctx.stroke();
    return;
  }

  // Shapes: restore the canvas, then draw a fresh preview
  ctx.putImageData(snapshot, 0, 0);
  ctx.beginPath();

  if (tool === "line") {
    ctx.moveTo(startX, startY);
    ctx.lineTo(x, y);
  } else if (tool === "rect") {
    ctx.rect(startX, startY, x - startX, y - startY);
  } else if (tool === "circle") {
    const radius = Math.hypot(x - startX, y - startY);
    ctx.arc(startX, startY, radius, 0, Math.PI * 2);
  }
  ctx.stroke();
});

function stopDrawing() {
  if (!drawing) return;
  drawing = false;
  ctx.beginPath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

/* ---------- Toolbar ---------- */
document.querySelectorAll(".tool").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".tool.active").classList.remove("active");
    btn.classList.add("active");
    tool = btn.dataset.tool;
    canvas.style.cursor = tool === "eraser" ? "cell" : "crosshair";
  });
});

widthInput.addEventListener("input", () => {
  widthValue.textContent = widthInput.value;
});

document.getElementById("clear").addEventListener("click", () => {
  saveState();
  fillWhite();
});

document.getElementById("undo").addEventListener("click", () => {
  const previous = history.pop();
  if (previous) ctx.putImageData(previous, 0, 0);
});

document.getElementById("save").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "my-drawing.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
