// Proposed identifies a policy described in the 2024 deck. Sources give policy context.
const actions = {
  "dobbs": {
    "status": "abortion",
    "title": "Roe overturned in 2022. State bans followed.",
    "text": "On June 24, 2022, the Supreme Court overruled Roe v. Wade and Planned Parenthood v. Casey in Dobbs. The decision ended federal constitutional protection for abortion. By November 16, 2026, KFF counted 13 states with abortion bans and seven with limits at 6 to 12 weeks. The ruling did not impose a nationwide ban.",
    "sources": [
      {
        "label": "U.S. Supreme Court · Dobbs opinion, June 24, 2022",
        "url": "https://www.supremecourt.gov/opinions/21pdf/19-1392_6j37.pdf"
      },
      {
        "label": "KFF · state abortion policies, November 2026",
        "url": "https://www.kff.org/womens-health-policy/abortion-in-the-u-s-dashboard/"
      }
    ]
  },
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
    "text": "The Pentagon adopted service restrictions in 2025. In 2026 the Navy directed separation processing for members meeting specified gender dysphoria criteria. In December a judge allowed a class action challenging the policy to proceed.",
    "sources": [
      {
        "label": "U.S. Navy · 2026 separation guidance",
        "url": "https://www.mynavyhr.navy.mil/Portals/55/Messages/ALNAV/ALN2026/ALN26011.pdf?ver=WALW5r9GdQkuxd8dwKc0_g%3D%3D#page=2"
      },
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
    "text": "In March 2025 Vermont received USDA termination notices for two agreements that supported local food purchases, including purchases by schools. In July 2025 USDA announced the end of its Regional Food Business Centers program while honoring existing grant commitments.",
    "sources": [
      {
        "label": "Vermont Agency of Agriculture",
        "url": "https://agriculture.vermont.gov/agency-agriculture-food-markets-news/usda-funding-local-food-purchasing-programs-terminated"
      },
      {
        "label": "USDA · regional food business centers",
        "url": "https://www.ams.usda.gov/press-release/termination-regional-food-business-centers-programs"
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
    "status": "state",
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
    "status": "limited",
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
    "status": "investigation",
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
  },
  "parents": {
    "status": "proposed",
    "title": "Allow parents to sue schools over certain education rights",
    "sources": [
      {
        "label": "Congress · H.R. 6860",
        "url": "https://www.govinfo.gov/app/details/BILLS-119hr6860ih"
      },
      {
        "label": "Education Department · complaints",
        "url": "https://studentprivacy.ed.gov/faq/how-may-parent-or-eligible-student-file-ferpa-complaint-department-education"
      }
    ]
  },
  "subsidies": {
    "status": "proposed",
    "title": "Reduce farm subsidies",
    "sources": [
      {
        "label": "USDA · Farmer Bridge Assistance",
        "url": "https://www.fsa.usda.gov/resources/income-support/farmer-bridge-assistance-fba-program"
      }
    ]
  },
  "insurance": {
    "status": "proposed",
    "title": "Eliminate federal crop insurance",
    "sources": [
      {
        "label": "USDA Risk Management Agency",
        "url": "https://www.rma.usda.gov/policy-procedure/bulletins-memos/managers-bulletin/mgr-25-006-one-big-beautiful-bill-act-amendment"
      }
    ]
  },
  "farm3": {
    "status": "proposed",
    "title": "End Agriculture Risk Coverage and Price Loss Coverage",
    "sources": [
      {
        "label": "Farm Service Agency",
        "url": "https://www.fsa.usda.gov/resources/income-support/arc-plc"
      }
    ]
  },
  "easement": {
    "status": "proposed",
    "title": "Eliminate conservation easement programs",
    "sources": [
      {
        "label": "USDA · conservation easements",
        "url": "https://www.nrcs.usda.gov/state-offices/new-mexico/news/nrcs-new-mexico-announces-december-18th-application-deadline-for"
      }
    ]
  },
  "trade": {
    "status": "proposed",
    "title": "Repeal the two agricultural export programs",
    "sources": [
      {
        "label": "USDA · Market Access",
        "url": "https://fas.usda.gov/programs/market-access-program-map"
      },
      {
        "label": "USDA · Foreign Market Development",
        "url": "https://fas.usda.gov/programs/foreign-market-development-program-fmd"
      }
    ]
  },
  "service": {
    "status": "proposed",
    "title": "Limit VA care to service-connected conditions",
    "sources": [
      {
        "label": "VA · 2026 copays",
        "url": "https://www.va.gov/health-care/copay-rates/"
      },
      {
        "label": "VA · eligibility for free care",
        "url": "https://www.va.gov/resources/can-i-get-free-health-care-and-prescriptions-as-a-veteran/"
      }
    ]
  },
  "dream": {
    "status": "proposed",
    "title": "End DACA protections",
    "sources": [
      {
        "label": "USCIS · DACA renewals",
        "url": "https://www.uscis.gov/i-821d"
      }
    ]
  },
  "temporary": {
    "status": "proposed",
    "title": "Restrict temporary worker visas",
    "sources": [
      {
        "label": "Labor Department · H-2A",
        "url": "https://flag.dol.gov/sites/default/files/2026-01/AEWR%20Archive%20Range%20Occupations%20Update%201.20.26.pdf#page=1"
      },
      {
        "label": "USCIS · H-2B",
        "url": "https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-2b-non-agricultural-workers/temporary-increase-in-h-2b-nonimmigrant-visas-for-fy-2024"
      },
      {
        "label": "State Department · country-specific restrictions",
        "url": "https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html"
      }
    ]
  },
  "blocks": {
    "status": "proposed",
    "title": "Replace Medicaid matching funds with block grants",
    "sources": [
      {
        "label": "Medicaid.gov · federal matching",
        "url": "https://www.medicaid.gov/medicaid/financial-management"
      },
      {
        "label": "KFF · 2025 law",
        "url": "https://www.kff.org/elections/midterm-election-update-medicaid-changes/"
      }
    ]
  },
  "retire": {
    "status": "proposed",
    "title": "Raise the full Social Security retirement age",
    "sources": [
      {
        "label": "Social Security · birth-year table",
        "url": "https://www.ssa.gov/oact/ProgData/nra.html"
      },
      {
        "label": "Social Security · 2026",
        "url": "https://www.ssa.gov/faqs/en/questions/KA-01885.html"
      }
    ]
  },
  "dhsagency": {
    "status": "proposed",
    "title": "Abolish the Department of Homeland Security",
    "sources": [
      {
        "label": "Congress · Public Law 119-86",
        "url": "https://www.govinfo.gov/content/pkg/PLAW-119publ86/pdf/PLAW-119publ86.pdf#page=8"
      }
    ]
  },
  "screen": {
    "status": "proposed",
    "title": "Expand private screening across airports",
    "sources": [
      {
        "label": "Senate hearing · screening proposal",
        "url": "https://www.govinfo.gov/content/pkg/CHRG-119shrg65530/pdf/CHRG-119shrg65530.pdf#page=39"
      },
      {
        "label": "Congress · 2026 funding",
        "url": "https://www.govinfo.gov/content/pkg/PLAW-119publ86/pdf/PLAW-119publ86.pdf#page=8"
      }
    ]
  },
  "advantage": {
    "status": "proposed",
    "title": "Make Medicare Advantage the default",
    "sources": [
      {
        "label": "Medicare · coverage choices",
        "url": "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options"
      }
    ]
  },
  "limits": {
    "status": "proposed",
    "title": "Set lifetime limits on Medicaid benefits",
    "sources": [
      {
        "label": "Medicaid · nursing facilities",
        "url": "https://www.medicaid.gov/medicaid/long-term-services-supports/institutional-long-term-care/nursing-facilities"
      },
      {
        "label": "KFF · 2026 home care policies",
        "url": "https://www.kff.org/medicaid/states-management-of-medicaid-home-care-spending-in-2026/"
      },
      {
        "label": "Arizona · pending waiver requests",
        "url": "https://azahcccs.gov/Resources/Downloads/1115Waiver/V1DraftSPC_ArizonaDemonstrationRenewalProposal2027-2032.pdf#page=59"
      },
      {
        "label": "Arizona · five-year limit proposal",
        "url": "https://www.azahcccs.gov/AmericanIndians/Downloads/Consultations/Meetings/2026/July152026SpecialTribalConsultationPresentationSlides.pdf#page=113"
      }
    ]
  },
  "tech": {
    "status": "proposed",
    "title": "Penalize platforms for content moderation decisions",
    "sources": [
      {
        "label": "Federal Trade Commission",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2025/02/federal-trade-commission-launches-inquiry-tech-censorship"
      }
    ]
  },
  "tech2": {
    "status": "proposed",
    "title": "Ban TikTok nationwide",
    "sources": [
      {
        "label": "White House",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/"
      },
      {
        "label": "TikTok · U.S. joint venture, January 2026",
        "url": "https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en"
      }
    ]
  },
  "platform": {
    "status": "proposed",
    "title": "Change Section 230 protections",
    "sources": [
      {
        "label": "U.S. Code · 47 USC 230",
        "url": "https://uscode.house.gov/us/usc/t47/s230/"
      },
      {
        "label": "Congress · S. 3546",
        "url": "https://www.govinfo.gov/app/details/BILLS-119s3546is"
      }
    ]
  },
  "family": {
    "status": "proposed",
    "title": "Redirect child abuse prevention funds to marriage programs",
    "sources": [
      {
        "label": "HHS · child abuse prevention grants",
        "url": "https://acf.gov/sites/default/files/documents/acyfcb93590community_based_child_abuse_prevention_grants_states_and_0.pdf#page=1"
      },
      {
        "label": "HHS · marriage and fatherhood grants",
        "url": "https://acf.gov/sites/default/files/documents/opre/Healthy%20Marriage%20and%20Responsible%20Fatherhood%20%28Snapshot%29-508.pdf#page=1"
      }
    ]
  },
  "divorce": {
    "status": "proposed",
    "title": "End no-fault divorce",
    "sources": [
      {
        "label": "Stateline · September 2026",
        "url": "https://stateline.org/2026/09/11/divorce-becomes-next-battleground-as-states-debate-family-values/"
      }
    ]
  },
  "national": {
    "status": "proposed",
    "title": "Prohibit abortion nationwide",
    "sources": [
      {
        "label": "KFF · state abortion policies",
        "url": "https://www.kff.org/womens-health-policy/abortion-in-the-u-s-dashboard/"
      }
    ]
  },
  "medication": {
    "status": "proposed",
    "title": "Withdraw FDA approval of mifepristone",
    "sources": [
      {
        "label": "FDA · mifepristone",
        "url": "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/questions-and-answers-mifepristone-medical-termination-pregnancy-through-ten-weeks-gestation"
      }
    ]
  },
  "mail": {
    "status": "proposed",
    "title": "Restrict mailing abortion medication under the Comstock Act",
    "sources": [
      {
        "label": "FDA · pharmacy requirements",
        "url": "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/questions-and-answers-mifepristone-medical-termination-pregnancy-through-ten-weeks-gestation"
      },
      {
        "label": "KFF · court action",
        "url": "https://www.kff.org/quick-insights/supreme-court-leaves-mifepristone-access-unchanged-for-now/"
      }
    ]
  },
  "reporting": {
    "status": "proposed",
    "title": "Require nationwide abortion reporting",
    "sources": [
      {
        "label": "CDC · abortion surveillance",
        "url": "https://www.cdc.gov/reproductive-health/data-statistics/abortion-surveillance-system.html"
      }
    ]
  },
  "pill": {
    "status": "proposed",
    "title": "Remove emergency contraception from the coverage mandate",
    "sources": [
      {
        "label": "HRSA · preventive services",
        "url": "https://www.hrsa.gov/womens-guidelines"
      }
    ]
  },
  "child": {
    "status": "proposed",
    "title": "Eliminate the child tax credit",
    "sources": [
      {
        "label": "Internal Revenue Service",
        "url": "https://www.irs.gov/instructions/i1040s8"
      }
    ]
  },
  "premium": {
    "status": "proposed",
    "title": "Tax employer-sponsored health coverage",
    "sources": [
      {
        "label": "IRS · employer coverage",
        "url": "https://www.irs.gov/affordable-care-act/form-w-2-reporting-of-employer-sponsored-health-coverage"
      }
    ]
  },
  "deposits": {
    "status": "proposed",
    "title": "End FDIC deposit insurance",
    "sources": [
      {
        "label": "FDIC · deposit coverage",
        "url": "https://www.fdic.gov/deposit-insurance/deposit-insurance-glance-brochure-english.pdf#page=2"
      }
    ]
  },
  "forecast": {
    "status": "proposed",
    "title": "Privatize public weather forecasts",
    "sources": [
      {
        "label": "National Weather Service · mission",
        "url": "https://www.weather.gov/about/"
      },
      {
        "label": "NWS · public forecast system",
        "url": "https://www.weather.gov/media/lwx/NewNWSPages.pdf#page=1"
      }
    ]
  },
  "noaa": {
    "status": "proposed",
    "title": "Abolish NOAA",
    "sources": [
      {
        "label": "National Weather Service · mission",
        "url": "https://www.weather.gov/about/"
      },
      {
        "label": "NWS · public forecast system",
        "url": "https://www.weather.gov/media/lwx/NewNWSPages.pdf#page=1"
      }
    ]
  },
  "federalBan": {
    "status": "proposed",
    "title": "Federal ban on pornography",
    "sources": [
      {
        "label": "Justice Department · federal obscenity law",
        "url": "https://www.justice.gov/criminal/criminal-ceos/obscenity"
      },
      {
        "label": "Related bill · S. 1671",
        "url": "https://www.govinfo.gov/app/details/BILLS-119s1671is"
      }
    ]
  },
  "texasMail": {
    "status": "state",
    "title": "Texas pursued abortion pill shipments",
    "text": "In January 2026 the Texas attorney general sued an out-of-state provider over shipments of abortion medication to Texas. This was a state enforcement action, separate from the federal Comstock Act proposal.",
    "sources": [
      {
        "label": "Texas attorney general · January 2026",
        "url": "https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-sues-abortionist-sending-pills-kill-unborn-babies-texas"
      }
    ]
  },
  "schoolTX": {
    "status": "state",
    "title": "Texas funded private school tuition",
    "text": "In August 2026 the Texas comptroller reported that more than 100,000 students received state education accounts. Families can use these accounts for approved expenses including private school tuition. The federal scholarship credit has its own timeline.",
    "sources": [
      {
        "label": "Texas comptroller · August 2026",
        "url": "https://comptroller.texas.gov/about/media-center/news/20260813-comptroller-don-huffines-announces-100000-students-receiving-texas-education-freedom-accounts-1786645098165"
      }
    ]
  },
  "training": {
    "status": "state",
    "title": "Iowa permits limited training exceptions",
    "text": "Iowa law allows officials to approve exceptions for 16- and 17-year-olds in certain training programs. Hazardous tasks must be incidental to training. Federal child labor restrictions still apply to covered employers.",
    "sources": [
      {
        "label": "Iowa Code § 92.8A · 2025",
        "url": "https://www.legis.iowa.gov/docs/code/2025/92.8A.pdf#page=1"
      },
      {
        "label": "Labor Department · ages 16–17",
        "url": "https://www.dol.gov/agencies/whd/youthrules/young-workers/non-ag-16-17"
      },
      {
        "label": "Labor Department · nonfarm occupations",
        "url": "https://www.dol.gov/agencies/whd/fact-sheets/43-child-labor-non-agriculture"
      }
    ]
  },
  "dual": {
    "status": "existing",
    "title": "Limited default enrollment already exists",
    "text": "With approval from both CMS and the state, a plan can enroll certain Medicaid managed care members in an affiliated Medicare Advantage special needs plan when they first qualify for Medicare. They can opt out. This option is limited to eligible members of those plans.",
    "sources": [
      {
        "label": "CMS · 2026 enrollment guidance, § 40.1.5",
        "url": "https://www.cms.gov/files/document/cy-2026-cd-enrollment-and-disenrollment-guidance.pdf#page=62"
      }
    ]
  },
  "screenExample": {
    "status": "existing",
    "title": "Private contractors already screen at some airports",
    "text": "Under an existing voluntary program, TSA can contract with private screeners. San Francisco International Airport uses a private company for passenger and baggage screening under TSA oversight.",
    "sources": [
      {
        "label": "San Francisco International Airport",
        "url": "https://www.flysfo.com/about/airport-operations/safety-security"
      },
      {
        "label": "Senate hearing · screening program",
        "url": "https://www.govinfo.gov/content/pkg/CHRG-119shrg65530/html/CHRG-119shrg65530.htm"
      }
    ]
  },
  "nwsStaff": {
    "status": "partial",
    "title": "Weather service staffing fell",
    "text": "The National Weather Service told federal auditors that workforce reductions, including deferred resignations, reduced staffing capacity. This is a staffing change within the public service.",
    "sources": [
      {
        "label": "GAO · weather safety report",
        "url": "https://www.gao.gov/assets/gao-26-107680.pdf#page=12"
      }
    ]
  },
  "overtime": {
    "status": "reversed",
    "title": "Higher overtime thresholds struck down",
    "text": "A court struck down the 2024 salary threshold increase for certain overtime exemptions. In May 2026 the Labor Department restored the 2019 thresholds in its regulations.",
    "sources": [
      {
        "label": "Labor Department · May 14, 2026",
        "url": "https://www.dol.gov/index.php/newsroom/releases/whd/whd20260514"
      }
    ]
  }
};

const actionMatches = {
  "High Priestess": {
    "1": {
      "education": "abolishment of the Department of Education",
      "school": "school choice",
      "edu": "critical race theory",
      "schoolTX": "private education"
    },
    "2": {
      "education": "Abolish the Department of Education",
      "school": "school choice",
      "parents": "sue schools",
      "schoolTX": "private or religious schools"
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
      "adult": "free speech precedent",
      "federalBan": "Ban on Pornography"
    },
    "3": {
      "bureau": "Consumer Financial Protection Bureau"
    },
    "4": {
      "union2": "forming unions",
      "training": "child labor",
      "overtime": "overtime pay"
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
      "biometric": "privacy",
      "dream": "500,000 Dreamers",
      "temporary": "H-2A and H-2B temporary worker visas"
    }
  },
  "The Hanged Man": {
    "1": {
      "medicaid": "work requirements for Medicaid",
      "food3": "benefits for children",
      "head": "educational benefits",
      "snap": "cutting food",
      "blocks": "block grants",
      "retire": "retirement age"
    },
    "2": {
      "blocks": "block grant model"
    },
    "3": {
      "medicaid": "work requirement for Medicaid"
    },
    "4": {
      "retire": "retirement age"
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
    "2": {
      "family": "marriage-promotion programming"
    },
    "3": {
      "training": "dangerous conditions"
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
      "cpb": "Defunding the Corporation for Public Broadcasting",
      "stations": "local TV and radio stations",
      "broadcast": "public broadcasting service"
    }
  },
  "The Lovers": {
    "1": {
      "divorce": "no-fault divorce",
      "family": "marriage-promotion programming"
    },
    "2": {
      "divorce": "no-fault divorce"
    },
    "3": {
      "snap": "SNAP benefits",
      "food3": "free school meal programs",
      "family": "marriage-promotion programming"
    }
  },
  "The Empress": {
    "1": {
      "abort3": "federal funds for abortion healthcare coverage",
      "birth": "contraception access",
      "national": "ban abortion nationwide",
      "medication": "mifepristone",
      "mail": "150-year-old law",
      "dobbs": "women's health rights"
    },
    "2": {
      "dobbs": "Abortion",
      "national": "national abortion ban",
      "medication": "mifepristone",
      "mail": "Comstock Act",
      "reporting": "report all abortions",
      "texasMail": "mailed"
    },
    "3": {
      "birth": "contraception access",
      "pill": "week-after-pill"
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
      "bank": "financial market risk-taking",
      "overtime": "paying overtime"
    },
    "3": {
      "premium": "tax on health insurance"
    },
    "4": {
      "bank": "bank regulation and supervision",
      "deposits": "FDIC protection"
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
      "fbi": "FBI",
      "dhsagency": "Homeland Security"
    },
    "2": {
      "workforce": "Fire tens of thousands of civil servants",
      "power": "checks and balances"
    },
    "3": {
      "education": "Dept. of Education",
      "bureau": "Consumer Financial Protection Bureau",
      "dhsagency": "Dept. of Homeland Security",
      "screen": "TSA",
      "noaa": "NOAA"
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
    "3": {
      "forecast": "privatize weather forecasts",
      "nwsStaff": "National Weather Service"
    }
  },
  "The Hierophant": {
    "1": {
      "ag2": "sustainable agriculture",
      "insurance": "Federal Crop Insurance program",
      "subsidies": "cut farm subsidies"
    },
    "2": {
      "food": "Higher Food Prices",
      "staff": "Farm Service Agency",
      "farm3": "Agriculture Risk and Price Loss Coverage",
      "insurance": "Federal Crop Insurance program",
      "easement": "Conservation and Easement programs",
      "trade": "Foreign Market Development"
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
      "va": "privatization of care",
      "service": "service-connected conditions"
    }
  },
  "The Emperor": {
    "1": {
      "dhsagency": "Department of Homeland Security",
      "screen": "Transportation Security Administration",
      "screenExample": "privatizing"
    },
    "2": {
      "fed": "career civil servants"
    }
  },
  "The Hermit": {
    "1": {
      "med2": "insurer regulations",
      "advantage": "the default",
      "limits": "lifetime caps",
      "dual": "Medicare Advantage"
    },
    "2": {
      "med2": "of insurers",
      "advantage": "default enrollment plan",
      "dual": "Medicare Advantage"
    },
    "3": {
      "med3": "negotiating with pharmaceutical companies"
    },
    "4": {
      "retire": "retirement age"
    },
    "5": {
      "limits": "lifetime caps"
    }
  },
  "The Magician": {
    "1": {
      "tech": "user bans based on viewpoints",
      "tech2": "TikTok",
      "platform": "Section 230"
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
      "health": "weaken protections"
    },
    "2": {
      "health": "weaken protections"
    }
  }
};

const marks = {
  "done": [
    "✓",
    "Implemented"
  ],
  "enacted": [
    "§",
    "Enacted · rollout pending"
  ],
  "partial": [
    "◐",
    "Partial or limited"
  ],
  "abortion": [
    "◐",
    "Partial · Roe overturned in 2022"
  ],
  "state": [
    "◐",
    "Partial · state action"
  ],
  "existing": [
    "◐",
    "Limited existing program"
  ],
  "limited": [
    "◐",
    "Limited scope"
  ],
  "investigation": [
    "◐",
    "Investigation"
  ],
  "proposed": [
    "◇",
    "Proposed"
  ],
  "observed": [
    "↗",
    "Measured outcome"
  ],
  "reversed": [
    "↶",
    "Blocked or reversed"
  ]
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
    if (status === 'proposed') {
      note.querySelector('.finding').textContent = 'Policy background';
    } else {
      note.querySelector('.finding').textContent = text;
    }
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
