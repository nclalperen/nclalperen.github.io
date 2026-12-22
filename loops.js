// Silent loops: they load and play only near the screen. Off for reduced motion and data saver.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const button = document.querySelector('#motion');
  const loops = [...document.querySelectorAll('[data-loop]')];
  let on = !calm;

  function update(box) {
    let v = box.querySelector('video');
    if (on && box.near) {
      if (!v) {
        v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('aria-hidden', 'true');
        v.tabIndex = -1;
        v.src = box.dataset.loop;
        v.addEventListener('playing', () => v.classList.add('live'), { once: true });
        box.querySelector('img').after(v);
      }
      v.play().catch(() => {});
    } else if (v) v.pause();
  }
  const near = new IntersectionObserver(list => list.forEach(e => {
    e.target.near = e.isIntersecting;
    update(e.target);
  }), { rootMargin: '15% 0px' });
  loops.forEach(box => near.observe(box));

  function label() {
    button.setAttribute('aria-label', on ? 'Pause the moving pictures' : 'Play the moving pictures');
    button.classList.toggle('off', !on);
  }
  button.hidden = false;
  label();
  button.addEventListener('click', () => { on = !on; label(); loops.forEach(update); });

  // The one-minute video: a large play button, and the link in the first screen starts it too.
  const film = document.querySelector('#film video');
  const play = document.querySelector('#film button');
  play.hidden = false;
  const run = () => { film.controls = true; film.play().catch(() => {}); film.focus({ preventScroll: true }); };
  film.controls = false;
  play.addEventListener('click', run);
  film.addEventListener('play', () => { film.controls = true; play.hidden = true; });
  document.querySelectorAll('a[href="#film"]').forEach(a => a.addEventListener('click', run));
}
