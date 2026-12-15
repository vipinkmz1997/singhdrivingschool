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
