// Dimensional interface studies: bounded pointer response, no continuous render loop.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.capability')];
  const reset = card => { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); };
  cards.forEach(card => {
    card.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || reduced.matches || document.documentElement.classList.contains('motion-paused')) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--rx', `${(event.clientY - rect.top) / rect.height * -8 + 4}deg`);
      card.style.setProperty('--ry', `${(event.clientX - rect.left) / rect.width * 12 - 6}deg`);
    }, {passive:true});
    card.addEventListener('pointerleave', () => reset(card));
  });
  reduced.addEventListener('change', () => cards.forEach(reset));
  document.querySelector('#motion').addEventListener('click', () => cards.forEach(reset));
  document.querySelectorAll('[data-palette-choice]').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.capability');
    card.dataset.palette = button.dataset.paletteChoice;
    card.querySelectorAll('[data-palette-choice]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  }));
})();
