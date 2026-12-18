# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 18-12-26
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Drawing Application</title>
  <link rel="stylesheet" href="drawing.css" />
</head>
<body>
  <main class="app">
    <header class="header">
      <h1>🎨 Drawing Studio</h1>
      <p>Pick a tool, choose a color and start drawing</p>
    </header>

    <section class="toolbar" aria-label="Drawing tools">
      <div class="group">
        <span class="label">Shape</span>
        <div class="tools">
          <button class="tool active" data-tool="pen" title="Freehand pen">✏️ Pen</button>
          <button class="tool" data-tool="line" title="Line">📏 Line</button>
          <button class="tool" data-tool="rect" title="Rectangle">⬛ Rectangle</button>
          <button class="tool" data-tool="circle" title="Circle">⚪ Circle</button>
          <button class="tool" data-tool="eraser" title="Eraser">🧽 Erase</button>
        </div>
      </div>

      <div class="group">
        <label class="label" for="color">Color</label>
        <input type="color" id="color" value="#4f46e5" />
      </div>

      <div class="group">
        <label class="label" for="width">Line width: <span id="widthValue">4</span>px</label>
        <input type="range" id="width" min="1" max="40" value="4" />
      </div>

      <div class="group actions">
        <button id="undo" class="action">↩ Undo</button>
        <button id="clear" class="action danger">🗑 Clear Canvas</button>
        <button id="save" class="action primary">⬇ Save</button>
      </div>
    </section>

    <div class="canvas-wrap">
      <canvas id="canvas" width="1000" height="560"></canvas>
    </div>
  </main>

  <script src="drawing.js"></script>
</body>
</html>
```
```drawing.css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  font-family: "Segoe UI", system-ui, sans-serif;
  background: linear-gradient(135deg, #4f46e5, #7c3aed 50%, #db2777);
  padding: 20px 14px;
  display: flex;
  justify-content: center;
}

.app {
  width: 100%;
  max-width: 1040px;
}

.header {
  text-align: center;
  color: #fff;
  margin-bottom: 16px;
}

.header h1 {
  font-size: 2rem;
}

.header p {
  opacity: 0.85;
  margin-top: 4px;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 18px 28px;
  align-items: flex-end;
  background: rgba(255, 255, 255, 0.95);
  padding: 16px 20px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  margin-bottom: 16px;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #6b7280;
}

.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button {
  font-family: inherit;
  font-size: 0.9rem;
  border: 2px solid #e5e7eb;
  background: #fff;
  color: #1f2937;
  padding: 8px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;
}

button:hover {
  border-color: #a78bfa;
  background: #f5f3ff;
}

button:active {
  transform: scale(0.96);
}

.tool.active {
  background: #6d28d9;
  border-color: #6d28d9;
  color: #fff;
}

input[type="color"] {
  width: 56px;
  height: 40px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  padding: 2px;
  background: #fff;
  cursor: pointer;
}

input[type="range"] {
  width: 160px;
  accent-color: #6d28d9;
  cursor: pointer;
}

.actions {
  flex-direction: row;
  gap: 8px;
  margin-left: auto;
}

.action.danger {
  background: #dc2626;
  border-color: #dc2626;
  color: #fff;
}

.action.danger:hover {
  background: #ef4444;
}

.action.primary {
  background: #db2777;
  border-color: #db2777;
  color: #fff;
}

.action.primary:hover {
  background: #ec4899;
}

.canvas-wrap {
  background: #fff;
  border-radius: 18px;
  padding: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

canvas {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  background: #fff;
  cursor: crosshair;
  touch-action: none; /* lets touch screens draw without scrolling */
}

@media (max-width: 640px) {
  .actions {
    margin-left: 0;
  }
  .header h1 {
    font-size: 1.5rem;
  }
}
```
```drawiing.js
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
```




## OUTPUT

<img width="1381" height="906" alt="Screenshot 2026-12-18 142713" src="https://github.com/user-attachments/assets/391b6f47-41af-4267-9d04-f30f2cf875cf" />

<img width="1497" height="937" alt="Screenshot 2026-12-18 142734" src="https://github.com/user-attachments/assets/3334e7a3-bd6e-4b79-a2f1-0064487d50d6" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
