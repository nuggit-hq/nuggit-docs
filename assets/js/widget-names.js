const what = document.getElementById('what');
const names = document.querySelectorAll('.names a');
// Touch has no hover: the first tap picks a name and shows what it does, the second tap (or "Docs") goes to its page.
const touch = () => matchMedia('(hover: none)').matches;
const show = (a, withLink) => {
  what.textContent = a.dataset.d;
  if (withLink) what.append(' ', Object.assign(document.createElement('a'), { href: a.href, textContent: 'Docs →' }));
};
names.forEach(a => {
  a.onmouseenter = a.onfocus = () => show(a);
  a.onclick = e => {
    if (!touch() || a.classList.contains('on')) return;
    e.preventDefault();
    names.forEach(n => n.classList.toggle('on', n === a));
    show(a, true);
  };
});
