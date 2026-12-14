const revealButton = document.getElementById('revealButton');
const messageCard = document.getElementById('messageCard');
const petalLayer = document.getElementById('petalLayer');

function makePetals() {
  const colors = ['#e7a1ad', '#f1bd9d', '#d98a9d', '#f3d58e'];
  for (let i = 0; i < 24; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${4 + Math.random() * 4}s`;
    petal.style.animationDelay = `${Math.random() * 1.8}s`;
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.transform = `rotate(${Math.random() * 180}deg)`;
    petalLayer.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
  }
}

revealButton.addEventListener('click', () => {
  const isHidden = messageCard.hidden;
  messageCard.hidden = !isHidden;
  revealButton.querySelector('span:first-child').textContent =
    isHidden ? 'Volver a leer el mensajito' : 'Abre tu pequeño detalle';
  if (isHidden) {
    makePetals();
    messageCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
