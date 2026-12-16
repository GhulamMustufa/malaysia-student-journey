import type { Localized } from "./content";

/* ---------------- Wizard ---------------- */

export interface WizardOption {
  id: string;
  label: Localized<string>;
  /** next question index, or result key when omitted */
  next?: number;
  result?: string;
}

export interface WizardQuestion {
  id: string;
  text: Localized<string>;
  options: WizardOption[];
}

export const wizardQuestions: WizardQuestion[] = [
  {
    id: "offer",
    text: {
      en: "Do you have an offer letter from a Malaysian institution?",
      ur: "کیا آپ کے پاس ملائیشین ادارے کا آفر لیٹر ہے؟",
      roman: "Kya aap ke paas Malaysian institution ka offer letter hai?",
    },
    options: [
      {
        id: "no-offer",
        label: { en: "Not yet", ur: "ابھی نہیں", roman: "Abhi nahi" },
        result: "choose-apply",
      },
      {
        id: "has-offer",
        label: { en: "Yes, I have it", ur: "جی ہاں، ہے", roman: "Ji haan, hai" },
        next: 1,
      },
    ],
  },
  {
    id: "emgs",
    text: {
      en: "Has your EMGS application been submitted?",
      ur: "کیا آپ کی EMGS درخواست جمع ہو چکی ہے؟",
      roman: "Kya aap ki EMGS application submit ho chuki hai?",
    },
    options: [
      {
        id: "emgs-not",
        label: { en: "Not submitted yet", ur: "ابھی جمع نہیں ہوئی", roman: "Abhi submit nahi hui" },
        result: "start-emgs",
      },
      {
        id: "emgs-progress",
        label: { en: "Submitted, still in progress", ur: "جمع ہو گئی، ابھی جاری ہے", roman: "Submit ho gayi, abhi in progress hai" },
        result: "track-emgs",
      },
      {
        id: "eval-received",
        label: { en: "I received my eVAL", ur: "مجھے eVAL مل گیا", roman: "Mujhe eVAL mil gaya" },
        next: 2,
      },
    ],
  },
  {
    id: "sev",
    text: {
      en: "Does your nationality need an SEV (Single Entry Visa) before flying?",
      ur: "کیا آپ کی قومیت کو پرواز سے پہلے SEV (Single Entry Visa) چاہیے؟",
      roman: "Kya aap ki nationality ko flight se pehle SEV (Single Entry Visa) chahiye?",
    },
    options: [
      {
        id: "sev-pending",
        label: { en: "Yes — not approved yet", ur: "جی ہاں — ابھی منظور نہیں", roman: "Ji haan — abhi approve nahi" },
        result: "apply-sev",
      },
      {
        id: "sev-done",
        label: { en: "Yes — already approved", ur: "جی ہاں — منظور ہو چکا", roman: "Ji haan — approve ho chuka" },
        next: 3,
      },
      {
        id: "sev-not-needed",
        label: { en: "No, my nationality does not need it", ur: "نہیں، میری قومیت کو نہیں چاہیے", roman: "Nahi, meri nationality ko nahi chahiye" },
        next: 3,
      },
      {
        id: "sev-unsure",
        label: { en: "I am not sure", ur: "مجھے یقین نہیں", roman: "Mujhe sure nahi" },
        result: "check-sev",
      },
    ],
  },
  {
    id: "arrived",
    text: {
      en: "Have you arrived in Malaysia?",
      ur: "کیا آپ ملائیشیا پہنچ چکے ہیں؟",
      roman: "Kya aap Malaysia pohanch chuke hain?",
    },
    options: [
      {
        id: "not-arrived",
        label: { en: "Not yet", ur: "ابھی نہیں", roman: "Abhi nahi" },
        result: "prepare-fly",
      },
      {
        id: "arrived",
        label: { en: "Yes, I am in Malaysia", ur: "جی ہاں، میں ملائیشیا میں ہوں", roman: "Ji haan, main Malaysia mein hoon" },
        next: 4,
      },
    ],
  },
  {
    id: "medical",
    text: {
      en: "Have you done your medical screening and received your Student Pass?",
      ur: "کیا آپ کی طبی جانچ ہو گئی اور Student Pass مل گیا؟",
      roman: "Kya aap ki medical screening ho gayi aur Student Pass mil gaya?",
    },
    options: [
      {
        id: "medical-pending",
        label: { en: "Medical not done yet", ur: "طبی جانچ ابھی نہیں ہوئی", roman: "Medical abhi nahi hua" },
        result: "do-medical",
      },
      {
        id: "pass-pending",
        label: { en: "Medical done, pass pending", ur: "طبی جانچ ہو گئی، پاس باقی ہے", roman: "Medical ho gaya, pass pending hai" },
        result: "wait-pass",
      },
      {
        id: "pass-done",
        label: { en: "Yes — pass endorsed, i-Kad received", ur: "جی ہاں — پاس لگ گیا، i-Kad مل گیا", roman: "Ji haan — pass endorse ho gaya, i-Kad mil gaya" },
        result: "all-done",
      },
    ],
  },
];

export interface WizardResult {
  stageId: string;
  title: Localized<string>;
  body: Localized<string>;
}

export const wizardResults: Record<string, WizardResult> = {
  "choose-apply": {
    stageId: "choose",
    title: { en: "Choose, then apply", ur: "انتخاب کریں، پھر درخواست دیں", roman: "Choose karein, phir apply karein" },
    body: {
      en: "Shortlist 2–3 approved institutions, compare total cost and intake dates, and apply about 2–3 months before intake with clear document scans.",
      ur: "2–3 منظور شدہ ادارے منتخب کریں، کل خرچ اور انٹیک تاریخوں کا موازنہ کریں، اور انٹیک سے تقریباً 2–3 ماہ پہلے صاف دستاویزات کے ساتھ درخواست دیں۔",
      roman: "2–3 approved institutions shortlist karein, total cost aur intake dates compare karein, aur intake se taqreeban 2–3 months pehle clear documents ke saath apply karein.",
    },
  },
  "start-emgs": {
    stageId: "emgs",
    title: { en: "Start EMGS through your institution", ur: "اپنے ادارے کے ذریعے EMGS شروع کریں", roman: "Apni institution ke zariye EMGS shuru karein" },
    body: {
      en: "Accept your offer, submit the required documents and Health Declaration, and ask your institution to process your application through EMGS. Do not book a flight yet.",
      ur: "اپنی آفر قبول کریں، مطلوبہ دستاویزات اور Health Declaration جمع کرائیں، اور ادارے سے کہیں کہ EMGS کے ذریعے درخواست پر کارروائی کرے۔ ابھی فلائٹ بک نہ کریں۔",
      roman: "Apni offer accept karein, required documents aur Health Declaration submit karein, aur institution se kahein ke EMGS ke zariye application process kare. Abhi flight book na karein.",
    },
  },
  "track-emgs": {
    stageId: "emgs",
    title: { en: "Track EMGS and wait for eVAL", ur: "EMGS دیکھیں اور eVAL کا انتظار کریں", roman: "EMGS track karein aur eVAL ka wait karein" },
    body: {
      en: "Follow progress on the official EMGS tracker and reply quickly if more documents are requested. A complete application charter is about 14 working days; end-to-end often takes 4–8 weeks.",
      ur: "سرکاری EMGS ٹریکر پر پیش رفت دیکھیں اور مزید دستاویزات مانگی جائیں تو جلد جواب دیں۔ مکمل درخواست کا چارٹر تقریباً 14 کاروباری دن ہے؛ مکمل عمل اکثر 4–8 ہفتے لیتا ہے۔",
      roman: "Official EMGS tracker par progress dekhein aur zyada documents mange jayein to jaldi reply karein. Complete application charter taqreeban 14 working days hai; poora process aksar 4–8 weeks leta hai.",
    },
  },
  "apply-sev": {
    stageId: "sev",
    title: { en: "Apply for SEV as VDR — Study", ur: "VDR — Study کے طور پر SEV درخواست دیں", roman: "VDR — Study ke tor par SEV apply karein" },
    body: {
      en: "On the official eVISA portal, choose Visa With Reference (VDR) with purpose: Study. Wait for approval before travelling.",
      ur: "سرکاری eVISA پورٹل پر Visa With Reference (VDR) منتخب کریں، مقصد: Study۔ سفر سے پہلے منظوری کا انتظار کریں۔",
      roman: "Official eVISA portal par Visa With Reference (VDR) select karein, purpose: Study. Travel se pehle approval ka wait karein.",
    },
  },
  "check-sev": {
    stageId: "sev",
    title: { en: "Confirm SEV with your institution first", ur: "پہلے اپنے ادارے سے SEV کی تصدیق کریں", roman: "Pehle apni institution se SEV confirm karein" },
    body: {
      en: "Pakistan is an SEV-required nationality. If you are unsure about yours, ask your institution in writing before booking any travel.",
      ur: "پاکستان SEV لازم قومیت ہے۔ اگر اپنی قومیت کے بارے میں یقین نہیں تو سفر بک کرنے سے پہلے ادارے سے تحریری طور پر پوچھیں۔",
      roman: "Pakistan SEV-required nationality hai. Agar apni nationality ke baare mein sure nahi to travel book karne se pehle institution se writing mein poochein.",
    },
  },
  "prepare-fly": {
    stageId: "fly",
    title: { en: "Prepare to fly: MDAC + documents", ur: "پرواز کی تیاری: MDAC + دستاویزات", roman: "Flight ki tayyari: MDAC + documents" },
    body: {
      en: "Submit the free MDAC within 3 days before arrival. Carry passport, eVAL, offer letter and SEV approval in hand luggage, and tell your institution your arrival date.",
      ur: "مفت MDAC آمد سے 3 دن کے اندر جمع کرائیں۔ پاسپورٹ، eVAL، آفر لیٹر اور SEV منظوری ہینڈ لگیج میں رکھیں اور ادارے کو آمد کی تاریخ بتائیں۔",
      roman: "Free MDAC arrival se 3 din ke andar submit karein. Passport, eVAL, offer letter aur SEV approval hand luggage mein rakhein aur institution ko arrival date batayein.",
    },
  },
  "do-medical": {
    stageId: "pass",
    title: { en: "Medical screening this week", ur: "اسی ہفتے طبی جانچ کرائیں", roman: "Isi week medical screening karayein" },
    body: {
      en: "Report to your institution now and book screening at an EMGS panel clinic. Follow your institution's exact deadline — do not count days yourself.",
      ur: "ابھی اپنے ادارے کو رپورٹ کریں اور EMGS پینل کلینک میں جانچ بک کریں۔ ادارے کی درست آخری تاریخ پر عمل کریں — خود دن نہ گنیں۔",
      roman: "Abhi apni institution ko report karein aur EMGS panel clinic mein screening book karein. Institution ki exact deadline follow karein — khud din na ginein.",
    },
  },
  "wait-pass": {
    stageId: "pass",
    title: { en: "Submit passport for endorsement", ur: "تصدیق کے لیے پاسپورٹ جمع کرائیں", roman: "Endorsement ke liye passport submit karein" },
    body: {
      en: "After a passed medical, your institution submits your passport for Student Pass endorsement. Keep your acknowledgement safe and collect your i-Kad when ready.",
      ur: "طبی جانچ کامیاب ہونے کے بعد ادارہ آپ کا پاسپورٹ Student Pass کی تصدیق کے لیے جمع کراتا ہے۔ رسید محفوظ رکھیں اور تیار ہونے پر i-Kad حاصل کریں۔",
      roman: "Medical pass hone ke baad institution aap ka passport Student Pass endorsement ke liye submit karti hai. Acknowledgement safe rakhein aur ready hone par i-Kad collect karein.",
    },
  },
  "all-done": {
    stageId: "pass",
    title: { en: "Journey complete — stay compliant", ur: "سفر مکمل — اصولوں پر عمل رکھیں", roman: "Safar complete — rules follow rakhein" },
    body: {
      en: "Keep insurance valid, watch your pass expiry, and start renewal early — up to 3 months before expiry. Ask your international office before changing programme, institution or deferring.",
      ur: "انشورنس برقرار رکھیں، پاس کی میعاد دیکھیں اور تجدید جلد شروع کریں — میعاد ختم ہونے سے 3 ماہ پہلے تک۔ پروگرام یا ادارہ بدلنے یا مؤخر کرنے سے پہلے انٹرنیشنل آفس سے پوچھیں۔",
      roman: "Insurance valid rakhein, pass expiry dekhein aur renewal jaldi shuru karein — expiry se 3 months pehle tak. Programme ya institution change ya defer karne se pehle international office se poochein.",
    },
  },
};

/* ---------------- Checklist ---------------- */

export interface ChecklistItem {
  id: string;
  group: Localized<string>;
  label: Localized<string>;
  hint: Localized<string>;
}

export const checklist: ChecklistItem[] = [
  {
    id: "passport",
    group: { en: "Identity", ur: "شناخت", roman: "Identity" },
    label: { en: "Passport bio page (clear scan)", ur: "پاسپورٹ بائیو پیج (صاف اسکین)", roman: "Passport bio page (clear scan)" },
    hint: {
      en: "EMGS commonly expects about 18 months validity.",
      ur: "EMGS عموماً تقریباً 18 ماہ کی میعاد چاہتا ہے۔",
      roman: "EMGS aam tor par taqreeban 18 months validity chahta hai.",
    },
  },
  {
    id: "photo",
    group: { en: "Identity", ur: "شناخت", roman: "Identity" },
    label: { en: "Photo meeting EMGS specifications", ur: "EMGS معیار کے مطابق تصویر", roman: "EMGS specifications ke mutabiq photo" },
    hint: {
      en: "White background and size rules — check official guidelines.",
      ur: "سفید پس منظر اور سائز کے اصول — سرکاری رہنما اصول دیکھیں۔",
      roman: "White background aur size rules — official guidelines check karein.",
    },
  },
  {
    id: "certificates",
    group: { en: "Academic", ur: "تعلیمی", roman: "Academic" },
    label: { en: "Academic certificates", ur: "تعلیمی اسناد", roman: "Academic certificates" },
    hint: {
      en: "Attestation is not always required — ask your institution.",
      ur: "تصدیق ہمیشہ لازم نہیں — اپنے ادارے سے پوچھیں۔",
      roman: "Attestation hamesha zaroori nahi — apni institution se poochein.",
    },
  },
  {
    id: "transcripts",
    group: { en: "Academic", ur: "تعلیمی", roman: "Academic" },
    label: { en: "Transcripts / mark sheets", ur: "ٹرانسکرپٹس / مارک شیٹس", roman: "Transcripts / mark sheets" },
    hint: {
      en: "Include CGPA where shown on your documents.",
      ur: "جہاں دستاویزات میں CGPA درج ہو، شامل کریں۔",
      roman: "Jahan documents mein CGPA ho, shamil karein.",
    },
  },
  {
    id: "english",
    group: { en: "Academic", ur: "تعلیمی", roman: "Academic" },
    label: { en: "English proof (MOI / IELTS / PTE if asked)", ur: "انگریزی ثبوت (MOI / IELTS / PTE اگر مانگا جائے)", roman: "English proof (MOI / IELTS / PTE agar manga jaye)" },
    hint: {
      en: "Requirements differ by institution and level.",
      ur: "شرائط ادارے اور درجے کے مطابق مختلف ہیں۔",
      roman: "Requirements institution aur level ke mutabiq mukhtalif hain.",
    },
  },
  {
    id: "offer-letter",
    group: { en: "Admission", ur: "داخلہ", roman: "Admission" },
    label: { en: "Offer letter", ur: "آفر لیٹر", roman: "Offer letter" },
    hint: {
      en: "Name, programme and intake must be correct.",
      ur: "نام، پروگرام اور انٹیک درست ہونے چاہئیں۔",
      roman: "Naam, programme aur intake sahi hone chahiyein.",
    },
  },
  {
    id: "health-declaration",
    group: { en: "EMGS", ur: "EMGS", roman: "EMGS" },
    label: { en: "Health Declaration form", ur: "Health Declaration فارم", roman: "Health Declaration form" },
    hint: {
      en: "Part of the EMGS submission through your institution.",
      ur: "ادارے کے ذریعے EMGS جمع کرانے کا حصہ ہے۔",
      roman: "Institution ke zariye EMGS submission ka hissa hai.",
    },
  },
  {
    id: "insurance",
    group: { en: "EMGS", ur: "EMGS", roman: "EMGS" },
    label: { en: "Medical / health insurance", ur: "طبی / صحت انشورنس", roman: "Medical / health insurance" },
    hint: {
      en: "Compulsory — keep it valid for the whole pass period.",
      ur: "لازمی ہے — پورے پاس عرصے کے لیے برقرار رکھیں۔",
      roman: "Compulsory hai — poore pass period ke liye valid rakhein.",
    },
  },
  {
    id: "eval-print",
    group: { en: "Travel", ur: "سفر", roman: "Travel" },
    label: { en: "Printed eVAL", ur: "پرنٹ شدہ eVAL", roman: "Printed eVAL" },
    hint: {
      en: "Carry in hand luggage with your passport.",
      ur: "پاسپورٹ کے ساتھ ہینڈ لگیج میں رکھیں۔",
      roman: "Passport ke saath hand luggage mein rakhein.",
    },
  },
  {
    id: "sev-approval",
    group: { en: "Travel", ur: "سفر", roman: "Travel" },
    label: { en: "SEV approval (if your nationality needs it)", ur: "SEV منظوری (اگر آپ کی قومیت کے لیے لازم ہو)", roman: "SEV approval (agar aap ki nationality ke liye zaroori ho)" },
    hint: {
      en: "Apply as VDR, purpose: Study, on the official eVISA portal.",
      ur: "سرکاری eVISA پورٹل پر VDR، مقصد: Study درخواست دیں۔",
      roman: "Official eVISA portal par VDR, purpose: Study apply karein.",
    },
  },
  {
    id: "mdac",
    group: { en: "Travel", ur: "سفر", roman: "Travel" },
    label: { en: "MDAC submitted (within 3 days before arrival)", ur: "MDAC جمع کرایا (آمد سے 3 دن کے اندر)", roman: "MDAC submit kiya (arrival se 3 din ke andar)" },
    hint: {
      en: "Free on the official portal only.",
      ur: "صرف سرکاری پورٹل پر مفت ہے۔",
      roman: "Sirf official portal par free hai.",
    },
  },
  {
    id: "funds",
    group: { en: "Travel", ur: "سفر", roman: "Travel" },
    label: { en: "Fee receipts and funds proof", ur: "فیس رسیدیں اور فنڈز ثبوت", roman: "Fee receipts aur funds proof" },
    hint: {
      en: "Pay only against official invoices; keep every receipt.",
      ur: "صرف سرکاری انوائس پر ادائیگی کریں؛ ہر رسید رکھیں۔",
      roman: "Sirf official invoices par payment karein; har receipt rakhein.",
    },
  },
];

/* ---------------- Timeline ---------------- */

export interface TimelineStep {
  id: string;
  offsetDays: number;
  label: Localized<string>;
  detail: Localized<string>;
}

export const timelineSteps: TimelineStep[] = [
  {
    id: "start-applying",
    offsetDays: -90,
    label: { en: "Start applying", ur: "درخواست شروع کریں", roman: "Apply shuru karein" },
    detail: {
      en: "About 3 months before intake: shortlist institutions and prepare documents.",
      ur: "انٹیک سے تقریباً 3 ماہ پہلے: ادارے منتخب کریں اور دستاویزات تیار کریں۔",
      roman: "Intake se taqreeban 3 months pehle: institutions shortlist karein aur documents tayyar karein.",
    },
  },
  {
    id: "offer-emgs",
    offsetDays: -60,
    label: { en: "Offer + EMGS submission", ur: "آفر + EMGS جمع", roman: "Offer + EMGS submission" },
    detail: {
      en: "Aim to have your offer accepted and EMGS submitted about 8 weeks before intake.",
      ur: "کوشش کریں کہ انٹیک سے تقریباً 8 ہفتے پہلے آفر قبول اور EMGS جمع ہو جائے۔",
      roman: "Koshish karein ke intake se taqreeban 8 weeks pehle offer accept aur EMGS submit ho jaye.",
    },
  },
  {
    id: "eval-sev",
    offsetDays: -21,
    label: { en: "eVAL, then SEV if required", ur: "eVAL، پھر SEV اگر لازم ہو", roman: "eVAL, phir SEV agar zaroori ho" },
    detail: {
      en: "End-to-end processing often takes 4–8 weeks. Never fly before eVAL and SEV approval.",
      ur: "مکمل پروسیسنگ اکثر 4–8 ہفتے لیتی ہے۔ eVAL اور SEV منظوری سے پہلے کبھی پرواز نہ کریں۔",
      roman: "Poori processing aksar 4–8 weeks leti hai. eVAL aur SEV approval se pehle kabhi fly na karein.",
    },
  },
  {
    id: "mdac-window",
    offsetDays: -3,
    label: { en: "MDAC window opens", ur: "MDAC وقت شروع", roman: "MDAC window shuru" },
    detail: {
      en: "Submit the free MDAC within 3 days before arrival.",
      ur: "مفت MDAC آمد سے 3 دن کے اندر جمع کرائیں۔",
      roman: "Free MDAC arrival se 3 din ke andar submit karein.",
    },
  },
  {
    id: "arrive",
    offsetDays: 0,
    label: { en: "Intake / arrival period", ur: "انٹیک / آمد کا وقت", roman: "Intake / arrival period" },
    detail: {
      en: "Arrive close to your course start; institutions commonly advise not more than about 2 weeks early.",
      ur: "کورس شروع ہونے کے قریب پہنچیں؛ ادارے عموماً تقریباً 2 ہفتے سے زیادہ پہلے نہ آنے کا مشورہ دیتے ہیں۔",
      roman: "Course start ke qareeb pohanchein; institutions aam tor par taqreeban 2 weeks se zyada pehle na aane ka mashwara deti hain.",
    },
  },
  {
    id: "medical-week",
    offsetDays: 7,
    label: { en: "Medical + pass endorsement", ur: "طبی جانچ + پاس تصدیق", roman: "Medical + pass endorsement" },
    detail: {
      en: "Medical screening in your first week, then passport submission for Student Pass endorsement.",
      ur: "پہلے ہفتے طبی جانچ، پھر Student Pass تصدیق کے لیے پاسپورٹ جمع۔",
      roman: "Pehle week medical screening, phir Student Pass endorsement ke liye passport submit.",
    },
  },
];

/* ---------------- Quiz ---------------- */

export interface QuizQuestion {
  id: string;
  question: Localized<string>;
  options: Localized<string[]>;
  answer: number;
  explanation: Localized<string>;
}

export const quiz: QuizQuestion[] = [
  {
    id: "eval-vs-pass",
    question: {
      en: "Is the eVAL your Student Pass?",
      ur: "کیا eVAL آپ کا Student Pass ہے؟",
      roman: "Kya eVAL aap ka Student Pass hai?",
    },
    options: {
      en: ["Yes, it is the pass", "No — the pass is endorsed after arrival and medical", "Yes, after printing it"],
      ur: ["جی ہاں، یہی پاس ہے", "نہیں — پاس آمد اور طبی جانچ کے بعد لگتا ہے", "جی ہاں، پرنٹ کرنے کے بعد"],
      roman: ["Ji haan, yehi pass hai", "Nahi — pass arrival aur medical ke baad endorse hota hai", "Ji haan, print karne ke baad"],
    },
    answer: 1,
    explanation: {
      en: "eVAL is the approval letter. The Student Pass sticker/endorsement comes after arrival and medical screening.",
      ur: "eVAL منظوری لیٹر ہے۔ Student Pass آمد اور طبی جانچ کے بعد لگتا ہے۔",
      roman: "eVAL approval letter hai. Student Pass arrival aur medical screening ke baad endorse hota hai.",
    },
  },
  {
    id: "mdac-when",
    question: {
      en: "When do you submit MDAC, and what does it cost?",
      ur: "MDAC کب جمع کراتے ہیں اور اس کی قیمت کیا ہے؟",
      roman: "MDAC kab submit karte hain aur is ki cost kya hai?",
    },
    options: {
      en: ["Any time; about RM50", "Within 3 days before arrival; free", "After landing; free"],
      ur: ["کسی بھی وقت؛ تقریباً RM50", "آمد سے 3 دن کے اندر؛ مفت", "اترنے کے بعد؛ مفت"],
      roman: ["Kisi bhi waqt; taqreeban RM50", "Arrival se 3 din ke andar; free", "Landing ke baad; free"],
    },
    answer: 1,
    explanation: {
      en: "MDAC is free on the official portal and is submitted within 3 days before arrival. Paying a look-alike site is a scam risk.",
      ur: "MDAC سرکاری پورٹل پر مفت ہے اور آمد سے 3 دن کے اندر جمع ہوتا ہے۔ ملتی جلتی ویب سائٹ کو ادائیگی دھوکے کا خطرہ ہے۔",
      roman: "MDAC official portal par free hai aur arrival se 3 din ke andar submit hota hai. Milti-julti site ko payment scam ka risk hai.",
    },
  },
  {
    id: "pakistan-sev",
    question: {
      en: "A Pakistani student gets eVAL. What next?",
      ur: "پاکستانی طالب علم کو eVAL مل گیا۔ آگے کیا؟",
      roman: "Pakistani student ko eVAL mil gaya. Aage kya?",
    },
    options: {
      en: ["Fly immediately", "Apply SEV as VDR, purpose: Study", "Apply for a tourist visa"],
      ur: ["فوراً پرواز کریں", "VDR، مقصد: Study کے طور پر SEV درخواست دیں", "سیاحتی ویزا درخواست دیں"],
      roman: ["Foran fly karein", "VDR, purpose: Study ke tor par SEV apply karein", "Tourist visa apply karein"],
    },
    answer: 1,
    explanation: {
      en: "Pakistan is an SEV-required nationality. After eVAL, apply on official eVISA as Visa With Reference (VDR), purpose: Study.",
      ur: "پاکستان SEV لازم قومیت ہے۔ eVAL کے بعد سرکاری eVISA پر Visa With Reference (VDR)، مقصد: Study درخواست دیں۔",
      roman: "Pakistan SEV-required nationality hai. eVAL ke baad official eVISA par Visa With Reference (VDR), purpose: Study apply karein.",
    },
  },
  {
    id: "apply-early",
    question: {
      en: "How early should you start applying?",
      ur: "درخواست کتنی جلدی شروع کرنی چاہیے؟",
      roman: "Apply kitni jaldi shuru karna chahiye?",
    },
    options: {
      en: ["About 2–3 months before intake", "One week before intake", "After intake starts"],
      ur: ["انٹیک سے تقریباً 2–3 ماہ پہلے", "انٹیک سے ایک ہفتہ پہلے", "انٹیک شروع ہونے کے بعد"],
      roman: ["Intake se taqreeban 2–3 months pehle", "Intake se ek week pehle", "Intake start hone ke baad"],
    },
    answer: 0,
    explanation: {
      en: "End-to-end processing often takes 4–8 weeks, so starting 2–3 months before intake protects your timeline.",
      ur: "مکمل پروسیسنگ اکثر 4–8 ہفتے لیتی ہے، اس لیے انٹیک سے 2–3 ماہ پہلے شروع کرنا آپ کے وقت کی حفاظت کرتا ہے۔",
      roman: "Poori processing aksar 4–8 weeks leti hai, is liye intake se 2–3 months pehle shuru karna aap ki timeline protect karta hai.",
    },
  },
  {
    id: "medical-when",
    question: {
      en: "When is medical screening done?",
      ur: "طبی جانچ کب ہوتی ہے؟",
      roman: "Medical screening kab hoti hai?",
    },
    options: {
      en: ["Before applying", "In your first week after arrival, at an EMGS panel clinic", "Only at renewal"],
      ur: ["درخواست سے پہلے", "آمد کے بعد پہلے ہفتے، EMGS پینل کلینک میں", "صرف تجدید پر"],
      roman: ["Apply se pehle", "Arrival ke baad pehle week, EMGS panel clinic mein", "Sirf renewal par"],
    },
    answer: 1,
    explanation: {
      en: "Book immediately on arrival and follow your institution's exact deadline. Exact tests are set by the clinic/EMGS.",
      ur: "آمد پر فوراً بک کریں اور ادارے کی درست آخری تاریخ پر عمل کریں۔ درست ٹیسٹ کلینک/EMGS مقرر کرتا ہے۔",
      roman: "Arrival par foran book karein aur institution ki exact deadline follow karein. Exact tests clinic/EMGS set karta hai.",
    },
  },
  {
    id: "part-time",
    question: {
      en: "Can you start part-time work as soon as you arrive?",
      ur: "کیا پہنچتے ہی جز وقتی کام شروع کر سکتے ہیں؟",
      roman: "Kya pohanchtay hi part-time work shuru kar sakte hain?",
    },
    options: {
      en: ["Yes, up to 20 hours/week", "No — prior Immigration approval through your institution is required", "Yes, if the employer agrees"],
      ur: ["جی ہاں، ہفتے میں 20 گھنٹے تک", "نہیں — ادارے کے ذریعے پہلے امیگریشن منظوری لازم ہے", "جی ہاں، اگر آجر مان جائے"],
      roman: ["Ji haan, week mein 20 hours tak", "Nahi — institution ke zariye pehle Immigration approval zaroori hai", "Ji haan, agar employer maan jaye"],
    },
    answer: 1,
    explanation: {
      en: "Maximum 20 hours/week in permitted sectors, with prior Immigration approval through your institution. Official pages differ on term-time — get written approval stating your exact conditions first.",
      ur: "اجازت یافتہ شعبوں میں ہفتے میں زیادہ سے زیادہ 20 گھنٹے، ادارے کے ذریعے پہلے امیگریشن منظوری کے ساتھ۔ سرکاری صفحات میں مدت کے بارے میں فرق ہے — پہلے اپنی درست شرائط کی تحریری منظوری لیں۔",
      roman: "Permitted sectors mein week mein maximum 20 hours, institution ke zariye pehle Immigration approval ke saath. Official pages mein term-time par farq hai — pehle apni exact conditions ki written approval lein.",
    },
  },
  {
    id: "ikad",
    question: {
      en: "What is the i-Kad?",
      ur: "i-Kad کیا ہے؟",
      roman: "i-Kad kya hai?",
    },
    options: {
      en: ["A passport replacement", "A student ID issued after pass endorsement", "A work permit"],
      ur: ["پاسپورٹ کا متبادل", "پاس تصدیق کے بعد جاری طالب علم شناختی کارڈ", "ورک پرمٹ"],
      roman: ["Passport ka replacement", "Pass endorsement ke baad issue hone wala student ID", "Work permit"],
    },
    answer: 1,
    explanation: {
      en: "The i-Kad is issued after Student Pass endorsement. It is a student ID in Peninsular Malaysia, not a passport replacement.",
      ur: "i-Kad Student Pass تصدیق کے بعد جاری ہوتا ہے۔ یہ جزیرہ نما ملائیشیا میں طالب علم شناختی کارڈ ہے، پاسپورٹ کا متبادل نہیں۔",
      roman: "i-Kad Student Pass endorsement ke baad issue hota hai. Yeh Peninsular Malaysia mein student ID hai, passport ka replacement nahi.",
    },
  },
  {
    id: "official-domain",
    question: {
      en: "How do you recognise a real Malaysian government site?",
      ur: "اصل ملائیشین سرکاری ویب سائٹ کیسے پہچانیں؟",
      roman: "Asal Malaysian government site kaise pehchanein?",
    },
    options: {
      en: ["It asks for card payment quickly", "The domain ends in .gov.my", "It promises guaranteed approval"],
      ur: ["وہ جلدی کارڈ ادائیگی مانگتی ہے", "ڈومین .gov.my پر ختم ہوتا ہے", "وہ یقینی منظوری کا وعدہ کرتی ہے"],
      roman: ["Woh jaldi card payment mangti hai", "Domain .gov.my par khatam hota hai", "Woh guaranteed approval ka promise karti hai"],
    },
    answer: 1,
    explanation: {
      en: "Official domains end in .gov.my. Guaranteed-approval promises and fake MDAC/eVISA sites are scam warnings.",
      ur: "سرکاری ڈومین .gov.my پر ختم ہوتے ہیں۔ یقینی منظوری کے وعدے اور جعلی MDAC/eVISA ویب سائٹس دھوکے کی نشانی ہیں۔",
      roman: "Official domains .gov.my par khatam hote hain. Guaranteed approval ke promises aur fake MDAC/eVISA sites scam ki nishani hain.",
    },
  },
];

/* ---------------- Good to know + FAQ ---------------- */

export interface InfoCard {
  id: string;
  title: Localized<string>;
  body: Localized<string>;
  linkId?: string;
}

export const infoCards: InfoCard[] = [
  {
    id: "work",
    title: { en: "Part-time work: approval first", ur: "جز وقتی کام: پہلے منظوری", roman: "Part-time work: pehle approval" },
    body: {
      en: "Maximum 20 hours/week in permitted sectors only, with prior Immigration approval through your institution. Official pages currently differ on term-time work — get written approval stating your exact conditions before starting any job. Earnings stories are anecdotal, never guaranteed.",
      ur: "صرف اجازت یافتہ شعبوں میں ہفتے میں زیادہ سے زیادہ 20 گھنٹے، ادارے کے ذریعے پہلے امیگریشن منظوری کے ساتھ۔ سرکاری صفحات میں اس وقت مدت کے کام پر فرق ہے — کوئی کام شروع کرنے سے پہلے اپنی درست شرائط کی تحریری منظوری لیں۔ کمائی کی کہانیاں ذاتی تجربے ہیں، یقینی نہیں۔",
      roman: "Sirf permitted sectors mein week mein maximum 20 hours, institution ke zariye pehle Immigration approval ke saath. Official pages mein is waqt term-time work par farq hai — koi job shuru karne se pehle apni exact conditions ki written approval lein. Earnings ki kahaniyan anecdotal hain, guaranteed nahi.",
    },
    linkId: "student-pass",
  },
  {
    id: "scholarship",
    title: { en: "MIS scholarship: postgraduate only", ur: "MIS اسکالرشپ: صرف پوسٹ گریجویٹ", roman: "MIS scholarship: sirf postgraduate" },
    body: {
      en: "Malaysia International Scholarship is for full-time Master's/PhD study, generally CGPA 3.00 or above with age limits. As checked on 16 Dec 2026, the 2026/2027 round was closed and no next round was announced — always confirm dates on the official site.",
      ur: "Malaysia International Scholarship فل ٹائم ماسٹرز/پی ایچ ڈی کے لیے ہے، عموماً CGPA 3.00 یا زیادہ اور عمر کی حد کے ساتھ۔ 16 دسمبر 2026 کی جانچ کے مطابق 2026/2027 راؤنڈ بند تھا اور اگلا راؤنڈ اعلان نہیں ہوا تھا — تاریخیں ہمیشہ سرکاری ویب سائٹ پر دیکھیں۔",
      roman: "Malaysia International Scholarship full-time Master's/PhD ke liye hai, aam tor par CGPA 3.00 ya zyada aur age limits ke saath. 16 Dec 2026 ki check ke mutabiq 2026/2027 round closed tha aur next round announce nahi hua tha — dates hamesha official site par confirm karein.",
    },
    linkId: "mis",
  },
  {
    id: "scam",
    title: { en: "Scam safety", ur: "دھوکے سے حفاظت", roman: "Scam safety" },
    body: {
      en: "Official sites end in .gov.my and MDAC is free. Pay EMGS and your institution directly against invoices. Anyone promising guaranteed visa approval is a warning sign.",
      ur: "سرکاری ویب سائٹس .gov.my پر ختم ہوتی ہیں اور MDAC مفت ہے۔ EMGS اور ادارے کو براہ راست انوائس پر ادائیگی کریں۔ یقینی ویزا منظوری کا وعدہ کرنے والا خطرے کی نشانی ہے۔",
      roman: "Official sites .gov.my par khatam hoti hain aur MDAC free hai. EMGS aur institution ko directly invoices par payment karein. Guaranteed visa approval ka promise karne wala warning sign hai.",
    },
  },
  {
    id: "arrival",
    title: { en: "Arrival week", ur: "آمد کا ہفتہ", roman: "Arrival week" },
    body: {
      en: "Report to your institution, do medical screening in week one, and keep documents with you. Where available, the KLIA International Student Arrival Centre can help on landing.",
      ur: "اپنے ادارے کو رپورٹ کریں، پہلے ہفتے طبی جانچ کرائیں اور دستاویزات ساتھ رکھیں۔ جہاں دستیاب ہو، KLIA International Student Arrival Centre اترنے پر مدد کر سکتا ہے۔",
      roman: "Apni institution ko report karein, pehle week medical screening karayein aur documents saath rakhein. Jahan available ho, KLIA International Student Arrival Centre landing par help kar sakta hai.",
    },
    linkId: "mdac",
  },
  {
    id: "renewal",
    title: { en: "Renewal and changes", ur: "تجدید اور تبدیلیاں", roman: "Renewal aur changes" },
    body: {
      en: "Start renewal up to 3 months before expiry; CGPA and attendance matter, and insurance must cover the pass period. Ask your international office before changing programme or institution, deferring, or travelling near expiry — overstaying is serious.",
      ur: "تجدید میعاد ختم ہونے سے 3 ماہ پہلے تک شروع کریں؛ CGPA اور حاضری اہم ہیں اور انشورنس پاس عرصے کو شامل کرے۔ پروگرام یا ادارہ بدلنے، مؤخر کرنے یا میعاد کے قریب سفر سے پہلے انٹرنیشنل آفس سے پوچھیں — زیادہ قیام سنگین ہے۔",
      roman: "Renewal expiry se 3 months pehle tak shuru karein; CGPA aur attendance matter karte hain aur insurance pass period cover kare. Programme ya institution change, defer, ya expiry ke qareeb travel se pehle international office se poochein — overstay serious hai.",
    },
    linkId: "student-pass",
  },
  {
    id: "life",
    title: { en: "Bank, housing, daily life", ur: "بینک، رہائش، روزمرہ زندگی", roman: "Bank, housing, daily life" },
    body: {
      en: "Bank requirements vary by bank and branch — many students need Student Pass/i-Kad and proof of address, so confirm first. For housing, never pay a deposit before verifying the place and the person. Malaysia uses Type G plugs (230–240V).",
      ur: "بینک شرائط بینک اور برانچ کے مطابق مختلف ہیں — بہت سے طلبہ کو Student Pass/i-Kad اور پتے کا ثبوت چاہیے، اس لیے پہلے تصدیق کریں۔ رہائش کے لیے جگہ اور شخص کی تصدیق سے پہلے ڈپازٹ کبھی نہ دیں۔ ملائیشیا میں Type G پلگ (230–240V) استعمال ہوتے ہیں۔",
      roman: "Bank requirements bank aur branch ke mutabiq mukhtalif hain — bohat se students ko Student Pass/i-Kad aur proof of address chahiye, is liye pehle confirm karein. Housing ke liye jagah aur shakhs verify karne se pehle deposit kabhi na dein. Malaysia mein Type G plugs (230–240V) use hote hain.",
    },
  },
];

export interface LifeCard {
  id: string;
  title: Localized<string>;
  summary: Localized<string>;
  points: Localized<string[]>;
}

export const lifeCards: LifeCard[] = [
  {
    id: "pakistan-departure",
    title: {
      en: "Leaving Pakistan: FIA check",
      ur: "پاکستان سے روانگی: FIA جانچ",
      roman: "Pakistan se departure: FIA check",
    },
    summary: {
      en: "Clearance happens at the airport — nobody can sell you a guarantee.",
      ur: "کلیئرنس ایئرپورٹ پر ہوتی ہے — کوئی آپ کو ضمانت نہیں بیچ سکتا۔",
      roman: "Clearance airport par hoti hai — koi aap ko guarantee nahi bech sakta.",
    },
    points: {
      en: [
        "Keep passport, SEV/eVAL, offer letter, accommodation details and funds proof in hand luggage.",
        "FIA pre-departure facilitation desks give guidance only; final immigration clearance is at departure.",
        "Never pay anyone promising advance FIA clearance. Verify contacts on fia.gov.pk; FIA lists helpline 1991.",
        "Answer questions honestly about your university, course, address in Malaysia and who is funding you.",
      ],
      ur: [
        "پاسپورٹ، SEV/eVAL، آفر لیٹر، رہائش کی تفصیل اور فنڈز کا ثبوت ہینڈ بیگیج میں رکھیں۔",
        "FIA پری ڈیپارچر سہولت ڈیسک صرف رہنمائی دیتے ہیں؛ حتمی امیگریشن کلیئرنس روانگی پر ہوتی ہے۔",
        "پیشگی FIA کلیئرنس کا وعدہ کرنے والے کو کبھی ادائیگی نہ کریں۔ رابطے fia.gov.pk پر تصدیق کریں؛ FIA ہیلپ لائن 1991 درج کرتی ہے۔",
        "یونیورسٹی، کورس، ملائیشیا کے پتے اور فنڈ دینے والے کے بارے میں سچائی سے جواب دیں۔",
      ],
      roman: [
        "Passport, SEV/eVAL, offer letter, accommodation details aur funds proof hand luggage mein rakhein.",
        "FIA pre-departure facilitation desks sirf guidance dete hain; final immigration clearance departure par hoti hai.",
        "Advance FIA clearance ka promise karne wale ko kabhi payment na karein. Contacts fia.gov.pk par verify karein; FIA helpline 1991 list karti hai.",
        "University, course, Malaysia ke address aur funding karne wale ke baare mein honestly jawab dein.",
      ],
    },
  },
  {
    id: "cv-experience",
    title: {
      en: "CV and experience letters",
      ur: "CV اور تجربہ خطوط",
      roman: "CV aur experience letters",
    },
    summary: {
      en: "Only if your institution asks — not a standard visa document.",
      ur: "صرف اگر ادارہ مانگے — یہ معمول کا ویزا دستاویز نہیں۔",
      roman: "Sirf agar institution maange — yeh standard visa document nahi.",
    },
    points: {
      en: [
        "Keep an updated CV ready for postgraduate or professional programmes.",
        "Experience letters should be on employer letterhead with dates, role and a contact who can verify them.",
        "Never create or alter a letter. A fake document can end your application and future chances.",
      ],
      ur: [
        "پوسٹ گریجویٹ یا پیشہ ورانہ پروگراموں کے لیے تازہ CV تیار رکھیں۔",
        "تجربہ خط آجر کے لیٹر ہیڈ پر تاریخوں، عہدے اور تصدیق کرنے والے رابطے کے ساتھ ہو۔",
        "خط کبھی خود نہ بنائیں اور نہ بدلیں۔ جعلی دستاویز درخواست اور مستقبل کے مواقع ختم کر سکتی ہے۔",
      ],
      roman: [
        "Postgraduate ya professional programmes ke liye updated CV ready rakhein.",
        "Experience letter employer letterhead par dates, role aur verify karne wale contact ke saath ho.",
        "Letter kabhi khud na banayein aur na change karein. Fake document application aur future chances khatam kar sakta hai.",
      ],
    },
  },
  {
    id: "housing",
    title: {
      en: "Finding a room safely",
      ur: "محفوظ طریقے سے کمرہ تلاش کریں",
      roman: "Safe tareeqay se room dhoondein",
    },
    summary: {
      en: "Start with iBilik, PropertyGuru and Mudah.my — verify before deposit.",
      ur: "iBilik، PropertyGuru اور Mudah.my سے شروع کریں — ڈپازٹ سے پہلے تصدیق کریں۔",
      roman: "iBilik, PropertyGuru aur Mudah.my se shuru karein — deposit se pehle verify karein.",
    },
    points: {
      en: [
        "Prefer university or verified student housing for your first weeks if you cannot inspect in person.",
        "Visit or take a live video tour; verify the owner/agent, exact address and who else lives there.",
        "Get rent, deposit, utilities, internet, notice period and refund rules in a written agreement and receipt.",
        "Check travel time to campus at class hours, not only distance on a map. Never rush a deposit because of pressure.",
      ],
      ur: [
        "اگر خود معائنہ نہ کر سکیں تو پہلے ہفتوں کے لیے یونیورسٹی یا تصدیق شدہ طلبہ رہائش کو ترجیح دیں۔",
        "خود جائیں یا لائیو ویڈیو ٹور لیں؛ مالک/ایجنٹ، درست پتہ اور ساتھ رہنے والوں کی تصدیق کریں۔",
        "کرایہ، ڈپازٹ، یوٹیلیٹیز، انٹرنیٹ، نوٹس مدت اور واپسی اصول تحریری معاہدے اور رسید میں لیں۔",
        "صرف نقشے کا فاصلہ نہیں، کلاس اوقات میں کیمپس کا سفر وقت دیکھیں۔ دباؤ میں ڈپازٹ جلدی نہ دیں۔",
      ],
      roman: [
        "Agar khud inspect na kar sakein to pehle weeks ke liye university ya verified student housing ko preference dein.",
        "Visit karein ya live video tour lein; owner/agent, exact address aur saath rehne walon ko verify karein.",
        "Rent, deposit, utilities, internet, notice period aur refund rules written agreement aur receipt mein lein.",
        "Sirf map distance nahi, class hours mein campus travel time check karein. Pressure mein deposit jaldi na dein.",
      ],
    },
  },
  {
    id: "apps",
    title: {
      en: "Essential apps",
      ur: "ضروری ایپس",
      roman: "Essential apps",
    },
    summary: {
      en: "A small starter set is enough for the first month.",
      ur: "پہلے مہینے کے لیے مختصر بنیادی سیٹ کافی ہے۔",
      roman: "Pehle month ke liye chhota starter set kaafi hai.",
    },
    points: {
      en: [
        "Grab for rides and food; Touch ’n Go eWallet for many local payments and transport top-ups.",
        "Rapid KL, Moovit or Google Maps for train/bus routes; Shopee or Lazada for basics after you settle.",
        "Install only from official app stores and check the developer name.",
        "Never share OTPs, bank passwords or screen access with anyone claiming to help.",
      ],
      ur: [
        "سواری اور کھانے کے لیے Grab؛ بہت سی مقامی ادائیگیوں اور ٹرانسپورٹ ٹاپ اپ کے لیے Touch ’n Go eWallet۔",
        "ٹرین/بس راستوں کے لیے Rapid KL، Moovit یا Google Maps؛ آباد ہونے کے بعد بنیادی چیزوں کے لیے Shopee یا Lazada۔",
        "صرف سرکاری ایپ اسٹورز سے انسٹال کریں اور ڈویلپر کا نام دیکھیں۔",
        "مدد کا دعویٰ کرنے والے کسی شخص کے ساتھ OTP، بینک پاس ورڈ یا اسکرین رسائی کبھی شیئر نہ کریں۔",
      ],
      roman: [
        "Rides aur food ke liye Grab; bohat si local payments aur transport top-ups ke liye Touch ’n Go eWallet.",
        "Train/bus routes ke liye Rapid KL, Moovit ya Google Maps; settle hone ke baad basics ke liye Shopee ya Lazada.",
        "Sirf official app stores se install karein aur developer name check karein.",
        "Help ka claim karne wale kisi shakhs ke saath OTP, bank password ya screen access kabhi share na karein.",
      ],
    },
  },
  {
    id: "packing",
    title: {
      en: "Packing, weather and plugs",
      ur: "پیکنگ، موسم اور پلگ",
      roman: "Packing, weather aur plugs",
    },
    summary: {
      en: "Malaysia is hot, humid and rainy — pack light and waterproof.",
      ur: "ملائیشیا گرم، مرطوب اور بارش والا ہے — ہلکا اور واٹر پروف پیک کریں۔",
      roman: "Malaysia hot, humid aur rainy hai — light aur waterproof pack karein.",
    },
    points: {
      en: [
        "Light breathable clothes, one formal outfit, comfortable walking shoes and a small umbrella.",
        "Bring essential medicines with prescriptions, spare glasses/contacts and digital + paper document copies.",
        "Malaysia uses Type G plugs at 230–240V; bring one good adapter or buy locally.",
        "Check airline baggage and customs rules before packing food, medicines or electronics.",
      ],
      ur: [
        "ہلکے سانس لینے والے کپڑے، ایک رسمی لباس، آرام دہ چلنے والے جوتے اور چھوٹی چھتری۔",
        "ضروری ادویات نسخے کے ساتھ، اضافی چشمہ/لینس اور دستاویزات کی ڈیجیٹل و کاغذی کاپیاں لائیں۔",
        "ملائیشیا میں Type G پلگ 230–240V ہیں؛ ایک اچھا اڈاپٹر لائیں یا مقامی خریدیں۔",
        "کھانا، ادویات یا الیکٹرانکس پیک کرنے سے پہلے ایئرلائن بیگیج اور کسٹمز اصول دیکھیں۔",
      ],
      roman: [
        "Light breathable clothes, ek formal outfit, comfortable walking shoes aur chhoti umbrella.",
        "Essential medicines prescription ke saath, spare glasses/contacts aur documents ki digital + paper copies layein.",
        "Malaysia mein Type G plugs 230–240V hain; ek achha adapter layein ya locally khareedein.",
        "Food, medicines ya electronics pack karne se pehle airline baggage aur customs rules check karein.",
      ],
    },
  },
  {
    id: "bank",
    title: {
      en: "Bank account: Maybank example",
      ur: "بینک اکاؤنٹ: Maybank مثال",
      roman: "Bank account: Maybank example",
    },
    summary: {
      en: "Many students try Maybank first, but every branch decides its checklist.",
      ur: "بہت سے طلبہ پہلے Maybank آزماتے ہیں، مگر ہر برانچ اپنی چیک لسٹ طے کرتی ہے۔",
      roman: "Bohat se students pehle Maybank try karte hain, magar har branch apni checklist decide karti hai.",
    },
    points: {
      en: [
        "Ask the branch before visiting: passport, Student Pass/i-Kad, proof of address and institution letter are commonly requested.",
        "Confirm minimum deposit, monthly fees, debit-card limits and international transfer charges.",
        "Use only the bank’s official app/website. Bank staff will not ask for your OTP or full password.",
      ],
      ur: [
        "جانے سے پہلے برانچ سے پوچھیں: پاسپورٹ، Student Pass/i-Kad، پتے کا ثبوت اور ادارے کا خط عام طور پر مانگا جاتا ہے۔",
        "کم از کم ڈپازٹ، ماہانہ فیس، ڈیبٹ کارڈ حد اور بین الاقوامی ٹرانسفر چارج تصدیق کریں۔",
        "صرف بینک کی سرکاری ایپ/ویب سائٹ استعمال کریں۔ بینک عملہ OTP یا مکمل پاس ورڈ نہیں مانگے گا۔",
      ],
      roman: [
        "Jaane se pehle branch se poochein: passport, Student Pass/i-Kad, proof of address aur institution letter aam tor par maanga jata hai.",
        "Minimum deposit, monthly fees, debit-card limits aur international transfer charges confirm karein.",
        "Sirf bank ki official app/website use karein. Bank staff OTP ya full password nahi maange ga.",
      ],
    },
  },
  {
    id: "costs",
    title: {
      en: "Costs and personal bond",
      ur: "اخراجات اور پرسنل بانڈ",
      roman: "Costs aur personal bond",
    },
    summary: {
      en: "Get a dated written breakdown — amounts change by case.",
      ur: "تاریخ کے ساتھ تحریری تفصیل لیں — رقم کیس کے مطابق بدلتی ہے۔",
      roman: "Dated written breakdown lein — amounts case ke mutabiq badalte hain.",
    },
    points: {
      en: [
        "Budget separately for tuition, EMGS/pass fees, insurance, medical screening, housing deposit and first-month living costs.",
        "Ask your institution to confirm the current personal-bond amount and whether it is refundable, in writing.",
        "Pay only against official invoices to the institution/EMGS, and keep every receipt.",
        "Keep an emergency buffer; do not plan your budget around part-time work approval.",
      ],
      ur: [
        "ٹیوشن، EMGS/پاس فیس، انشورنس، طبی جانچ، رہائش ڈپازٹ اور پہلے مہینے کے اخراجات الگ الگ بجٹ کریں۔",
        "ادارے سے موجودہ پرسنل بانڈ رقم اور واپسی کی شرط تحریری طور پر تصدیق کریں۔",
        "صرف ادارے/EMGS کی سرکاری انوائس پر ادائیگی کریں اور ہر رسید رکھیں۔",
        "ایمرجنسی بفر رکھیں؛ بجٹ جز وقتی کام کی منظوری پر نہ بنائیں۔",
      ],
      roman: [
        "Tuition, EMGS/pass fees, insurance, medical screening, housing deposit aur first-month living costs alag alag budget karein.",
        "Institution se current personal-bond amount aur refund condition written mein confirm karein.",
        "Sirf institution/EMGS ki official invoices par payment karein aur har receipt rakhein.",
        "Emergency buffer rakhein; budget part-time work approval par na banayein.",
      ],
    },
  },
  {
    id: "europe",
    title: {
      en: "Malaysia to Europe for further study",
      ur: "مزید تعلیم کے لیے ملائیشیا سے یورپ",
      roman: "Further study ke liye Malaysia se Europe",
    },
    summary: {
      en: "Possible sometimes — embassy jurisdiction decides, not approval stories.",
      ur: "کبھی ممکن ہے — سفارت خانے کا دائرہ اختیار فیصلہ کرتا ہے، منظوری کہانیاں نہیں۔",
      roman: "Kabhi mumkin hai — embassy jurisdiction decide karti hai, approval stories nahi.",
    },
    points: {
      en: [
        "Check whether the destination embassy in Malaysia accepts student-visa applications from your nationality and residence status.",
        "Your Malaysian pass validity, enrolment/completion proof, funds and destination university offer all matter.",
        "Ignore country approval-ratio claims. Use the destination embassy and university rules for your exact case.",
        "Start early; some applicants must apply from Pakistan or another country of legal residence.",
      ],
      ur: [
        "دیکھیں آیا ملائیشیا میں منزل ملک کا سفارت خانہ آپ کی قومیت اور رہائشی حیثیت سے طلبہ ویزا درخواستیں قبول کرتا ہے۔",
        "ملائیشیا پاس کی میعاد، داخلہ/تکمیل ثبوت، فنڈز اور منزل یونیورسٹی آفر سب اہم ہیں۔",
        "ملکوں کی منظوری شرح کے دعوے نظر انداز کریں۔ اپنے درست کیس کے لیے منزل سفارت خانے اور یونیورسٹی اصول استعمال کریں۔",
        "جلدی شروع کریں؛ بعض درخواست گزاروں کو پاکستان یا قانونی رہائش کے دوسرے ملک سے درخواست دینی پڑتی ہے۔",
      ],
      roman: [
        "Check karein kya Malaysia mein destination embassy aap ki nationality aur residence status se student-visa applications accept karti hai.",
        "Malaysian pass validity, enrolment/completion proof, funds aur destination university offer sab matter karte hain.",
        "Country approval-ratio claims ignore karein. Apne exact case ke liye destination embassy aur university rules use karein.",
        "Early start karein; kuch applicants ko Pakistan ya legal residence ke doosre country se apply karna padta hai.",
      ],
    },
  },
];

export interface FaqItem {
  id: string;
  q: Localized<string>;
  a: Localized<string>;
}

export const faqs: FaqItem[] = [
  {
    id: "credit-transfer",
    q: {
      en: "Can diploma credits transfer to a bachelor's degree?",
      ur: "کیا ڈپلومہ کریڈٹس بیچلر ڈگری میں منتقل ہو سکتے ہیں؟",
      roman: "Kya diploma credits bachelor's degree mein transfer ho sakte hain?",
    },
    a: {
      en: "Possibly. Guidance allows up to 50% when transferred courses have grade B or better (grade C for up to 30%), decided course-by-course by the receiving university with content mapping. Ask before enrolling.",
      ur: "ممکن ہے۔ رہنمائی کے مطابق گریڈ B یا بہتر کورسز پر 50% تک (گریڈ C پر 30% تک) ممکن ہے، فیصلہ وصول کرنے والی یونیورسٹی کورس بہ کورس مواد کی مطابقت دیکھ کر کرتی ہے۔ داخلے سے پہلے پوچھیں۔",
      roman: "Mumkin hai. Guidance ke mutabiq grade B ya behtar courses par 50% tak (grade C par 30% tak) mumkin hai, faisla receiving university course-by-course content mapping dekh kar karti hai. Enroll karne se pehle poochein.",
    },
  },
  {
    id: "fly-early",
    q: {
      en: "Can I fly before eVAL or SEV approval?",
      ur: "کیا eVAL یا SEV منظوری سے پہلے پرواز کر سکتا ہوں؟",
      roman: "Kya eVAL ya SEV approval se pehle fly kar sakta hoon?",
    },
    a: {
      en: "No. Do not travel before eVAL, and SEV if your nationality requires it. Arriving too early can also cause problems — institutions commonly advise not more than about 2 weeks before the course starts.",
      ur: "نہیں۔ eVAL سے پہلے سفر نہ کریں، اور اگر قومیت کے لیے SEV لازم ہو تو اس سے پہلے بھی نہیں۔ بہت جلدی پہنچنا بھی مسئلہ بن سکتا ہے — ادارے عموماً کورس سے تقریباً 2 ہفتے سے زیادہ پہلے نہ آنے کا مشورہ دیتے ہیں۔",
      roman: "Nahi. eVAL se pehle travel na karein, aur agar nationality ke liye SEV zaroori ho to us se pehle bhi nahi. Bohat jaldi pohanchna bhi masla ban sakta hai — institutions aam tor par course se taqreeban 2 weeks se zyada pehle na aane ka mashwara deti hain.",
    },
  },
  {
    id: "fees",
    q: {
      en: "What are the exact EMGS and pass fees?",
      ur: "EMGS اور پاس کی درست فیس کیا ہے؟",
      roman: "EMGS aur pass ki exact fees kya hain?",
    },
    a: {
      en: "Fees change and depend on your case, so this guide does not hard-code amounts. Confirm current figures with your institution and EMGS, and pay only against official invoices.",
      ur: "فیس بدلتی ہے اور آپ کے کیس پر منحصر ہے، اس لیے یہ گائیڈ رقم مقرر نہیں کرتی۔ موجودہ رقم ادارے اور EMGS سے تصدیق کریں اور صرف سرکاری انوائس پر ادائیگی کریں۔",
      roman: "Fees badalti hain aur aap ke case par depend karti hain, is liye yeh guide amounts hard-code nahi karti. Current figures institution aur EMGS se confirm karein aur sirf official invoices par payment karein.",
    },
  },
  {
    id: "change-course",
    q: {
      en: "Can I change programme or institution later?",
      ur: "کیا بعد میں پروگرام یا ادارہ بدل سکتا ہوں؟",
      roman: "Kya baad mein programme ya institution change kar sakta hoon?",
    },
    a: {
      en: "It may require a new application and pass process. Always ask your international office first — never just stop attending or let your pass expire.",
      ur: "اس کے لیے نئی درخواست اور پاس عمل درکار ہو سکتا ہے۔ ہمیشہ پہلے انٹرنیشنل آفس سے پوچھیں — حاضری بند نہ کریں اور پاس ختم نہ ہونے دیں۔",
      roman: "Is ke liye nayi application aur pass process darkar ho sakta hai. Hamesha pehle international office se poochein — attendance band na karein aur pass expire na hone dein.",
    },
  },
  {
    id: "dependants",
    q: {
      en: "Can my family join me as dependants?",
      ur: "کیا میرا خاندان منحصر افراد کے طور پر آ سکتا ہے؟",
      roman: "Kya meri family dependants ke tor par aa sakti hai?",
    },
    a: {
      en: "Dependant eligibility is restricted by nationality and study level. Verify your exact case with EMGS and your institution before making family plans.",
      ur: "منحصر افراد کی اہلیت قومیت اور تعلیمی درجے سے محدود ہے۔ خاندانی منصوبے سے پہلے اپنا درست کیس EMGS اور ادارے سے تصدیق کریں۔",
      roman: "Dependant eligibility nationality aur study level se restricted hai. Family plans se pehle apna exact case EMGS aur institution se confirm karein.",
    },
  },
  {
    id: "after-graduation",
    q: {
      en: "Can I stay and work after graduation?",
      ur: "کیا گریجویشن کے بعد رہ کر کام کر سکتا ہوں؟",
      roman: "Kya graduation ke baad reh kar work kar sakta hoon?",
    },
    a: {
      en: "Post-study options depend on nationality and current rules, and an Employment Pass normally needs an employer sponsor. Verify current options with official sources near graduation — do not rely on agent promises.",
      ur: "تعلیم کے بعد کے اختیارات قومیت اور موجودہ اصولوں پر منحصر ہیں، اور Employment Pass کے لیے عموماً آجر اسپانسر چاہیے۔ گریجویشن کے قریب سرکاری ذرائع سے موجودہ اختیارات تصدیق کریں — ایجنٹ وعدوں پر بھروسہ نہ کریں۔",
      roman: "Post-study options nationality aur current rules par depend karte hain, aur Employment Pass ke liye aam tor par employer sponsor chahiye. Graduation ke qareeb official sources se current options confirm karein — agent promises par bharosa na karein.",
    },
  },
];
