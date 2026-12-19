const months='January February March April May June July August September October November December'.split(' ');
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),find=$('input');
const cdn=(id,w)=>`https://media.ffycdn.net/eu/supercell/${id}.png?width=${w}`;

$('.bg').innerHTML=Array.from({length:46},(_,i)=>{
  const near=Math.random(),time=26-near*14;   // nära flingor är större, ljusare och snabbare
  return `<i style="left:${Math.random()*100}%;scale:${.35+near*.75};opacity:${.3+near*.6};color:${['#fff','#d5e6ff','#7cc0ff','#b79bff','#ffd877'][i%5]};animation-duration:${time}s;animation-delay:-${Math.random()*time}s"></i>`;
}).join('');

const pic=([id,,,x,y,w],big)=>{
  const img=(size,s)=>`<img loading="${big?'eager':'lazy'}" decoding="async" alt="" src="${cdn(id,size)}" style="${s}">`;
  return `<span class="e">${w?`<span class="f"></span><span class="c">${img(big?800:512,`left:${x/2.56}%;top:${y/2}%;width:${w/2.56}%`)}</span>`:img(256,'inset:0;width:100%')}</span>`;
};
const date=([,,,,,,ym,about])=>+about&&ym<'201901'?(ym==='201812'?'2018–2019':'2018'):(+about?'Around ':'')+months[ym.slice(4)-1]+' '+ym.slice(0,4);
const star='<svg width="12" height="12" viewBox="0 0 24 24" fill="#ffc83d" aria-hidden="true"><path d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500-6.600-3.700L5.400 22l1.400-7.500L1.300 9.300l7.500-.9z"/></svg>',gem='<svg width="12" height="12" viewBox="0 0 24 24" fill="#6fe4ff" aria-hidden="true"><path d="m12 0 3.500 8.500L24 12l-8.500 3.500L12 24l-3.500-8.500L0 12l8.500-3.500z"/></svg>';
const kinds={r:['Exclusive','Only available for a limited time and never sold in the daily emote section of the Shop.',star],k:['Crystal','Bought with Crystals, which you get from extra copies of maxed cards.',gem],'':['Standard','','']};
const kind=e=>kinds[e[2]==='n'?'r':e[2]];
const tag=e=>`<span class="tag ${e[2]}">${kind(e)[2]}${kind(e)[0]}</span>`;

main.innerHTML=emotes.map((e,i)=>`<button class="card ${e[2]}" data-i="${i}">${pic(e)}<b>${e[1]}</b>${tag(e)}</button>`).join('');

const face=id=>`<img alt="" src="${cdn(id,96)}">`,big=s=>s.replace(/(width|height)="12"/g,'$1="18"');
const filters=[
  [`All (${emotes.length})`,'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"/></svg>',()=>true],
  ['King',face('NsF9xMEpSTWh5myg7kes'),e=>/^(King\b|Chess)/.test(e[1])],
  ['Goblin',face('KTRBTU2b2vo8j2wVzYdq'),e=>/goblin/i.test(e[1])],
  ['Skeleton',face('YjeA2iT63k9iyKNN2tu4'),e=>/skeleton/i.test(e[1])],
  ['Princess',face('6TurNxmpZ5Gx3UML5oxn'),e=>/princess/i.test(e[1])],
  ['Exclusive',big(star),e=>/[rn]/.test(e[2])],
  ['Crystal',big(gem),e=>e[2]==='k'],
  ['Pass Royale',face('LkqfdkY4dd2869i1ygGG'),e=>e[12]==='Pass Royale'],
  ['Seasonal','<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v11H3z" fill="#d63a3a"/><path d="M1.500 6.500h21V12h-21z" fill="#f05050"/><path d="M10 6.500h4V22h-4zM12 6.500C9 6.500 5 6 5 3.500S9.500 1 12 6.500c2.500-5.500 7-5.500 7-3s-4 3-7 3z" fill="#ffc83d"/></svg>',e=>/gift|reindeer|gingerbread|snow pile|falalala|santa|xmas|christmas|clashmas|logmas|jingle|grinch|festive|nutcracker|easter|^egg|pumpkin|catrina|mariachi|goblin monster|goblin costume|lunar|hongbao|newyear|bowler santa/i.test(e[1])]
];
$('.chips').innerHTML=filters.map(([n,icon],i)=>`<button aria-pressed="${!i}">${icon}${n}</button>`).join('');
const chips=[...document.querySelectorAll('.chips button')];
let active=0;
// Rullistor: [rubrik, värde för en emote, sortering, text]
const lists=[
  ['Character',e=>e[11],(a,b)=>(a==='Other')-(b==='Other')||a.localeCompare(b)],
  ['Year',e=>e[6].slice(0,4),(a,b)=>b-a],
  ['Season',e=>e[8],(a,b)=>b-a,s=>s+(seasons[s]?' · '+seasons[s]:'')],
  ['How to get it',e=>e[12],(a,b)=>a.localeCompare(b)]
];
$('.pick').innerHTML=lists.map(([title,get,order,text=v=>v])=>{
  const n={};for(const e of emotes)if(get(e))n[get(e)]=(n[get(e)]||0)+1;
  return `<select aria-label="${title}"><option value="">${title}: All</option>${Object.keys(n).sort(order).map(v=>`<option value="${v}">${text(v)} (${n[v]})</option>`).join('')}</select>`;
}).join('')+'<button class="reset" hidden>Clear filters</button>';
const picks=[...document.querySelectorAll('.pick select')];
// Punkter tas bort så att "pekka" hittar "P.E.K.K.A"
const plain=s=>s.toLowerCase().replace(/[.'-]/g,'');
const update=()=>{
  const words=plain(find.value).split(/\s+/).filter(Boolean);let n=0;
  for(const c of main.children){
    const e=emotes[c.dataset.i],name=plain(e[1]);
    c.hidden=!(filters[active][2](e)&&picks.every((p,i)=>!p.value||lists[i][1](e)===p.value)&&words.every(w=>name.includes(w)));n+=!c.hidden;
  }
  $('.none').hidden=n>0;
  picks.forEach(p=>p.classList.toggle('on',!!p.value));
  const on=[active&&filters[active][0],...picks.map((p,i)=>p.value&&(i===2?'Season ':'')+p.value)].filter(Boolean);
  $('.reset').hidden=!on.length&&!find.value;
  const chosen=picks.filter(p=>p.value).length;$('.more').textContent='Filters'+(chosen?` (${chosen})`:'');
  $('.count h2').textContent=on.join(' · ')||'All emotes';
  $('.count span').textContent=n+(n===1?' emote':' emotes');
};
update();
find.oninput=update;
picks.forEach(p=>p.onchange=update);
const choose=i=>{active=i;chips.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));update()};
chips.forEach((b,i)=>b.onclick=()=>choose(i));
$('.reset').onclick=()=>{find.value='';picks.forEach(p=>p.value='');choose(0)};
$('.more').onclick=()=>$('.more').setAttribute('aria-expanded',$('.pick').classList.toggle('open'));
$('.sort').onclick=()=>{
  main.append(...[...main.children].reverse());
  const t=$('.sort b');t.textContent=t.textContent==='Oldest first'?'Newest first':'Oldest first';
};

const slug=e=>plain(e[1]).replace(/[^a-z0-9]+/g,'-');
// Närmaste synliga kort åt ett håll, så att bläddringen följer sökning, filter och sortering
let current;
const near=dir=>{let c=current;do c=c[dir];while(c&&c.hidden);return c};
const show=card=>{
  current=card;
  const e=emotes[card.dataset.i],[,name,type,,,,,,s,how,note]=e;
  const rows=[['Type',tag(e)],['Date',date(e)],['Season',s&&s+(seasons[s]?' · '+seasons[s]:'')],['How to get it',how]];
  $('.stage').className='stage '+type;$('.stage').innerHTML=pic(e,1);
  $('#t').textContent=name;
  $('dl').innerHTML=rows.filter(r=>r[1]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('.tip').className='tip '+type;$('.tip').innerHTML=[e[13],note,story(e)].filter(Boolean).map(p=>`<p>${p}</p>`).join('');
  $('.prev').disabled=!near('previousElementSibling');$('.next').disabled=!near('nextElementSibling');
  history.replaceState(null,'','#'+slug(e));
  if(!dlg.open)dlg.showModal();
};
// Sista stycket räknas fram ur datan, så att det alltid stämmer med resten av sidan
const perSeason={};for(const e of emotes)if(e[8])perSeason[e[8]]=(perSeason[e[8]]||0)+1;
const story=e=>{
  const s=e[8],theme=seasons[s]?`Season ${s}, ${seasons[s]}`:`Season ${s}`,n=perSeason[s];
  return [
    !s?(+e[7]?(e[6]<'201901'?"One of the game's early emotes.":'The exact release month is not confirmed.'):'')
      :e[9]==='Pass Royale'?`It was the Pass Royale emote of ${theme}.`
      :n>1?`One of ${n} emotes from ${theme}.`:`Released in ${theme}.`,
    kind(e)[1],
    e[12]==='Limited offer or event'?'How it was given out is not confirmed.':''
  ].filter(Boolean).join(' ');
};
const step=dir=>{const c=near(dir);if(c)show(c)};
main.onclick=ev=>{const c=ev.target.closest('.card');if(c)show(c)};
$('.prev').onclick=()=>step('previousElementSibling');
$('.next').onclick=()=>step('nextElementSibling');
dlg.onkeydown=ev=>{if(ev.key==='ArrowLeft')step('previousElementSibling');if(ev.key==='ArrowRight')step('nextElementSibling')};
// Varje emote har en egen adress, t.ex. #ronin-chill-tea
dlg.onclose=()=>history.replaceState(null,'',location.pathname+location.search);
const fromLink=()=>{
  const i=emotes.findIndex(e=>'#'+slug(e)===location.hash);
  if(i>=0)show(main.querySelector(`[data-i="${i}"]`));
};
onhashchange=fromLink;fromLink();
const chain='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.500 4.500 0 0 0 6.400 0l3.200-3.200a4.500 4.500 0 0 0-6.400-6.400L12 5.600M14 10a4.500 4.500 0 0 0-6.400 0l-3.200 3.200a4.500 4.500 0 0 0 6.400 6.400l1.200-1.200"/></svg>';
const copy=$('.link');copy.innerHTML=chain;
copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href)}catch{return prompt('Copy this link:',location.href)}
  copy.textContent='✓';copy.classList.add('done');copy.title='Copied';
  setTimeout(()=>{copy.innerHTML=chain;copy.classList.remove('done');copy.title='Copy link'},1500);
};
const up=$('.up');
addEventListener('scroll',()=>up.hidden=scrollY<900,{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('.close').onclick=()=>dlg.close();
dlg.onclick=ev=>{if(ev.target===dlg){const r=dlg.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()}};
