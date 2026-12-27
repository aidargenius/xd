(() => {
  const layer = document.querySelector('.hearts-layer');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heartSymbols = ['♡', '♥', 'ღ'];

  function createHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    heart.style.animationDuration = `${9 + Math.random() * 8}s`;
    heart.style.opacity = `${0.35 + Math.random() * 0.4}`;
    layer.appendChild(heart);

    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }

  // Несколько сердечек появляются сразу, затем медленно поднимаются снизу вверх.
  for (let i = 0; i < 9; i++) {
    window.setTimeout(createHeart, i * 650);
  }
  window.setInterval(createHeart, 1250);
})();
