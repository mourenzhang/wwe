// surf-game.js - Edge Surf风格小游戏，PC/移动端自适应
(function(){
const container = document.getElementById('surf-game-container');
if(!container) return;
container.innerHTML = `
<style>
.surf-canvas { background: linear-gradient(180deg,#a8edea 0%,#fed6e3 100%); border-radius:1.5em; box-shadow:0 4px 24px #eee; display:block; margin:2em auto; }
.surf-ui { text-align:center; margin-top:1em; }
.surf-btn { background:linear-gradient(90deg,#ff6f91,#fbc2eb); color:#fff; border:none; border-radius:1em; padding:0.5em 1.5em; font-size:1.1em; font-weight:700; cursor:pointer; margin:0 0.5em; box-shadow:0 2px 8px #eee; transition:background 0.3s; }
.surf-btn:active { background:linear-gradient(90deg,#fbc2eb,#ff6f91); }
.surf-score { color:#ff6f91; font-size:1.2em; font-weight:700; margin:0.5em 0; }
@media (max-width:600px){ .surf-canvas{width:98vw!important;height:44vw!important;}}
</style>
<canvas class="surf-canvas" id="surfCanvas" width="600" height="270"></canvas>
<div class="surf-ui">
  <span class="surf-score" id="surfScore">得分: 0</span>
  <button class="surf-btn" id="surfRestart">重新开始</button>
  <div style="margin-top:0.7em;color:#888;font-size:0.95em;">PC：← → 控制，空格跳跃<br>手机：左右滑动/点击屏幕两侧，点中间跳跃</div>
</div>
`;
const canvas = document.getElementById('surfCanvas');
const ctx = canvas.getContext('2d');
let W = canvas.width, H = canvas.height;
function resize() {
  if(window.innerWidth<700) {
    canvas.width = W = window.innerWidth*0.98;
    canvas.height = H = W*0.45;
  } else {
    canvas.width = W = 600;
    canvas.height = H = 270;
  }
}
resize();
window.addEventListener('resize',resize);
// 游戏参数
const surfer = {x:W/2, y:H-60, vx:0, vy:0, w:38, h:38, jumping:false, alive:true};
let score = 0, best = 0, started = false, obstacles = [], frame = 0;
function drawSurfer() {
  ctx.save();
  ctx.translate(surfer.x,surfer.y);
  ctx.rotate(Math.sin(frame/8)*0.05);
  ctx.fillStyle = '#ff6f91';
  ctx.beginPath();ctx.ellipse(0,0,18,18,0,0,2*Math.PI);ctx.fill(); // 头
  ctx.fillStyle = '#fff';ctx.fillRect(-12,10,24,8); // 板
  ctx.strokeStyle = '#ff6f91';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,18,Math.PI,2*Math.PI);ctx.stroke(); // 脸
  ctx.restore();
}
function drawObstacle(o) {
  ctx.save();
  ctx.translate(o.x,o.y);
  ctx.fillStyle = o.type==='rock'?'#888':'#a6c1ee';
  if(o.type==='rock') ctx.beginPath(),ctx.arc(0,0,16,0,2*Math.PI),ctx.fill();
  else ctx.beginPath(),ctx.ellipse(0,0,18,10,0,0,2*Math.PI),ctx.fill();
  ctx.restore();
}
function reset() {
  surfer.x=W/2;surfer.y=H-60;surfer.vx=0;surfer.vy=0;surfer.jumping=false;surfer.alive=true;
  score=0;obstacles=[];frame=0;started=false;
  document.getElementById('surfScore').textContent='得分: 0';
}
function jump() {
  if(!surfer.jumping&&surfer.alive) {surfer.vy=-8;surfer.jumping=true;}
}
function moveLeft() {if(surfer.alive) surfer.vx=-4;}
function moveRight() {if(surfer.alive) surfer.vx=4;}
function stopMove() {if(surfer.alive) surfer.vx=0;}
function addObstacle() {
  const type = Math.random()<0.7?'rock':'wave';
  const x = 40+Math.random()*(W-80);
  const y = -20;
  obstacles.push({x,y,type});
}
function update() {
  if(!surfer.alive) return;
  frame++;
  if(frame%50===0) addObstacle();
  // surfer移动
  surfer.x+=surfer.vx;
  if(surfer.x<20) surfer.x=20;
  if(surfer.x>W-20) surfer.x=W-20;
  // 跳跃
  if(surfer.jumping||surfer.vy!==0) {
    surfer.y+=surfer.vy;
    surfer.vy+=0.5;
    if(surfer.y>=H-60) {surfer.y=H-60;surfer.vy=0;surfer.jumping=false;}
  }
  // 障碍物
  for(let o of obstacles) o.y+=3+score/30;
  // 碰撞检测
  for(let o of obstacles) {
    if(Math.abs(surfer.x-o.x)<24 && Math.abs(surfer.y-o.y)<24) {
      surfer.alive=false;
      if(score>best) best=score;
      setTimeout(()=>{document.getElementById('surfScore').textContent='游戏结束！得分: '+score+' 最高:'+best;},100);
    }
  }
  // 移除越界障碍
  obstacles=obstacles.filter(o=>o.y<H+30);
  // 得分
  if(surfer.alive) score++;
  document.getElementById('surfScore').textContent='得分: '+score+(best?('  最高:'+best):'');
}
function draw() {
  ctx.clearRect(0,0,W,H);
  // 水面
  ctx.fillStyle='#a6c1ee';ctx.fillRect(0,H-40,W,40);
  // 障碍
  for(let o of obstacles) drawObstacle(o);
  // surfer
  drawSurfer();
  // 游戏结束提示
  if(!surfer.alive) {
    ctx.save();ctx.globalAlpha=0.8;
    ctx.fillStyle='#fff';ctx.fillRect(W/2-120,H/2-40,240,80);
    ctx.globalAlpha=1;ctx.fillStyle='#ff6f91';ctx.font='bold 1.5em sans-serif';ctx.textAlign='center';
    ctx.fillText('游戏结束',W/2,H/2);
    ctx.font='1em sans-serif';ctx.fillText('点击重新开始',W/2,H/2+30);
    ctx.restore();
  }
}
function gameLoop() {
  if(started) update();
  draw();
  requestAnimationFrame(gameLoop);
}
canvas.addEventListener('mousedown',e=>{if(!started){started=true;return;}if(e.offsetX<W/3)moveLeft();else if(e.offsetX>W*2/3)moveRight();else jump();});
canvas.addEventListener('mouseup',stopMove);
canvas.addEventListener('mouseleave',stopMove);
canvas.addEventListener('touchstart',e=>{
  if(!started){started=true;return;}
  const x = e.touches[0].clientX-canvas.getBoundingClientRect().left;
  if(x<W/3)moveLeft();else if(x>W*2/3)moveRight();else jump();
});
canvas.addEventListener('touchend',stopMove);
document.getElementById('surfRestart').onclick=()=>{reset();started=true;};
document.addEventListener('keydown',e=>{
  if(!started){started=true;return;}
  if(e.key==='ArrowLeft')moveLeft();
  else if(e.key==='ArrowRight')moveRight();
  else if(e.key===' '||e.key==='Spacebar')jump();
});
document.addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))stopMove();});
reset();
gameLoop();
})();
