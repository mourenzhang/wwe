// main.js - 个人主页动画与交互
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
  }, 12000);

  // 卡片浮动动画
  const card = document.querySelector('.card');
  if(card) {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (centerY - y) / 18;
      const rotateY = (x - centerX) / 18;
      card.style.transition = 'transform 0.6s cubic-bezier(.77,0,.18,1)';
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.6s cubic-bezier(.77,0,.18,1)';
      card.style.transform = 'rotateX(0) rotateY(0)';
    });
  }

  // 社交按钮点击动画
  document.querySelectorAll('.socials a').forEach(a => {
    a.addEventListener('mousedown', () => {
      a.style.transition = 'transform 0.4s cubic-bezier(.77,0,.18,1)';
      a.style.transform += ' scale(0.9)';
    });
    a.addEventListener('mouseup', () => {
      a.style.transition = 'transform 0.4s cubic-bezier(.77,0,.18,1)';
      a.style.transform = a.style.transform.replace(' scale(0.9)', '');
    });
    a.addEventListener('mouseleave', () => {
      a.style.transition = 'transform 0.4s cubic-bezier(.77,0,.18,1)';
      a.style.transform = a.style.transform.replace(' scale(0.9)', '');
    });
  });
});
