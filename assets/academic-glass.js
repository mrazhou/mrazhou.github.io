(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const links = [...document.querySelectorAll('.glass-nav a')];
  const indicator = document.querySelector('.glass-nav-indicator');
  const progress = document.querySelector('.reading-progress');
  function themeLabel() {
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.setAttribute('aria-pressed', String(dark));
  }
  themeLabel();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('qz-theme',root.dataset.theme); } catch (_) {}
    themeLabel();
  });
  function select(link) {
    links.forEach(item => item === link ? item.setAttribute('aria-current','location') : item.removeAttribute('aria-current'));
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  }
  let queued = false;
  function update() {
    queued = false;
    let active = links[0];
    links.forEach(link => {
      const target = document.querySelector(link.hash);
      if (target && target.getBoundingClientRect().top <= 180) active = link;
    });
    select(active);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,scrollY / max) : 0})`;
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  links.forEach(link => link.addEventListener('click', () => select(link)));
  document.fonts.ready.then(update);
  update();
  new ResizeObserver(schedule).observe(document.body);
})();

(() => {
  const dialog = document.querySelector('#figure-view');
  const image = dialog.querySelector('img');
  for (const button of document.querySelectorAll('.zoom-figure')) {
    const thumbnail = button.querySelector('img');
    const swap = button.nextElementSibling.querySelector('button');
    const overview = thumbnail.src;
    const description = thumbnail.alt;
    button.setAttribute('aria-label','Enlarge overview of '+swap.dataset.title);
    swap.onclick = () => {
      const original = swap.getAttribute('aria-pressed') !== 'true';
      swap.setAttribute('aria-pressed',String(original));
      swap.textContent = original ? 'Show schematic' : 'Show original';
      swap.previousElementSibling.textContent = original ? 'Original figure' : 'Schematic';
      thumbnail.src = original ? swap.dataset.original : overview;
      thumbnail.alt = original ? 'Original figure from '+swap.dataset.title : description;
      button.setAttribute('aria-label','Enlarge '+thumbnail.alt);
    };
    button.addEventListener('click', () => {
      image.src = thumbnail.src;
      image.alt = thumbnail.alt;
      dialog.showModal();
    });
  }
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
})();

(() => {
  const controls = document.querySelector('.paper-search');
  const input = controls.querySelector('input');
  const year = controls.querySelector('#year');
  const topic = controls.querySelector('#topic');
  for (const link of document.querySelectorAll('#research a')) {
    topic.add(new Option(link.textContent, link.dataset.topic));
    link.onclick = () => {
      input.value = topic.value = year.value = '';
      firstAuthor.setAttribute('aria-pressed','false');
      topic.value = link.dataset.topic;
      filter();
    };
  }
  const count = document.querySelector('#paper-count');
  const firstAuthor = controls.querySelector('#first-author');
  firstAuthor.title = 'Only papers listing Qing Zhou first';
  const groups = [...document.querySelectorAll('#all-publications .compact-year')].map(heading => {
    const list = heading.nextElementSibling;
    const rows = [...list.children];
    year.add(new Option(heading.textContent, heading.textContent));
    return {heading, list, rows};
  });
  function filter() {
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    const firstOnly = firstAuthor.getAttribute('aria-pressed') === 'true';
    for(const select of [topic,year]) select.parentElement.classList.toggle('selected',!!select.value);
    controls.querySelector('#reset-papers').disabled=!(input.value || topic.value || year.value || firstOnly);
    let total = 0;
    for (const {heading, list, rows} of groups) {
      const inYear = !year.value || heading.textContent === year.value;
      let matches = 0;
      for (const row of rows) {
        const authors = row.querySelector('.compact-authors').textContent;
        const text = [heading.textContent, ...Array.from(row.children, node => node.textContent)].join(' ').toLowerCase();
        row.hidden = (topic.value && !row.dataset.topics.split(" ").includes(topic.value)) || !inYear || (firstOnly && !authors.startsWith("Qing Zhou")) || !terms.every(term => text.includes(term));
        if (!row.hidden) matches++;
      }
      heading.hidden = list.hidden = !matches;
      total += matches;
    }
    count.textContent = total ? total + (total === 1 ? ' publication' : ' publications') : 'No matches. Try another keyword or reset the filters.';
  }
  input.oninput = topic.onchange = year.onchange = filter;
  firstAuthor.onclick = () => {
    firstAuthor.setAttribute('aria-pressed', String(firstAuthor.getAttribute('aria-pressed') !== 'true'));
    filter();
  };
  controls.querySelector('#reset-papers').onclick = () => {
    firstAuthor.setAttribute('aria-pressed', 'false');
    input.value = topic.value = year.value = '';
    filter();
    input.focus();
  };
  // Keep links to individual papers usable after filtering.
  window.addEventListener('hashchange', () => {
    const paper = document.getElementById(location.hash.slice(1));
    if (!paper?.matches('.compact-item[hidden]')) return;
    input.value = topic.value = year.value = '';
    firstAuthor.setAttribute('aria-pressed', 'false');
    filter();
    paper.scrollIntoView();
  });
  controls.hidden = false;
  filter();
})();
(() => {
  const selected = {bls:'09','sqrt-r':'08',rise:'07',sen:'01'};
  const dialog = document.querySelector('#citation');
  dialog.querySelector('button').onclick = () => dialog.close();
  function bibtex(row) {
    const number = row.id.slice(6);
    const year = row.closest('ul').previousElementSibling.textContent;
    const title = row.querySelector('.compact-title').textContent.replace(/^◆|\.$/g,'')
      .replace(/&/g,'\\&').replace(/σ/g,'$\\sigma$');
    const authors = row.querySelector('.compact-authors').textContent.replace(/[†*]/g,'')
      .replace(/\.$/,'').split(', ').join(' and ');
    const venue = row.querySelector('.compact-venue').textContent.replace(/\s20\d\d$/,'').replace(/&/g,'\\&');
    const conference = /^(CVPR|AAAI|KDD|ICML|ICLR|ACM MM)\b/.test(venue);
    const fields = {title:'{'+title+'}', author:authors, year};
    fields[conference?'booktitle':number==='23'?'howpublished':'journal'] = venue;
    const meta = row.querySelector('.venue-meta')?.textContent.match(/vol\. (\d+)(?:, (.+))?/);
    if (meta) {
      fields.volume = meta[1];
      if (meta[2]) fields.pages = meta[2].replace('–','--');
    }
    const doi = row.querySelector('a[href^="https://doi.org/"]');
    const link = doi || row.querySelector('a.resource-link:not([href*="github.com"])');
    if (doi) fields.doi = doi.pathname.slice(1);
    if (link) fields.url = link.href;
    const type = conference?'inproceedings':number==='23'?'misc':'article';
    const key = authors.split(' and ')[0].split(' ').pop() + year + 'QZ' + number;
    return '@'+type+'{'+key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
  }
  for (const item of document.querySelectorAll('.paper-card, #all-publications .compact-item')) {
    const row = selected[item.id] ? document.getElementById('paper-'+selected[item.id]) : item;
    const button = document.createElement('button');
    button.className = 'bib';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/></svg><span>BibTeX</span>';
    button.title = 'Copy BibTeX citation';
    button.onclick = async () => {
      const text = bibtex(row);
      try {
        await navigator.clipboard.writeText(text);
        const label = button.querySelector('span');
        label.textContent = 'Copied ✓';
        setTimeout(()=>label.textContent='BibTeX',1800);
      } catch {
        const area = dialog.querySelector('textarea');
        area.value = text;
        dialog.showModal();
        area.select();
      }
    };
    (item.querySelector('.paper-links') || item).append(button);
  }
})();

(() => {
  const metrics = window.qzMetrics || {};
  function show(id, value, date) {
    if (!Number.isSafeInteger(value) || value < 0) return;
    const link = document.getElementById(id);
    link.querySelector('b').textContent = value.toLocaleString('en-US')+' '+id;
    link.title = (id==='stars'?'Public non-fork repositories':'Google Scholar')+' · '+date;
  }
  for (const id of ['stars','citations']) show(id,metrics[id]?.value,metrics[id]?.date);
  async function refreshStars() {
    const date = new Date().toISOString().slice(0,10);
    if (metrics.stars?.date === date) return;
    const saved = JSON.parse(localStorage.getItem('qz-stars') || 'null');
    if (saved && (!metrics.stars || saved.date >= metrics.stars.date)) {
      show('stars',saved.value,saved.date);
      if (saved.date === date) return;
    }
    let value = 0;
    for(let page=1; ; page++) {
      const res = await fetch('https://api.github.com/users/mrazhou/repos?type=owner&per_page=100&page='+page);
      if (!res.ok) return;
      const repos = await res.json();
      for (const repo of repos) if (!repo.fork) value+=repo.stargazers_count;
      if (repos.length < 100) break;
    }
    show('stars',value,date);
    localStorage.setItem('qz-stars', JSON.stringify({value,date}));
  }
  // A scheduled commit may not rebuild Pages. Read the public snapshot as data.
  async function refresh() {
    if (location.hostname === 'mrazhou.github.io') {
      try {
        const response = await fetch('https://raw.githubusercontent.com/mrazhou/mrazhou.github.io/HEAD/assets/metrics.json');
        if (response.ok) {
          const snapshot = await response.json();
          for (const id of ['stars','citations']) {
            const next = snapshot[id];
            if (next && (!metrics[id] || next.date >= metrics[id].date)) {
              metrics[id] = next;
              show(id,next.value,next.date);
            }
          }
        }
      } catch { /* The embedded counts remain available. */ }
    }
    await refreshStars();
  }
  refresh().catch(()=>{ /* Keep the last successful snapshot offline. */ });
})();

(() => {
  const logo=document.querySelector('.glass-monogram');
  const burst=logo.querySelector('.token-burst');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let clicks=0, reset;
  logo.addEventListener('click',()=>{
    clearTimeout(reset);
    reset=setTimeout(()=>clicks=0,750);
    if (++clicks<3 || reduced.matches) return;
    clicks=0;
    burst.replaceChildren();
    for (let i=0;i<36;i++) {
      const cell=document.createElement('i');
      burst.append(cell);
      const x=i%6, y=Math.floor(i/6);
      const group=(Math.floor(x/2)*3+Math.floor(y/2));
      const offset=(x,y,s)=>'translate('+x+'px,'+y+'px) scale('+s+')';
      const far=offset((x-2.5)*10,(y-2.5)*10,.68);
      const near=offset((Math.floor(x/2)-1)*14,(Math.floor(y/2)-1)*14,1.4);
      cell.animate([{transform:far,opacity:0},{transform:far,opacity:1,offset:.22},
        {transform:near,opacity:1,offset:.58},{transform:near,offset:.7},
        {transform:'scale(.3)',opacity:0}],{duration:1060,delay:group*17,easing:'ease-in-out'}).onfinish=()=>cell.remove();
    }
    logo.querySelector('img').animate([{opacity:1},{opacity:.06,offset:.2},{opacity:.06,offset:.75},{opacity:1}],1250);
  });

})();

for (const control of document.querySelectorAll('.glass-nav,.portrait-dock,.theme-toggle')) {
  control.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const box=control.getBoundingClientRect();
    control.style.setProperty('--gx',e.clientX-box.left+'px');
    control.style.setProperty('--gy',e.clientY-box.top+'px');
  });
  control.addEventListener('pointerleave',()=>{
    control.style.removeProperty('--gx');
    control.style.removeProperty('--gy');
  });
}
