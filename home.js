{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const top=$('#top'),mb=$('.mb');
mb.onclick=()=>{const o=top.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'닫기':'메뉴'};
/* 첫 화면 넘기기 */
const H=$('.hero'),S=$$('.sl',H),N=$$('.nav li',H),V=$('video',H),T=i=>i?5500:7000;let i=0,t,stop=false;
const go=n=>{i=(n+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.toggleAttribute('inert',k!==i)});
  N.forEach((b,k)=>{b.classList.toggle('on',k===i);b.style.setProperty('--t',T(i)+'ms')});
  $$('img',S[(i+1)%S.length]).forEach(x=>x.loading='eager');
  if(i)V.pause();else if(!stop)V.play().catch(()=>{});
  clearTimeout(t);if(!stop&&!document.hidden)t=setTimeout(()=>go(i+1),T(i))};
$('.pv').onclick=()=>go(i-1);$('.nx').onclick=()=>go(i+1);N.forEach((b,k)=>$('button',b).onclick=()=>go(k));
const ps=$('.ps'),show=()=>{H.classList.toggle('stop',stop);document.body.classList.toggle('calm',stop);if(stop)$$('video').forEach(v=>v.pause());ps.setAttribute('aria-label',stop?'자동 넘김 켜기':'자동 넘김 멈추기');$('path',ps).setAttribute('d',stop?'M8 5l11 7-11 7z':'M9 6v12M15 6v12')};
ps.onclick=()=>{stop=!stop;show();go(i)};
document.addEventListener('visibilitychange',()=>go(i));
let x0=null;H.addEventListener('pointerdown',e=>{x0=e.target.closest('button')?null:e.clientX});
addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>45)go(i+(d<0?1:-1))});
show();go(0);
/* 메뉴 옆으로 넘기기: 손가락, 마우스 끌기, 단추 */
const R=$('.rail'),step=()=>R.children[1].offsetLeft-R.children[0].offsetLeft;
$$('[data-d]').forEach(b=>b.onclick=()=>{const m=R.scrollWidth-R.clientWidth,d=+b.dataset.d;R.scrollTo({left:d>0&&R.scrollLeft>m-8?0:d<0&&R.scrollLeft<8?m:R.scrollLeft+d*step(),behavior:still?'auto':'smooth'})});
let d=null,moved=0;R.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){d=[e.clientX,R.scrollLeft];moved=0}});
addEventListener('pointermove',e=>{if(!d)return;const m=e.clientX-d[0];if(Math.abs(m)>6){moved=1;R.classList.add('drag')}if(moved)R.scrollLeft=d[1]-m});
addEventListener('pointerup',()=>{d=null;setTimeout(()=>R.classList.remove('drag'),0)});
/* 떠오르기, 고추 움직임, 불 영상은 보일 때만 */
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(e=>io.observe(e));
const F=$('.fire video');new IntersectionObserver(([e])=>{if(e.isIntersecting&&!stop)F.play().catch(()=>{});else F.pause()}).observe(F);
const D=$('.dish');let q=0;if(!still)addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;const r=D.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200)D.style.setProperty('--y',((r.top+r.height/2-innerHeight/2)*.22).toFixed(1))})},{passive:true});
/* 누르면 뜨는 창 */
$$('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();const w=$('#'+b.dataset.open);w.showModal();w.scrollTop=0;const v=$('video',w);if(v&&!stop)v.play().catch(()=>{})}));
$$('dialog').forEach(w=>{$('.x',w).onclick=()=>w.close();w.addEventListener('click',e=>{if(e.target===w){const r=w.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)w.close()}});w.addEventListener('close',()=>{const v=$('video',w);if(v)v.pause()})});
}
