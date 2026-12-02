"use strict";

/*and naa sa sud sa pag click nimo sa scholarships gud*/
/*this [] is called array and naas sulod ani kay murag list ning ana cguro na?*/
/*{} kani kay naa sa sud kay and data gud mao cguro*/
const scholarships = [
  {
    id: "dost",
    title: "DOST Scholarships",
    summary:
      "Offered through the Department of Science and Technology (DOST) for priority courses in science, technology, engineering, and mathematics (RA 7687, Merit, and JLSSS RA 10612).",
    overview:
      "Offered by the Department of Science and Technology – Science Education Institute (DOST-SEI) to support talented Filipino students pursuing science and technology-related courses.",
    eligibility: [
      "Must be a natural-born Filipino citizen.",
      "Must be a graduating Grade 12 student or eligible graduate who has not yet earned college or vocational units.",
      "STEM students may apply; non-STEM students must belong to the top 5% of their graduating class.",
      "Must have good moral character and good health.",
      "Must enroll in a DOST-approved priority science and technology course.",
      "Must pass the DOST scholarship examination and selection process.",
    ],
    documents: [
      "Birth certificate.",
      "Grade 11 and Grade 12 report cards.",
      "Certificate of good moral character.",
      "Certificate of good health.",
      "Required school certification forms.",
      "Other supporting documents required by DOST.",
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
    title: "CHED Financial Assistance",
    summary:
      "The Commission on Higher Education provides Full and Half Merit scholarships, PESFA (Private Education Student Financial Assistance), Tulong Dunong, and UniFAST Tertiary Education Subsidy (TES) programs.",
    overview:
      "The Commission on Higher Education offers financial assistance to qualified Filipino college students through different programs, including Tulong Dunong, Tertiary Education Subsidy, and CHED Merit Scholarship.",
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
    title: "TESDA & Local Government Partnerships",
    summary:
      "Joint programs like the TESDA and University of Cebu partnership offer full diplomas in fields like Hospitality and Management with free tuition and living allowances.",
    overview:
      "The Technical Education and Skills Development Authority (TESDA), together with local government units and partner training institutions, provides scholarships for Filipinos who want to develop technical and vocational skills.",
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
      "Free technical-vocational training.",
      "Free competency assessment for eligible qualifications.",
      "Training Support Fund of ₱160 per eight-hour training day under applicable programs.",
      "Free training materials and other training-related support, subject to program guidelines.",
      "Opportunity to earn a National Certificate (NC) or Certificate of Competency (COC), depending on the qualification.",
      "Access to skills development and employment opportunities.",
    ],
  },
  {
    id: "CP-GIFTS",
      title: "Cebu Provincial Government – CP-GIFTS",
    summary:
      "The Cebu Provincial Government offers the CP-GIFTS scholarship program to support deserving students in pursuing higher education.",
    overview:
      "The Cebu Provincial Government's Grant-in-Aid for Tertiary Students (CP-GIFTS) provides financial assistance to deserving students from Cebu Province who are pursuing higher education.",
    eligibility: [
      "Must be a qualified resident of Cebu Province.",
      "Must be enrolled in a four-year degree program.",
      "Must attend an eligible public higher education institution, such as a State University or College (SUC), Local University or College (LUC), or other public HEI.",
      "Must maintain at least an 85% grade average.",
      "Must qualify for an available scholarship slot.",
      "Must comply with the program's screening requirements.",
    ],
    documents: [
      "PSA birth certificate.",
      "Certificate of residency.",
      "Certificate of registration or enrollment.",
      "Latest report card or transcript of records.",
      "Valid identification.",
      "Other documents requested by the Provincial Scholarship Office or endorsing official.",
    ],
    benefits: [
      "₱10,000 financial assistance per semester.",
      "Helps cover tuition and other educational expenses.",
      "Available through scholarship slots allocated by the Governor, Vice Governor, and Provincial Board members.",
      "Opportunity for financially deserving students to continue their college education.",
    ],
  },
  {
    id: "MLUWERNEIR",
    title: "Cebuana Lhuillier Foundation Scholarship",
    summary: 
      "The Cebuana Lhuillier Foundation offers scholarships to support deserving students in pursuing higher education.",
    overview: 
      "The Cebuana Lhuillier Foundation provides financial assistance to economically disadvantaged Filipino college students enrolled in qualified public colleges and universities.",
    eligibility: [
      "Must be a Filipino citizen.",
      "Must be an incoming or currently enrolled college student at a public university or college.",
      "Must be taking an eligible course, including Information Technology.",
      "Must have a general weighted average of at least 85%.",
      "Must have no failing grades.",
      "Total annual family income must not exceed ₱350,000.",
      "Applicant or a qualified relative must be a Cebuana Lhuillier client.",
      "Must have a Cebuana Lhuillier Microsavings account.",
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
      "Membership in the Cebuana Lhuillier Scholar Alumni Association."
    ],
  }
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
  el("button", { className: "option", attrs: { type: "button", "data-id": s.id } }, [
    el("div", {}, [el("strong", { text: s.title }), el("span", { text: s.summary })]),
  ]);

const cardsEl = document.querySelector(".cards");
cardsEl.replaceChildren(...scholarships.map(createCard));

const findCard = (e) => {
  const card = e.target.closest(".option");
  return card && { card, item: scholarships.find((s) => s.id === card.dataset.id) };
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
const showList = () => render("Choose a scholarship", false, scholarships.map(createCard));

//the details of one scholarship (same content as before) kani kay kaduha pero kato ng naas ubos
const showDetails = (item, showBack) =>
  render(item.title, showBack, [
    el("h3", { text: "Overview" }),
    el("p", { text: item.overview }),
    ...listSection("Eligibility", item.eligibility),
    ...listSection("Documents", item.documents),
    ...listSection("Benefits", item.benefits),
    el("button", {
      className: "modal-action",
      text: "Apply (wala pa)",
      attrs: { type: "button", disabled: "" },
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
    { once: true }
  );
  setTimeout(finish, 500); // safety net
}

//Browse scholarships button: open the list popup
document.querySelectorAll("[data-open]").forEach((link) =>
  link.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(link);
  })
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
