(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const $ = id => document.getElementById(id);
  const esc = val => String(val ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tags = list => `<div class="tag-list">${list.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  const artShapes = {
    graphics:'<path d="M180 44 290 100 180 157 70 100Z M70 100v60l110 57 110-57v-60 M180 157v60 M125 72l110 57m-110 0 110-57 M180 44v113"/><path class="hot" d="M180 44 290 100 180 157 70 100Z M180 157v60l110-57v-60"/><circle cx="180" cy="44" r="3" class="dot"/><circle cx="180" cy="157" r="3" class="dot"/>',
    audio:'<path d="M30 130H330 M60 65v130 M300 65v130" stroke-dasharray="3 6"/><path class="hot" d="M30 130 45 130 52 117 62 146 73 91 85 169 99 104 111 139 125 130 140 130 151 73 164 184 177 55 190 204 203 93 216 160 228 115 240 130 255 130 265 105 276 151 288 125 300 130 330 130"/><path d="M40 95c55-48 103 48 140 0s85-48 140 0M40 165c55 48 103-48 140 0s85 48 140 0" opacity=".55"/>',
    ai:'<path d="M180 73v35 M80 147v-39h200v39 M180 108v39"/><rect x="139" y="39" width="82" height="34" rx="3" class="hot"/><rect x="40" y="147" width="80" height="34" rx="3"/><rect x="140" y="147" width="80" height="34" rx="3" class="hot"/><rect x="240" y="147" width="80" height="34" rx="3"/><g fill="#a9abb3" stroke="none" font-size="9" font-family="monospace" text-anchor="middle"><text x="180" y="60">DECISION</text><text x="80" y="168">PATROL</text><text x="180" y="168">ALERT</text><text x="280" y="168">SEARCH</text></g>',
    systems:'<rect x="40" y="40" width="120" height="38" rx="2"/><rect x="200" y="40" width="120" height="38" rx="2"/><path d="M100 78v32h160V78 M180 110v28m0 38v25"/><rect x="96" y="138" width="168" height="38" rx="2" class="hot"/><rect x="122" y="201" width="116" height="30" rx="2"/><g fill="#bcbec4" stroke="none" font-size="10" font-family="monospace" text-anchor="middle"><text x="100" y="63">PLATFORM A</text><text x="260" y="63">PLATFORM B</text><text x="180" y="162">INTERFACE</text><text x="180" y="220">GAME LOGIC</text></g>',
    physics:'<path d="M32 208H330 M60 200Q175-95 300 200" stroke-dasharray="5 5"/><circle cx="60" cy="200" r="10"/><circle cx="180" cy="55" r="15" class="hot"/><circle cx="300" cy="200" r="10"/><path class="hot" d="M180 76v60m-8-10 8 10 8-10 M195 55h55m-10-8 10 8-10 8"/>',
    game:'<rect x="47" y="154" width="113" height="12"/><rect x="200" y="154" width="113" height="12"/><rect x="125" y="98" width="110" height="12"/><path d="M90 154V122m-14 15h28 M270 154v-32m-14 15h28" class="hot"/><circle cx="90" cy="114" r="8"/><circle cx="270" cy="114" r="8"/><path d="M90 105q90-95 180 0" stroke-dasharray="4 6"/>'
  };
  const art = p => {
    const cover = p.media.find(m=>m.type==='image' && m.cover) || p.media.find(m=>m.type==='image');
    const pattern = `<svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><pattern id="g-${esc(p.id)}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#41434b" stroke-width=".5"/></pattern></defs><rect width="360" height="260" fill="url(#g-${esc(p.id)})" opacity=".55"/><g fill="none" stroke="#8a8b94" stroke-width="1.3" stroke-linejoin="round"><style>.hot{stroke:#e46c59;stroke-width:2;fill:#e46c59;fill-opacity:.07}.dot{fill:#e46c59;stroke:none}</style>${artShapes[p.art]||artShapes.game}</g></svg>`;
    return `<div class="art">${cover?`<img loading="lazy" src="${esc(cover.src)}" alt="${esc(cover.alt||p.title)}">`:pattern+'<span class="art-label">CONCEPT DIAGRAM / NOT A SCREENSHOT</span>'}</div>`;
  };
  const card = (p, featured=false) => `<a class="card" href="project.html?id=${encodeURIComponent(p.id)}">${featured?art(p):''}<div class="card-body"><div class="card-top"><span>${esc(p.area)}</span><span>${esc(p.type)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${tags(p.tech)}<div class="card-end"><span>View project</span><span aria-hidden="true">↗</span></div></div></a>`;
  if ($('featured')) {
    $('featured').innerHTML = data.projects.filter(p=>p.featured).map(p=>card(p,true)).join('');
    const categories = ['All','Engine & graphics','Gameplay & AI','Audio & immersion','Systems','Team projects'];
    const render = category => {
      const projects = data.projects.filter(p=>category==='All'||p.categories.includes(category));
      $('archive').innerHTML=projects.length?projects.map(p=>card(p)).join(''):'<p class="empty">No projects in this category yet.</p>';
      $('project-count').textContent=`${projects.length} / ${data.projects.length} PROJECTS`;
      $('filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
    };
    $('filters').innerHTML=categories.map(c=>`<button class="filter" type="button" data-category="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('');
    $('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(b)render(b.dataset.category);});render('All');
    const addContact=(url,label)=>{if(!url)return;const a=document.createElement('a');a.className='button secondary';a.href=url;a.textContent=label;$('contact-links').append(a);};
    if(data.email)addContact('mailto:'+data.email,'Email ↗');if(data.linkedin)addContact(data.linkedin,'LinkedIn ↗');if(data.cv){addContact(data.cv,'Download CV ↓');$('hero-cv').href=data.cv;$('hero-cv').hidden=false;}
  }
  if ($('project-detail')) {
    const p = data.projects.find(p=>p.id===new URLSearchParams(location.search).get('id'));
    if(!p){$('project-detail').innerHTML='<h1>Project not found.</h1><p><a href="index.html#projects">Return to the project archive.</a></p>';return;}
    document.title=`${p.title} — Ignacio Ligero Martín`;
    const media=p.media.map(m=>`<figure>${m.type==='video'?`<video controls preload="metadata" src="${esc(m.src)}" aria-label="${esc(m.alt||p.title)}"></video>`:`<a href="${esc(m.src)}"><img loading="lazy" src="${esc(m.src)}" alt="${esc(m.alt||p.title)}"></a>`}<figcaption>${esc(m.caption||m.alt||p.title)}</figcaption></figure>`).join('');
    $('project-detail').innerHTML=`<div class="detail-header"><div><p class="eyebrow">${esc(p.area)} / ${esc(p.type)}</p><h1>${esc(p.title)}<span class="accent">.</span></h1><p>${esc(p.summary)}</p>${tags(p.tech)}<div class="actions">${p.repo?`<a class="button primary" href="${esc(p.repo)}">${esc(p.repoLabel||'View source on GitHub')} ↗</a>`:''}</div></div>${art(p)}</div><div class="detail-body"><div><h2>Overview</h2><p>${esc(p.overview)}</p><h2>Technical highlights</h2><ul>${p.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>${p.challenge?`<h2>Technical considerations</h2><p>${esc(p.challenge)}</p>`:''}${p.lessons?`<h2>Lessons learned</h2><p>${esc(p.lessons)}</p>`:''}</div><aside class="detail-aside"><h2>My role</h2><p>${esc(p.role)}</p><h2>Project type</h2><p>${esc(p.type)}</p>${p.credits?`<h2>Team & credits</h2><p>${esc(p.credits)}</p>`:''}</aside></div><section class="media-section"><h2>Media & demonstrations</h2>${media?`<div class="media-grid">${media}</div>`:'<p class="media-empty">Project captures and demonstrations are not available here yet.</p>'}</section>`;
  }
  if($('year'))$('year').textContent=new Date().getFullYear();
})();
