(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const story = document.querySelector('.studio-story');
  const stack = story.querySelector('.principle-stack');
  const choices = [...story.querySelectorAll('[data-principle-choice]')];
  const articles = [...story.querySelectorAll('.principle-copy article')];
  function choose(key) {
    stack.dataset.principle = key;
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.principleChoice === key)));
    articles.forEach(article => { article.hidden = article.id !== `principle-${key}`; });
  }
  choices.forEach(button => button.addEventListener('click', () => choose(button.dataset.principleChoice)));
  choose('precision'); story.classList.add('principles-ready');

  const surfaces = [...document.querySelectorAll('.principle-stage,.brief-envelope-stage,.footer-architecture')];
  function reset() { surfaces.forEach(surface => { surface.style.removeProperty('--closing-x'); surface.style.removeProperty('--closing-y'); }); }
  surfaces.forEach(surface => {
    surface.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || reduced.matches || document.documentElement.classList.contains('motion-paused')) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--closing-x', `${((event.clientY - rect.top) / rect.height - .5) * -7}deg`);
      surface.style.setProperty('--closing-y', `${((event.clientX - rect.left) / rect.width - .5) * 10}deg`);
    }, {passive:true});
    surface.addEventListener('pointerleave', reset);
  });
  reduced.addEventListener('change', reset);
  document.querySelector('#motion').addEventListener('click', reset);

  function updateEnvelope() {
    const count = document.querySelectorAll('#contact-form input[name=services]:checked').length;
    document.querySelector('.envelope-service-count').textContent = count ? `${String(count).padStart(2,'0')} ${count === 1 ? 'CAPABILITY' : 'CAPABILITIES'} / ONE SHARED DIRECTION` : 'A NEW IDEA / YOURS';
  }
  document.querySelector('#contact-form').addEventListener('change', updateEnvelope);
  document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', updateEnvelope));
  updateEnvelope();
})();
