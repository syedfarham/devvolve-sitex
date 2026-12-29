(() => {
  const section = document.querySelector('#approach');
  const buttons = [...section.querySelectorAll('.workflow-tab')];
  const panels = [...section.querySelectorAll('.workflow-panel')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  function select(index, focus = false) {
    active = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    section.style.setProperty('--workflow-progress', `${(index + 1) * 25}%`);
    section.querySelector('.workflow-position').textContent = `0${index + 1} / 04`;
    section.querySelector('[data-workflow-next]').textContent = index === 3 ? 'Back to discovery ↺' : `Next: ${buttons[index + 1].dataset.name} →`;
    if (focus) buttons[index].focus({preventScroll:true});
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft') target = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = buttons.length - 1;
      if (target !== undefined) { event.preventDefault(); select(target, true); }
    });
  });
  section.querySelector('[data-workflow-next]').addEventListener('click', () => select((active + 1) % buttons.length));
  const desks = [...section.querySelectorAll('.workflow-desk')];
  const reset = () => desks.forEach(desk => { desk.style.removeProperty('--desk-x'); desk.style.removeProperty('--desk-y'); });
  desks.forEach(desk => {
    desk.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || reduced.matches || document.documentElement.classList.contains('motion-paused')) return;
      const rect = desk.getBoundingClientRect();
      desk.style.setProperty('--desk-x', `${((event.clientY - rect.top) / rect.height - .5) * -7}deg`);
      desk.style.setProperty('--desk-y', `${((event.clientX - rect.left) / rect.width - .5) * 12}deg`);
    }, {passive:true});
    desk.addEventListener('pointerleave', reset);
  });
  reduced.addEventListener('change', reset);
  document.querySelector('#motion').addEventListener('click', reset);
  select(0);
  section.classList.add('workflow-ready');
})();
