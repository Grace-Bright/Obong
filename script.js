// Button hover glow
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const x = e.offsetX;
    const y = e.offsetY;
    btn.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15), transparent)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.background = '';
  });
});

// Smooth entrance
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});