// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Enquiry form -> WhatsApp message to the chosen branch
const form = document.getElementById('enquiry');
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form);
  const branchName = form.branch.options[form.branch.selectedIndex].text;
  const msg = `Hi ${form.dataset.school}, I want to join the driving course.\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nBranch: ${branchName}\nPreferred time: ${f.get('time')}`;
  window.open(`https://wa.me/${f.get('branch')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

// Gallery slider: arrows + dots, works with swipe too
document.querySelectorAll('[data-slider]').forEach(slider => {
  const track = slider.querySelector('[data-track]');
  const prev = slider.querySelector('[data-prev]');
  const next = slider.querySelector('[data-next]');
  const dotsWrap = slider.parentElement.querySelector('[data-dots]');
  const pageCount = () => Math.max(1, Math.ceil((track.scrollWidth - 4) / track.clientWidth));
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  const render = () => {
    const n = pageCount(), i = Math.min(current(), n - 1);
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const hide = n <= 1;
    prev.hidden = next.hidden = dotsWrap.hidden = hide;
    if (dotsWrap.children.length !== n) {
      dotsWrap.innerHTML = '';
      for (let k = 0; k < n; k++) {
        const b = document.createElement('button');
        b.setAttribute('aria-label', `Show photos page ${k + 1}`);
        b.addEventListener('click', () => go(k));
        dotsWrap.appendChild(b);
      }
    }
    [...dotsWrap.children].forEach((b, k) => b.classList.toggle('active', k === i));
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth, behavior: 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(render), { passive: true });
  window.addEventListener('resize', render);
  render();
});

// Social icons without a link yet (e.g. YouTube): don't jump to the top of the page
document.querySelectorAll('.social[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
