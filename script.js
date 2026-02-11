const copyLinkBtn = document.getElementById('copyLinkBtn');
const sparklesLayer = document.querySelector('.sparkles');

async function copyClinicLink() {
  const clinicLink = 'https://maps.app.goo.gl/RQPZCdpWADthkUdYA';

  if (!copyLinkBtn) {
    return;
  }

  try {
    await navigator.clipboard.writeText(clinicLink);
    copyLinkBtn.textContent = '¡Enlace copiado!';
    copyLinkBtn.classList.add('copied');
  } catch {
    copyLinkBtn.textContent = 'No se pudo copiar';
  }

  setTimeout(() => {
    copyLinkBtn.textContent = 'Copiar enlace del consultorio';
    copyLinkBtn.classList.remove('copied');
  }, 1800);
}

function createSparkle() {
  if (!sparklesLayer) {
    return;
  }

  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.animationDuration = `${5 + Math.random() * 5}s`;
  sparkle.style.animationDelay = `${Math.random() * 0.6}s`;

  sparklesLayer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 11000);
}

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches === false) {
  setInterval(createSparkle, 350);
}

copyLinkBtn?.addEventListener('click', copyClinicLink);
