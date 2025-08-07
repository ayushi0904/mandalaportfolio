// Simple fade-in animation on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + window.innerHeight;

  sections.forEach(section => {
    if(scrollPos > section.offsetTop + 100) {
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
    }
  });
});

// Initial styles for animation
sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'all 0.6s ease-out';
});
// Mandala Drawing Canvas

const canvas = document.getElementById('mandalaCanvas');
const ctx = canvas.getContext('2d');
const clearBtn = document.getElementById('clearCanvas');
const colorPicker = document.getElementById('colorPicker');

let drawing = false;
let prevX, prevY;
const slices = 8;  // Number of symmetrical slices
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

// Setup canvas for drawing
ctx.lineCap = 'round';
ctx.lineJoin = 'round';
ctx.lineWidth = 2;
ctx.strokeStyle = colorPicker.value;

// Update stroke color on color picker change
colorPicker.addEventListener('change', () => {
  ctx.strokeStyle = colorPicker.value;
});

// Start drawing on mouse down
canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  [prevX, prevY] = getMousePos(e);
});

// Stop drawing on mouse up or leave
canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseleave', () => drawing = false);

// Draw on mouse move
canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const [x, y] = getMousePos(e);

  drawSymmetricLine(prevX, prevY, x, y);

  [prevX, prevY] = [x, y];
});

// Get mouse position relative to canvas center
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return [
    e.clientX - rect.left - centerX,
    e.clientY - rect.top - centerY
  ];
}

// Draw symmetrical lines on canvas
function drawSymmetricLine(x1, y1, x2, y2) {
  for (let i = 0; i < slices; i++) {
    const angle = (2 * Math.PI / slices) * i;

    // Rotate points
    const rotatedStart = rotatePoint(x1, y1, angle);
    const rotatedEnd = rotatePoint(x2, y2, angle);

    // Draw line for this slice
    drawLine(rotatedStart[0] + centerX, rotatedStart[1] + centerY, rotatedEnd[0] + centerX, rotatedEnd[1] + centerY);

    // Also draw mirrored horizontally for more complexity
    const mirroredStart = [rotatedStart[0], -rotatedStart[1]];
    const mirroredEnd = [rotatedEnd[0], -rotatedEnd[1]];
    drawLine(mirroredStart[0] + centerX, mirroredStart[1] + centerY, mirroredEnd[0] + centerX, mirroredEnd[1] + centerY);
  }
}

function rotatePoint(x, y, angle) {
  return [
    x * Math.cos(angle) - y * Math.sin(angle),
    x * Math.sin(angle) + y * Math.cos(angle)
  ];
}

function drawLine(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// Clear canvas button
clearBtn.addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

