// The ask demo: type a request, show the widget, type the follow-up, restyle it.
// The markup is the finished state, which is what reduced motion (and no JS) gets.
const section = document.querySelector('#ask');
const fact = section.querySelector('.fact');
const replay = section.querySelector('.replay');
const wait = ms => new Promise(done => setTimeout(done, ms));

// Untyped text stays in place, invisible, so nothing on the page moves while it types.
const typewriter = el => {
  const text = el.textContent;
  const typed = new Text();
  const rest = Object.assign(document.createElement('span'), { className: 'rest' });
  el.replaceChildren(typed, rest);
  const show = n => { typed.data = text.slice(0, n); rest.textContent = text.slice(n); };
  const type = async () => {
    el.classList.add('typing');
    for (let n = 1; n <= text.length; n++) { await wait(40); show(n); }
    await wait(400);
    el.classList.remove('typing');
  };
  return { clear: () => show(0), type };
};

const start = () => {
  const [request, followUp] = [...section.querySelectorAll('[data-type]')].map(typewriter);
  let playing;

  const reset = () => {
    request.clear();
    followUp.clear();
    fact.classList.remove('retro');
    fact.classList.add('unbuilt');
  };

  const play = async () => {
    if (playing) return;
    playing = true;
    reset();
    await request.type();
    fact.classList.remove('unbuilt');
    await wait(900);
    await followUp.type();
    fact.classList.add('retro');
    playing = false;
    replay.hidden = false;
  };

  reset();
  replay.onclick = play;
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    play();
  }, { threshold: 1 }).observe(fact);
};

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
