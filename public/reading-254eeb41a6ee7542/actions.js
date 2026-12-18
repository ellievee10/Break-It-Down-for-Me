// Editorial notes for the original 2024 text. Each record holds status, title, explanation, publisher and source URL.
const actions = {
  "paris": [
    "done",
    "U.S. left the Paris Agreement",
    "The Trump administration notified the United Nations in January 2025. U.S. withdrawal took effect on January 27, 2026.",
    "United Nations depositary notice",
    "https://treaties.un.org/doc/Publication/CN/2025/CN.71.2025-Eng.pdf"
  ],
  "gas": [
    "partial",
    "Natural gas exports approved",
    "In May 2025 the Energy Department authorized liquefied natural gas exports from Port Arthur LNG Phase II. This documents one gas project, not a shift in every energy program.",
    "Department of Energy",
    "https://www.energy.gov/articles/doe-issues-lng-export-authorization-port-arthur-phase-ii-advancing-president-trumps"
  ],
  "cpb": [
    "done",
    "Congress canceled CPB funding",
    "President Trump signed the Rescissions Act on July 24, 2025. Congress canceled the Corporation for Public Broadcasting’s advance funding for fiscal years 2026 and 2027. The law did not order local stations to close.",
    "Public Law 119-28, § 2(b)(20)",
    "https://www.govinfo.gov/content/pkg/PLAW-119publ28/pdf/PLAW-119publ28.pdf"
  ],
  "snap": [
    "done",
    "SNAP work rules expanded",
    "The law signed on July 4, 2025 extended SNAP time limits to more adults, including some aged 55–64 and some parents whose youngest child is 14 or older. Exemptions apply. This change concerns SNAP, not school meal eligibility.",
    "Georgia Department of Human Services",
    "https://dfcs.georgia.gov/services/snap/able-bodied-adults-without-dependents"
  ],
  "medicaid": [
    "partial",
    "Medicaid rule issued",
    "In June 2026 CMS issued a rule requiring qualifying activities for certain adults. States generally must start by January 1, 2027. Exemptions include people with disabilities and caregivers of children under 14. The original prediction about automatic loss of coverage is too broad.",
    "Centers for Medicare & Medicaid Services",
    "https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms"
  ],
  "education": [
    "partial",
    "Education agreements announced",
    "In November 2025 the Department of Education announced six agreements to share program administration with four other agencies. Those agreements did not abolish the department.",
    "Department of Education",
    "https://www.ed.gov/about/news/press-release/us-department-of-education-announces-six-new-agency-partnerships-break-federal-bureaucracy"
  ],
  "school": [
    "partial",
    "Scholarship tax credit enacted",
    "A 2025 law created a federal credit for donations to scholarship organizations in participating states. It starts in 2027 and works through private donations.",
    "Internal Revenue Service",
    "https://www.irs.gov/newsroom/the-trump-administration-advances-the-establishment-of-americas-first-nationwide-school-choice-program"
  ],
  "bureau": [
    "partial",
    "Consumer oversight scaled back",
    "In January 2026 federal auditors documented stop-work orders, closed examinations and dismissed enforcement cases at the Consumer Financial Protection Bureau. These actions fell short of abolishing the agency.",
    "Government Accountability Office",
    "https://www.gao.gov/products/gao-26-108448"
  ],
  "refugees": [
    "partial",
    "Refugee entry suspended with exceptions",
    "An executive order suspended entry through the U.S. Refugee Admissions Program starting January 27, 2025, with exceptions. It did not end all humanitarian protections.",
    "U.S. Citizenship and Immigration Services",
    "https://www.uscis.gov/humanitarian/refugees-asylum/refugees"
  ],
  "emergency": [
    "partial",
    "Pregnancy guidance withdrawn",
    "On June 3, 2025 CMS announced the withdrawal of its 2022 emergency pregnancy care guidance. CMS said it would continue enforcing the federal emergency treatment law.",
    "Centers for Medicare & Medicaid Services",
    "https://www.cms.gov/newsroom/press-releases/cms-statement-emergency-medical-treatment-labor-act-emtala"
  ],
  "loans": [
    "partial",
    "SAVE repayment plan ended",
    "In 2026 a court approved a settlement between Missouri and the Education Department ending SAVE. This action did not end Public Service Loan Forgiveness.",
    "Department of Education",
    "https://www.ed.gov/about/news/press-release/us-department-of-education-announces-next-steps-borrowers-enrolled-unlawful-save-plan"
  ],
  "dei": [
    "partial",
    "Federal DEI offices closed",
    "On January 24, 2025 the Consumer Product Safety Commission reported closing all its diversity, equity and inclusion offices and canceling related contracts. This example covers one federal agency.",
    "Consumer Product Safety Commission",
    "https://www.cpsc.gov/About-CPSC/Chairman/Peter-A-Feldman/Statement/Acting-Chairman-Feldman-Ends-DEI-at-CPSC"
  ],
  "military": [
    "partial",
    "Military restrictions challenged",
    "The Pentagon adopted restrictions on transgender military service in 2025. In December 2026 a judge allowed a challenge to proceed as a class action. The scope of enforcement remains contested.",
    "Stars and Stripes, December 8, 2026",
    "https://www.stripes.com/theaters/us/2026-12-08/class-action-transgender-military-ban-23699830.html"
  ],
  "workforce": [
    "partial",
    "Federal workers received dismissal notices",
    "Federal agencies fired probationary employees in 2025. Agencies later rescinded thousands of termination notices and placed many reinstated workers on leave. Initial firings do not establish a permanent job-loss total.",
    "Senate committee minority staff report, July 2025",
    "https://www.hsgac.senate.gov/wp-content/uploads/2025-07-31-Minority-Staff-Report-The-21.7-Billion-Blunder.pdf#page=15"
  ],
  "food": [
    "observed",
    "Grocery prices rose 3.1%",
    "From November 2025 to November 2026, U.S. grocery prices rose 3.1%. Food prices overall rose 3.4%. These figures measure changes in prices. They cannot tell us which policies caused them.",
    "Bureau of Labor Statistics · Dec 10, 2026",
    "https://www.bls.gov/news.release/archives/cpi_12102026.htm"
  ],
  "ag2": [
    "partial",
    "USDA changed climate funding",
    "In 2025 USDA announced the cancellation of Partnerships for Climate-Smart Commodities. The decision concerned one program. It did not eliminate all funding for sustainable agriculture.",
    "USDA",
    "https://www.fna.usda.gov/newsroom/usda-0094.25"
  ],
  "farm3": [
    "context",
    "Both support programs continued",
    "The 2025 law provided for 30 million additional base acres under Agriculture Risk Coverage and Price Loss Coverage. The law expanded eligibility instead of ending these programs.",
    "Farm Service Agency",
    "https://www.fsa.usda.gov/resources/income-support/arc-plc"
  ],
  "insurance": [
    "context",
    "Crop insurance continued",
    "The 2025 law expanded coverage options and benefits for beginning farmers and ranchers. It did not eliminate federal crop insurance.",
    "USDA Risk Management Agency",
    "https://www.rma.usda.gov/policy-procedure/bulletins-memos/managers-bulletin/mgr-25-006-one-big-beautiful-bill-act-amendment"
  ],
  "price": [
    "partial",
    "Local food purchasing funds cut",
    "In March 2025 Vermont received USDA termination notices for two agreements that supported local food purchases, including purchases by schools. This documents a loss of farm support in Vermont.",
    "Vermont Agency of Agriculture",
    "https://agriculture.vermont.gov/agency-agriculture-food-markets-news/usda-funding-local-food-purchasing-programs-terminated"
  ],
  "head": [
    "partial",
    "Head Start funding withheld",
    "Federal auditors found that HHS withheld Head Start funds between January and April 2025. The interruption did not eliminate the program.",
    "Government Accountability Office",
    "https://www.gao.gov/products/b-337202"
  ],
  "book2": [
    "partial",
    "Military schools removed books",
    "Defense Department schools removed books and classroom materials. In October 2025 a federal judge ordered five schools to restore access. The ruling covered those schools.",
    "Federal court order · Oct 20, 2025",
    "https://assets.aclu.org/live/uploads/2025/04/59.pdf#page=2"
  ],
  "edu": [
    "partial",
    "Federal funding review ordered",
    "In January 2025 the president directed agencies to develop a strategy to stop federal support for specified teaching about race and gender in K–12 schools. The order did not itself impose a nationwide classroom ban.",
    "Executive Order 14190",
    "https://www.whitehouse.gov/presidential-actions/2025/01/ending-radical-indoctrination-in-k-12-schooling/"
  ],
  "climate4": [
    "partial",
    "EPA research staff cuts announced",
    "In July 2025 EPA announced a reduction in force affecting its research office. That staffing decision alone cannot establish the effects on food safety predicted here.",
    "Environmental Protection Agency",
    "https://www.epa.gov/newsreleases/epa-announces-reduction-force-reorganization-efforts-save-taxpayers-nearly-three"
  ],
  "union2": [
    "partial",
    "VA moved to end union contracts",
    "In August 2025 VA announced it was terminating contracts covering most of its union bargaining units. That action concerned collective bargaining at one department, not a nationwide ban on forming unions.",
    "Department of Veterans Affairs",
    "https://news.va.gov/press-room/va-terminates-union-contracts-for-most-bargaining-unit-employees/"
  ],
  "overtime": [
    "context",
    "Earlier overtime threshold restored",
    "In May 2026 the Labor Department restored the 2019 salary thresholds for certain overtime exemptions in its regulations. A court had already struck down the 2024 increase. The amendment did not end overtime pay.",
    "Department of Labor",
    "https://www.dol.gov/index.php/newsroom/releases/whd/whd20260514"
  ],
  "va": [
    "partial",
    "VA eased access to outside providers",
    "In May 2025 VA removed an extra review step for certain referrals to non-VA care. That expanded access to outside providers without closing the VA system.",
    "Department of Veterans Affairs",
    "https://news.va.gov/press-room/va-makes-it-easier-for-veterans-to-use-community-care/"
  ],
  "va2": [
    "partial",
    "VA limited some hormone care",
    "In March 2025 VA restricted hormone therapy for gender dysphoria, with exceptions for certain veterans already receiving care. This specific change does not establish broader disability benefit cuts.",
    "Department of Veterans Affairs",
    "https://news.va.gov/press-room/va-to-phase-out-treatment-for-gender-dysphoria/"
  ],
  "visa": [
    "partial",
    "Visa pause later lifted",
    "The State Department paused immigrant visa issuance for nationals of 75 countries in January 2026. It reported that the pause ended on August 21 following a court order.",
    "Department of State",
    "https://travel.state.gov/en/newsroom/visas/2026/immigrant-visa-processing-updates-for-nationalities-at-high-risk-of-public-benefits-usage.html"
  ],
  "h1b": [
    "partial",
    "New H-1B fee announced",
    "A September 2025 proclamation required a $100,000 payment for certain new H-1B petitions. It concerned skilled workers, not the H-2A or H-2B programs.",
    "White House · September 2025",
    "https://www.whitehouse.gov/releases/2025/09/h-1b-faq/"
  ],
  "fed": [
    "partial",
    "Career job protections changed",
    "In 2026 OPM finalized a rule removing certain dismissal procedures for designated policy roles. Those jobs remain career positions filled through merit hiring. The rule did not convert them to political appointments.",
    "Office of Personnel Management",
    "https://www.opm.gov/news/news-releases/opm-finalizes-schedule-policycareer-rule-to-strengthen-accountability"
  ],
  "med2": [
    "partial",
    "Medicare Advantage oversight reduced",
    "In April 2026 CMS finalized a rule for 2027 dropping certain requirements for Medicare Advantage committees, including annual health equity analyses. This rule did not make Medicare Advantage the default.",
    "Centers for Medicare & Medicaid Services",
    "https://www.cms.gov/newsroom/fact-sheets/contract-year-2027-medicare-advantage-part-d-final-rule"
  ],
  "med3": [
    "partial",
    "More rare-disease drugs excluded",
    "CMS guidance for 2028 expanded the exclusion for certain rare-disease drugs under the 2025 law. Medicare can still negotiate prices for other eligible drugs.",
    "Centers for Medicare & Medicaid Services",
    "https://www.cms.gov/newsroom/press-releases/cms-releases-final-guidance-initial-price-applicability-year-2028"
  ],
  "tech": [
    "partial",
    "FTC investigated platform restrictions",
    "In February 2025 the FTC opened an inquiry into how platforms restrict access and moderate content. Opening an inquiry does not establish that platforms were fined or punished for election fact-checks.",
    "Federal Trade Commission",
    "https://www.ftc.gov/news-events/news/press-releases/2025/02/federal-trade-commission-launches-inquiry-tech-censorship"
  ],
  "tech2": [
    "context",
    "Administration pursued a sale",
    "In September 2025 the president outlined a divestiture plan to keep TikTok operating in the U.S. That action pursued a change of ownership rather than a shutdown.",
    "White House",
    "https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/"
  ],
  "food3": [
    "partial",
    "Automatic school meal access affected",
    "Children who lose SNAP can lose that route to automatic free school meals. Families may still qualify through an income application or another route. This is an indirect effect of SNAP changes.",
    "Nebraska Department of Health and Human Services",
    "https://dhhs.ne.gov/Documents/OBBB-SNAP-Changes-FAQ.pdf#page=1"
  ],
  "abort3": [
    "partial",
    "VA restricted abortion coverage",
    "In December 2025 VA issued a rule restoring exclusions for abortion and abortion counseling under its medical benefits and CHAMPVA programs. This change was specific to VA coverage.",
    "Federal Register",
    "https://www.govinfo.gov/content/pkg/FR-2025-12-31/html/2025-24061.htm"
  ],
  "birth": [
    "partial",
    "Family planning funding interrupted",
    "A March 2026 Senate letter documented a 2025 interruption to Title X clinic funding and its restoration by December 2025. This did not remove emergency contraception from the federal coverage mandate.",
    "Senator Shaheen’s office",
    "https://www.shaheen.senate.gov/news/press/shaheen-hassan-demand-hhs-immediately-release-title-x-funding"
  ],
  "tax2": [
    "done",
    "Tax cuts for high earners enacted",
    "The 2025 tax law lowered taxes for high earners compared with previously scheduled rates. The Tax Policy Center estimated a 3.5% average increase in after-tax income for the top 1% in 2026. This estimate does not verify the dollar amounts on the next pages.",
    "Tax Policy Center · March 2026",
    "https://taxpolicycenter.org/sites/default/files/2026-03/OBBBA_Preliminary_Assessment_2026-03-23.pdf#page=27"
  ],
  "child": [
    "context",
    "The child tax credit increased",
    "IRS instructions for 2025 show the maximum credit rose to $2,200 per qualifying child. The predicted elimination did not occur under that law.",
    "Internal Revenue Service",
    "https://www.irs.gov/instructions/i1040s8"
  ],
  "bank": [
    "partial",
    "Large bank capital rules eased",
    "In November 2025 regulators changed leverage requirements for the largest banking organizations and certain subsidiaries. This narrower change did not abolish bank supervision or deposit insurance.",
    "Federal Reserve",
    "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20251125b.htm"
  ],
  "pslf2": [
    "context",
    "Court blocked a narrower restriction",
    "The Education Department tried to exclude certain employers from Public Service Loan Forgiveness. A federal court vacated that rule in June 2026 and the administration later dropped its appeal. The program did not end.",
    "California Department of Justice",
    "https://www.oag.ca.gov/news/press-releases/trump-administration-backs-down-drops-appeal-court-loss-blocking-its-illegal"
  ],
  "doj4": [
    "partial",
    "Justice Department reorganized fraud cases",
    "In April 2026 the acting attorney general issued a memo creating a National Fraud Enforcement Division. This is one DOJ reorganization, not evidence that the FBI lost its independence.",
    "Department of Justice",
    "https://www.justice.gov/opa/pr/acting-attorney-general-todd-blanche-issues-memorandum-creation-national-fraud-enforcement"
  ],
  "dis": [
    "partial",
    "Title IX agreements narrowed",
    "In April 2026 the Education Department rescinded provisions of prior school civil rights agreements related to gender identity. The action affected specific agreements, not every federal protection.",
    "Department of Education",
    "https://www.ed.gov/about/news/press-release/us-department-of-education-rescinds-illegal-title-ix-resolution-agreements"
  ],
  "clim3": [
    "partial",
    "Climate assessment team dismissed",
    "In April 2025 the administration dismissed the authors and staff preparing the sixth National Climate Assessment. The dismissal disrupted that assessment but did not end all climate research.",
    "American Geophysical Union",
    "https://news.agu.org/press-release/agu-and-ams-join-forces-on-special-collection-to-maintain-momentum-of-research-supporting-the-u-s-national-climate-assessment/"
  ],
  "health": [
    "partial",
    "Short-term insurance enforcement eased",
    "In August 2025 federal agencies said they would deprioritize enforcement of 2024 limits on short-term plans. These plans can exclude pre-existing conditions. The change did not remove protections from ACA marketplace plans.",
    "Federal agencies · August 2025",
    "https://www.cms.gov/files/document/statement-regarding-short-term-limited-duration-insurance.pdf#page=1",
    "https://www.kff.org/faqs/faqs-health-insurance-marketplace-and-the-aca/short-term-limited-duration-health-plans-and-other-plans-sold-outside-of-the-marketplace/i-notice-short-term-limited-duration-insurance-policies-are-for-sale-outside-of-the-marketplace-and-they-are-cheaper-than-many-other-policies-what-is-a-short-term-policy/"
  ]
};

// One-based reading pages, matched by exact phrase in the title or body.
const actionMatches = {
  "High Priestess": {
    "1": {
      "education": "abolishment of the Department of Education",
      "school": "school choice",
      "edu": "critical race theory"
    },
    "2": {
      "education": "Abolish the Department of Education",
      "school": "school choice"
    },
    "3": {
      "edu": "what local schools can teach",
      "book2": "banning of books"
    },
    "4": {
      "head": "Head Start program"
    }
  },
  "Justice": {
    "1": {
      "bureau": "Consumer Financial Protection Bureau",
      "union2": "workers less power"
    },
    "3": {
      "bureau": "Consumer Financial Protection Bureau"
    },
    "4": {
      "union2": "forming unions",
      "overtime": "overtime pay"
    },
    "5": {
      "price": "small and medium sized farms",
      "climate4": "EPA"
    }
  },
  "The World": {
    "1": {
      "refugees": "humanitarian protections",
      "visa": "legal immigration"
    },
    "2": {
      "refugees": "Humanitarian protection",
      "visa": "legal immigration",
      "h1b": "highly skilled experts"
    }
  },
  "The Hanged Man": {
    "1": {
      "medicaid": "work requirements for Medicaid",
      "food3": "cutting food",
      "head": "educational benefits"
    },
    "3": {
      "medicaid": "work requirement for Medicaid"
    },
    "5": {
      "head": "Head Start program"
    }
  },
  "The Sun": {
    "1": {
      "snap": "SNAP benefits",
      "food3": "free school meal programs"
    },
    "4": {
      "education": "of Education",
      "head": "Head Start program",
      "book2": "ban books from the classroom",
      "edu": "what local schools can teach"
    }
  },
  "The Fool": {
    "1": {
      "cpb": "defunding the Corporation for Public Broadcasting"
    },
    "2": {
      "cpb": "Defunding the Corporation for Public Broadcasting"
    }
  },
  "The Lovers": {
    "3": {
      "snap": "SNAP benefits",
      "food3": "free school meal programs"
    }
  },
  "The Empress": {
    "1": {
      "abort3": "federal funds for abortion healthcare coverage",
      "birth": "contraception access"
    },
    "3": {
      "birth": "contraception access"
    },
    "4": {
      "emergency": "Emergency Medical Treatment & Active Labor Act"
    }
  },
  "The Wheel of Fortune": {
    "1": {
      "tax2": "tax cuts for high-income earners",
      "child": "child tax credits"
    },
    "2": {
      "overtime": "paying overtime"
    },
    "4": {
      "bank": "bank regulation and supervision"
    },
    "5": {
      "loans": "loan forgiveness efforts",
      "pslf2": "Public Service Loan Forgiveness"
    }
  },
  "The Tower": {
    "1": {
      "education": "Department of Education",
      "doj4": "DOJ and FBI"
    },
    "2": {
      "workforce": "Fire tens of thousands of civil servants"
    },
    "3": {
      "education": "Dept. of Education",
      "bureau": "Consumer Financial Protection Bureau"
    }
  },
  "The Moon": {
    "1": {
      "dei": "diversity and inclusion programs",
      "military": "ban on transgender individuals in the military",
      "dis": "anti-discrimination laws"
    },
    "2": {
      "dei": "DEI programs in government",
      "dis": "gender identity"
    },
    "3": {
      "military": "ban on transgender Americans serving in the military",
      "va2": "gender-affirming care"
    }
  },
  "The Star": {
    "1": {
      "paris": "exit the Paris Climate Agreement",
      "gas": "reorient the Department of Energy towards fossil fuels",
      "clim3": "cut climate research"
    },
    "2": {
      "paris": "Leave the Paris Agreement",
      "gas": "promote oil and natural gas",
      "clim3": "curtail climate research",
      "ag2": "focus on sustainability"
    }
  },
  "The Hierophant": {
    "1": {
      "ag2": "sustainable agriculture",
      "insurance": "Federal Crop Insurance program"
    },
    "2": {
      "food": "Higher Food Prices",
      "farm3": "Agriculture Risk and Price Loss Coverage",
      "insurance": "Federal Crop Insurance program"
    }
  },
  "Strength": {
    "1": {
      "va2": "health and disability benefits"
    },
    "2": {
      "va2": "health and disability benefits"
    },
    "3": {
      "va": "privatization of care"
    }
  },
  "The Emperor": {
    "2": {
      "fed": "career civil servants"
    }
  },
  "The Hermit": {
    "1": {
      "med2": "insurer regulations"
    },
    "2": {
      "med2": "of insurers"
    },
    "3": {
      "med3": "negotiating with pharmaceutical companies"
    }
  },
  "The Magician": {
    "1": {
      "tech": "user bans based on viewpoints",
      "tech2": "TikTok"
    },
    "2": {
      "tech": "social media companies"
    },
    "3": {
      "tech2": "ban TikTok"
    }
  },
  "The Chariot": {
    "1": {
      "health": "pre-existing conditions"
    },
    "2": {
      "health": "preexisting health conditions"
    }
  }
};

const marks = {
  done: ['✓', 'Implemented'],
  partial: ['◐', 'Partial or limited'],
  observed: ['↑', 'Measured outcome'],
  context: ['i', 'Different outcome']
};

function annotateReading(reading, name, number) {
  const matches = actionMatches[name]?.[number];
  if (!matches) return;
  const legend = document.createElement('div');
  legend.className = 'action-key';
  const labels = document.createElement('div');
  legend.append(labels, 'Tap a symbol for sources · Dec 18, 2026');
  const types = new Set(Object.keys(matches).map(key => actions[key][0]));
  for (const [status, [symbol, label]] of Object.entries(marks)) {
    if (!types.has(status)) continue;
    const item = document.createElement('span');
    item.innerHTML = '<b class="' + status + '">' + symbol + '</b> ' + label;
    labels.append(item);
  }
  reading.querySelector('h3').after(legend);

  for (const [key, phrase] of Object.entries(matches)) {
    const [status, title, explanation, source, url, background] = actions[key];
    const [symbol, label] = marks[status];
    const walker = document.createTreeWalker(reading, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('h3,p,li') && node.data.includes(phrase)) break;
    }
    if (!node) continue;
    const block = node.parentElement.closest('h3,p,li');
    const marker = document.createElement('button');
    marker.className = 'action-mark ' + status;
    marker.textContent = symbol;
    marker.title = label + ' · ' + title;
    marker.setAttribute('aria-label', marker.title);
    marker.setAttribute('aria-expanded', 'false');
    const note = document.createElement('aside');
    note.className = 'action-note';
    note.id = 'note-' + key;
    marker.setAttribute('aria-controls', note.id);
    note.hidden = true;
    note.innerHTML = '<strong></strong><div></div><a target="_blank" rel="noopener noreferrer"></a>';
    note.querySelector('strong').textContent = title;
    note.querySelector('div').textContent = explanation;
    const citation = note.querySelector('a');
    citation.href = url;
    citation.textContent = source + ' ↗';
    if (background) {
      const extra = citation.cloneNode();
      extra.href = background;
      extra.textContent = 'KFF · Short-term coverage ↗';
      note.append(extra);
    }
    const link = node.parentElement.closest('a');
    if (link) link.after(marker);
    else node.splitText(node.data.indexOf(phrase) + phrase.length).before(marker);
    if (block.tagName === 'LI') block.append(note);
    else if (block.tagName === 'H3') legend.after(note);
    else block.after(note);
    marker.onclick = () => {
      const open = note.hidden;
      reading.querySelectorAll('.action-note').forEach(el => el.hidden = true);
      reading.querySelectorAll('.action-mark').forEach(el => el.setAttribute('aria-expanded','false'));
      note.hidden = !open;
      marker.setAttribute('aria-expanded', String(open));
      (open ? note : marker).scrollIntoView({block:'nearest'});
    };
  }
}
