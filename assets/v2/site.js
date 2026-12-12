const byId = id => document.getElementById(id);
const menu = byId('menu');
const nav = byId('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const theme = byId('theme');
const root = document.documentElement;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('oz-theme', root.dataset.theme); } catch {}
});

const arabic=new URL(location.href).searchParams.get('lang')==='ar';
const localize=(en,ar)=>arabic?ar:en;
const form=byId('form');
if (form) {
  const forms = [
    ['Trefoil', 'Ribbed cobalt-blue trefoil knot'],
    ['Infinity', 'Cobalt-blue loop twisted into a figure eight'],
    ['Rosette', 'Cobalt-blue ring with five curved lobes']
  ];
  let index = 0;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.cycle button').forEach((button, i) => {
    button.addEventListener('click', () => {
      index = (index + (i ? 1 : -1) + forms.length) % forms.length;
      form.src = 'assets/studio/form' + (index + 1) + '.webp';
      form.alt = localize(forms[index][1],['عقدة زرقاء','حلقة اللانهاية','وردة هندسية'][index]);
      form.dataset.current=index;
      document.querySelector('.cycle').dispatchEvent(new CustomEvent('shape',{detail:index}));
      byId('caption').textContent = localize('Fig. 0' + (index + 1) + ' / ' + forms[index][0], 'شكل 0'+(index+1)+' / '+['العقدة','اللانهاية','الوردة'][index]);
      if (!motion.matches && form.animate) {
        form.animate([{opacity: .4, transform:'scale(.92)'}, {opacity:1, transform:'scale(1)'}], {duration:360,easing:'ease-out'});
      }
    });
  });
}

const dialog = document.createElement('dialog');
if (dialog.showModal) {
  dialog.setAttribute('aria-label', localize('Image viewer','عارض الصور'));
  dialog.innerHTML = '<img alt=""><div><span></span><button aria-label="Close image">×</button></div>';
  if(arabic) dialog.querySelector('button').setAttribute('aria-label','إغلاق الصورة');
  document.body.append(dialog);
  const photo = dialog.querySelector('img');
  document.querySelectorAll('[data-expand]').forEach(a => {
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      photo.src = a.href;
      photo.alt = a.querySelector('img').alt;
      dialog.querySelector('span').textContent = photo.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('button')) dialog.close();
  });
}
let timer;
byId('copy').addEventListener('click', async () => {
  const status = byId('status');
  const link = document.querySelector('.address a');
  try {
    await navigator.clipboard.writeText(link.textContent.trim());
    status.textContent = localize('Copied','تم النسخ');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(link);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = localize('Email selected. Copy it with your device.','تم تحديد البريد. استخدم أمر النسخ في جهازك.');
  }
  clearTimeout(timer);
  timer = setTimeout(() => { status.textContent = ''; }, 4000);
});
