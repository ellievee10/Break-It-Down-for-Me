// Dated actions and outcomes are separate from the original 2024 text.
const actions = {
  "paris": {
    "status": "done",
    "title": "U.S. left the Paris Agreement",
    "text": "The Trump administration notified the United Nations in January 2025. U.S. withdrawal took effect on January 27, 2026.",
    "sources": [
      {
        "label": "United Nations depositary notice",
        "url": "https://treaties.un.org/doc/Publication/CN/2025/CN.71.2025-Eng.pdf"
      }
    ]
  },
  "gas": {
    "status": "partial",
    "title": "Natural gas exports approved",
    "text": "In May 2025 the Energy Department authorized liquefied natural gas exports from Port Arthur LNG Phase II.",
    "sources": [
      {
        "label": "Department of Energy",
        "url": "https://www.energy.gov/articles/doe-issues-lng-export-authorization-port-arthur-phase-ii-advancing-president-trumps"
      }
    ]
  },
  "cpb": {
    "status": "done",
    "title": "Congress canceled CPB funding",
    "text": "President Trump signed the Rescissions Act on July 24, 2025. Congress canceled the Corporation for Public Broadcasting’s advance funding for fiscal years 2026 and 2027.",
    "sources": [
      {
        "label": "Public Law 119-28, § 2(b)(20)",
        "url": "https://www.govinfo.gov/content/pkg/PLAW-119publ28/pdf/PLAW-119publ28.pdf"
      }
    ]
  },
  "snap": {
    "status": "done",
    "title": "SNAP work rules expanded",
    "text": "The law signed on July 4, 2025 extended SNAP time limits to more adults, including some aged 55–64 and some parents whose youngest child is 14 or older. Exemptions apply.",
    "sources": [
      {
        "label": "Georgia Department of Human Services",
        "url": "https://dfcs.georgia.gov/services/snap/able-bodied-adults-without-dependents"
      }
    ]
  },
  "medicaid": {
    "status": "enacted",
    "title": "Medicaid work requirement enacted",
    "text": "Congress enacted work requirements in 2025. In June 2026 CMS issued a rule requiring qualifying activities for certain adults. States generally must start by January 1, 2027. Exemptions include people with disabilities and caregivers of children under 14.",
    "sources": [
      {
        "label": "Centers for Medicare & Medicaid Services",
        "url": "https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms"
      },
      {
        "label": "KFF · Medicaid changes",
        "url": "https://www.kff.org/elections/midterm-election-update-medicaid-changes/"
      }
    ]
  },
  "education": {
    "status": "partial",
    "title": "Education agreements announced",
    "text": "In November 2025 the Department of Education announced six agreements to share program administration with four other agencies.",
    "sources": [
      {
        "label": "Department of Education",
        "url": "https://www.ed.gov/about/news/press-release/us-department-of-education-announces-six-new-agency-partnerships-break-federal-bureaucracy"
      }
    ]
  },
  "school": {
    "status": "enacted",
    "title": "Scholarship tax credit enacted",
    "text": "A 2025 law created a federal credit for donations to scholarship organizations in participating states. It starts in 2027 and works through private donations.",
    "sources": [
      {
        "label": "Internal Revenue Service",
        "url": "https://www.irs.gov/newsroom/the-trump-administration-advances-the-establishment-of-americas-first-nationwide-school-choice-program"
      }
    ]
  },
  "bureau": {
    "status": "partial",
    "title": "Consumer oversight scaled back",
    "text": "In January 2026 federal auditors documented stop-work orders, closed examinations and dismissed enforcement cases at the Consumer Financial Protection Bureau.",
    "sources": [
      {
        "label": "Government Accountability Office",
        "url": "https://www.gao.gov/products/gao-26-108448"
      }
    ]
  },
  "refugees": {
    "status": "partial",
    "title": "Refugee entry suspended with exceptions",
    "text": "An executive order suspended entry through the U.S. Refugee Admissions Program starting January 27, 2025, with exceptions.",
    "sources": [
      {
        "label": "U.S. Citizenship and Immigration Services",
        "url": "https://www.uscis.gov/humanitarian/refugees-and-asylum/refugees"
      }
    ]
  },
  "emergency": {
    "status": "partial",
    "title": "Pregnancy guidance withdrawn",
    "text": "On June 3, 2025 CMS announced the withdrawal of its 2022 emergency pregnancy care guidance. CMS said it would continue enforcing the federal emergency treatment law.",
    "sources": [
      {
        "label": "Centers for Medicare & Medicaid Services",
        "url": "https://www.cms.gov/newsroom/press-releases/cms-statement-emergency-medical-treatment-labor-act-emtala"
      }
    ]
  },
  "loans": {
    "status": "partial",
    "title": "SAVE repayment plan ended",
    "text": "In 2026 a court approved a settlement between Missouri and the Education Department ending SAVE.",
    "sources": [
      {
        "label": "Department of Education",
        "url": "https://www.ed.gov/about/news/press-release/us-department-of-education-announces-next-steps-borrowers-enrolled-unlawful-save-plan"
      }
    ]
  },
  "dei": {
    "status": "partial",
    "title": "Federal DEI offices closed",
    "text": "On January 24, 2025 the Consumer Product Safety Commission reported closing all its diversity, equity and inclusion offices and canceling related contracts.",
    "sources": [
      {
        "label": "Consumer Product Safety Commission",
        "url": "https://www.cpsc.gov/About-CPSC/Chairman/Peter-A-Feldman/Statement/Acting-Chairman-Feldman-Ends-DEI-at-CPSC"
      }
    ]
  },
  "military": {
    "status": "partial",
    "title": "Pentagon adopted restrictions under challenge",
    "text": "The Pentagon adopted restrictions on transgender military service in 2025. In December 2026 a judge allowed a challenge to proceed as a class action. The scope of enforcement remains contested.",
    "sources": [
      {
        "label": "Stars and Stripes, December 8, 2026",
        "url": "https://www.stripes.com/theaters/us/2026-12-08/class-action-transgender-military-ban-23699830.html"
      }
    ]
  },
  "workforce": {
    "status": "partial",
    "title": "Federal workers received dismissal notices",
    "text": "Federal agencies fired probationary employees in 2025. Agencies later rescinded thousands of termination notices and placed many reinstated workers on leave.",
    "sources": [
      {
        "label": "Senate committee minority staff report, July 2025",
        "url": "https://www.hsgac.senate.gov/wp-content/uploads/2025-07-31-Minority-Staff-Report-The-21.7-Billion-Blunder.pdf#page=15"
      }
    ]
  },
  "food": {
    "status": "observed",
    "title": "Grocery prices rose 3.1%",
    "text": "From November 2025 to November 2026, U.S. grocery prices rose 3.1%. Food prices overall rose 3.4%.",
    "sources": [
      {
        "label": "Bureau of Labor Statistics · Dec 10, 2026",
        "url": "https://www.bls.gov/news.release/archives/cpi_12102026.htm"
      }
    ]
  },
  "ag2": {
    "status": "partial",
    "title": "USDA changed climate funding",
    "text": "In 2025 USDA announced the cancellation of Partnerships for Climate-Smart Commodities.",
    "sources": [
      {
        "label": "USDA",
        "url": "https://www.fna.usda.gov/newsroom/usda-0094.25"
      }
    ]
  },
  "price": {
    "status": "partial",
    "title": "Local food purchasing funds cut",
    "text": "In March 2025 Vermont received USDA termination notices for two agreements that supported local food purchases, including purchases by schools.",
    "sources": [
      {
        "label": "Vermont Agency of Agriculture",
        "url": "https://agriculture.vermont.gov/agency-agriculture-food-markets-news/usda-funding-local-food-purchasing-programs-terminated"
      }
    ]
  },
  "head": {
    "status": "partial",
    "title": "Head Start funding withheld",
    "text": "Federal auditors found that HHS withheld Head Start funds between January and April 2025.",
    "sources": [
      {
        "label": "Government Accountability Office",
        "url": "https://www.gao.gov/products/b-337202"
      }
    ]
  },
  "book2": {
    "status": "reversed",
    "title": "Military schools removed books",
    "text": "Defense Department schools removed books and classroom materials. In October 2025 a federal judge ordered five schools to restore access. The ruling covered those schools.",
    "sources": [
      {
        "label": "Federal court order · Oct 20, 2025",
        "url": "https://assets.aclu.org/live/uploads/2025/04/59.pdf#page=2"
      }
    ]
  },
  "edu": {
    "status": "partial",
    "title": "Federal funding review ordered",
    "text": "In January 2025 the president directed agencies to develop a strategy to stop federal support for specified teaching about race and gender in K–12 schools.",
    "sources": [
      {
        "label": "Executive Order 14190",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/01/ending-radical-indoctrination-in-k-12-schooling/"
      }
    ]
  },
  "climate4": {
    "status": "partial",
    "title": "EPA research staff cuts announced",
    "text": "In July 2025 EPA announced staffing cuts affecting its research office.",
    "sources": [
      {
        "label": "Environmental Protection Agency",
        "url": "https://www.epa.gov/newsreleases/epa-announces-reduction-force-reorganization-efforts-save-taxpayers-nearly-three"
      }
    ]
  },
  "union2": {
    "status": "partial",
    "title": "VA moved to end union contracts",
    "text": "In August 2025 VA announced it was terminating contracts covering most of its union bargaining units.",
    "sources": [
      {
        "label": "Department of Veterans Affairs",
        "url": "https://news.va.gov/press-room/va-terminates-union-contracts-for-most-bargaining-unit-employees/"
      }
    ]
  },
  "va": {
    "status": "partial",
    "title": "VA eased access to outside providers",
    "text": "In May 2025 VA removed an extra review step for certain referrals to non-VA care.",
    "sources": [
      {
        "label": "Department of Veterans Affairs",
        "url": "https://news.va.gov/press-room/va-makes-it-easier-for-veterans-to-use-community-care/"
      }
    ]
  },
  "va2": {
    "status": "partial",
    "title": "VA limited some hormone care",
    "text": "In March 2025 VA restricted hormone therapy for gender dysphoria, with exceptions for certain veterans already receiving care.",
    "sources": [
      {
        "label": "Department of Veterans Affairs",
        "url": "https://news.va.gov/press-room/va-to-phase-out-treatment-for-gender-dysphoria/"
      }
    ]
  },
  "visa": {
    "status": "reversed",
    "title": "Visa pause later lifted",
    "text": "The State Department paused immigrant visa issuance for nationals of 75 countries in January 2026. It reported that the pause ended on August 21 following a court order.",
    "sources": [
      {
        "label": "Department of State",
        "url": "https://travel.state.gov/en/newsroom/visas/2026/immigrant-visa-processing-updates-for-nationalities-at-high-risk-of-public-benefits-usage.html"
      }
    ]
  },
  "h1b": {
    "status": "reversed",
    "title": "Skilled-worker fee challenged in court",
    "text": "A September 2025 proclamation required a $100,000 payment for certain new H-1B petitions. A court vacated the implementing guidance in June 2026. The appeals court denied a request to stay that decision in July.",
    "sources": [
      {
        "label": "White House · September 2025",
        "url": "https://www.whitehouse.gov/releases/2025/09/h-1b-faq/"
      },
      {
        "label": "USCIS · court orders",
        "url": "https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-cap-season"
      }
    ]
  },
  "fed": {
    "status": "partial",
    "title": "Career job protections changed",
    "text": "In 2026 OPM finalized a rule removing certain dismissal procedures for designated policy roles. Those jobs remain career positions filled through merit hiring.",
    "sources": [
      {
        "label": "Office of Personnel Management",
        "url": "https://www.opm.gov/news/news-releases/opm-finalizes-schedule-policycareer-rule-to-strengthen-accountability"
      }
    ]
  },
  "med2": {
    "status": "partial",
    "title": "Medicare Advantage oversight reduced",
    "text": "In April 2026 CMS finalized a rule for 2027 dropping certain requirements for Medicare Advantage committees, including annual health equity analyses.",
    "sources": [
      {
        "label": "Centers for Medicare & Medicaid Services",
        "url": "https://www.cms.gov/newsroom/fact-sheets/contract-year-2027-medicare-advantage-part-d-final-rule"
      }
    ]
  },
  "med3": {
    "status": "partial",
    "title": "More rare-disease drugs excluded",
    "text": "CMS guidance for 2028 expanded the exclusion for certain rare-disease drugs under the 2025 law. Medicare can still negotiate prices for other eligible drugs.",
    "sources": [
      {
        "label": "Centers for Medicare & Medicaid Services",
        "url": "https://www.cms.gov/newsroom/press-releases/cms-releases-final-guidance-initial-price-applicability-year-2028"
      }
    ]
  },
  "food3": {
    "status": "partial",
    "title": "Automatic school meal access affected",
    "text": "Children who lose SNAP can lose that route to automatic free school meals. Families may still qualify through an income application or another route. This is an indirect effect of SNAP changes.",
    "sources": [
      {
        "label": "Nebraska Department of Health and Human Services",
        "url": "https://dhhs.ne.gov/Documents/OBBB-SNAP-Changes-FAQ.pdf#page=1"
      }
    ]
  },
  "abort3": {
    "status": "partial",
    "title": "VA restricted abortion coverage",
    "text": "In December 2025 VA issued a rule restoring exclusions for abortion and abortion counseling under its medical benefits and CHAMPVA programs. This change was specific to VA coverage.",
    "sources": [
      {
        "label": "Federal Register",
        "url": "https://www.govinfo.gov/content/pkg/FR-2025-12-31/html/2025-24061.htm"
      }
    ]
  },
  "birth": {
    "status": "reversed",
    "title": "Family planning funding interrupted",
    "text": "A March 2026 Senate letter documented a 2025 interruption to Title X clinic funding and its restoration by December 2025.",
    "sources": [
      {
        "label": "Senator Shaheen’s office",
        "url": "https://www.shaheen.senate.gov/news/press/shaheen-hassan-demand-hhs-immediately-release-title-x-funding"
      }
    ]
  },
  "tax2": {
    "status": "done",
    "title": "Tax cuts for high earners enacted",
    "text": "The 2025 tax law lowered taxes for high earners compared with previously scheduled rates. The Tax Policy Center estimated a 3.5% average increase in after-tax income for the top 1% in 2026.",
    "sources": [
      {
        "label": "Tax Policy Center · March 2026",
        "url": "https://taxpolicycenter.org/sites/default/files/2026-03/OBBBA_Preliminary_Assessment_2026-03-23.pdf#page=27"
      }
    ]
  },
  "bank": {
    "status": "partial",
    "title": "Large bank capital rules eased",
    "text": "In November 2025 regulators changed leverage requirements for the largest banking organizations and certain subsidiaries.",
    "sources": [
      {
        "label": "Federal Reserve",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20251125b.htm"
      }
    ]
  },
  "pslf2": {
    "status": "reversed",
    "title": "Court blocked a narrower restriction",
    "text": "The Education Department tried to exclude certain employers from Public Service Loan Forgiveness. A federal court vacated that rule in June 2026 and the administration later dropped its appeal.",
    "sources": [
      {
        "label": "California Department of Justice",
        "url": "https://www.oag.ca.gov/news/press-releases/trump-administration-backs-down-drops-appeal-court-loss-blocking-its-illegal"
      }
    ]
  },
  "doj4": {
    "status": "partial",
    "title": "Justice Department reorganized fraud cases",
    "text": "In April 2026 the acting attorney general issued a memo creating a National Fraud Enforcement Division.",
    "sources": [
      {
        "label": "Department of Justice",
        "url": "https://www.justice.gov/opa/pr/acting-attorney-general-todd-blanche-issues-memorandum-creation-national-fraud-enforcement"
      }
    ]
  },
  "dis": {
    "status": "partial",
    "title": "Title IX agreements narrowed",
    "text": "In April 2026 the Education Department rescinded provisions of prior school civil rights agreements related to gender identity.",
    "sources": [
      {
        "label": "Department of Education",
        "url": "https://www.ed.gov/about/news/press-release/us-department-of-education-rescinds-illegal-title-ix-resolution-agreements"
      }
    ]
  },
  "clim3": {
    "status": "partial",
    "title": "Climate assessment team dismissed",
    "text": "In April 2025 the administration dismissed the authors and staff preparing the sixth National Climate Assessment.",
    "sources": [
      {
        "label": "American Geophysical Union",
        "url": "https://news.agu.org/press-release/agu-and-ams-join-forces-on-special-collection-to-maintain-momentum-of-research-supporting-the-u-s-national-climate-assessment/"
      }
    ]
  },
  "health": {
    "status": "partial",
    "title": "Short-term insurance enforcement eased",
    "text": "In August 2025 federal agencies said they would deprioritize enforcement of 2024 limits on short-term plans. These plans can exclude pre-existing conditions. The change did not remove protections from ACA marketplace plans.",
    "sources": [
      {
        "label": "Federal agencies · August 2025",
        "url": "https://www.cms.gov/files/document/statement-regarding-short-term-limited-duration-insurance.pdf#page=1"
      },
      {
        "label": "KFF · Short-term coverage",
        "url": "https://www.kff.org/faqs/faqs-health-insurance-marketplace-and-the-aca/short-term-limited-duration-health-plans-and-other-plans-sold-outside-of-the-marketplace/i-notice-short-term-limited-duration-insurance-policies-are-for-sale-outside-of-the-marketplace-and-they-are-cheaper-than-many-other-policies-what-is-a-short-term-policy/"
      }
    ]
  },
  "staff": {
    "status": "observed",
    "title": "Farm Service Agency staffing fell",
    "text": "GAO counted 3,374 Farm Service Agency staff in December 2024 and 2,684 in March 2026, down 20.5%.",
    "sources": [
      {
        "label": "GAO · staffing table",
        "url": "https://www.gao.gov/assets/gao-27-108734.pdf#page=6"
      }
    ]
  },
  "speech": {
    "status": "partial",
    "title": "Orders targeting law firms challenged",
    "text": "In 2025 the president issued orders targeting specific law firms. The firms challenged them on First Amendment grounds.",
    "sources": [
      {
        "label": "California DOJ · litigation",
        "url": "https://oag.ca.gov/node/621320"
      }
    ]
  },
  "adult": {
    "status": "limited",
    "title": "Texas age checks upheld",
    "text": "Texas enacted age checks for covered sites in 2023. The U.S. Supreme Court upheld them in June 2025. Adults can still access the sites after verification.",
    "sources": [
      {
        "label": "Supreme Court · Free Speech Coalition v. Paxton",
        "url": "https://www.supremecourt.gov/opinions/24pdf/23-1122_3e04.pdf"
      }
    ]
  },
  "pesticide": {
    "status": "partial",
    "title": "EPA allowed specific herbicide uses",
    "text": "In 2026 EPA approved three dicamba products for use on growing cotton and soybeans for two seasons, subject to restrictions. This authorization applies to those products and crops.",
    "sources": [
      {
        "label": "EPA · dicamba registrations",
        "url": "https://www.epa.gov/ingredients-used-pesticide-products/registration-dicamba-use-dicamba-tolerant-crops"
      }
    ]
  },
  "entry": {
    "status": "done",
    "title": "Entry limits for designated countries",
    "text": "Starting in January 2026 the State Department suspended visa issuance across all categories for nationals of 19 countries, subject to exceptions. Separate limits applied to other countries.",
    "sources": [
      {
        "label": "White House · entry proclamation",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/12/restricting-and-limiting-the-entry-of-foreign-nationals-to-protect-the-security-of-the-united-states/"
      },
      {
        "label": "State Department · implementation",
        "url": "https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html"
      }
    ]
  },
  "biometric": {
    "status": "partial",
    "title": "Immigration officers’ biometric scans",
    "text": "A January 2026 lawsuit cites a DHS privacy analysis acknowledging that Mobile Fortify could capture images of U.S. citizens. This documents the scope of the technology. The allegations in the complaint are not a court finding.",
    "sources": [
      {
        "label": "Illinois v. DHS · complaint, p. 33",
        "url": "https://illinoisattorneygeneral.gov/News-Room/Current-News/001%20-%20Complaint%201.12.26.pdf#page=33"
      }
    ]
  },
  "stations": {
    "status": "partial",
    "title": "Public media lost services",
    "text": "CPB voted to dissolve in January 2026. Some stations cut services. For example, WEIU-TV ended over-the-air broadcasts.",
    "sources": [
      {
        "label": "Current · CPB vote",
        "url": "https://current.org/2026/01/cpb-will-dissolve-following-unanimous-board-vote/"
      },
      {
        "label": "Current · WEIU-TV",
        "url": "https://current.org/2026/05/weiu-tv-ends-over-the-air-broadcasting/"
      }
    ]
  },
  "power": {
    "status": "partial",
    "title": "White House oversight expanded",
    "text": "A February 2025 order required more White House review of independent regulatory agencies’ significant rules.",
    "sources": [
      {
        "label": "White House · agency oversight",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/02/ensuring-accountability-for-all-agencies/"
      }
    ]
  },
  "universities": {
    "status": "reversed",
    "title": "Education DEI guidance challenged",
    "text": "The Education Department issued anti-DEI guidance for schools and colleges. A federal court blocked enforcement in April 2025.",
    "sources": [
      {
        "label": "Education Department · injunction notice",
        "url": "https://www.ed.gov/media/document/reminder-of-legal-obligations-undertaken-exchange-receiving-federal-financial-assistance-and-request-certification-under-title-vi-and-sffa-v-harvard-april-3.pdf#page=1"
      }
    ]
  },
  "names": {
    "status": "partial",
    "title": "Federal action on student records",
    "text": "The Education Department investigated schools over parental access to information about names and pronouns.",
    "sources": [
      {
        "label": "Education Department · resolution agreement",
        "url": "https://www.ed.gov/about/news/press-release/trump-administration-announces-additional-actions-protect-parental-rights-kansas"
      },
      {
        "label": "Education Department · investigations",
        "url": "https://www.ed.gov/about/news/press-release/trump-administration-cracks-down-school-districts-secretly-transitioning-students-and-hiding-it-parents"
      }
    ]
  },
  "broadcast": {
    "status": "observed",
    "title": "CPB voted to dissolve",
    "text": "In January 2026 the Corporation for Public Broadcasting board voted to dissolve the organization.",
    "sources": [
      {
        "label": "Current · January 2026",
        "url": "https://current.org/2026/01/cpb-will-dissolve-following-unanimous-board-vote/"
      }
    ]
  },
  "clean": {
    "status": "partial",
    "title": "Clean energy awards canceled",
    "text": "On May 30, 2025 the Energy Department announced it was ending 24 clean energy demonstration awards worth more than $3.7 billion.",
    "sources": [
      {
        "label": "Department of Energy",
        "url": "https://www.energy.gov/articles/secretary-wright-announces-termination-24-projects-generating-over-3-billion-taxpayer"
      }
    ]
  },
  "fbi": {
    "status": "done",
    "title": "FBI headquarters reorganized",
    "text": "In its fiscal 2027 budget summary, the FBI reported consolidating headquarters functions and redirecting over 1,500 positions.",
    "sources": [
      {
        "label": "Justice Department · FBI budget summary",
        "url": "https://www.justice.gov/jmd/media/1434466/dl?inline=#page=1"
      }
    ]
  },
  "emissions": {
    "status": "partial",
    "title": "Vehicle emissions rule issued",
    "text": "EPA published a rule in February 2026 rescinding its greenhouse gas endangerment finding and federal vehicle greenhouse gas standards.",
    "sources": [
      {
        "label": "EPA · final rule",
        "url": "https://www.epa.gov/regulations-emissions-vehicles-and-engines/final-rule-rescission-greenhouse-gas-endangerment"
      }
    ]
  }
};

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
      "union2": "workers less power",
      "speech": "restricting free speech",
      "emissions": "corporate pollution"
    },
    "2": {
      "adult": "Ban on Pornography"
    },
    "3": {
      "bureau": "Consumer Financial Protection Bureau"
    },
    "4": {
      "union2": "forming unions"
    },
    "5": {
      "price": "small and medium sized farms",
      "climate4": "EPA",
      "staff": "USDA",
      "pesticide": "pesticides, chemicals"
    }
  },
  "The World": {
    "1": {
      "refugees": "humanitarian protections",
      "entry": "restrict legal immigration",
      "biometric": "privacy-invading measures"
    },
    "2": {
      "refugees": "Humanitarian protection",
      "visa": "legal immigration",
      "h1b": "highly skilled experts"
    },
    "3": {
      "biometric": "privacy"
    }
  },
  "The Hanged Man": {
    "1": {
      "medicaid": "work requirements for Medicaid",
      "food3": "benefits for children",
      "head": "educational benefits",
      "snap": "cutting food"
    },
    "2": {},
    "3": {
      "medicaid": "work requirement for Medicaid"
    },
    "4": {},
    "5": {
      "head": "Head Start program"
    }
  },
  "The Sun": {
    "1": {
      "snap": "SNAP benefits",
      "food3": "free school meal programs"
    },
    "2": {},
    "3": {},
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
      "cpb": "Defunding the Corporation for Public Broadcasting",
      "stations": "local TV and radio stations",
      "broadcast": "public broadcasting service"
    }
  },
  "The Lovers": {
    "1": {},
    "2": {},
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
    "2": {},
    "3": {
      "birth": "contraception access"
    },
    "4": {
      "emergency": "Emergency Medical Treatment & Active Labor Act"
    }
  },
  "The Wheel of Fortune": {
    "1": {
      "tax2": "tax cuts for high-income earners"
    },
    "2": {
      "bank": "financial market risk-taking"
    },
    "3": {},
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
      "doj4": "DOJ",
      "fbi": "FBI"
    },
    "2": {
      "workforce": "Fire tens of thousands of civil servants",
      "power": "checks and balances"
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
      "dis": "gender identity",
      "universities": "universities"
    },
    "3": {
      "military": "ban on transgender Americans serving in the military",
      "va2": "gender-affirming care",
      "names": "birth name and pronouns"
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
      "ag2": "focus on sustainability",
      "clean": "green energy sources"
    },
    "3": {}
  },
  "The Hierophant": {
    "1": {
      "ag2": "sustainable agriculture"
    },
    "2": {
      "food": "Higher Food Prices",
      "staff": "Farm Service Agency"
    }
  },
  "Strength": {
    "1": {
      "va2": "health"
    },
    "2": {
      "va2": "health"
    },
    "3": {
      "va": "privatization of care"
    }
  },
  "The Emperor": {
    "1": {},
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
    },
    "4": {},
    "5": {}
  },
  "The Magician": {
    "1": {},
    "2": {},
    "3": {}
  },
  "The Chariot": {
    "1": {
      "health": "weaken protections"
    },
    "2": {
      "health": "weaken protections"
    }
  }
};

const marks = {
  done: ['✓','Implemented'],
  enacted: ['§','Enacted · rollout pending'],
  partial: ['◐','Partial or limited'],
  limited: ['◐','State age check only'],
  observed: ['↗','Measured outcome'],
  reversed: ['↶','Blocked or reversed'],
};

function annotateReading(reading, name, number) {
  const matches = actionMatches[name][number];
  if (!Object.keys(matches).length) return;
  const heading = reading.querySelector('h3');
  const legend = document.createElement('div');
  legend.className = 'action-key';
  const labels = document.createElement('div');
  const types = new Set();
  const footnotes = document.createElement('section');
  footnotes.className = 'footnotes';
  footnotes.setAttribute('aria-label','Policy footnotes');
  footnotes.innerHTML = '<h4>Footnotes</h4><small>Reviewed December 18, 2026</small>';

  // Match only original copy. A citation belongs outside any existing hyperlink.
  for (const [key, phrase] of Object.entries(matches)) {
    const walker = document.createTreeWalker(reading, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('h3,p,li') && node.data.includes(phrase)) break;
    }
    if (!node) throw new Error('Missing reference: ' + name + ' / ' + number + ' / ' + key);
    const marker = document.createElement('button');
    marker.dataset.note = key;
    marker.className = 'action-mark ' + actions[key].status;
    const link = node.parentElement.closest('a');
    if (link) link.after(marker);
    else node.splitText(node.data.indexOf(phrase) + phrase.length).before(marker);
  }

  // Number in reading order, independent of the order in the editorial data.
  const markers = reading.querySelectorAll('.action-mark');
  markers.forEach((marker,index) => {
    const key = marker.dataset.note;
    const {status,title,text,sources} = actions[key];
    const [symbol,label] = marks[status];
    const n = index + 1;
    types.add(status);
    marker.innerHTML = '<b aria-hidden="true">' + symbol + '</b>' + n;
    marker.title = 'Footnote ' + n + ' · ' + label + ' · ' + title;
    marker.setAttribute('aria-label',marker.title);
    const note = document.createElement('aside');
    note.className = 'action-note';
    note.id = 'note-' + key;
    note.tabIndex = -1;
    marker.setAttribute('aria-controls', note.id);
    note.innerHTML = '<div class="note-status"></div><strong></strong><div class="finding"></div>';
    note.firstElementChild.textContent = n + '  ·  ' + symbol + ' ' + label;
    note.querySelector('strong').textContent = title;
    note.querySelector('.finding').textContent = text;
    for (const source of sources) {
      const citation = document.createElement('a');
      citation.target = '_blank';
      citation.rel = 'noopener noreferrer';
      citation.href = source.url;
      citation.textContent = source.label + ' ↗';
      note.append(citation);
    }
    const back = document.createElement('button');
    back.textContent = '↑ Back to reference ' + n;
    back.onclick = () => {
      marker.focus({preventScroll:true});
      marker.scrollIntoView({block:'center'});
    };
    note.append(back);
    footnotes.append(note);
    marker.onclick = () => {
      note.focus({preventScroll:true});
      note.scrollIntoView({block:'start'});
    };
  });
  for (const status of types) {
    const [symbol,label] = marks[status];
    const item = document.createElement('span');
    item.innerHTML = '<b class="' + status + '">' + symbol + '</b>' + label;
    labels.append(item);
  }
  legend.append(labels, '2024 text · Tap a number for the Dec 2026 review');
  heading.after(legend);
  reading.append(footnotes);
}
