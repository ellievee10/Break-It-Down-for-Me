// Original wording lives in cards.js. These dated findings are a separate editorial layer.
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
    "text": "In May 2025 the Energy Department authorized liquefied natural gas exports from Port Arthur LNG Phase II. This documents one gas project, not a shift in every energy program.",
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
    "text": "President Trump signed the Rescissions Act on July 24, 2025. Congress canceled the Corporation for Public Broadcasting’s advance funding for fiscal years 2026 and 2027. The law did not order local stations to close.",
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
    "text": "The law signed on July 4, 2025 extended SNAP time limits to more adults, including some aged 55–64 and some parents whose youngest child is 14 or older. Exemptions apply. This change concerns SNAP, not school meal eligibility.",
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
    "text": "Congress enacted work requirements in 2025. In June 2026 CMS issued a rule requiring qualifying activities for certain adults. States generally must start by January 1, 2027. Exemptions include people with disabilities and caregivers of children under 14. The original prediction about automatic loss of coverage is too broad. The projected number at risk is not a count of lost coverage.",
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
    "text": "In November 2025 the Department of Education announced six agreements to share program administration with four other agencies. Those agreements did not abolish the department.",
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
    "text": "In January 2026 federal auditors documented stop-work orders, closed examinations and dismissed enforcement cases at the Consumer Financial Protection Bureau. These actions fell short of abolishing the agency.",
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
    "text": "An executive order suspended entry through the U.S. Refugee Admissions Program starting January 27, 2025, with exceptions. It did not end all humanitarian protections.",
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
    "text": "In 2026 a court approved a settlement between Missouri and the Education Department ending SAVE. This action did not end Public Service Loan Forgiveness.",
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
    "text": "On January 24, 2025 the Consumer Product Safety Commission reported closing all its diversity, equity and inclusion offices and canceling related contracts. This example covers one federal agency.",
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
    "text": "Federal agencies fired probationary employees in 2025. Agencies later rescinded thousands of termination notices and placed many reinstated workers on leave. Initial firings do not establish a permanent job-loss total.",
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
    "text": "From November 2025 to November 2026, U.S. grocery prices rose 3.1%. Food prices overall rose 3.4%. These figures measure changes in prices. They cannot tell us which policies caused them.",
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
    "text": "In 2025 USDA announced the cancellation of Partnerships for Climate-Smart Commodities. The decision concerned one program. It did not eliminate all funding for sustainable agriculture.",
    "sources": [
      {
        "label": "USDA",
        "url": "https://www.fna.usda.gov/newsroom/usda-0094.25"
      }
    ]
  },
  "farm3": {
    "status": "context",
    "title": "Both support programs continued",
    "text": "The 2025 law provided for 30 million additional base acres under Agriculture Risk Coverage and Price Loss Coverage. Both programs continued.",
    "sources": [
      {
        "label": "Farm Service Agency",
        "url": "https://www.fsa.usda.gov/resources/income-support/arc-plc"
      }
    ]
  },
  "insurance": {
    "status": "context",
    "title": "Crop insurance continued",
    "text": "The 2025 law expanded coverage options and benefits for beginning farmers and ranchers. It did not eliminate federal crop insurance.",
    "sources": [
      {
        "label": "USDA Risk Management Agency",
        "url": "https://www.rma.usda.gov/policy-procedure/bulletins-memos/managers-bulletin/mgr-25-006-one-big-beautiful-bill-act-amendment"
      }
    ]
  },
  "price": {
    "status": "partial",
    "title": "Local food purchasing funds cut",
    "text": "In March 2025 Vermont received USDA termination notices for two agreements that supported local food purchases, including purchases by schools. This documents a loss of farm support in Vermont.",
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
    "text": "Federal auditors found that HHS withheld Head Start funds between January and April 2025. The interruption did not eliminate the program.",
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
    "text": "In January 2025 the president directed agencies to develop a strategy to stop federal support for specified teaching about race and gender in K–12 schools. The order did not itself impose a nationwide classroom ban.",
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
    "text": "In July 2025 EPA announced staffing cuts affecting its research office. That decision alone cannot establish the effects on food safety predicted here.",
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
    "text": "In August 2025 VA announced it was terminating contracts covering most of its union bargaining units. That action concerned collective bargaining at one department, not a nationwide ban on forming unions.",
    "sources": [
      {
        "label": "Department of Veterans Affairs",
        "url": "https://news.va.gov/press-room/va-terminates-union-contracts-for-most-bargaining-unit-employees/"
      }
    ]
  },
  "overtime": {
    "status": "context",
    "title": "Earlier overtime threshold restored",
    "text": "In May 2026 the Labor Department restored the 2019 salary thresholds for certain overtime exemptions in its regulations. A court had already struck down the 2024 increase. The amendment did not end overtime pay.",
    "sources": [
      {
        "label": "Department of Labor",
        "url": "https://www.dol.gov/index.php/newsroom/releases/whd/whd20260514"
      }
    ]
  },
  "va": {
    "status": "partial",
    "title": "VA eased access to outside providers",
    "text": "In May 2025 VA removed an extra review step for certain referrals to non-VA care. That expanded access to outside providers without closing the VA system.",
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
    "text": "In March 2025 VA restricted hormone therapy for gender dysphoria, with exceptions for certain veterans already receiving care. This rule applies to VA care, not all federal programs.",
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
    "text": "In 2026 OPM finalized a rule removing certain dismissal procedures for designated policy roles. Those jobs remain career positions filled through merit hiring. The rule did not convert them to political appointments.",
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
    "text": "In April 2026 CMS finalized a rule for 2027 dropping certain requirements for Medicare Advantage committees, including annual health equity analyses. This rule did not make Medicare Advantage the default.",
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
  "tech": {
    "status": "unverified",
    "title": "FTC investigated platform restrictions",
    "text": "In February 2025 the FTC opened an inquiry into how platforms restrict access and moderate content. Opening an inquiry does not establish that platforms were fined or punished for election fact-checks.",
    "sources": [
      {
        "label": "Federal Trade Commission",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2025/02/federal-trade-commission-launches-inquiry-tech-censorship"
      }
    ]
  },
  "tech2": {
    "status": "context",
    "title": "Administration pursued a sale",
    "text": "In September 2025 the president outlined a divestiture plan to keep TikTok operating in the U.S. That action pursued a change of ownership rather than a shutdown.",
    "sources": [
      {
        "label": "White House",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/"
      }
    ]
  },
  "food3": {
    "status": "partial",
    "title": "Automatic school meal access affected",
    "text": "Children who lose SNAP can lose that route to automatic free school meals. Families may still qualify through an income application or another route. This is an indirect effect of SNAP changes. This did not prohibit future school meal programs.",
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
    "text": "A March 2026 Senate letter documented a 2025 interruption to Title X clinic funding and its restoration by December 2025. This did not remove emergency contraception from the federal coverage mandate.",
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
    "text": "The 2025 tax law lowered taxes for high earners compared with previously scheduled rates. The Tax Policy Center estimated a 3.5% average increase in after-tax income for the top 1% in 2026. This estimate does not verify the dollar amounts on the card.",
    "sources": [
      {
        "label": "Tax Policy Center · March 2026",
        "url": "https://taxpolicycenter.org/sites/default/files/2026-03/OBBBA_Preliminary_Assessment_2026-03-23.pdf#page=27"
      }
    ]
  },
  "child": {
    "status": "context",
    "title": "The child tax credit increased",
    "text": "IRS instructions for 2025 show the maximum credit rose to $2,200 per qualifying child. The predicted elimination did not occur under that law.",
    "sources": [
      {
        "label": "Internal Revenue Service",
        "url": "https://www.irs.gov/instructions/i1040s8"
      }
    ]
  },
  "bank": {
    "status": "partial",
    "title": "Large bank capital rules eased",
    "text": "In November 2025 regulators changed leverage requirements for the largest banking organizations and certain subsidiaries. This narrower change did not abolish bank supervision or deposit insurance. The rule does not establish that banks took more risks.",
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
    "text": "The Education Department tried to exclude certain employers from Public Service Loan Forgiveness. A federal court vacated that rule in June 2026 and the administration later dropped its appeal. The program did not end.",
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
    "text": "In April 2026 the acting attorney general issued a memo creating a National Fraud Enforcement Division. This is one DOJ reorganization, not evidence that the FBI lost its independence.",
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
    "text": "In April 2026 the Education Department rescinded provisions of prior school civil rights agreements related to gender identity. The action affected specific agreements, not every federal protection.",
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
    "text": "In April 2025 the administration dismissed the authors and staff preparing the sixth National Climate Assessment. The dismissal disrupted that assessment but did not end all climate research.",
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
  "parents": {
    "status": "proposal",
    "title": "Parents suing schools",
    "text": "H.R. 6860 would let parents and eligible students sue over specific education rights. I found a bill referred to committee, not a new general right to sue schools. Existing federal privacy complaints follow a separate process.",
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
    "status": "context",
    "title": "New farm payments",
    "text": "USDA announced $11 billion in one-time Farmer Bridge Assistance payments. Other cuts on this card do not amount to an end to farm subsidies.",
    "sources": [
      {
        "label": "USDA · Farmer Bridge Assistance",
        "url": "https://www.fsa.usda.gov/resources/income-support/farmer-bridge-assistance-fba-program"
      }
    ]
  },
  "staff": {
    "status": "observed",
    "title": "Farm Service Agency staffing fell",
    "text": "GAO counted 3,374 Farm Service Agency staff in December 2024 and 2,684 in March 2026, down 20.5%. Those figures measure staffing, not crop insurance coverage.",
    "sources": [
      {
        "label": "GAO · staffing table",
        "url": "https://www.gao.gov/assets/gao-27-108734.pdf#page=6"
      }
    ]
  },
  "easement": {
    "status": "context",
    "title": "Conservation easements continued",
    "text": "USDA’s New Mexico office accepted conservation easement applications for a December 2026 deadline. That contradicts nationwide elimination, though individual funding levels can change.",
    "sources": [
      {
        "label": "USDA · conservation easements",
        "url": "https://www.nrcs.usda.gov/state-offices/new-mexico/news/nrcs-new-mexico-announces-december-18th-application-deadline-for"
      }
    ]
  },
  "trade": {
    "status": "context",
    "title": "Both export programs continued",
    "text": "USDA still lists Market Access and Foreign Market Development, including a 2026 application cycle. The review found no repeal of either program.",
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
  "speech": {
    "status": "partial",
    "title": "Orders targeting law firms challenged",
    "text": "In 2025 the president issued orders targeting specific law firms. The firms challenged them on First Amendment grounds. This dispute concerns retaliation for legal advocacy, not a general speech ban.",
    "sources": [
      {
        "label": "California DOJ · litigation",
        "url": "https://oag.ca.gov/node/621320"
      }
    ]
  },
  "adult": {
    "status": "limited",
    "title": "Texas age checks upheld, no federal ban",
    "text": "Texas enacted age checks for covered sites in 2023. The U.S. Supreme Court upheld them in June 2025. Adults can still access the sites after verification. The federal obscenity bill S. 1671 remained a proposal. No nationwide ban on lawful adult pornography was enacted.",
    "sources": [
      {
        "label": "Supreme Court · Free Speech Coalition v. Paxton",
        "url": "https://www.supremecourt.gov/opinions/24pdf/23-1122_3e04.pdf"
      },
      {
        "label": "Congress · S. 1671",
        "url": "https://www.govinfo.gov/app/details/BILLS-119s1671is"
      },
      {
        "label": "LegiScan · bill history",
        "url": "https://legiscan.com/US/bill/SB1671/2025"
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
  "safety": {
    "status": "unverified",
    "title": "Food safety risks",
    "text": "GAO documented long-standing FDA staffing and inspection challenges. That evidence does not establish a new policy reducing all inspections or an increase in foodborne illness caused by staffing cuts.",
    "sources": [
      {
        "label": "GAO · FDA oversight",
        "url": "https://www.gao.gov/blog/overseeing-food-and-drug-safety-getting-harder-fda"
      }
    ]
  },
  "kidswork": {
    "status": "unverified",
    "title": "Hazardous work by minors",
    "text": "Federal rules still prohibit 16- and 17-year-olds from many hazardous nonfarm occupations, with specific exceptions. The review could not verify a broad federal change permitting this work. State rules and farm work differ.",
    "sources": [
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
  "disability": {
    "status": "unverified",
    "title": "Veterans’ disability compensation",
    "text": "VA continues to publish disability pay rates by disability rating and family circumstances. The review found no general cut to disability compensation matching this prediction. Changes to particular health services are separate.",
    "sources": [
      {
        "label": "VA · compensation rates",
        "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
      }
    ]
  },
  "load": {
    "status": "unverified",
    "title": "Patient loads and delays",
    "text": "GAO found problems tracking VA appointments and wait times. The review found no national evidence that providers now see three times as many patients per day.",
    "sources": [
      {
        "label": "GAO · June 2026",
        "url": "https://www.gao.gov/products/gao-26-109213"
      }
    ]
  },
  "politics": {
    "status": "unverified",
    "title": "Staff changes and motive",
    "text": "VA reported staff losses through retirements, resignations and attrition. That does not establish that experienced employees were reassigned for political control.",
    "sources": [
      {
        "label": "VA · July 2025 staffing",
        "url": "https://news.va.gov/press-room/va-to-reduce-staff-by-nearly-30k-by-end-of-fy2025/"
      },
      {
        "label": "VA · December 2026",
        "url": "https://news.va.gov/press-room/va-leadership-change-under-vha-reorganization/"
      }
    ]
  },
  "service": {
    "status": "context",
    "title": "Care beyond service-connected conditions",
    "text": "VA continues to cover some care for conditions unrelated to military service. Eligibility and copays vary. The review found no blanket service-only restriction.",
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
  "financial": {
    "status": "unverified",
    "title": "Financial penalties for citizens",
    "text": "The review could not verify a new general penalty on U.S. citizens. Certain immigration sponsors already accept specific financial obligations when they sign an affidavit of support. Those obligations are narrower than the claim here.",
    "sources": [
      {
        "label": "USCIS · affidavit of support",
        "url": "https://www.uscis.gov/green-card/green-card-processes-and-procedures/affidavit-of-support"
      }
    ]
  },
  "dream": {
    "status": "context",
    "title": "DACA renewals continued",
    "text": "USCIS continued processing renewals under court orders. DACA defers removal but does not grant lawful immigration status. The review found no single federal action terminating protection for 500,000 people as described.",
    "sources": [
      {
        "label": "USCIS · DACA renewals",
        "url": "https://www.uscis.gov/i-821d"
      },
      {
        "label": "USCIS · DACA questions",
        "url": "https://www.uscis.gov/humanitarian/humanitarian-parole/frequently-asked-questions"
      }
    ]
  },
  "temporary": {
    "status": "context",
    "title": "Temporary worker visas",
    "text": "The H-2A agricultural program continued. DHS and Labor raised the H-2B cap by up to 64,716 additional visas for fiscal 2026. This does not support a general reduction in both programs or the predicted industry losses. Visa allocations do not establish the predicted effects on industry.",
    "sources": [
      {
        "label": "Labor Department · H-2A",
        "url": "https://flag.dol.gov/sites/default/files/2026-01/AEWR%20Archive%20Range%20Occupations%20Update%201.20.26.pdf#page=1"
      },
      {
        "label": "USCIS · H-2B",
        "url": "https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-2b-non-agricultural-workers/temporary-increase-in-h-2b-nonimmigrant-visas-for-fy-2027"
      }
    ]
  },
  "blocks": {
    "status": "context",
    "title": "Medicaid financing",
    "text": "The federal government still matches a share of state Medicaid spending. The 2025 law changed eligibility and financing, but did not replace that system with nationwide block grants. The 2017 estimate describes an earlier proposal.",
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
    "status": "context",
    "title": "Retirement age unchanged",
    "text": "Social Security’s full retirement age remains 67 for people born in 1960 or later. The scheduled increase for earlier birth years predates this administration. The review found no new increase matching this prediction.",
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
    "status": "context",
    "title": "Homeland Security continued",
    "text": "Congress funded the Department of Homeland Security in 2026. The department and TSA continued operating. The review found no law abolishing DHS.",
    "sources": [
      {
        "label": "Congress · Public Law 119-86",
        "url": "https://www.govinfo.gov/content/pkg/PLAW-119publ86/pdf/PLAW-119publ86.pdf#page=8"
      }
    ]
  },
  "screen": {
    "status": "proposal",
    "title": "Airport screening proposal",
    "text": "The administration proposed requiring some smaller airports to use private screeners. Senate hearing materials distinguish this proposal from the existing voluntary partnership program. The review found no nationwide privatization of TSA.",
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
    "status": "context",
    "title": "Medicare enrollment still offers a choice",
    "text": "Medicare continues to describe Original Medicare and Medicare Advantage as alternatives. The review found no nationwide change automatically placing everyone into Medicare Advantage.",
    "sources": [
      {
        "label": "Medicare · coverage choices",
        "url": "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options"
      }
    ]
  },
  "costs": {
    "status": "context",
    "title": "Costs and doctors depend on the plan",
    "text": "Medicare Advantage plans may limit networks and charge different amounts for out-of-network care. They also have annual limits on certain costs. The prediction of a universal cost increase is unverified.",
    "sources": [
      {
        "label": "Medicare · compare coverage",
        "url": "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options/compare-original-medicare-medicare-advantage"
      }
    ]
  },
  "limits": {
    "status": "unverified",
    "title": "No nationwide lifetime cap verified",
    "text": "Medicaid still covers eligible nursing facility care. States can limit enrollment or spending under particular home-care waivers. Those limits differ from a national lifetime cap on Medicaid benefits.",
    "sources": [
      {
        "label": "Medicaid · nursing facilities",
        "url": "https://www.medicaid.gov/medicaid/long-term-services-supports/institutional-long-term-care/nursing-facilities"
      },
      {
        "label": "KFF · 2026 home care policies",
        "url": "https://www.kff.org/medicaid/states-management-of-medicaid-home-care-spending-in-2026/"
      }
    ]
  },
  "platform": {
    "status": "proposal",
    "title": "Section 230 remains in federal law",
    "text": "S. 3546 proposed repealing Section 230. The U.S. Code still includes its protections for hosting third-party content. The review found no enacted repeal or general new liability rule matching the card.",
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
  "stations": {
    "status": "partial",
    "title": "Public media lost services",
    "text": "CPB voted to dissolve in January 2026. Some stations cut services. For example, WEIU-TV ended over-the-air broadcasts. The review found no evidence that all 1,500-plus stations closed.",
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
  "family": {
    "status": "unverified",
    "title": "Child abuse funds and marriage programs",
    "text": "Federal records describe child abuse prevention grants and a separate marriage and fatherhood grant program. The review could not verify a federal transfer of child abuse prevention funds to marriage promotion.",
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
    "status": "proposal",
    "title": "State divorce proposals",
    "text": "Legislators in several states have debated restricting no-fault divorce. Divorce grounds depend on state law. The review found no federal enactment ending no-fault divorce nationwide.",
    "sources": [
      {
        "label": "Stateline · September 2026",
        "url": "https://stateline.org/2026/09/11/divorce-becomes-next-battleground-as-states-debate-family-values/"
      }
    ]
  },
  "national": {
    "status": "context",
    "title": "No nationwide abortion ban verified",
    "text": "State laws continue to differ. Several states have bans or early gestational limits, but The review found no federal action imposing the nationwide ban described here.",
    "sources": [
      {
        "label": "KFF · state abortion policies",
        "url": "https://www.kff.org/womens-health-policy/abortion-in-the-u-s-dashboard/"
      }
    ]
  },
  "medication": {
    "status": "context",
    "title": "FDA approval remains in place",
    "text": "FDA still lists mifepristone as approved for medication abortion through ten weeks under its prescribing conditions. A safety review or lawsuit does not revoke approval.",
    "sources": [
      {
        "label": "FDA · mifepristone",
        "url": "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/questions-and-answers-mifepristone-medical-termination-pregnancy-through-ten-weeks-gestation"
      }
    ]
  },
  "mail": {
    "status": "context",
    "title": "Federal mailing rules",
    "text": "FDA permits certified pharmacies to ship mifepristone under federal conditions. In May 2026 the Supreme Court left the existing rules in place during litigation. The review found no nationwide Comstock Act mailing ban as described. State restrictions vary.",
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
    "status": "context",
    "title": "CDC reporting is voluntary",
    "text": "CDC describes voluntary reporting of aggregate data by jurisdictions. The review found no nationwide requirement that every state report every individual abortion to the federal government.",
    "sources": [
      {
        "label": "CDC · abortion surveillance",
        "url": "https://www.cdc.gov/reproductive-health/data-statistics/abortion-surveillance-system.html"
      }
    ]
  },
  "pill": {
    "status": "context",
    "title": "Emergency contraception remains listed",
    "text": "Federal preventive care guidelines still include ulipristal acetate and levonorgestrel. The review found no removal of the emergency contraceptive described here. Coverage exceptions can apply.",
    "sources": [
      {
        "label": "HRSA · preventive services",
        "url": "https://www.hrsa.gov/womens-guidelines"
      }
    ]
  },
  "premium": {
    "status": "context",
    "title": "Employer health coverage",
    "text": "The IRS continues to exclude qualifying employer contributions for health coverage from taxable income. Reporting the value on a W-2 does not itself create a tax.",
    "sources": [
      {
        "label": "IRS · employer coverage",
        "url": "https://www.irs.gov/affordable-care-act/form-w-2-reporting-of-employer-sponsored-health-coverage"
      }
    ]
  },
  "examples": {
    "status": "unverified",
    "title": "Household tax examples",
    "text": "The dollar figures on this card were projections. The Tax Policy Center estimates average tax reductions across income groups under the 2025 law compared with earlier scheduled rates. The review could not verify either dollar amount as a general result for the families described.",
    "sources": [
      {
        "label": "Tax Policy Center · table 5",
        "url": "https://taxpolicycenter.org/sites/default/files/2026-03/OBBBA_Preliminary_Assessment_2026-03-23.pdf#page=27"
      }
    ]
  },
  "jobs": {
    "status": "unverified",
    "title": "Jobs and GDP forecast",
    "text": "The projected 8.7 million job losses are not an enacted policy or a verified count. BLS reported average monthly payroll gains of 67,000 in the year before November 2026. BEA’s second estimate showed real GDP growing at a 4.3% annual rate in the third quarter. Neither measure isolates policy effects.",
    "sources": [
      {
        "label": "BLS · November payrolls",
        "url": "https://www.bls.gov/opub/ted/2026/payroll-employment-essentially-unchanged-in-november-2026.htm"
      },
      {
        "label": "BEA · third quarter 2026",
        "url": "https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026/"
      }
    ]
  },
  "deposits": {
    "status": "context",
    "title": "Deposit insurance continues",
    "text": "FDIC insurance still covers eligible deposits at insured banks, generally up to $250,000 per depositor, per insured bank, per ownership category.",
    "sources": [
      {
        "label": "FDIC · deposit coverage",
        "url": "https://www.fdic.gov/deposit-insurance/deposit-insurance-glance-brochure-english.pdf#page=2"
      }
    ]
  },
  "power": {
    "status": "partial",
    "title": "White House oversight expanded",
    "text": "A February 2025 order required more White House review of independent regulatory agencies’ significant rules. This is a specific expansion of presidential oversight. It does not establish that all constitutional checks ended.",
    "sources": [
      {
        "label": "White House · agency oversight",
        "url": "https://www.whitehouse.gov/presidential-actions/2025/02/ensuring-accountability-for-all-agencies/"
      }
    ]
  },
  "independence": {
    "status": "unverified",
    "title": "DOJ and FBI independence",
    "text": "In February 2025 the attorney general created a working group to review earlier enforcement activity. The memo documents a change in priorities. It cannot establish the broader claim that independent judgment ended at DOJ and the FBI.",
    "sources": [
      {
        "label": "Justice Department · February 2025",
        "url": "https://www.justice.gov/ag/media/1388506/dl#page=1"
      }
    ]
  },
  "universities": {
    "status": "reversed",
    "title": "Education DEI guidance challenged",
    "text": "The Education Department issued anti-DEI guidance for schools and colleges. A federal court blocked enforcement in April 2025. The review found no nationwide elimination of all university DEI programs.",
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
    "text": "The Education Department investigated schools over parental access to information about names and pronouns. These actions did not require every educator nationwide to use a student’s birth name and pronouns.",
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
  "same": {
    "status": "context",
    "title": "Marriage recognition remains protected",
    "text": "Federal law continues to require interstate recognition of valid marriages without discrimination based on sex. The review found no federal ban on same-sex marriage.",
    "sources": [
      {
        "label": "U.S. Code · 28 USC 1738C",
        "url": "https://www.law.cornell.edu/uscode/text/28/1738C"
      }
    ]
  },
  "forecast": {
    "status": "context",
    "title": "Public weather forecasts continue",
    "text": "The National Weather Service still provides forecasts and warnings to the public. The continued operation of this NOAA service does not support a complete transfer of forecasting to private companies or abolition of NOAA.",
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
  "preventive": {
    "status": "context",
    "title": "Preventive benefits",
    "text": "Most plans still cover specified in-network preventive services without cost sharing, including recommended immunizations and covered contraception. Exceptions apply. The review found no general federal requirement to charge patients for all these services.",
    "sources": [
      {
        "label": "HealthCare.gov · preventive care",
        "url": "https://www.healthcare.gov/Coverage/Preventive-Care-Benefits/"
      },
      {
        "label": "HealthCare.gov · vaccinations",
        "url": "https://www.healthcare.gov/preventive-care-adults/"
      },
      {
        "label": "HealthCare.gov · birth control",
        "url": "https://www.healthcare.gov/coverage/birth-control-benefits/"
      }
    ]
  },
  "aca": {
    "status": "context",
    "title": "Marketplace protections continue",
    "text": "Federal law still bars pre-existing condition exclusions in ACA Marketplace plans. Enforcement changes for short-term plans are separate.",
    "sources": [
      {
        "label": "HealthCare.gov · pre-existing conditions",
        "url": "https://www.healthcare.gov/coverage/pre-existing-conditions/"
      },
      {
        "label": "U.S. Code · 42 USC 300gg-3",
        "url": "https://www.law.cornell.edu/uscode/text/42/300gg-3"
      }
    ]
  },
  "innovation": {
    "status": "unverified",
    "title": "Innovation is a prediction",
    "text": "Patent research documents contributions by immigrant inventors. It does not establish that the visa changes ended innovation or quantify their effect on it.",
    "sources": [
      {
        "label": "U.S. Patent and Trademark Office",
        "url": "https://www.uspto.gov/sites/default/files/documents/oce-dh-immigrant-inventor.pdf#page=3"
      }
    ]
  },
  "networks": {
    "status": "context",
    "title": "Provider networks vary",
    "text": "Medicare Advantage plans can restrict the use of out-of-network doctors or charge more. Network limits already existed and do not establish a new default enrollment policy.",
    "sources": [
      {
        "label": "Medicare · provider networks",
        "url": "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options/compare-original-medicare-medicare-advantage"
      }
    ]
  },
  "broadcast": {
    "status": "observed",
    "title": "CPB voted to dissolve",
    "text": "In January 2026 the Corporation for Public Broadcasting board voted to dissolve the organization. Individual broadcasters operate separately. The vote did not end all public radio or television.",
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
    "text": "On May 30, 2025 the Energy Department announced it was ending 24 clean energy demonstration awards worth more than $3.7 billion. This was a targeted funding decision.",
    "sources": [
      {
        "label": "Department of Energy",
        "url": "https://www.energy.gov/articles/secretary-wright-announces-termination-24-projects-generating-over-3-billion-taxpayer"
      }
    ]
  },
  "vha": {
    "status": "context",
    "title": "VA consolidated its regional networks",
    "text": "On December 17, 2026 VA reported that it consolidated 18 regional networks into five. VA said that this reorganization did not change staffing or operations at its hospitals and clinics.",
    "sources": [
      {
        "label": "VA · December 2026",
        "url": "https://news.va.gov/press-room/va-leadership-change-under-vha-reorganization/"
      }
    ]
  },
  "fbi": {
    "status": "done",
    "title": "FBI headquarters reorganized",
    "text": "In its fiscal 2027 budget summary, the FBI reported consolidating headquarters functions and redirecting over 1,500 positions. This documents reorganization, not the motives attributed to it.",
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
    "text": "EPA published a rule in February 2026 rescinding its greenhouse gas endangerment finding and federal vehicle greenhouse gas standards. Issuing that rule does not by itself measure subsequent pollution.",
    "sources": [
      {
        "label": "EPA · final rule",
        "url": "https://www.epa.gov/regulations-emissions-vehicles-and-engines/final-rule-rescission-greenhouse-gas-endangerment"
      }
    ]
  },
  "estimate5": {
    "status": "unverified",
    "title": "The $325,000 estimate",
    "text": "The cited study estimates changes by income group. It does not establish a $325,000 tax cut for every married couple with two children earning $5 million. Household taxes depend on other details.",
    "sources": [
      {
        "label": "Tax Policy Center · table 5",
        "url": "https://taxpolicycenter.org/sites/default/files/2026-03/OBBBA_Preliminary_Assessment_2026-03-23.pdf#page=27"
      }
    ]
  }
};

// Card, one-based page number, then the exact phrase for each note.
const actionMatches = {
  "High Priestess": {
    "1": {
      "education": "abolishment of the Department of Education",
      "school": "school choice",
      "edu": "critical race theory"
    },
    "2": {
      "education": "Abolish the Department of Education",
      "school": "school choice",
      "parents": "sue schools"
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
      "safety": "public safety",
      "emissions": "corporate pollution"
    },
    "2": {
      "adult": "Ban on Pornography"
    },
    "3": {
      "bureau": "Consumer Financial Protection Bureau"
    },
    "4": {
      "union2": "forming unions",
      "overtime": "overtime pay",
      "kidswork": "child labor"
    },
    "5": {
      "price": "small and medium sized farms",
      "climate4": "EPA",
      "staff": "USDA",
      "pesticide": "pesticides, chemicals",
      "safety": "food supply"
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
      "h1b": "highly skilled experts",
      "temporary": "Welcoming workers",
      "innovation": "Innovation through diversity"
    },
    "3": {
      "biometric": "privacy",
      "financial": "financially penalize",
      "dream": "500,000 Dreamers",
      "temporary": "H-2A and H-2B temporary worker visas"
    }
  },
  "The Hanged Man": {
    "1": {
      "medicaid": "work requirements for Medicaid",
      "food3": "benefits for children",
      "head": "educational benefits",
      "blocks": "block grants",
      "retire": "retirement age",
      "snap": "cutting food"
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
      "kidswork": "dangerous conditions"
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
      "mail": "150-year-old law"
    },
    "2": {
      "national": "national abortion ban",
      "medication": "mifepristone",
      "mail": "Comstock Act",
      "reporting": "report all abortions"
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
      "child": "child tax credits",
      "examples": "middle-class families"
    },
    "2": {
      "overtime": "paying overtime",
      "bank": "financial market risk-taking",
      "jobs": "decline in GDP"
    },
    "3": {
      "premium": "tax on health insurance",
      "examples": "$2600/year",
      "estimate5": "$325,000 tax cut"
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
      "dhsagency": "Homeland Security",
      "fbi": "FBI"
    },
    "2": {
      "workforce": "Fire tens of thousands of civil servants",
      "power": "checks and balances",
      "independence": "FBI and the Department of Justice"
    },
    "3": {
      "education": "Dept. of Education",
      "bureau": "Consumer Financial Protection Bureau",
      "dhsagency": "Dept. of Homeland Security",
      "forecast": "NOAA",
      "screen": "TSA"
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
      "universities": "universities",
      "same": "same-sex marriage"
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
      "forecast": "privatize weather forecasts"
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
      "farm3": "Agriculture Risk and Price Loss Coverage",
      "insurance": "Federal Crop Insurance program",
      "staff": "Farm Service Agency",
      "easement": "Conservation and Easement programs",
      "trade": "Foreign Market Development"
    }
  },
  "Strength": {
    "1": {
      "va2": "health",
      "disability": "disability benefits",
      "load": "overcrowding",
      "politics": "political control"
    },
    "2": {
      "va2": "health",
      "disability": "disability benefits",
      "vha": "dismantling the VHA"
    },
    "3": {
      "va": "privatization of care",
      "load": "3x the patients each day",
      "politics": "political control",
      "service": "service-connected conditions",
      "vha": "Closure of VHA facilities"
    }
  },
  "The Emperor": {
    "1": {
      "dhsagency": "Department of Homeland Security",
      "screen": "Transportation Security Administration"
    },
    "2": {
      "fed": "career civil servants"
    }
  },
  "The Hermit": {
    "1": {
      "med2": "insurer regulations",
      "retire": "social security benefits",
      "advantage": "Medicare Advantage the default",
      "costs": "provider options",
      "limits": "lifetime caps"
    },
    "2": {
      "med2": "of insurers",
      "advantage": "default enrollment plan",
      "costs": "out of pocket expenses",
      "networks": "choice of providers"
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
      "health": "weaken protections",
      "aca": "pre-existing conditions",
      "preventive": "preventive health services"
    },
    "2": {
      "health": "weaken protections",
      "aca": "preexisting health conditions",
      "preventive": "vaccines and birth control"
    }
  }
};

const marks = {
  done: ['✓','Implemented'],
  enacted: ['§','Enacted · rollout pending'],
  partial: ['◐','Partial or limited'],
  limited: ['◐','State age check only'],
  proposal: ['◇','Proposed only'],
  observed: ['↗','Measured outcome'],
  context: ['i','Different outcome'],
  reversed: ['↶','Blocked or reversed'],
  unverified: ['?','Unverified']
};

function annotateReading(reading, name, number) {
  const matches = actionMatches[name][number];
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
