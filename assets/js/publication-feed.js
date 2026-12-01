const pages = new Map([
  ['2026-playing-alongside', 'study.html'],
  ['2025-roles-pursposes-mth', 'roles-and-purposes.html'],
  ['2024-design-abstractions', 'design-abstractions.html']
]);
const site = new URL('./', document.baseURI);
const article = document.querySelector('[data-record]');
const catalogue = document.querySelector('#catalogue');
const gallery = document.querySelector('.grid');
const query = document.querySelector('#paper-search');
const filters = [...document.querySelectorAll('.filter')];
const originalToolTiles = gallery ? [...gallery.children] : [];
let records = [];
function safeUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value.startsWith('/') && !value.startsWith('//') ? value.slice(1) : value, site);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}
function node(tag, text, cls) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (cls) element.className = cls;
  return element;
}
function anchor(title, href, cls) {
  const a = node('a',title,cls);
  a.href = href;
  return a;
}
function photo(r) {
  const img = node('img'); img.alt = r.title;
  const src = safeUrl(r.image || r.imageurl || r.thumbnail || r.thumb || r.img);
  if (src) img.src = src;
  else img.hidden = true;
  return img;
}
function key(r) { return r.id || r.title; }
function href(r) { return pages.get(key(r)) || 'publication.html?id=' + encodeURIComponent(key(r)); }
function summary(r) { return r.abstractshort || r['abstract short'] || r.abstract || r.venue || ''; }
function fullAbstract(r) {
  return r.abstractfull || r['abstract full'] || r.abstract || summary(r);
}
function actions(r,details) {
  const box = node('div','','actions');
  if (details) box.append(anchor('Details',href(r),'button'));
  for (const [label,value] of [['PDF',r.pdf || r.pdflink || r['pdf link']],['DOI',r.doi],['Publisher',r.publisher || r['publisher link'] || r.acm]]) {
    const url = safeUrl(value);
    if (url) box.append(anchor(label,url,'button'));
  }
  return box;
}
function metadata(r) {return [r.year,r.type,r.venue || r.venueshort].filter(Boolean).join(' • ');}
function entry(r) {
  const el=node('section','','pub-entry'), body=node('div'), pic=anchor('',href(r)), heading=node('h2');
  pic.append(photo(r)); heading.append(anchor(r.title,href(r)));
  body.append(node('p',metadata(r),'meta'),heading,node('p',r.authors),node('p',summary(r)),actions(r,true));
  el.append(pic,body);return el;
}
function tile(r) {
  const a=anchor('',href(r),'tile'), pic=node('div');
  a.dataset.kind='Publication';pic.append(photo(r));
  const venue=(r.venueshort || r.venue || '').replace(/\s+['’]\d{2}$/,'');
  a.append(pic,node('span',['Publication',venue,r.year].filter(Boolean).join(' · '),'meta'),node('h3',r.title),node('p',summary(r)));
  return a;
}
function filterTiles() {
  const active=filters.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.filter || 'all';
  for (const t of gallery.children) t.hidden=active!=='all' && t.dataset.kind!==active;
}
function list() {
  const q=query.value.trim().toLowerCase();
  const matches=records.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));
  catalogue.replaceChildren(...matches.map(entry));
  document.querySelector('#no-papers').hidden=matches.length>0;
}
function detail() {
  const id=article.dataset.record || new URLSearchParams(location.search).get('id');
  const r=records.find(item=>key(item)===id);
  if (!r) {article.replaceChildren(node('p','Publication unavailable.'),anchor('Browse publications','publications.html'));return;}
  const crumb=node('div','','kicker');crumb.append(anchor('Publications','publications.html'),' · '+(r.venueshort || r.year || ''));
  const lead=node('div','','paper-lead'), copy=node('div');
  copy.append(node('p',metadata(r),'meta'),node('p',fullAbstract(r)));
  const methodTags = r.methodtags || r['method tags'];
  if (methodTags) {
    const tags = node('p');
    tags.append(node('strong', 'Method tags: '), methodTags);
    copy.append(tags);
  }
  copy.append(actions(r,false));
  lead.append(photo(r),copy);
  const practice=article.querySelector('.row:last-child a[href="potentials.html"], .row:last-child a[href="shroomcards.html"]')?.closest('.row');
  article.replaceChildren(crumb,node('h1',r.title,'paper-title'),node('p',r.authors),lead);
  if (practice) article.append(practice);
  document.title=r.title+' · PLAY-BIO';
}
function render(rows) {
  records=rows.filter(r=>r.title);
  if (catalogue) list();
  if (article) detail();
  if (gallery) {gallery.replaceChildren(...records.map(tile),...originalToolTiles);filterTiles();}
}
query?.addEventListener('input',list);
for (const b of filters) b.addEventListener('click',()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));filterTiles();
});
render(savedPublications);
async function refresh() {
  try {
    const res=await fetch(PUBLICATIONS_CSV_URL,{cache:'no-store'});
    if (!res.ok) throw Error();
    const csv=await res.text();
    if (!csv.split(/\r?\n/,1)[0].split(',').some(h=>h.trim().replaceAll('"','').toLowerCase()==='title')) throw Error();
    render(parseCSV(csv));
  } catch {
    const notice=node('p','Showing the last saved publication list. The live sheet could not be loaded.','credit');
    if(catalogue) catalogue.before(notice);
  }
}
refresh();
