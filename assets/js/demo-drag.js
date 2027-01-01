// Drag a card with a pointer, or focus it and use the arrow keys.
// shortcut: HTML5 drag and drop, so touch screens only get it where the browser supports it (the arrow keys always work).
const cols = [...document.querySelectorAll('.col')];
let dragged;
document.querySelectorAll('.w[draggable]').forEach(card => {
  card.setAttribute('aria-label', `${card.querySelector('h3').textContent} widget, move with arrow keys`);
  card.ondragstart = e => { dragged = card; e.dataTransfer.setData('text/plain', ''); card.classList.add('dragging'); };
  card.ondragend = () => { dragged = null; card.classList.remove('dragging'); };
  card.onkeydown = e => {
    const side = { ArrowLeft: -1, ArrowRight: 1 }[e.key], to = side && cols[cols.indexOf(card.parentElement) + side];
    if (side) to?.insertBefore(card, to.querySelector('.add'));
    else if (e.key === 'ArrowUp' && card.previousElementSibling?.draggable) card.previousElementSibling.before(card);
    else if (e.key === 'ArrowDown' && card.nextElementSibling?.draggable) card.nextElementSibling.after(card);
    else return;
    e.preventDefault();
    card.focus();
  };
});
cols.forEach(col => {
  col.ondragover = e => {
    if (!dragged) return;
    e.preventDefault();
    const next = [...col.querySelectorAll('.w[draggable]')].find(w => w !== dragged && e.clientY < w.getBoundingClientRect().top + w.offsetHeight / 2);
    col.insertBefore(dragged, next || col.querySelector('.add'));
  };
  col.ondrop = e => e.preventDefault();
});
