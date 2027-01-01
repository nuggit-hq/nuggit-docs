// Real times for the cities named in the clock widget, and a live count to Dec 24.
const zones = document.querySelectorAll('[data-tz]');
const tick = () => {
  zones.forEach(el => {
    const t = Object.fromEntries(new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.tz }).formatToParts(new Date()).map(p => [p.type, p.value]));
    el.textContent = `${t.hour}:${t.minute}`;
    el.nextElementSibling.textContent = t.dayPeriod;
  });
  const today = new Date(new Date().setHours(0, 0, 0, 0)), end = new Date(today.getFullYear(), 11, 24);
  if (end < today) end.setFullYear(end.getFullYear() + 1);
  document.getElementById('days').textContent = Math.round((end - today) / 864e5);
};
tick();
setInterval(tick, 5000);
