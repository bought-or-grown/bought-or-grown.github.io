// 影片：一顆色球＋一個大字，每幕停 4 秒，只淡入淡出；播一次就停
const fitBall=el=>{const L=[...el.children],n=L.length;L.forEach(b=>{const w=[...b.textContent].reduce((p,c)=>p+(/[\u2e80-\uffff]/.test(c)?1:/[.,1]/.test(c)?.42:.64),0);b.style.setProperty('--f',Math.min(n>1?31:42,(n>1?53:66)/w))})};
{const $=i=>document.getElementById(i),E=window.EP,KEY='seen-v1';let seen=[];try{seen=JSON.parse(localStorage.getItem(KEY))||[]}catch{}
window.SEEN=seen;const mark=()=>{const ok=CASES.filter(c=>seen.includes(c.id)).length;$('pg').textContent=ok?`看了 ${ok} 集`:'';$('tot').textContent=CASES.length;document.querySelectorAll('.s a[data-u^="t-"]').forEach(a=>{const[,s,u]=a.dataset.u.split('-').map(Number),n=CASES.filter(c=>c.s==s-1&&c.u==u-1).length;let m=a.querySelector('em');if(!m){m=document.createElement('em');a.append(m)}m.textContent=n})};mark();
if(E){
document.querySelectorAll('.tb button').forEach((b,i)=>b.onclick=()=>{document.querySelectorAll('.tb button').forEach((c,j)=>c.setAttribute('aria-pressed',i==j));document.querySelectorAll('.st').forEach((c,j)=>c.classList.toggle('on',i==j))});
const sc=[...E.v,['？',E.tz,'g']],LEN=4,ball=$('v').querySelector('.ball'),cp=$('cp');$('pr').innerHTML=sc.map(()=>'<i></i>').join('');const bars=[...$('pr').children];
let t=0,cur=0,play=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=performance.now(),tm;
const put=i=>{ball.className='ball k-'+sc[i][2];ball.replaceChildren(...sc[i][0].split('|').map(x=>{const b=document.createElement('b');b.textContent=x;return b}));fitBall(ball);cp.textContent=sc[i][1];cp.classList.remove('sw')};
const go=i=>{cur=i;ball.classList.add('sw');cp.classList.add('sw');clearTimeout(tm);tm=setTimeout(()=>put(i),350);document.body.classList.toggle('end',i==sc.length-1);if(i==sc.length-1&&!seen.includes(E.id)){seen.push(E.id);try{localStorage.setItem(KEY,JSON.stringify(seen))}catch{}mark()}};
const ui=()=>{$('v').classList.toggle('pa',!play);$('pl').firstChild.textContent=t>=sc.length*LEN?'再看一次':'播放'};
const bar=()=>bars.forEach((b,j)=>b.style.setProperty('--p',Math.max(0,Math.min(100,(t/LEN-j)*100))+'%'));
setInterval(()=>{const n=performance.now(),d=Math.min(.3,(n-last)/1000);last=n;if(!play||document.hidden)return;t+=d;const i=Math.min(sc.length-1,t/LEN|0);if(i!=cur)go(i);if(t>=sc.length*LEN){t=sc.length*LEN;play=false;ui()}bar()},100);
$('v').onclick=()=>{if(t>=sc.length*LEN){t=0;go(0)}play=!play;ui()};fitBall(ball);ui();
window.__t=v=>{play=false;t=v;cur=v/LEN|0;clearTimeout(tm);put(cur);bar()}}}
