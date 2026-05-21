document.querySelector('.btn-iniciar').addEventListener('click', () => {
  const particlesContainer = document.getElementById('particles');
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  // Ocultar conteúdo da página
  document.getElementById('page-content').style.opacity = '0';

  // Criar partículas cobrindo toda a tela
  const numParticles = 200;
  for (let i = 0; i < numParticles; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Posição inicial aleatória na tela
    particle.style.left = Math.random() * screenWidth + 'px';
    particle.style.top = Math.random() * screenHeight + 'px';

    // Direção aleatória
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 400 + 100;
    particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);

    particlesContainer.appendChild(particle);

    // Remover após animação
    setTimeout(() => particle.remove(), 1000);
  }

  // Redirecionar após animação
  setTimeout(() => {
    window.location.href = "pagina bia.html";
  }, 1200);
});
