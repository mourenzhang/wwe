// mobile.js - 移动端主页动画与交互
window.addEventListener('DOMContentLoaded', () => {
  // 动态背景渐变动画
  let colors = [
    ['#a8edea', '#fed6e3'],
    ['#fcb69f', '#ffecd2'],
    ['#f6d365', '#fda085'],
    ['#cfd9df', '#e2ebf0'],
    ['#fbc2eb', '#a6c1ee']
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % colors.length;
    document.body.style.background = `linear-gradient(135deg, ${colors[idx][0]} 0%, ${colors[idx][1]} 100%)`;
  }, 10000);

  // 卡片浮动动画（移动端轻微浮动）
  const card = document.querySelector('.card');
  if(card) {
    let startX = 0, startY = 0;
    card.addEventListener('touchstart', e => {
      if(e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    });
    card.addEventListener('touchmove', e => {
      if(e.touches.length === 1) {
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        card.style.transition = 'transform 0.5s cubic-bezier(.77,0,.18,1)';
        card.style.transform = `translate(${dx/8}px, ${dy/8}px) scale(1.01)`;
      }
    });
    card.addEventListener('touchend', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(.77,0,.18,1)';
      card.style.transform = 'translate(0,0) scale(1)';
    });
  }

  // 社交按钮点击动画
  document.querySelectorAll('.socials a').forEach(a => {
    a.addEventListener('touchstart', () => {
      a.style.transition = 'transform 0.3s cubic-bezier(.77,0,.18,1)';
      a.style.transform += ' scale(0.92)';
    });
    a.addEventListener('touchend', () => {
      a.style.transition = 'transform 0.3s cubic-bezier(.77,0,.18,1)';
      a.style.transform = a.style.transform.replace(' scale(0.92)', '');
    });
    a.addEventListener('touchcancel', () => {
      a.style.transition = 'transform 0.3s cubic-bezier(.77,0,.18,1)';
      a.style.transform = a.style.transform.replace(' scale(0.92)', '');
    });
  });
});
