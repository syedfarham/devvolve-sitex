import {caseStudies} from './case-studies-data.js';

const section = document.querySelector('#case-studies');
const stage = section.querySelector('.case-stage');
const rack = section.querySelector('.case-rack');
const filters = section.querySelector('.case-filters');
const indexList = section.querySelector('.case-index');
const dialog = document.querySelector('#case-dialog');
const previous = section.querySelector('[data-case-prev]');
const next = section.querySelector('[data-case-next]');
const open = section.querySelector('[data-case-open]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let visible = [...caseStudies];
let active = 0;
let trigger;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeCover(study, index) {
  const book = element('div', `case-volume case-${study.cover}`);
  book.setAttribute('aria-hidden', 'true');
  const face = element('div', 'case-face');
  const top = element('div', 'case-cover-top');
  top.append(element('span', '', 'DEVVOLVE / PROJECT ARCHIVE'), element('span', '', String(index + 1).padStart(2, '0')));
  const art = element('div', 'case-cover-art');
  if (study.coverImage) {
    const image = element('img', 'case-cover-image');
    image.src = study.coverImage; image.alt = ''; image.loading = 'lazy';
    art.append(image);
  } else {
    const headline = element('strong', 'case-art-title');
    study.coverWords.forEach(word => headline.append(element('span', '', word)));
    art.append(headline);
    if (study.cover === 'commerce') {
      const products = element('div', 'case-products');
      products.append(element('i', 'case-vase'), element('i', 'case-vase second'));
      art.append(products, element('span', 'case-art-caption', 'A STOREFRONT DESIGN EXPLORATION'));
    } else if (study.cover === 'campaign') {
      art.append(element('span', 'case-type-echo', 'apart.'), element('span', 'case-art-caption', 'A CAMPAIGN DESIGN EXPLORATION'));
    } else {
      const answer = element('div', 'case-answer');
      answer.append(element('span', '', '⌕  Your expertise. Their next question.'), element('strong', '', 'The answer starts with you.'), element('small', '', 'CONTENT  →  CONTEXT  →  DISCOVERY'));
      art.append(answer);
    }
  }
  const bottom = element('div', 'case-cover-bottom');
  bottom.append(element('span', '', study.discipline), element('span', '', study.preview ? 'DESIGN PREVIEW' : 'CASE STUDY'));
  face.append(top, art, bottom);
  book.append(element('div', 'case-back'), element('div', 'case-pages'), element('div', 'case-spine', 'DEVVOLVE / PROJECT ARCHIVE'), face);
  return book;
}

function render() {
  rack.replaceChildren(); indexList.replaceChildren();
  const study = visible[active];
  section.querySelector('.case-empty').hidden = Boolean(study);
  section.querySelector('.case-feature').hidden = !study;
  previous.disabled = next.disabled = visible.length < 2;
  if (!study) return;
  const slots = visible.length > 2 ? [-1, 0, 1] : visible.length === 2 ? [0, 1] : [0];
  slots.forEach(offset => {
    const itemIndex = (active + offset + visible.length) % visible.length;
    const book = makeCover(visible[itemIndex], caseStudies.indexOf(visible[itemIndex]));
    book.dataset.position = offset === 0 ? 'active' : offset < 0 ? 'previous' : 'next';
    rack.append(book);
  });
  section.querySelector('.case-discipline').textContent = study.discipline;
  section.querySelector('#case-title').textContent = study.title;
  section.querySelector('.case-summary').textContent = study.summary;
  section.querySelector('.case-preview-label').textContent = study.preview ? 'DESIGN PREVIEW / NOT A CLIENT CASE STUDY' : 'CLIENT CASE STUDY';
  section.querySelector('.case-counter').textContent = `${String(active + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
  section.querySelector('.case-live').textContent = `${active + 1} of ${visible.length}: ${study.title}`;
  open.textContent = study.preview ? 'Explore the study layout ↗' : 'Read the case study ↗';
  visible.forEach((item, index) => {
    const button = element('button', 'case-index-item'); button.type = 'button';
    button.setAttribute('aria-pressed', String(index === active));
    button.append(element('span', '', String(index + 1).padStart(2, '0')), element('strong', '', item.shortTitle), element('span', '', '↗'));
    button.addEventListener('click', () => { active = index; render(); indexList.children[index]?.focus({preventScroll:true}); });
    indexList.append(button);
  });
}

['All projects', ...new Set(caseStudies.map(study => study.category))].forEach((category, index) => {
  const button = element('button', '', category); button.type = 'button';
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => {
    visible = index === 0 ? [...caseStudies] : caseStudies.filter(study => study.category === category);
    active = 0;
    [...filters.children].forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    render();
  });
  filters.append(button);
});

function change(delta) { if (visible.length) { active = (active + delta + visible.length) % visible.length; render(); } }
previous.addEventListener('click', () => change(-1));
next.addEventListener('click', () => change(1));
stage.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); change(event.key === 'ArrowRight' ? 1 : -1); }
});
let startX;
stage.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') startX = event.clientX; });
stage.addEventListener('pointerup', event => {
  if (event.pointerType === 'touch' && startX !== undefined && Math.abs(event.clientX - startX) > 55) change(event.clientX < startX ? 1 : -1);
  startX = undefined;
});
stage.addEventListener('pointercancel', () => { startX = undefined; });
const resetTilt = () => { stage.style.removeProperty('--case-x'); stage.style.removeProperty('--case-y'); };
stage.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || reduced.matches || document.documentElement.classList.contains('motion-paused')) return;
  const rect = stage.getBoundingClientRect();
  stage.style.setProperty('--case-x', `${((event.clientY - rect.top) / rect.height - .5) * -8}deg`);
  stage.style.setProperty('--case-y', `${((event.clientX - rect.left) / rect.width - .5) * 16}deg`);
}, {passive:true});
stage.addEventListener('pointerleave', resetTilt);
reduced.addEventListener('change', resetTilt);
document.querySelector('#motion').addEventListener('click', resetTilt);

open.addEventListener('click', () => {
  const study = visible[active]; if (!study) return;
  trigger = document.activeElement;
  dialog.querySelector('#case-dialog-title').textContent = study.title;
  dialog.querySelector('.case-dialog-label').textContent = study.preview ? 'BENCHMARK-INFORMED SCENARIO / CONFIDENTIAL CLIENT' : study.discipline;
  const content = dialog.querySelector('.case-dialog-body'); content.replaceChildren();

  const lead = element('p', 'case-detail-lead', study.sectionLead || study.summary);
  content.append(lead);

  if (study.benchmarkStats?.length) {
    const stats = element('div', 'case-detail-stats');
    study.benchmarkStats.forEach(stat => {
      const card = element('div', 'case-detail-stat');
      card.append(element('strong', '', stat.value), element('span', '', stat.label));
      stats.append(card);
    });
    content.append(stats);
  }

  const visual = element('div', 'case-detail-visual', 'SHOPIFY / EXPERIENCE SYSTEM');
  visual.append(element('span', 'case-detail-visual-orbit', 'DISCOVER  →  CONSIDER  →  CHECKOUT'));
  visual.append(element('span', 'case-detail-visual-core', 'THE\nCOMMERCE\nREFRAME'));
  content.append(visual);

  for (const [label, text] of [['The challenge', study.challenge], ['The solution', study.approach], ['The deliverables', study.deliverables.join(' / ')], ['The modeled impact', study.outcome]]) {
    const block = element('section', 'case-detail-block');
    block.append(element('h3', '', label), element('p', '', text)); content.append(block);
  }
  const disclosure = element('p', 'case-detail-disclosure', study.disclosure || 'Benchmark-informed scenario. Figures are industry references or modeled planning ranges.');
  content.append(disclosure);
  dialog.showModal();
});
dialog.querySelector('[data-case-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => trigger?.focus({preventScroll:true}));
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
render();
