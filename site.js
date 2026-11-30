document.addEventListener('click',e=>{const a=e.target.closest('[data-aff]');if(a&&window.gtag)gtag('event','affiliate_click',{bookmaker:a.dataset.aff,source:a.dataset.src});const c=e.target.closest('[data-copy]');if(c){navigator.clipboard&&navigator.clipboard.writeText(c.dataset.copy);c.textContent='Copied!'}});
const f=(id,fn)=>{const el=document.getElementById(id);if(!el)return;const run=()=>{const v={};[...el.elements].forEach(x=>x.name&&(v[x.name]=x.value));el.querySelector('output').innerHTML=fn(k=>parseFloat(v[k])||0,v)};el.oninput=run;run()};
const t=x=>x.toFixed(2);
f('bet',m=>{const r=m('stake')*m('odds');return `Return: <b>${t(r)}</b> · Profit: <b>${t(r-m('stake'))}</b>`});
f('odds',(m,v)=>{let d=0;if(v.type==='dec')d=m('a');else if(v.type==='frac')d=m('a')/(m('b')||1)+1;else{const a=m('a');d=a>0?a/100+1:a<0?100/-a+1:0}
if(d<=1)return 'Enter valid odds';return `Decimal <b>${t(d)}</b> · American <b>${d>=2?'+'+Math.round((d-1)*100):Math.round(-100/(d-1))}</b> · Implied probability <b>${t(100/d)}%</b>`});
f('wager',(m,v)=>{const base=v.mode==='db'?m('dep')+m('bonus'):m('bonus'),T=base*m('mult'),c=m('contrib')||100;return `Turnover required: <b>${t(T)}</b> · Bets needed at ${c}% contribution: <b>${t(T*100/c)}</b>`});
