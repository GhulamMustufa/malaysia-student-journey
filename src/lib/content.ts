export type Locale = "en" | "ur" | "roman";
export type Localized<T> = Record<Locale, T>;

export const LOCALES: { id: Locale; label: string; dir: "ltr" | "rtl" }[] = [
  { id: "en", label: "EN", dir: "ltr" },
  { id: "ur", label: "اردو", dir: "rtl" },
  { id: "roman", label: "Roman", dir: "ltr" },
];

export const SITE_URL = "https://guide.ghulam-mustafa.com";
export const LAST_CHECKED = "16 Dec 2026";

export const ui = {
  skip: { en: "Skip to content", ur: "مواد پر جائیں", roman: "Content par jayein" },
  brandSub: {
    en: "Malaysia · Student Guide",
    ur: "ملائیشیا · طلبہ گائیڈ",
    roman: "Malaysia · Student Guide",
  },
  navJourney: { en: "Journey", ur: "سفر", roman: "Safar" },
  navChecklist: { en: "Checklist", ur: "چیک لسٹ", roman: "Checklist" },
  navTimeline: { en: "Timeline", ur: "ٹائم لائن", roman: "Timeline" },
  navQuiz: { en: "Quiz", ur: "کوئز", roman: "Quiz" },
  navLife: { en: "Life", ur: "زندگی", roman: "Life" },
  navFaq: { en: "FAQ", ur: "سوالات", roman: "Sawal" },
  language: { en: "Language", ur: "زبان", roman: "Language" },
  theme: { en: "Switch light / dark mode", ur: "روشن / تاریک موڈ بدلیں", roman: "Light / dark mode badlein" },
  done: { en: "done", ur: "مکمل", roman: "done" },
  tools: { en: "Quick tools", ur: "فوری ٹولز", roman: "Quick tools" },
  navUniversities: { en: "Universities", ur: "یونیورسٹیاں", roman: "Universities" },
  uniTitle: { en: "35 universities & colleges + fees", ur: "35 یونیورسٹیاں اور کالجز + فیس", roman: "35 universities aur colleges + fees" },
  uniSub: { en: "Official links only. Confirm exact fees before paying.", ur: "صرف سرکاری لنکس۔ فیس شائع شدہ مثالیں ہیں — ادائیگی سے پہلے اپنے پروگرام کی درست فیس تصدیق کریں۔", roman: "Sirf official links. Fees published examples hain — payment se pehle apne programme ki exact fee confirm karein." },
  uniSearch: { en: "Search university or city", ur: "یونیورسٹی یا شہر تلاش کریں", roman: "University ya city search karein" },
  all: { en: "All", ur: "سب", roman: "Sab" },
  budget: { en: "Budget / year", ur: "بجٹ / سال", roman: "Budget / year" },
  field: { en: "Field", ur: "شعبہ", roman: "Field" },
  region: { en: "Area", ur: "علاقہ", roman: "Area" },
  type: { en: "Type", ur: "قسم", roman: "Type" },
  intakes: { en: "Intakes", ur: "انٹیک", roman: "Intakes" },
  checkFees: { en: "Check official fee page", ur: "سرکاری فیس صفحہ دیکھیں", roman: "Official fee page dekhein" },
  officialFees: { en: "Official fees", ur: "سرکاری فیس", roman: "Official fees" },
  admissions: { en: "Admissions", ur: "داخلہ", roman: "Admissions" },
  compare: { en: "Compare", ur: "موازنہ", roman: "Compare" },
  verified: { en: "Checked 16–17 Dec 2026 · *programme-dependent", ur: "جانچ 16 دسمبر 2026 · *پروگرام کے مطابق", roman: "Checked 16–17 Dec 2026 · *programme-dependent" },
  noResults: { en: "No university matches. Clear a filter.", ur: "کوئی یونیورسٹی نہیں ملی۔ فلٹر صاف کریں۔", roman: "Koi university nahi mili. Filter clear karein." },
  heroEyebrow: {
    en: "Free community guide · Last checked 16 Dec 2026",
    ur: "مفت کمیونٹی گائیڈ · آخری جانچ 16 دسمبر 2026",
    roman: "Free community guide · Last checked 16 Dec 2026",
  },
  heroTitle: {
    en: "University to Student Pass.",
    ur: "یونیورسٹی سے Student Pass تک۔",
    roman: "University se Student Pass tak.",
  },
  heroSub: {
    en: "8 steps. Simple words. Official links.",
    ur: "8 مراحل۔ آسان الفاظ۔ سرکاری لنکس۔",
    roman: "8 steps. Asaan alfaaz. Official links.",
  },
  begin: { en: "Begin the journey", ur: "سفر شروع کریں", roman: "Safar shuru karein" },
  whereAmI: { en: "Where am I?", ur: "میں کہاں ہوں؟", roman: "Main kahan hoon?" },
  heroNote: {
    en: "No login. No charges. Progress saves on your own phone.",
    ur: "لاگ اِن نہیں۔ کوئی فیس نہیں۔ پیش رفت آپ کے اپنے فون میں محفوظ ہوتی ہے۔",
    roman: "No login. Koi charges nahi. Progress aap ke apne phone mein save hota hai.",
  },
  journeyTitle: { en: "The 8-step journey", ur: "آٹھ مراحل کا سفر", roman: "8-step safar" },
  journeySub: {
    en: "Tap a step for details.",
    ur: "کسی مرحلے پر ٹیپ کریں۔ دیکھیں کیا کرنا ہے اور کس غلطی سے بچنا ہے۔",
    roman: "Kisi step par tap karein. Dekhein kya karna hai, aur kis ghalti se bachna hai.",
  },
  step: { en: "Step", ur: "مرحلہ", roman: "Step" },
  markComplete: { en: "Mark complete", ur: "مکمل نشان زد کریں", roman: "Complete mark karein" },
  completed: { en: "Completed", ur: "مکمل ہو گیا", roman: "Complete ho gaya" },
  commonMistake: { en: "Common mistake", ur: "عام غلطی", roman: "Aam ghalti" },
  officialSource: { en: "Official source", ur: "سرکاری ذریعہ", roman: "Official source" },
  progress: { en: "Your progress", ur: "آپ کی پیش رفت", roman: "Aap ki progress" },
  of: { en: "of", ur: "از", roman: "of" },
  wizardTitle: { en: "Where am I?", ur: "میں کہاں ہوں؟", roman: "Main kahan hoon?" },
  wizardSub: {
    en: "Answer a few questions. Get your exact next step.",
    ur: "چند سوالات کے جواب دیں۔ اپنا اگلا درست قدم جانیں۔",
    roman: "Kuch sawalon ke jawab dein. Apna exact next step janein.",
  },
  question: { en: "Question", ur: "سوال", roman: "Sawal" },
  back: { en: "Back", ur: "واپس", roman: "Wapas" },
  restart: { en: "Start again", ur: "دوبارہ شروع کریں", roman: "Dobara shuru karein" },
  yourNextStep: { en: "Your next step", ur: "آپ کا اگلا قدم", roman: "Aap ka next step" },
  goToStage: { en: "Open this step", ur: "یہ مرحلہ کھولیں", roman: "Yeh step kholein" },
  checklistTitle: { en: "Document checklist", ur: "دستاویزات کی چیک لسٹ", roman: "Documents checklist" },
  checklistSub: {
    en: "Tick each document when it is ready. Ticks save on your phone.",
    ur: "جو دستاویز تیار ہو، اس پر نشان لگائیں۔ نشان آپ کے فون میں محفوظ رہتے ہیں۔",
    roman: "Jo document ready ho, us par tick lagayein. Ticks phone mein save rehte hain.",
  },
  documentsReady: { en: "documents ready", ur: "دستاویزات تیار", roman: "documents ready" },
  reset: { en: "Reset", ur: "دوبارہ ترتیب دیں", roman: "Reset karein" },
  timelineTitle: { en: "Plan backwards", ur: "پیچھے سے منصوبہ بنائیں", roman: "Peeche se plan karein" },
  timelineSub: {
    en: "Pick your intake date. See when to start each part.",
    ur: "اپنی انٹیک تاریخ منتخب کریں۔ دیکھیں ہر حصہ کب شروع کرنا ہے۔",
    roman: "Apni intake date select karein. Dekhein har hissa kab shuru karna hai.",
  },
  intakeDate: { en: "Intake date", ur: "انٹیک تاریخ", roman: "Intake date" },
  timelineNote: {
    en: "Planning guide only — not a promise. Processing times change; always follow your institution and EMGS.",
    ur: "یہ صرف منصوبہ بندی کی رہنمائی ہے — وعدہ نہیں۔ پروسیسنگ کا وقت بدل سکتا ہے؛ ہمیشہ اپنے ادارے اور EMGS کی ہدایت پر عمل کریں۔",
    roman: "Yeh sirf planning guide hai — promise nahi. Processing time badal sakta hai; hamesha apni institution aur EMGS ki hidayat follow karein.",
  },
  quizTitle: { en: "Remember the flow", ur: "طریقہ یاد رکھیں", roman: "Flow yaad rakhein" },
  quizSub: {
    en: "Eight quick questions. Wrong answers teach the most.",
    ur: "آٹھ مختصر سوالات۔ غلط جواب سب سے زیادہ سکھاتے ہیں۔",
    roman: "Aath quick sawal. Ghalat jawab sab se zyada sikhate hain.",
  },
  score: { en: "Score", ur: "اسکور", roman: "Score" },
  best: { en: "Best", ur: "بہترین", roman: "Best" },
  correct: { en: "Correct.", ur: "درست۔", roman: "Sahi jawab." },
  notQuite: { en: "Not quite.", ur: "بالکل درست نہیں۔", roman: "Bilkul sahi nahi." },
  goodTitle: { en: "Good to know", ur: "جاننا ضروری ہے", roman: "Janna zaroori hai" },
  goodSub: {
    en: "The rules students most often get wrong.",
    ur: "وہ اصول جن میں طلبہ اکثر غلطی کرتے ہیں۔",
    roman: "Woh rules jin mein students aksar ghalti karte hain.",
  },
  lifeTitle: {
    en: "Pakistan departure + Life in Malaysia",
    ur: "پاکستان سے روانگی + ملائیشیا میں زندگی",
    roman: "Pakistan departure + Malaysia mein life",
  },
  lifeSub: {
    en: "The practical details from the original guide — open only what you need.",
    ur: "اصل گائیڈ کی عملی تفصیلات — صرف ضرورت والا حصہ کھولیں۔",
    roman: "Original guide ki practical details — sirf jo chahiye woh kholein.",
  },
  faqTitle: { en: "Common questions", ur: "عام سوالات", roman: "Aam sawal" },
  linksTitle: { en: "Official links only", ur: "صرف سرکاری لنکس", roman: "Sirf official links" },
  linksSub: {
    en: "Real government sites end in .gov.my. MDAC is free — never pay a look-alike site.",
    ur: "اصل سرکاری ویب سائٹس .gov.my پر ختم ہوتی ہیں۔ MDAC مفت ہے — ملتی جلتی ویب سائٹ کو کبھی ادائیگی نہ کریں۔",
    roman: "Asal government sites .gov.my par khatam hoti hain. MDAC free hai — milti-julti site ko kabhi payment na karein.",
  },
  shareWhatsApp: { en: "Share on WhatsApp", ur: "واٹس ایپ پر شیئر کریں", roman: "WhatsApp par share karein" },
  shareText: {
    en: "Malaysia Student Journey — a free guide from university application to Student Pass, in English, Urdu and Roman Urdu:",
    ur: "Malaysia Student Journey — یونیورسٹی درخواست سے Student Pass تک مفت گائیڈ، انگریزی، اردو اور رومن اردو میں:",
    roman: "Malaysia Student Journey — university application se Student Pass tak free guide, English, Urdu aur Roman Urdu mein:",
  },
  reportMistake: { en: "Report a mistake", ur: "غلطی کی اطلاع دیں", roman: "Ghalti report karein" },
  assistEyebrow: {
    en: "Free support · No service charges",
    ur: "مفت مدد · کوئی سروس فیس نہیں",
    roman: "Free support · Koi service charges nahi",
  },
  assistTitle: {
    en: "Admission and visa assistance",
    ur: "داخلہ اور ویزا میں مدد",
    roman: "Admission aur visa mein madad",
  },
  assistBody: {
    en: "You can send me your academic profile and preferences. I can help you shortlist suitable universities, understand the application steps and follow the process through to the visa stage. There are no service charges for my support; all university payments are made directly to the university. I will also help you access discounts wherever available.",
    ur: "آپ مجھے اپنا تعلیمی پروفائل اور ترجیحات بھیج سکتے ہیں۔ میں مناسب یونیورسٹیوں کی شارٹ لسٹ بنانے، درخواست کے مراحل سمجھنے اور ویزا کے مرحلے تک پورے عمل میں آپ کی رہنمائی کر سکتا ہوں۔ میری مدد کی کوئی سروس فیس نہیں ہے؛ یونیورسٹی کی تمام ادائیگیاں براہِ راست یونیورسٹی کو کی جاتی ہیں۔ جہاں دستیاب ہو، وہاں ڈسکاؤنٹ حاصل کرنے میں بھی میں آپ کی مدد کروں گا۔",
    roman: "Aap mujhe apna academic profile aur preferences bhej sakte hain. Main suitable universities shortlist karne, application steps samajhne aur visa stage tak poore process mein aap ki rehnumai kar sakta hoon. Meri support ki koi service charges nahi hain; university ki tamam payments seedha university ko ki jati hain. Jahan available ho, wahan discounts hasil karne mein bhi main aap ki madad karoon ga.",
  },
  assistPakistan: { en: "Pakistan", ur: "پاکستان", roman: "Pakistan" },
  assistMalaysia: { en: "Malaysia", ur: "ملائیشیا", roman: "Malaysia" },
  assistCall: { en: "Call", ur: "کال کریں", roman: "Call karein" },
  assistWhatsApp: { en: "WhatsApp", ur: "واٹس ایپ", roman: "WhatsApp" },
  footerBuilt: {
    en: "Built by Ghulam Mustafa as a free community project.",
    ur: "غلام مصطفیٰ نے اسے مفت کمیونٹی منصوبے کے طور پر بنایا۔",
    roman: "Ghulam Mustafa ne isay free community project ke tor par banaya.",
  },
  footerWebsite: {
    en: "Built by Ghulam Mustafa —",
    ur: "غلام مصطفیٰ نے بنایا —",
    roman: "Ghulam Mustafa ne banaya —",
  },
  footerOriginal: {
    en: "Original guide: Syed Faizan Haider.",
    ur: "اصل گائیڈ: سید فیضان حیدر۔",
    roman: "Original guide: Syed Faizan Haider.",
  },
  footerDisclaimer: {
    en: "Not affiliated with EMGS or Immigration Malaysia. General information only — not immigration advice. Always confirm with your institution and official sources.",
    ur: "EMGS یا Immigration Malaysia سے وابستہ نہیں۔ یہ صرف عمومی معلومات ہیں — امیگریشن مشورہ نہیں۔ ہمیشہ اپنے ادارے اور سرکاری ذرائع سے تصدیق کریں۔",
    roman: "EMGS ya Immigration Malaysia se affiliated nahi. Yeh sirf general information hai — immigration advice nahi. Hamesha apni institution aur official sources se confirm karein.",
  },
  lastChecked: {
    en: `Last checked: ${LAST_CHECKED}`,
    ur: "آخری جانچ: 16 دسمبر 2026",
    roman: `Last checked: ${LAST_CHECKED}`,
  },
} satisfies Record<string, Localized<string>>;

export interface OfficialLink {
  id: string;
  href: string;
  title: Localized<string>;
  desc: Localized<string>;
}

export const officialLinks: OfficialLink[] = [
  {
    id: "emgs-tracker",
    href: "https://visa.educationmalaysia.gov.my/emgs/application/searchForm/",
    title: { en: "EMGS application tracker", ur: "EMGS درخواست ٹریکر", roman: "EMGS application tracker" },
    desc: {
      en: "Track your Student Pass application progress.",
      ur: "اپنی Student Pass درخواست کی پیش رفت دیکھیں۔",
      roman: "Apni Student Pass application ki progress dekhein.",
    },
  },
  {
    id: "emgs-documents",
    href: "https://visa.educationmalaysia.gov.my/guidelines/required-documents",
    title: { en: "EMGS required documents", ur: "EMGS مطلوبہ دستاویزات", roman: "EMGS required documents" },
    desc: {
      en: "The official document list before you upload.",
      ur: "اپ لوڈ کرنے سے پہلے سرکاری دستاویزات کی فہرست۔",
      roman: "Upload karne se pehle official documents ki list.",
    },
  },
  {
    id: "evisa",
    href: "https://malaysiavisa.imi.gov.my/",
    title: { en: "Malaysia eVISA", ur: "ملائیشیا eVISA", roman: "Malaysia eVISA" },
    desc: {
      en: "Apply for SEV as Visa With Reference (VDR), purpose: Study.",
      ur: "SEV کے لیے Visa With Reference (VDR)، مقصد: Study درخواست دیں۔",
      roman: "SEV ke liye Visa With Reference (VDR), purpose: Study apply karein.",
    },
  },
  {
    id: "mdac",
    href: "https://imigresen-online.imi.gov.my/mdac/main",
    title: { en: "MDAC arrival card", ur: "MDAC آمد کارڈ", roman: "MDAC arrival card" },
    desc: {
      en: "Free. Submit within 3 days before arrival.",
      ur: "مفت۔ آمد سے 3 دن کے اندر جمع کرائیں۔",
      roman: "Free. Arrival se 3 din ke andar submit karein.",
    },
  },
  {
    id: "student-pass",
    href: "https://www.imi.gov.my/index.php/en/main-services/pass/student-pass/",
    title: { en: "Immigration: Student Pass", ur: "امیگریشن: Student Pass", roman: "Immigration: Student Pass" },
    desc: {
      en: "Official Student Pass rules from Immigration Malaysia.",
      ur: "Immigration Malaysia کے سرکاری Student Pass اصول۔",
      roman: "Immigration Malaysia ke official Student Pass rules.",
    },
  },
  {
    id: "mis",
    href: "https://biasiswa.mohe.gov.my/INTER/",
    title: { en: "MIS scholarship", ur: "MIS اسکالرشپ", roman: "MIS scholarship" },
    desc: {
      en: "Malaysia International Scholarship — postgraduate only.",
      ur: "Malaysia International Scholarship — صرف پوسٹ گریجویٹ کے لیے۔",
      roman: "Malaysia International Scholarship — sirf postgraduate ke liye.",
    },
  },
];

export interface Stage {
  id: string;
  title: Localized<string>;
  short: Localized<string>;
  detail: Localized<string>;
  tasks: Localized<string[]>;
  mistake: Localized<string>;
  linkId?: string;
}

export const stages: Stage[] = [
  {
    id: "choose",
    title: { en: "Choose", ur: "انتخاب", roman: "Choose" },
    short: {
      en: "Pick the right course and university.",
      ur: "درست کورس اور یونیورسٹی منتخب کریں۔",
      roman: "Sahi course aur university choose karein.",
    },
    detail: {
      en: "Compare the programme, total cost, intake dates and city. Check the institution is approved to take international students before you pay anything.",
      ur: "پروگرام، کل خرچ، انٹیک تاریخیں اور شہر کا موازنہ کریں۔ کچھ ادا کرنے سے پہلے دیکھیں کہ ادارہ بین الاقوامی طلبہ لینے کے لیے منظور شدہ ہے۔",
      roman: "Programme, total cost, intake dates aur city compare karein. Kuch pay karne se pehle check karein ke institution international students lene ke liye approved hai.",
    },
    tasks: {
      en: ["Shortlist 2–3 programmes", "Check intake dates and total fees", "Confirm the institution accepts international students"],
      ur: ["2–3 پروگرام منتخب کریں", "انٹیک تاریخیں اور کل فیس دیکھیں", "تصدیق کریں کہ ادارہ بین الاقوامی طلبہ قبول کرتا ہے"],
      roman: ["2–3 programmes shortlist karein", "Intake dates aur total fees check karein", "Confirm karein ke institution international students accept karta hai"],
    },
    mistake: {
      en: "Choosing only by the cheapest fee, without checking accreditation and total living cost.",
      ur: "صرف سب سے کم فیس دیکھ کر انتخاب کرنا، منظوری اور کل رہائشی خرچ دیکھے بغیر۔",
      roman: "Sirf sab se kam fees dekh kar choose karna, accreditation aur total living cost check kiye baghair.",
    },
  },
  {
    id: "apply",
    title: { en: "Apply", ur: "درخواست", roman: "Apply" },
    short: {
      en: "Send documents to the university.",
      ur: "یونیورسٹی کو دستاویزات بھیجیں۔",
      roman: "University ko documents bhejein.",
    },
    detail: {
      en: "Apply about 2–3 months before intake. Send clear scans of certificates, transcripts, passport bio page, photo and English proof if asked. Keep your passport valid — EMGS commonly expects about 18 months validity.",
      ur: "انٹیک سے تقریباً 2–3 ماہ پہلے درخواست دیں۔ اسناد، ٹرانسکرپٹس، پاسپورٹ بائیو پیج، تصویر اور اگر مانگی جائے تو انگریزی ثبوت کی صاف اسکین بھیجیں۔ پاسپورٹ کی میعاد دیکھیں — EMGS عموماً تقریباً 18 ماہ کی میعاد چاہتا ہے۔",
      roman: "Intake se taqreeban 2–3 months pehle apply karein. Certificates, transcripts, passport bio page, photo aur agar manga jaye to English proof ki clear scans bhejein. Passport validity check karein — EMGS aam tor par taqreeban 18 months validity chahta hai.",
    },
    tasks: {
      en: ["Prepare clear document scans", "Check passport validity", "Apply 2–3 months before intake"],
      ur: ["دستاویزات کی صاف اسکین تیار کریں", "پاسپورٹ کی میعاد دیکھیں", "انٹیک سے 2–3 ماہ پہلے درخواست دیں"],
      roman: ["Documents ki clear scans tayyar karein", "Passport validity check karein", "Intake se 2–3 months pehle apply karein"],
    },
    mistake: {
      en: "Blurry scans, a photo that does not meet EMGS specifications, or a passport close to expiry.",
      ur: "دھندلی اسکین، EMGS معیار پر پوری نہ اترنے والی تصویر، یا ختم ہونے کے قریب پاسپورٹ۔",
      roman: "Blurry scans, EMGS specs par poori na utarne wali photo, ya expiry ke qareeb passport.",
    },
    linkId: "emgs-documents",
  },
  {
    id: "offer",
    title: { en: "Offer", ur: "آفر", roman: "Offer" },
    short: {
      en: "Read the offer letter carefully.",
      ur: "آفر لیٹر غور سے پڑھیں۔",
      roman: "Offer letter ghaur se parhein.",
    },
    detail: {
      en: "Check your name, programme, intake and fees on the offer letter. Accept formally and pay only against an official invoice from the institution.",
      ur: "آفر لیٹر پر اپنا نام، پروگرام، انٹیک اور فیس دیکھیں۔ باقاعدہ قبول کریں اور صرف ادارے کی سرکاری انوائس پر ادائیگی کریں۔",
      roman: "Offer letter par apna naam, programme, intake aur fees check karein. Formally accept karein aur sirf institution ki official invoice par payment karein.",
    },
    tasks: {
      en: ["Verify name, course and intake", "Accept the offer formally", "Pay only against an official invoice"],
      ur: ["نام، کورس اور انٹیک کی تصدیق کریں", "آفر باقاعدہ قبول کریں", "صرف سرکاری انوائس پر ادائیگی کریں"],
      roman: ["Naam, course aur intake verify karein", "Offer formally accept karein", "Sirf official invoice par payment karein"],
    },
    mistake: {
      en: "Paying a personal bank account, or ignoring a wrong name or intake on the letter.",
      ur: "ذاتی بینک اکاؤنٹ میں ادائیگی کرنا، یا لیٹر پر غلط نام یا انٹیک کو نظر انداز کرنا۔",
      roman: "Personal bank account mein payment karna, ya letter par ghalat naam ya intake ignore karna.",
    },
  },
  {
    id: "emgs",
    title: { en: "EMGS", ur: "EMGS", roman: "EMGS" },
    short: {
      en: "Your institution submits to EMGS.",
      ur: "آپ کا ادارہ EMGS کو جمع کراتا ہے۔",
      roman: "Aap ki institution EMGS ko submit karti hai.",
    },
    detail: {
      en: "After the offer, the institution processes your Student Pass application through EMGS, including the Health Declaration and compulsory medical/health insurance. A complete application has an EMGS charter of about 14 working days, but end-to-end often takes 4–8 weeks.",
      ur: "آفر کے بعد ادارہ EMGS کے ذریعے آپ کی Student Pass درخواست پر کارروائی کرتا ہے، جس میں Health Declaration اور لازمی طبی/صحت انشورنس شامل ہے۔ مکمل درخواست کے لیے EMGS کا چارٹر تقریباً 14 کاروباری دن ہے، لیکن مکمل عمل اکثر 4–8 ہفتے لیتا ہے۔",
      roman: "Offer ke baad institution EMGS ke zariye aap ki Student Pass application process karti hai, jismein Health Declaration aur compulsory medical/health insurance shamil hai. Complete application ke liye EMGS charter taqreeban 14 working days hai, lekin poora process aksar 4–8 weeks leta hai.",
    },
    tasks: {
      en: ["Submit documents and Health Declaration", "Keep insurance valid", "Track progress on the EMGS tracker"],
      ur: ["دستاویزات اور Health Declaration جمع کرائیں", "انشورنس برقرار رکھیں", "EMGS ٹریکر پر پیش رفت دیکھیں"],
      roman: ["Documents aur Health Declaration submit karein", "Insurance valid rakhein", "EMGS tracker par progress dekhein"],
    },
    mistake: {
      en: "Booking a flight before approval, or assuming 14 working days is a guaranteed total.",
      ur: "منظوری سے پہلے فلائٹ بک کرنا، یا 14 کاروباری دن کو یقینی کل وقت سمجھنا۔",
      roman: "Approval se pehle flight book karna, ya 14 working days ko guaranteed total samajhna.",
    },
    linkId: "emgs-tracker",
  },
  {
    id: "eval",
    title: { en: "eVAL", ur: "eVAL", roman: "eVAL" },
    short: {
      en: "Approval letter — not the pass yet.",
      ur: "منظوری لیٹر — ابھی پاس نہیں۔",
      roman: "Approval letter — abhi pass nahi.",
    },
    detail: {
      en: "The eVAL (electronic Visa Approval Letter) means Immigration approved your application. It is generally valid about 6 months. It is not your Student Pass — the pass is endorsed after arrival and medical screening.",
      ur: "eVAL (electronic Visa Approval Letter) کا مطلب ہے کہ امیگریشن نے آپ کی درخواست منظور کر لی۔ یہ عموماً تقریباً 6 ماہ کارآمد ہوتا ہے۔ یہ آپ کا Student Pass نہیں ہے — پاس آمد اور طبی جانچ کے بعد لگتا ہے۔",
      roman: "eVAL (electronic Visa Approval Letter) ka matlab hai ke Immigration ne aap ki application approve kar li. Yeh aam tor par taqreeban 6 months valid hota hai. Yeh aap ka Student Pass nahi hai — pass arrival aur medical screening ke baad endorse hota hai.",
    },
    tasks: {
      en: ["Download and print the eVAL", "Check name and passport number", "Note the validity period"],
      ur: ["eVAL ڈاؤن لوڈ اور پرنٹ کریں", "نام اور پاسپورٹ نمبر دیکھیں", "میعاد نوٹ کریں"],
      roman: ["eVAL download aur print karein", "Naam aur passport number check karein", "Validity period note karein"],
    },
    mistake: {
      en: "Treating the eVAL as the Student Pass, or letting it expire before travelling.",
      ur: "eVAL کو Student Pass سمجھنا، یا سفر سے پہلے اس کی میعاد ختم ہونے دینا۔",
      roman: "eVAL ko Student Pass samajhna, ya travel se pehle is ki validity khatam hone dena.",
    },
    linkId: "emgs-tracker",
  },
  {
    id: "sev",
    title: { en: "SEV", ur: "SEV", roman: "SEV" },
    short: {
      en: "Single Entry Visa, if your nationality needs it.",
      ur: "Single Entry Visa، اگر آپ کی قومیت کے لیے لازم ہو۔",
      roman: "Single Entry Visa, agar aap ki nationality ke liye zaroori ho.",
    },
    detail: {
      en: "Some nationalities, including Pakistan, need an SEV before flying. After the eVAL, apply on the official eVISA portal as Visa With Reference (VDR), purpose: Study. Do not travel before the SEV is approved.",
      ur: "بعض قومیتوں، بشمول پاکستان، کو پرواز سے پہلے SEV چاہیے۔ eVAL کے بعد سرکاری eVISA پورٹل پر Visa With Reference (VDR)، مقصد: Study درخواست دیں۔ SEV منظور ہونے سے پہلے سفر نہ کریں۔",
      roman: "Kuch nationalities, including Pakistan, ko flight se pehle SEV chahiye. eVAL ke baad official eVISA portal par Visa With Reference (VDR), purpose: Study apply karein. SEV approve hone se pehle travel na karein.",
    },
    tasks: {
      en: ["Confirm if your nationality needs SEV", "Apply as VDR, purpose: Study", "Wait for approval before booking travel"],
      ur: ["تصدیق کریں کہ آپ کی قومیت کو SEV چاہیے یا نہیں", "VDR، مقصد: Study درخواست دیں", "سفر بک کرنے سے پہلے منظوری کا انتظار کریں"],
      roman: ["Confirm karein ke aap ki nationality ko SEV chahiye ya nahi", "VDR, purpose: Study apply karein", "Travel book karne se pehle approval ka wait karein"],
    },
    mistake: {
      en: "Choosing a social/tourist visa type instead of VDR Study, or using a fake eVISA site.",
      ur: "VDR Study کے بجائے سماجی/سیاحتی ویزا قسم منتخب کرنا، یا جعلی eVISA ویب سائٹ استعمال کرنا۔",
      roman: "VDR Study ke bajaye social/tourist visa type select karna, ya fake eVISA site use karna.",
    },
    linkId: "evisa",
  },
  {
    id: "fly",
    title: { en: "Fly", ur: "پرواز", roman: "Fly" },
    short: {
      en: "MDAC, documents in hand, then travel.",
      ur: "MDAC، دستاویزات ہاتھ میں، پھر سفر۔",
      roman: "MDAC, documents haath mein, phir travel.",
    },
    detail: {
      en: "Submit the free MDAC within 3 days before arrival. Carry your passport, eVAL, offer letter and SEV approval in hand luggage. Institutions commonly advise arriving not more than about 2 weeks before your course starts.",
      ur: "مفت MDAC آمد سے 3 دن کے اندر جمع کرائیں۔ پاسپورٹ، eVAL، آفر لیٹر اور SEV منظوری ہینڈ لگیج میں رکھیں۔ ادارے عموماً مشورہ دیتے ہیں کہ کورس شروع ہونے سے تقریباً 2 ہفتے سے زیادہ پہلے نہ پہنچیں۔",
      roman: "Free MDAC arrival se 3 din ke andar submit karein. Passport, eVAL, offer letter aur SEV approval hand luggage mein rakhein. Institutions aam tor par advise karti hain ke course start hone se taqreeban 2 weeks se zyada pehle na pohanchein.",
    },
    tasks: {
      en: ["Submit MDAC within 3 days before arrival", "Keep documents in hand luggage", "Tell your institution your arrival date"],
      ur: ["آمد سے 3 دن کے اندر MDAC جمع کرائیں", "دستاویزات ہینڈ لگیج میں رکھیں", "ادارے کو آمد کی تاریخ بتائیں"],
      roman: ["Arrival se 3 din ke andar MDAC submit karein", "Documents hand luggage mein rakhein", "Institution ko arrival date batayein"],
    },
    mistake: {
      en: "Paying a fake MDAC site, or putting original documents in checked baggage.",
      ur: "جعلی MDAC ویب سائٹ کو ادائیگی کرنا، یا اصل دستاویزات چیک اِن بیگ میں رکھنا۔",
      roman: "Fake MDAC site ko payment karna, ya original documents checked baggage mein rakhna.",
    },
    linkId: "mdac",
  },
  {
    id: "pass",
    title: { en: "Pass", ur: "Student Pass", roman: "Student Pass" },
    short: {
      en: "Medical screening, then pass endorsement.",
      ur: "طبی جانچ، پھر پاس کی تصدیق۔",
      roman: "Medical screening, phir pass endorsement.",
    },
    detail: {
      en: "After arrival, report to your institution and do medical screening at an EMGS panel clinic in your first week — follow your institution's exact deadline. Then your passport is submitted for Student Pass endorsement, and you receive an i-Kad. The i-Kad is a student ID, not a passport replacement.",
      ur: "آمد کے بعد اپنے ادارے کو رپورٹ کریں اور پہلے ہفتے میں EMGS پینل کلینک سے طبی جانچ کرائیں — اپنے ادارے کی درست آخری تاریخ پر عمل کریں۔ پھر آپ کا پاسپورٹ Student Pass کی تصدیق کے لیے جمع ہوتا ہے اور آپ کو i-Kad ملتا ہے۔ i-Kad طالب علم شناختی کارڈ ہے، پاسپورٹ کا متبادل نہیں۔",
      roman: "Arrival ke baad apni institution ko report karein aur pehle week mein EMGS panel clinic se medical screening karayein — apni institution ki exact deadline follow karein. Phir aap ka passport Student Pass endorsement ke liye submit hota hai aur aap ko i-Kad milta hai. i-Kad student ID hai, passport ka replacement nahi.",
    },
    tasks: {
      en: ["Report to your institution", "Medical screening in week one", "Submit passport for endorsement; collect i-Kad"],
      ur: ["اپنے ادارے کو رپورٹ کریں", "پہلے ہفتے طبی جانچ کرائیں", "تصدیق کے لیے پاسپورٹ جمع کرائیں؛ i-Kad حاصل کریں"],
      roman: ["Apni institution ko report karein", "Pehle week medical screening karayein", "Endorsement ke liye passport submit karein; i-Kad collect karein"],
    },
    mistake: {
      en: "Delaying the medical, or travelling inside Malaysia without carrying ID documents.",
      ur: "طبی جانچ میں تاخیر کرنا، یا شناختی دستاویزات کے بغیر ملائیشیا میں سفر کرنا۔",
      roman: "Medical delay karna, ya ID documents ke baghair Malaysia mein travel karna.",
    },
    linkId: "student-pass",
  },
];
