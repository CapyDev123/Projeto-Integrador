const canvas = document.getElementById('newtonCanvas');
const ctx = canvas.getContext('2d');
const speedRange = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');

// Cores do espectro de Newton
const colors = [
  '#FF0000', // Vermelho
  '#FF7F00', // Laranja
  '#FFFF00', // Amarelo
  '#00FF00', // Verde
  '#0000FF', // Azul
  '#4B0082', // Anil
  '#9400D3'  // Violeta
];

let angle = 0;
let speed = 0;

function drawDisk() {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = canvas.width / 2;
  const sliceAngle = (2 * Math.PI) / colors.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Desenha as fatias do disco
  for (let i = 0; i < colors.length; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(
      centerX,
      centerY,
      radius,
      angle + i * sliceAngle,
      angle + (i + 1) * sliceAngle
    );
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
  }

  // Simula a mistura aditiva (opacidade branca aumentando proporcionalmente à velocidade)
  const opacity = speed / 100;
  if (opacity > 0) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = `rgba(240, 240, 240, ${opacity * 0.92})`;
    ctx.fill();
  }
}

function animate() {
  // Converte a barra de velocidade para rotação contínua
  angle += (speed * 0.05);
  drawDisk();
  requestAnimationFrame(animate);
}

// Atualiza a velocidade a partir do slider
speedRange.addEventListener('input', (e) => {
  speed = parseFloat(e.target.value);
  speedValue.textContent = Math.round(speed * 30); // Multiplica para exibir em RPM ilustrativo
});

// Inicia a renderização
animate();
