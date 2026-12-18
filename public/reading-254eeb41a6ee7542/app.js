const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const generations = ['Gen Alpha','Gen Z','Millennial','Gen X','Boomer+'];
// Each generation leads with its own priorities. Shared issues fill in the rest.
const sharedIssues = {
  'The Chariot': 'Preventive care and health coverage',
  'The Star': 'Climate and weather forecasts',
  'The Hierophant': 'Food prices and farming',
  'Justice': 'Food safety and consumer protections',
  'The Hanged Man': 'Medicaid and the safety net'
};
const priorities = {
  'Gen Alpha': {
    'The Sun': 'School meals and child labor',
    'High Priestess': 'Classrooms and library books',
    'The Hanged Man': 'Head Start and preschool',
    'The Lovers': 'Child abuse prevention',
    'The Star': 'Climate and clean energy',
    'The Chariot': 'Childhood vaccines'
  },
  'Gen Z': {
    'The Empress': 'Contraception and abortion access',
    'The Wheel of Fortune': 'Student loan forgiveness',
    'Justice': 'Wages and overtime',
    'The Magician': 'TikTok and social media',
    'The Moon': 'LGBTQ rights and inclusion',
    'High Priestess': 'Public education',
    'The Sun': 'Teen workers and school meals',
    'The Star': 'Climate policy'
  },
  'Millennial': {
    'The Empress': 'Pregnancy care and contraception',
    'The Wheel of Fortune': 'Student debt and family taxes',
    'The Sun': 'School meals and child safety',
    'The Hanged Man': 'Preschool and Medicaid',
    'The Lovers': 'Marriage and divorce',
    'High Priestess': 'Public schools and curriculum',
    'Justice': 'Pay and workplace protections',
    'The Chariot': 'Preventive care costs'
  },
  'Gen X': {
    'The Hanged Man': 'Retirement age and benefits',
    'The Hermit': 'Medicare and elder care',
    'The Sun': 'School meals and teen worker safety',
    'High Priestess': 'Public schools and curriculum',
    'The Wheel of Fortune': 'Savings and taxes',
    'The Chariot': 'Pre-existing conditions',
    'Justice': 'Overtime and consumer protections',
    'The Lovers': 'Divorce and family law',
    'The Empress': 'Reproductive healthcare'
  },
  'Boomer+': {
    'The Hermit': 'Medicare and prescription costs',
    'The Hanged Man': 'Social Security and Medicaid',
    'The Chariot': 'Pre-existing conditions',
    'The Wheel of Fortune': 'Savings and bank regulation',
    'Strength': 'Veterans’ healthcare and benefits',
    'Justice': 'Consumer financial protections'
  }
};
const selections = {};
for (const group of generations) {
  const issues = { ...priorities[group] };
  for (const [card, label] of Object.entries(sharedIssues)) issues[card] ??= label;
  selections[group] = issues;
}
const byName = new Map(cards.map(card => [card.name, card]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current, page, source;

function route() {
  const deck = location.hash === '#deck';
  if (dialog.open) dialog.close();
  $('#intro').hidden = deck;
  $('#deck').hidden = !deck;
  if (deck) {
    if (!$('#spread').children.length) deal(-1);
    $('#deck h2').focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}

generations.forEach((label, index) => {
  const button = document.createElement('button');
  button.textContent = label;
  button.value = index;
  button.onclick = () => deal(button.getAttribute('aria-pressed') === 'true' ? -1 : index);
  $('nav').append(button);
});

function deal(group) {
  for (const button of $('nav').children)
    button.setAttribute('aria-pressed',Number(button.value) === group);
  const issues = selections[generations[group]];
  const visible = issues ? Object.keys(issues).map(name => byName.get(name)) : cards;
  $('#status').textContent = visible.length + ' cards' + (group < 0 ? '' : ' · Select ' + generations[group] + ' again to reset');
  $('#spread').replaceChildren(...visible.map((card,index) => {
    const button = document.createElement('button');
    button.className = 'card';
    button.style.animationDelay = index * 25 + 'ms';
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<strong></strong><span></span><span class="card-face"><img alt=""><b class="flip-action"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10a9 9 0 1 0-2 8M21 4v6h-6"/></svg>Flip</b></span>';
    button.querySelector('img').src = card.art;
    button.querySelector('strong').textContent = card.name;
    button.querySelector('span').textContent = issues?.[card.name] ?? card.subtitle;
    button.onclick = () => {
      current = card;
      source = button;
      $('#name').textContent = card.name;
      $('#topic').textContent = issues?.[card.name] ?? card.topic;
      dialog.showModal();
      showSide(0);
    };
    return button;
  }));
}

function showSide(index) {
  if (index < 0 || index >= current.pages.length) return dialog.close();
  const first = index === 0 && page == null;
  const direction = index < page ? -1 : 1;
  const outgoing = first ? source.querySelector('img').cloneNode() : $('article').cloneNode(true);
  page = index;
  const side = current.pages[page];
  const reading = $('#reading');
  reading.innerHTML = '<h3></h3>' + side.body;
  reading.querySelector('h3').textContent = side.title;
  annotateReading(reading, current.name, page + 1);
  reading.scrollTop = 0;
  const last = page === current.pages.length - 1;
  $('#advance').innerHTML = (last ? 'Return to deck' : 'Deeper insights') +
    '<small>' + (page + 1) + ' / ' + current.pages.length + '</small>';
  $('#previous').setAttribute('aria-label',page ? 'Previous side' : 'Return to deck');
  $('#next').setAttribute('aria-label',last ? 'Return to deck' : 'Next side');
  if (reduceMotion.matches) return;
  const rect = source.querySelector('img').getBoundingClientRect();
  const dest = dialog.getBoundingClientRect();
  const x = rect.left + rect.width/2 - dest.left - dest.width/2;
  const y = rect.top + rect.height/2 - dest.top - dest.height/2;
  const start = first ? 'translate('+x+'px,'+y+'px) scale('+rect.width/dest.width+','+rect.height/dest.height+') ' : '';
  // Turn the old face away before revealing the new one.
  outgoing.querySelectorAll('[id]').forEach(el => { el.classList.add(el.id); el.removeAttribute('id'); });
  outgoing.inert = true;
  outgoing.classList.add('outgoing');
  dialog.append(outgoing);
  const duration = first ? 520 : 380;
  const turn = dialog.animate([
    {transform:start+'perspective(1100px) rotateY(0deg)'},
    {transform:'perspective(1100px) rotateY('+(-direction*90)+'deg)',offset:.499},
    {transform:'perspective(1100px) rotateY('+(direction*90)+'deg)',offset:.501},
    {transform:'perspective(1100px) rotateY(0deg)'}
  ],{duration,easing:'ease-in-out'});
  outgoing.animate([{opacity:1},{opacity:0}],{duration:duration/2,easing:'steps(1,end)',fill:'forwards'});
  turn.onfinish = turn.oncancel = () => outgoing.remove();
}

dialog.onclose = () => {
  page = null;
  dialog.getAnimations().forEach(animation => animation.cancel());
  dialog.querySelectorAll('.outgoing').forEach(el => el.remove());
};
$('.close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
$('#previous').onclick = () => showSide(page-1);
$('#advance').onclick = $('#next').onclick = () => showSide(page+1);
$('#reading').onclick = e => {
  if (!e.target.closest('a, button, .action-note, .action-key') && !getSelection().toString()) showSide(page+1);
};
dialog.onkeydown = e => {
  if (e.key === 'ArrowLeft') showSide(page-1);
  if (e.key === 'ArrowRight') showSide(page+1);
};
window.addEventListener('hashchange',route);
route();
