"use strict";

/*and naa sa sud sa pag click nimo sa scholarships gud*/
/*this [] is called array and naas sulod ani kay murag list ning ana cguro na?*/
/*{} kani kay naa sa sud kay and data gud mao cguro*/
const scholarships = [
  {
    id: "dost",
    link: "https://www.science-scholarships.ph/?__cf_chl_tk=Cr0kKNVyLipziJVxVdek9uK__h3N-Ghh0W3msd01JjYnXD-SN2MrDm53b_v8lJmh7Xl0Zt0nJaHrqu6tk-myWIIreCHHPnhD-gtWuruT9d7YxDX6ihBEG9wBbCcIjPzISJ7wMCHyz8-mcCRsLQM-qOSzXrfF",
    title: "DOST Scholarships",
    summary:
      "Offered through the Department of Science and Technology (DOST) for priority courses in science, technology, engineering, and mathematics (RA 7687, Merit, and JLSSS RA 10612).",
    overview:
      "Offered by the Department of Science and Technology – Science Education Institute (DOST-SEI) to support talented Filipino students pursuing science and technology-related courses.",
    application2undergraduate: [
      "Natural-born Filipino citizen of good moral character and good health.",
      "Graduating Grade 12 student (all STEM strand students qualify; non-STEM students must be in the top 5% of their graduating class) or an eligible senior high/high school graduate with no post-secondary (college or vocational) units earned.",
      "Willing to pursue a priority Science & Technology (S&T) degree program under RA 7687, Merit, or RA 10612.",
    ],
    application: [
      " Register online during the open application window using a personal email (avoid school-issued domains).",
      " Fill out the form and upload requirements, which typically include DOST-SEI forms (such as Forms C–J for good moral character, good health, principal's certification, residency, and declarations), PSA/local civil registry birth certificate, recent passport photo, and proof of income (if applicable).",
      " Pick your preferred testing center and submit before the deadline.",
      " Take the qualifying exam if invited—for the 2027 cycle, exams were held on November 14–15, 2026.",
    ],
    eligibility: [
      "Citizenship & Character: Natural-born Filipino citizen, of good moral character, and in good health.",
      "Academic Background: Graduating Grade 12 student in SY 2025–2026, or a prior Grade 12 graduate who has not earned any post-secondary (college or vocational) units.",
      "STEM Strand: All students belonging to the STEM class are eligible.",
      "Non-STEM Strand: Must belong to the top 5% of the graduating class.",
      "Residency: Resident of the municipality for at least 4 years as attested by the barangay.",
      "Prior DOST Exam History: May have applied previously and did not qualify, or qualified previously without availing of the award.",
    ],
    benefits: [
      "₱8,000 monthly living allowance.",
      "Up to ₱40,000 yearly tuition and school fees for private HEIs.",
      "₱10,000 yearly learning materials and connectivity allowance.",
      "₱1,000 clothing allowance.",
      "Thesis allowance of up to ₱10,000.",
      "Graduation allowance of ₱1,000.",
      "Transportation reimbursement for eligible scholars studying outside their home province.",
      "Research dissemination grant of up to ₱50,000.",
    ],
  },
  {
    id: "ched",
    link: "https://bpms.ched.gov.ph/selection",
    title: "CHED Financial Assistance",
    summary:
      "The Commission on Higher Education provides Full and Half Merit scholarships, PESFA (Private Education Student Financial Assistance), Tulong Dunong, and UniFAST Tertiary Education Subsidy (TES) programs.",
    overview:
      "The Commission on Higher Education offers financial assistance to qualified Filipino college students through different programs, including Tulong Dunong, Tertiary Education Subsidy, and CHED Merit Scholarship.",
    application: [],
    eligibility: [
      "Must be a Filipino citizen.",
      "Must be enrolled in an eligible undergraduate degree program.",
      "Must meet the financial or academic qualifications of the chosen program.",
      "Must attend a CHED-recognized or eligible higher education institution.",
      "Must not receive another incompatible government scholarship or subsidy.",
    ],
    documents: [
      "PSA birth certificate.",
      "Certificate of registration or enrollment.",
      "Report card or transcript of records.",
      "Certificate of indigency or proof of family income, when applicable.",
      "Valid identification.",
      "Other documents required by CHED or UniFAST.",
    ],
    benefits: [
      "Tulong Dunong (TDP) - ₱7,500/semester",
      "TES – SUC/LUC - ₱20,000/year",
      "TES – Private HEI - ₱27,000/year",
      "CHED Merit – Full PESFA - Up to ₱120,000/year",
      "CHED Merit – Half PESFA - Up to ₱60,000/year",
    ],
  },
  {
    id: "cebu",
    link: "https://www.facebook.com/CebuCityScholarshipProgram",
    title: "Cebu City College Scholarship Program",
    summary:
      "Provides financial aid, tuition grants, and allowances for poor but deserving residents of Cebu City enrolled in accredited local colleges and universities.",
    overview:
      "A scholarship program of the Cebu City Government that provides financial assistance to qualified and deserving Cebu City residents who want to pursue higher education.",
    eligibility: [
      "Must be a resident of Cebu City.",
      "Must be a qualified senior high school graduate.",
      "Must meet the academic and financial qualifications.",
      "Must pass the required Career Pathing Examination and selection process.",
      "Must enroll in an accredited partner school.",
      "Must comply with the scholarship program's rules and regulations.",
    ],
    documents: [
      "Accomplished scholarship application form.",
      "PSA birth certificate.",
      "Certificate of residency.",
      "Senior high school report card.",
      "Certificate of good moral character.",
      "Proof of family income or certificate of indigency.",
      "Other documents requested by the Scholarship Office.",
    ],
    benefits: [
      "₱10,000 financial assistance per semester.",
      "Assistance for tuition and miscellaneous school fees.",
      "Scholarship grants may cover two-year, four-year, or five-year programs, depending on the approved scholarship grant.",
      "Opportunity to study at accredited partner schools.",
      "Coverage of required summer and bridging classes, subject to program rules.",
    ],
  },
  {
    id: "tesda",
    link: "https://www.tesda.gov.ph/About/TESDA/1279",
    title: "TESDA & Local Government Partnerships",
    summary:
      "Joint programs like the TESDA and University of Cebu partnership offer full diplomas in fields like Hospitality and Management with free tuition and living allowances.",
    overview:
      "The Technical Education and Skills Development Authority (TESDA), together with local government units and partner training institutions, provides scholarships for Filipinos who want to develop technical and vocational skills.",
    application: [
      "1. Check available programs and slots: Look up active programs like TWSP, STEP, PESFA, or Tulong Trabaho and see which courses have open slots.",
      "2. Submit your application: Apply through the official online portal, a regional/provincial TESDA office, or an accredited training center's registration link.",
      "3. Prepare your requirements: Have copies of your PSA birth certificate, valid ID, proof of education (diploma, TOR, Form 137/138, or ALS certificate), ID photos, and any program-specific documents (such as a barangay certificate or marriage certificate) ready.",
      "4. Wait for screening and confirmation: Training centers or TESDA offices review applications and notify selected applicants by email, SMS, or call with next steps.",
    ],
    eligibility: [
      "Must be a Filipino citizen.",
      "Must meet the minimum age requirement of the chosen training program.",
      "Must meet the educational qualifications of the selected course.",
      "Must not be a current beneficiary of an incompatible government educational scholarship.",
      "Must satisfy the eligibility conditions of the selected TESDA scholarship program.",
    ],
    documents: [
      "PSA birth certificate.",
      "Certificate of registration or enrollment.",
      "Report card or transcript of records.",
      "Certificate of indigency or proof of family income, when applicable.",
      "Valid identification.",
      "Other documents required by TESDA.",
    ],
    benefits: [
      "Common Scholarship Benefits",
      "Free technical-vocational training",
      "Free National Certificate (NC) assessment",
      "Training allowance/support fund (varies by program)",
      "Starter toolkits or training materials for eligible programs (such as STEP)",
    ],
  },
  {
    id: "CP-GIFTS",
    link: "https://www.cebu.gov.ph/coming-soon/",
    title: "Cebu Provincial Government – CP-GIFTS",
    summary:
      "The Cebu Provincial Government offers the CP-GIFTS scholarship program to support deserving students in pursuing higher education.",
    overview:
      "The Cebu Provincial Government's Grant-in-Aid for Tertiary Students (CP-GIFTS) provides financial assistance to deserving students from Cebu Province who are pursuing higher education.",
    eligibility: [
      "Incoming first-year college student enrolled in a public college or university, with no failing grades.",
      "At least an 85% General Weighted Average (GWA), or equivalent, based on Senior High School first- and second-semester grades.",
      "Resident of Cebu Province for at least one year; the applicant or a parent/legal guardian must be a registered voter of Cebu Province.",
      "Combined annual household income must not exceed ₱200,000.",
      "Must not receive another scholarship or educational assistance program that provides a living allowance.",
    ],
    documents: [
      "Certified true copy of Senior High School report card (1st and 2nd semesters) showing at least an 85% GWA",
      "Certificate of Good Moral Character (signed by the principal and endorsed by the district supervisor)",
      "Barangay certification proving residency",
      "Voter's ID or COMELEC voter's certification (applicant or parent/guardian)",
      "BIR Income Tax Return (ITR) or tax exemption certificate for parents or guardians",
      "Study load or proof of enrollment / school admission confirmation",
      "Accomplished Student Information Form, Letter of Attestation, and signed Terms and Conditions form",
    ],
    benefits: [
      "₱10,000 financial assistance per semester.",
      "Helps cover tuition and other educational expenses.",
      "Available through scholarship slots allocated by the Governor, Vice Governor, and Provincial Board members.",
      "Opportunity for financially deserving students to continue their college education.",
    ],
    application: [
      "Applications are processed on a first-come, first-served basis. For the 2026 season launched by the Capitol, 5,900 total slots were opened—2,500 under the Office of the Governor, 1,500 under the Office of the Vice Governor, and 1,900 across the 19 Provincial Board members (100 slots per board member).",
      "Walk-in submission: Submit completed forms and documents to the Receiving Office at the Capitol Executive Building or coordinate with your district Provincial Board member's office.",
    ],
  },
  {
    id: "MLUWERNEIR",
    link: "https://cebuanafoundationscholarshipmanagementsystem.com/",
    title: "Cebuana Lhuillier Foundation Scholarship",
    summary:
      "The Cebuana Lhuillier Foundation offers scholarships to support deserving students in pursuing higher education.",
    overview:
      "The Cebuana Lhuillier Foundation provides financial assistance to economically disadvantaged Filipino college students enrolled in qualified public colleges and universities.",
    eligibility: [
      "Must be a Filipino citizen.",
      "The applicant or any of his or her relatives by consanguinity up to a second degree or relative by affinity up to a first degree must be a Cebuana Lhuillier client.",
      "Must have a Cebuana Lhuillier Microsavings account (where grants will be credited).",
      "An incoming or currently enrolled college student at a public university or college in any of the following programs only:",
      "Accountancy or Finance Management courses",
      "Business courses",
      "Hotel & Restaurant Management and Hospitality Management courses",
      "Engineering courses (Electrical, Civil, Mechanical, and Industrial)",
      "Architecture",
      "Psychology",
      "Information Technology (IT)",
      "Should have a total annual family income not exceeding PHP 350,000 (Submit Income Tax Return (ITR), Company Payslip or Certificate of BIR Tax Exemption or Certification of Non-Filing of Income).",
      "Must have a general weighted average (GWA) of 85% or its equivalent from the last semester or school attended.",
    ],
    documents: [
      "Latest report card or transcript of records.",
      "Certificate of good moral character.",
      "Certificate of registration or enrollment.",
      "Proof of family income, such as ITR, payslip, or BIR certification.",
      "Cebuana Lhuillier client information.",
      "Cebuana Lhuillier Microsavings account details.",
      "School grading system.",
      "Other documents required by the foundation.",
    ],
    benefits: [
      "Fixed financial stipend of up to ₱50,000.",
      "Assistance with school-related and living expenses.",
      "Monthly learning sessions and training.",
      "Leadership development programs.",
      "Education-to-Employment opportunities after graduation.",
      "Membership in the Cebuana Lhuillier Scholar Alumni Association.",
    ],
  },
];

/* ---------- Helpers ---------- */
function el(tag, { className, text, attrs } = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

const listSection = (title, lines = []) =>
  lines.length
    ? [
        el("h3", { text: title }),
        el("ul", {}, lines.map((text) => el("li", { text }))),
      ]
    : [];

//Scholarship cards
const createCard = (s) =>
  el(
    "button",
    { className: "option", attrs: { type: "button", "data-id": s.id } },
    [
      el("div", {}, [
        el("strong", { text: s.title }),
        el("span", { text: s.summary }),
      ]),
    ],
  );

const cardsEl = document.querySelector(".cards");
cardsEl.replaceChildren(...scholarships.map(createCard));

const findCard = (e) => {
  const card = e.target.closest(".option");
  return (
    card && { card, item: scholarships.find((s) => s.id === card.dataset.id) }
  );
};

//Popup
const dialog = document.getElementById("scholarship-dialog");
const panel = dialog.querySelector(".modal-panel");
const titleEl = dialog.querySelector(".modal-title");
const bodyEl = dialog.querySelector(".modal-body");
const backBtn = dialog.querySelector(".modal-back");
const closeBtn = dialog.querySelector(".modal-close");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function render(title, showBack, nodes) {
  titleEl.textContent = title;
  backBtn.hidden = !showBack;
  bodyEl.replaceChildren(...nodes);
  panel.scrollTop = 0;
}

//list of scholarships ang una una sa scholar kato ning naa sud sa browse gud
const showList = () =>
  render("Choose a scholarship", false, scholarships.map(createCard));

//the details of one scholarship, with the website link sa ubos
const showDetails = (item, showBack) =>
  render(item.title, showBack, [
    el("h3", { text: "Overview" }),
    el("p", { text: item.overview }),
    ...listSection("Applications for undergraduates", item.application2undergraduate),
    ...listSection("Application", item.application),
    ...listSection("Eligibility", item.eligibility),
    ...listSection("Documents", item.documents),
    ...listSection("Benefits", item.benefits),
    el("a", {
      className: "modal-action",
      text: "Apply Here",
      attrs: {
        href: item.link,
        target: "_blank",
        rel: "noopener noreferrer",
        style: "display: inline-block",
      },
    }),
  ]);

//pag open tapos close sad
let lastTrigger = null;
let closing = false;

//With an item: open its details. Without: open the list.
function openModal(trigger, item) {
  lastTrigger = trigger;
  closing = false;
  item ? showDetails(item, false) : showList();

  dialog.showModal();
  document.documentElement.classList.add("modal-open");
  void dialog.offsetWidth; // reflow so the open transition plays
  dialog.classList.add("is-open");
  closeBtn.focus();
}

function closeModal() {
  if (!dialog.open || closing) return;
  closing = true;
  dialog.classList.remove("is-open");

  const finish = () => {
    if (!dialog.open) return;
    dialog.close();
    document.documentElement.classList.remove("modal-open");
    closing = false;
    lastTrigger?.focus();
  };

  if (reduceMotion.matches) return finish();

  panel.addEventListener(
    "transitionend",
    (e) => e.target === panel && e.propertyName === "opacity" && finish(),
    { once: true },
  );
  setTimeout(finish, 500); // safety net
}

//Browse scholarships button: open the list popup
document.querySelectorAll("[data-open]").forEach((link) =>
  link.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(link);
  }),
);

//Card on the page: open its details directly
cardsEl.addEventListener("click", (e) => {
  const found = findCard(e);
  if (found) openModal(found.card, found.item);
});

//Card inside the popup list: show its details, with a Back button
bodyEl.addEventListener("click", (e) => {
  const found = findCard(e);
  if (found) showDetails(found.item, true);
});

backBtn.addEventListener("click", showList);
closeBtn.addEventListener("click", closeModal);

//Click on the dark backdrop closes the popup
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) closeModal();
});

//Esc uses the animated close
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModal();
});
