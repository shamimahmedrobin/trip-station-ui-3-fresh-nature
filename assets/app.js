document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('nav.links').classList.toggle('open'));
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{c.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on')}));
function chg(d){let e=document.getElementById('seatCount');if(!e)return;let v=Math.max(1,Math.min(20,parseInt(e.textContent)+d));e.textContent=v;let p=document.getElementById('grandTotal');if(p)p.textContent='\u09f3'+(v*1450).toLocaleString('en-IN');}
document.querySelectorAll('.thumb').forEach(th=>th.addEventListener('click',()=>{document.getElementById('bigImg').src=th.src}));
