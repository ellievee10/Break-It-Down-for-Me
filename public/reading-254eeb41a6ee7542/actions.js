// Dated editorial notes kept separate from the original 2024 copy.
// Only an implemented action matching the marked phrase receives a check.
const actions = {
  paris: ['done','U.S. left the Paris Agreement',
    'The Trump administration notified the United Nations in January 2025. U.S. withdrawal took effect on January 27, 2026.',
    'United Nations depositary notice','https://treaties.un.org/doc/Publication/CN/2025/CN.71.2025-Eng.pdf'],
  gas: ['partial','Natural gas exports approved',
    'In May 2025 the Energy Department authorized liquefied natural gas exports from Port Arthur LNG Phase II. This documents one gas project, not a shift in every energy program.',
    'Department of Energy','https://www.energy.gov/articles/doe-issues-lng-export-authorization-port-arthur-phase-ii-advancing-president-trumps'],
  cpb: ['done','Congress canceled CPB funding',
    'President Trump signed the Rescissions Act on July 24, 2025. Congress canceled the Corporation for Public Broadcasting’s advance funding for fiscal years 2026 and 2027. The law did not order local stations to close.',
    'Public Law 119-28, § 2(b)(20)','https://www.govinfo.gov/content/pkg/PLAW-119publ28/pdf/PLAW-119publ28.pdf'],
  snap: ['done','SNAP work rules expanded',
    'The law signed on July 4, 2025 extended SNAP time limits to more adults, including some aged 55–64 and some parents whose youngest child is 14 or older. Exemptions apply. This change concerns SNAP, not school meal eligibility.',
    'Georgia Department of Human Services','https://dfcs.georgia.gov/services/snap/able-bodied-adults-without-dependents'],
  medicaid: ['partial','Medicaid rule issued',
    'In June 2026 CMS issued a rule requiring qualifying activities for certain adults. States generally must start by January 1, 2027. Exemptions include people with disabilities and caregivers of children under 14. The original prediction about automatic loss of coverage is too broad.',
    'Centers for Medicare & Medicaid Services','https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms'],
  education: ['partial','Education agreements announced',
    'In November 2025 the Department of Education announced six agreements to share program administration with four other agencies. Those agreements did not abolish the department.',
    'Department of Education','https://www.ed.gov/about/news/press-release/us-department-of-education-announces-six-new-agency-partnerships-break-federal-bureaucracy'],
  school: ['partial','Scholarship tax credit enacted',
    'A 2025 law created a federal credit for donations to scholarship organizations in participating states. It starts in 2027 and works through private donations.',
    'Internal Revenue Service','https://www.irs.gov/newsroom/the-trump-administration-advances-the-establishment-of-americas-first-nationwide-school-choice-program'],
  bureau: ['partial','Consumer oversight scaled back',
    'In January 2026 federal auditors documented stop-work orders, closed examinations and dismissed enforcement cases at the Consumer Financial Protection Bureau. These actions fell short of abolishing the agency.',
    'Government Accountability Office','https://www.gao.gov/products/gao-26-108448'],
  refugees: ['partial','Refugee entry suspended with exceptions',
    'An executive order suspended entry through the U.S. Refugee Admissions Program starting January 27, 2025, with exceptions. It did not end all humanitarian protections.',
    'U.S. Citizenship and Immigration Services','https://www.uscis.gov/humanitarian/refugees-asylum/refugees'],
  emergency: ['partial','Pregnancy guidance withdrawn',
    'On June 3, 2025 CMS announced the withdrawal of its 2022 emergency pregnancy care guidance. CMS said it would continue enforcing the federal emergency treatment law.',
    'Centers for Medicare & Medicaid Services','https://www.cms.gov/newsroom/press-releases/cms-statement-emergency-medical-treatment-labor-act-emtala'],
  loans: ['partial','SAVE repayment plan ended',
    'In 2026 a court approved a settlement between Missouri and the Education Department ending SAVE. This action did not end Public Service Loan Forgiveness.',
    'Department of Education','https://www.ed.gov/about/news/press-release/us-department-of-education-announces-next-steps-borrowers-enrolled-unlawful-save-plan'],
  dei: ['partial','Federal DEI offices closed',
    'On January 24, 2025 the Consumer Product Safety Commission reported closing all its diversity, equity and inclusion offices and canceling related contracts. This example covers one federal agency.',
    'Consumer Product Safety Commission','https://www.cpsc.gov/About-CPSC/Chairman/Peter-A-Feldman/Statement/Acting-Chairman-Feldman-Ends-DEI-at-CPSC'],
  military: ['partial','Military restrictions challenged',
    'The Pentagon adopted restrictions on transgender military service in 2025. In December 2026 a judge allowed a challenge to proceed as a class action. The scope of enforcement remains contested.',
    'Stars and Stripes, December 8, 2026','https://www.stripes.com/theaters/us/2026-12-08/class-action-transgender-military-ban-23699830.html'],
  workforce: ['partial','Federal workers received dismissal notices',
    'Federal agencies fired probationary employees in 2025. Agencies later rescinded thousands of termination notices and placed many reinstated workers on leave. Initial firings do not establish a permanent job-loss total.',
    'Senate committee minority staff report, July 2025','https://www.hsgac.senate.gov/wp-content/uploads/2025-07-31-Minority-Staff-Report-The-21.7-Billion-Blunder.pdf#page=15']
};

// Page numbers start at 1. Match individual text fragments, never whole cards.
const actionMatches = {
  'High Priestess': {
    1: {education:'abolishment of the Department of Education',school:'school choice'},
    2: {education:'Abolish the Department of Education',school:'school choice'}
  },
  'Justice': {1:{bureau:'Consumer Financial Protection Bureau'},3:{bureau:'Consumer Financial Protection Bureau'}},
  'The World': {1:{refugees:'humanitarian protections'},2:{refugees:'Humanitarian protection'}},
  'The Hanged Man': {1:{medicaid:'work requirements for Medicaid'},3:{medicaid:'work requirement for Medicaid'}},
  'The Sun': {1:{snap:'SNAP benefits'},4:{education:'of Education'}},
  'The Fool': {1:{cpb:'defunding the Corporation for Public Broadcasting'},2:{cpb:'Defunding the Corporation for Public Broadcasting'}},
  'The Lovers': {3:{snap:'SNAP benefits'}},
  'The Empress': {4:{emergency:'Emergency Medical Treatment & Active Labor Act'}},
  'The Wheel of Fortune': {5:{loans:'loan forgiveness efforts'}},
  'The Tower': {1:{education:'Department of Education'},2:{workforce:'Fire tens of thousands of civil servants'},3:{education:'Dept. of Education',bureau:'Consumer Financial Protection Bureau'}},
  'The Moon': {
    1:{dei:'diversity and inclusion programs',military:'ban on transgender individuals in the military'},
    2:{dei:'DEI programs in government'},3:{military:'ban on transgender Americans serving in the military'}
  },
  'The Star': {
    1:{paris:'exit the Paris Climate Agreement',gas:'reorient the Department of Energy towards fossil fuels'},
    2:{paris:'Leave the Paris Agreement',gas:'promote oil and natural gas'}
  }
};

function annotateReading(reading, name, number) {
  const matches = actionMatches[name]?.[number];
  if (!matches) return;
  const legend = document.createElement('div');
  legend.className = 'action-key';
  legend.innerHTML = '<div><b>✓</b> Implemented <b>◐</b> Partial or pending</div>Tap a symbol for the source · Dec 18, 2026';
  reading.querySelector('h3').after(legend);

  for (const [key, phrase] of Object.entries(matches)) {
    const [status, title, explanation, source, url] = actions[key];
    const walker = document.createTreeWalker(reading, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('p,li') && node.data.includes(phrase)) break;
    }
    if (!node) continue;
    const block = node.parentElement.closest('p,li');
    const marker = document.createElement('button');
    marker.className = 'action-mark ' + status;
    marker.textContent = status === 'done' ? '✓' : '◐';
    const label = status === 'done' ? 'Implemented' : 'Partial or pending';
    marker.title = label + ' · ' + title;
    marker.setAttribute('aria-label', marker.title + '. Show source note');
    marker.setAttribute('aria-expanded', 'false');
    const note = document.createElement('aside');
    note.className = 'action-note';
    note.id = 'note-' + key;
    marker.setAttribute('aria-controls', note.id);
    note.hidden = true;
    note.innerHTML = '<strong></strong><div></div><a target="_blank" rel="noopener noreferrer"></a>';
    note.querySelector('strong').textContent = title;
    note.querySelector('div').textContent = explanation;
    note.querySelector('a').href = url;
    note.querySelector('a').textContent = source + ' ↗';
    // Keep controls outside existing links. A list item can contain its own note.
    const link = node.parentElement.closest('a');
    if (link) link.after(marker);
    else node.splitText(node.data.indexOf(phrase) + phrase.length).before(marker);
    if (block.tagName === 'LI') block.append(note);
    else block.after(note);
    marker.onclick = () => {
      const open = note.hidden;
      reading.querySelectorAll('.action-note').forEach(el => el.hidden = true);
      reading.querySelectorAll('.action-mark').forEach(el => el.setAttribute('aria-expanded','false'));
      note.hidden = !open;
      marker.setAttribute('aria-expanded', String(open));
      if (open) note.scrollIntoView({block:'nearest'});
      else marker.scrollIntoView({block:'nearest'});
    };
  }
}
