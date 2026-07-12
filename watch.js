/* ============================================================
   UoD × THM Biomedical Engineering — watchOS Bubble UI
   Drag canvas + fisheye · full-screen app views · themes · i18n
   ============================================================ */

/* ---------- FACULTY DATA ---------- */
const FACULTY = [
  { name:"Mohammed Subhi Hadi", role:"Head of the Department of Biomedical Engineering", badge:"Head of Dept", isHead:true, initials:"MS",
    education:"Ph.D. in Electrical and Electronic Engineering / Near East University / TRNC – Turkey (2017–2022); M.Sc. in Automation and Control Engineering / Newcastle University / UK (2011–2012); B.Sc. in Electrical and Computer Engineering / University of Duhok (2009–2010).",
    contact:"+964 750 426 0149", email:"mohammed.subhi@uod.ac", orcid:"https://orcid.org/0000-0003-4263-8662", scholar:"https://scholar.google.com/citations?user=TiKSd9YAAAAJ&hl=en", linkedin:"https://www.linkedin.com/in/mohammed-hadi-0970024a/", research:"Biomedical Systems, Automation & Control", photo:"https://uod.ac/media/images/Mohammed_Subhi_Hadi.2e16d0ba.fill-500x650.jpg" },
  { name:"Yasser Ahmed Fadhel ALSAIDOSH", role:"Assistant Professor (Electrical Engineering – Communications)", badge:"Asst. Professor", initials:"YA",
    education:"PhD in Electrical / Communication Engineering, University of Mosul (2013) — “Design and Implementation of UWB Antennas for Imaging Applications”; MSc, University of Mosul (2005); BSc, University of Mosul (2002).",
    contact:"", email:"yasser.fadhel@uod.ac", orcid:"https://orcid.org/0000-0001-8662-3951", scholar:"https://scholar.google.com/citations?user=j1GgAC8AAAAJ", linkedin:"", research:"Antennas & Propagation, Microwave Imaging", photo:"https://uod.ac/media/images/Yasser_Ahmed_Fadhel2023.2e16d0ba.fill-500x650.jpg" },
  { name:"Fayyadh Hussein Ahmed", role:"Assistant Professor (Electrical Engineering – Communications)", badge:"Asst. Professor", initials:"FH",
    education:"M.Sc. in Electrical / Communication Engineering, University of Mosul (2009–2010) — compact microstrip antenna with enhanced bandwidth; B.Sc., University of Mosul (2006–2007).",
    contact:"", email:"fayyadh.ahmed@uod.ac", orcid:"https://orcid.org/0000-0002-1031-2927", scholar:"https://scholar.google.com/citations?user=3ZYBRN8AAAAJ&hl=en", linkedin:"", research:"Microstrip Antennas, Communication Systems", photo:"https://uod.ac/media/images/Fayyadh_Hussein_Ahmed.2e16d0ba.fill-500x650.jpg" },
  { name:"Soleen Jaladet Mohammed Saleh", role:"Lecturer (Computer Engineering)", badge:"Lecturer", initials:"SJ",
    education:"M.Sc. Computer & Software Engineering, University of Al-Mustansiriya, Baghdad (2003–2005) — secure e-government system simulation; B.Sc. (1998–2002).",
    contact:"", email:"soleen.alsofi@uod.ac", orcid:"https://orcid.org/0000-0001-7676-374X", scholar:"https://scholar.google.com/citations?user=3JaqxOMAAAAJ", linkedin:"", research:"Computer Engineering, Secure Systems", photo:"https://uod.ac/media/images/Soleen.2e16d0ba.fill-500x650.jpg" },
  { name:"Fars Esmat Fathel Samann", role:"Lecturer (Signal Processing & Systems)", badge:"Lecturer", initials:"FE",
    education:"Dr.-Ing., Life Science Engineering, THM – University of Applied Sciences, Germany (2021–2025); M.Sc., Electronic Communications & Computer Engineering, University of Nottingham, UK (2013–2014); B.Sc., University of Duhok (2007–2011).",
    contact:"", email:"fars.samann@uod.ac", orcid:"https://orcid.org/0000-0002-5797-4549", scholar:"", linkedin:"", research:"Signal Processing, Life Science Engineering", photo:"https://uod.ac/media/images/Faris_Samaan.2e16d0ba.fill-500x650.png" },
  { name:"Farah Saad Nashat Hameed", role:"Ph.D. Student", badge:"PhD Student", initials:"FS",
    education:"M.Sc. in Statistics & Informatics Science, University of Mosul (2007–2009); B.Sc. (2002–2005).",
    contact:"", email:"farah.hameed@uod.ac", orcid:"", scholar:"https://scholar.google.com/citations?user=DkdmsIIAAAAJ&hl=en", linkedin:"", research:"Statistics, Informatics Science", photo:"https://uod.ac/media/images/Farah_Nashatt2.2e16d0ba.fill-500x650.jpg" },
  { name:"Shimal Abdulrahman Ahmed", role:"Lecturer (Civil / Geotechnical Engineering)", badge:"Lecturer", initials:"SA",
    education:"M.Sc., Geotechnical Engineering & Management, University of Birmingham, UK (2013–2014); B.Sc., Civil Engineering, University of Duhok (2007–2008).",
    contact:"", email:"shimal.ahmed@uod.ac", orcid:"", scholar:"", linkedin:"", research:"Geotechnical Engineering, Soil Mechanics", photo:"https://uod.ac/media/images/Shimal_Abdulrahman.2e16d0ba.fill-500x650.jpg" },
  { name:"Ali Abdrahman Ali", role:"Assistant Lecturer (Biomedical Engineering)", badge:"Asst. Lecturer", initials:"AA",
    education:"M.Sc., Biomedical Engineering, University of Newcastle, UK (2014–2015); B.Sc., Medical Equipment Engineering, Technical University of Mosul (1999–2003).",
    contact:"", email:"ali.ali@uod.ac", orcid:"", scholar:"", linkedin:"", research:"Biomedical Engineering, Medical Equipment", photo:"https://uod.ac/media/images/Ali_Abdulrahman_Ali.2e16d0ba.fill-500x650.jpg" },
  { name:"Haval Nawzad M. Salih", role:"Assistant Lecturer (Communication Engineering)", badge:"Asst. Lecturer", initials:"HN",
    education:"M.Sc., Communication Engineering, University of Duhok (2020); B.Sc., Electrical & Computer Engineering, University of Duhok (2008–2012).",
    contact:"", email:"haval.nawzad@uod.ac", orcid:"", scholar:"", linkedin:"", research:"Planar Antennas, Microwave Breast-Cancer Detection", photo:"https://uod.ac/media/images/Haval_Nawzad.2e16d0ba.fill-500x650.jpg" },
  { name:"Imad Abdulkareem Dawod", role:"Retired", badge:"Lecturer", initials:"IA",
    education:"College of Engineering, University of Duhok.",
    contact:"", email:"imad.dawod@uod.ac", orcid:"https://orcid.org/0000-0003-1186-1597", scholar:"https://scholar.google.com/citations?user=ai8IpqEAAAAJ&hl=en", linkedin:"", research:"Biomedical Engineering", photo:"https://uod.ac/static/images/default_user_icon.png" },
  { name:"Walat Ramadhan Ibrahim", role:"Assistant Lecturer (Computer Science)", badge:"Asst. Lecturer", initials:"WR",
    education:"College of Engineering, University of Duhok.",
    contact:"", email:"walat.ibraheem@uod.ac", orcid:"https://orcid.org/0000-0001-7174-2886", scholar:"https://scholar.google.com/citations?user=1Z_r-swAAAAJ&hl=en", linkedin:"", research:"Computer Science, Data Structures", photo:"https://uod.ac/static/images/default_user_icon.png" },
  { name:"Dilsher Idrees Mustafa", role:"Rapporteur of the Department of Biomedical Engineering", badge:"Lecturer", initials:"DI",
    education:"M.Sc., Communication Engineering, University of Duhok (2022–2023); B.Sc., Electrical & Computer Engineering, University of Duhok (2012–2013).",
    contact:"", email:"dilsher.mustafa@uod.ac", orcid:"https://orcid.org/0009-0006-0656-2006", scholar:"https://scholar.google.com/citations?user=z6cj14cAAAAJ&hl=en", linkedin:"", research:"Communication Engineering", photo:"https://uod.ac/media/images/Dilsher.2e16d0ba.fill-500x650.jpg" },
  { name:"Karoj Hashim Najman", role:"Environmental Engineering (Biomedical Engineering)", badge:"Lecturer", initials:"KH",
    education:"M.Sc., Water & Wastewater Technology, University of Duisburg-Essen, Germany (2019–2022); B.Sc., Water Resources Engineering, University of Duhok (2010–2014).",
    contact:"", email:"karoj.najman@uod.ac", orcid:"", scholar:"", linkedin:"https://www.linkedin.com/in/karoj-najman-84730a107/", research:"Water & Wastewater Technology, Environmental Engineering", photo:"https://uod.ac/static/images/default_user_icon.png" },
  { name:"Zaid Abudllah Mohammed Tahir", role:"Environmental Engineering (Biomedical Engineering)", badge:"Lecturer", initials:"ZA",
    education:"College of Engineering, University of Duhok.",
    contact:"", email:"zaid.abdulla@uod.ac", orcid:"", scholar:"", linkedin:"", research:"Environmental Engineering, Biomedical Science", photo:"https://uod.ac/static/images/default_user_icon.png" },
  { name:"Salih Mustafa Saleem", role:"Assistant Professor (Computer Engineering / Optical Fiber Communication)", badge:"Asst. Professor", initials:"SM",
    education:"Ph.D., Computer Engineering / Optical Fiber Communications, University of Mosul (2007); M.Sc., Electronics & Communication, University of Mosul (1983); B.Sc., Electrical Engineering, University of Sulaymaniyah (1979).",
    contact:"", email:"salih.saleem@uod.ac", orcid:"https://orcid.org/0000-0001-5516-0501", scholar:"", linkedin:"", research:"Computer Engineering, Optical Fiber Communications", photo:"https://uod.ac/media/images/Salih.2e16d0ba.fill-500x650.jpg" }
];

/* ---------- CURRICULUM (with ECTS) ---------- */
const CURRICULUM = [
  { year:"First Year", sems:[
    { name:"Semester 1", total:30, courses:[["Mathematics I",8],["Introduction to Biomedical",6],["Computer Skills",6],["Academic Debate",4],["English Language",6]] },
    { name:"Semester 2", total:30, courses:[["Mathematics II",6],["Electrical Circuit",6],["Engineering Drawing",4],["Medical Basics",4],["General Chemistry",4],["English Language II",3],["Kurdology",3]] } ]},
  { year:"Second Year", sems:[
    { name:"Semester 1", total:30, courses:[["Mathematics III",6],["Signals & Systems in BME",6],["Electronic Circuits",6],["Computer Programming",4],["Statistical Analysis",4],["Physics I",4]] },
    { name:"Semester 2", total:30, courses:[["Applied Electronics",6],["Digital Systems",6],["Material Sc. & Strength Th.",6],["Biology",6],["Physics II & III",6]] } ]},
  { year:"Third Year", sems:[
    { name:"Semester 1", total:30, courses:[["Biomechanics",5],["Microprocessor & Microcontroller",6],["Digital Signal Processing",6],["Medical Equipment",5],["Microbiology & Hygiene",4],["Internship-Seminar",4]] },
    { name:"Semester 2", total:30, courses:[["Image Processing",6],["Biomechanical Multibody Systems",5],["Control System",6],["Electromagnetism & Machines",5],["Mini Project",4],["Internship-Seminar II",4]] } ]},
  { year:"Fourth Year", sems:[
    { name:"Semester 1", total:30, courses:[["Biomedical Measurement Tech.",6],["Radiology Equipment",6],["Applied Medical Physics",6],["Rapid Prototyping",6],["Starting & Running Business",6]] },
    { name:"Semester 2", total:30, courses:[["Bachelor Thesis",20],["Colloquium on Bachelor Thesis",5],["Practical Study Term Seminar",5]] } ]}
];

/* ---------- i18n (UI chrome; detailed body content stays English) ---------- */
const I18N = {
  en: {
    dir:'ltr', dept:'Biomedical Engineering', back:'Back', enter:'Enter',
    hint:'Drag to explore · tap a bubble', splashSub:'University of Duhok · College of Engineering',
    staffTitle:'Academic Staff',
    labels:{ college:'College Info', staff:'Staff', tools:'Student Tools', curriculum:'Curriculum', research:'Research', admissions:'Admissions', facilities:'Facilities', partnership:'THM Partnership', contact:'Contact' },
    sec:{
      college:['College Info','Mission, vision, history & tuition'],
      staff:['Academic Staff','Tap a person for full details'],
      tools:['Student Tools','Absence percentage calculator'],
      curriculum:['Curriculum','4 years · 240 ECTS'],
      research:['Research Areas','Where our staff focus'],
      admissions:['Admissions','How to apply & tuition'],
      facilities:['Labs & Facilities','Hands-on learning spaces'],
      partnership:['UoD × THM','A German–Kurdish collaboration'],
      contact:['Contact','Get in touch']
    },
    calc:{ absent:'Hours absent', hpw:'Course hours per week', go:'Calculate', reset:'Reset', absence:'absence',
      within:'✅ Within limit', close:'⚠️ Close to the limit', over:'⛔ Over the 10% limit', enterHpw:'Enter course hours/week',
      sem:'Semester hours (×15 wks)', attend:'Attendance',
      note:'Formula: (Hours Absent ÷ (Course Hours/Week × 15)) × 100. Assumes a 15-week semester; the 10% limit is indicative — confirm your department policy.' },
    profile:{ research:'Research Interests', background:'Academic Background', links:'Links & Contact', nolinks:'No public links listed.' }
  },
  ku: {
    dir:'rtl', dept:'ئەندازیاری بایۆمیدیکەل', back:'گەڕانەوە', enter:'چوونەژوورەوە',
    hint:'ڕایبکێشە بۆ گەڕان · کرتە لە بازنەیەک بکە', splashSub:'زانکۆی دهۆک · کۆلێژی ئەندازیاری',
    staffTitle:'ستافی ئەکادیمی',
    labels:{ college:'زانیاری کۆلێژ', staff:'ستاف', tools:'ئامرازەکان', curriculum:'پرۆگرام', research:'توێژینەوە', admissions:'قەبووڵ', facilities:'تاقیگەکان', partnership:'هاوبەشی THM', contact:'پەیوەندی' },
    sec:{
      college:['زانیاری کۆلێژ','ئامانج، بینین، مێژوو و پارەی خوێندن'],
      staff:['ستافی ئەکادیمی','کرتە لە کەسێک بکە بۆ وردەکاری'],
      tools:['ئامرازی خوێندکار','ژمێرەری ڕێژەی نائامادەبوون'],
      curriculum:['پرۆگرام','٤ ساڵ · ٢٤٠ ECTS'],
      research:['بوارەکانی توێژینەوە','بواری کاری ستافەکەمان'],
      admissions:['قەبووڵکردن','چۆنیەتی داواکردن و پارەی خوێندن'],
      facilities:['تاقیگە و دەرفەتەکان','شوێنی فێربوونی پراکتیکی'],
      partnership:['زانکۆی دهۆک × THM','هاوکاری ئەڵمانی–کوردی'],
      contact:['پەیوەندی','پەیوەندیمان پێوە بکە']
    },
    calc:{ absent:'کاتژمێری نائامادەبوون', hpw:'کاتژمێری وانە لە هەفتەیەکدا', go:'ژماردن', reset:'سڕینەوە', absence:'نائامادەبوون',
      within:'✅ لە سنووردایە', close:'⚠️ نزیکە لە سنوور', over:'⛔ لە سنووری ١٠٪ تێپەڕیوە', enterHpw:'کاتژمێری وانە بنووسە',
      sem:'کاتژمێری وەرزی (×١٥ هەفتە)', attend:'ئامادەبوون',
      note:'فۆرموڵە: (کاتژمێری نائامادەبوون ÷ (کاتژمێری وانە/هەفتە × ١٥)) × ١٠٠. وەرزی ١٥ هەفتەیی؛ سنووری ١٠٪ نیشانەییە — لەگەڵ بەشەکەت پشتڕاست بکەرەوە.' },
    profile:{ research:'بوارەکانی توێژینەوە', background:'پێشینەی ئەکادیمی', links:'بەستەر و پەیوەندی', nolinks:'هیچ بەستەرێکی گشتی نییە.' }
  },
  ar: {
    dir:'rtl', dept:'هندسة الأجهزة الطبية', back:'رجوع', enter:'دخول',
    hint:'اسحب للاستكشاف · انقر على فقاعة', splashSub:'جامعة دهوك · كلية الهندسة',
    staffTitle:'الكادر الأكاديمي',
    labels:{ college:'الكلية', staff:'الكادر', tools:'الأدوات', curriculum:'المنهج', research:'البحث', admissions:'القبول', facilities:'المرافق', partnership:'شراكة THM', contact:'اتصل بنا' },
    sec:{
      college:['معلومات الكلية','الرسالة والرؤية والتاريخ والرسوم'],
      staff:['الكادر الأكاديمي','انقر على أي شخص لعرض التفاصيل'],
      tools:['أدوات الطالب','حاسبة نسبة الغياب'],
      curriculum:['المنهج','٤ سنوات · ٢٤٠ ECTS'],
      research:['مجالات البحث','مجالات عمل كادرنا'],
      admissions:['القبول','كيفية التقديم والرسوم'],
      facilities:['المختبرات والمرافق','مساحات تعلّم عملية'],
      partnership:['جامعة دهوك × THM','تعاون ألماني–كردي'],
      contact:['اتصل بنا','ابقَ على تواصل']
    },
    calc:{ absent:'ساعات الغياب', hpw:'ساعات المادة أسبوعياً', go:'احسب', reset:'إعادة', absence:'غياب',
      within:'✅ ضمن الحد', close:'⚠️ قريب من الحد', over:'⛔ تجاوز حد ١٠٪', enterHpw:'أدخل ساعات المادة/الأسبوع',
      sem:'ساعات الفصل (×١٥ أسبوع)', attend:'الحضور',
      note:'المعادلة: (ساعات الغياب ÷ (ساعات المادة/الأسبوع × ١٥)) × ١٠٠. يفترض فصلاً من ١٥ أسبوعاً؛ حد ١٠٪ استرشادي — تأكد من سياسة قسمك.' },
    profile:{ research:'الاهتمامات البحثية', background:'الخلفية الأكاديمية', links:'الروابط والتواصل', nolinks:'لا توجد روابط عامة.' }
  }
};

/* ---------- State ---------- */
let lang = localStorage.getItem('watch-lang') || 'en';
if (!I18N[lang]) lang = 'en';
let T = I18N[lang];
let theme = localStorage.getItem('watch-theme') || 'dark';

/* ---------- Helpers ---------- */
const esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function avatar(m, cls){
  if (m.photo) return `<div class="${cls}"><img src="${m.photo}" alt="${esc(m.name)}" onerror="this.parentNode.textContent='${m.initials}'" /></div>`;
  return `<div class="${cls}">${m.initials}</div>`;
}
function secHead(id, icon){
  const s = SECTIONS.find(x => x.id === id);
  const [title, sub] = T.sec[id];
  return `<div class="sec-head"><div class="sec-icon" style="--c-light:${s.c[0]};--c-dark:${s.c[1]};--c-glow:${s.c[2]}">${icon}</div><div><h2>${esc(title)}</h2><p>${esc(sub)}</p></div></div>`;
}

/* ---------- Section renderers (headers translated; bodies English) ---------- */
function renderCollege(){
  return `${secHead('college','🏛️')}
    <div class="sec-block"><h3>🏛️ Overview</h3>
      <p>The Department of Biomedical Engineering integrates the engineering sciences with the biomedical sciences, considering the implementation of clinical practice. Graduates develop core competencies in understanding anatomical and physiological phenomena, acquiring and analysing data derived from the human body, performing physiological measurements, and designing and developing biomedical devices and equipment.</p></div>
    <div class="sec-block"><h3>🎓 Programme</h3>
      <p>Degree awarded: <strong>B.Sc. in Biomedical Engineering</strong> — a comprehensive undergraduate programme of <strong>four years (eight semesters)</strong> preparing engineers for the healthcare sector, in the College of Engineering, University of Duhok.</p></div>
    <div class="sec-block"><h3>🎯 Mission</h3>
      <p>To graduate highly qualified engineers in the biomedical engineering field; to apply engineering knowledge and design systems and equipment to solve and simplify biological and medical problems.</p></div>
    <div class="sec-block"><h3>🔭 Vision</h3>
      <p>To contribute significantly to improving medical services in the Kurdistan Region — prophylactic, diagnostic, and therapeutic — attaining self-reliance and preserving healthcare costs for the people.</p></div>
    <div class="sec-block"><h3>📜 History</h3>
      <p>The Department of Biomedical Engineering was established in the 2018–2019 academic year. The journey began when the University of Duhok secured a four-year DAAD (German Academic Exchange Service) grant in March 2014, through close cooperation with THM (University of Applied Sciences Mittelhessen, Giessen), Germany.</p>
      <p>Key founding figures from THM include Prof. Dr. Thomas Schanze and Prof. Dr. Martin Fiebich. The General Directorate of Duhok Health provided vital institutional support. Over four years both universities exchanged staff, ran workshops, and delivered lectures — culminating in the launch of the B.Sc. programme. Student enrolment is on a parallel (paid) basis.</p>
      <div class="pill-row"><span class="pill thm">🇩🇪 THM Germany</span><span class="pill">💰 DAAD Grant (2014)</span><span class="pill">🏛️ UoD 2018–2019</span></div></div>
    <div class="sec-block"><h3>💰 Tuition — Parallel (Paid)</h3>
      <div class="card-soft"><p style="margin:0"><strong>Annual tuition: US$ 3,500</strong> <span style="opacity:.8">(recently reduced from US$ 4,000)</span>. Enrolment in the Biomedical Engineering Department is on the <strong>parallel</strong> (paid) stream — all students pay academic fees, consistent with the parallel stream of UoD's College of Engineering.</p></div></div>`;
}
function renderPartnership(){
  return `${secHead('partnership','🤝')}
    <div class="sec-block"><p>The department exists thanks to a four-year <strong>DAAD</strong> (German Academic Exchange Service) grant and close cooperation with <strong>THM — Technische Hochschule Mittelhessen</strong> in Giessen, Germany.</p></div>
    <div class="sec-block"><h3>What the partnership delivered</h3>
      <ul><li>Exchange of academic staff between UoD and THM</li><li>Joint workshops and lectures in biomedical engineering</li><li>An internationally benchmarked B.Sc. curriculum</li><li>Guidance from Prof. Dr. Thomas Schanze & Prof. Dr. Martin Fiebich</li></ul></div>
    <div class="sec-block"><div class="pill-row"><a class="pill thm" href="https://www.thm.de/" target="_blank" rel="noopener">🔗 thm.de</a><a class="pill" href="https://eng.uod.ac/departments/biomedical-engineering/" target="_blank" rel="noopener">🔗 Department page</a></div></div>`;
}
function renderResearch(){
  const areas = [
    ["📡","Antennas & Microwave Imaging","UWB & planar antennas for biomedical imaging, incl. microwave breast-cancer detection."],
    ["📊","Biomedical Signal Processing","ECG/EEG/EMG acquisition, filtering, and interpretation via DSP and statistics."],
    ["🖼️","Medical Image Processing","Enhancing, segmenting, and analysing medical images for diagnosis."],
    ["⚙️","Automation & Control","Control systems applied to medical devices and physiological modelling."],
    ["🖥️","Computer & Communication","Secure systems, optical-fibre comms, embedded computing."],
    ["🌱","Environmental & Life-Science","Water/wastewater technology and hygiene for public health."]
  ];
  return `${secHead('research','🔬')}` +
    areas.map(a=>`<div class="card-soft"><h3 style="margin-bottom:.3rem">${a[0]} ${esc(a[1])}</h3><p style="margin:0">${esc(a[2])}</p></div>`).join('');
}
function renderFacilities(){
  const labs = [
    ["🔌","Electronics & Circuits Lab","Analog & digital benches for the circuits behind medical instrumentation."],
    ["🩺","Medical Instrumentation Lab","Biomedical sensors, patient-monitoring devices, physiological measurement."],
    ["💻","Computing & Simulation Lab","MATLAB, programming, and simulation for signal processing & imaging."],
    ["🖨️","Prototyping & Rapid Fabrication","Turning device concepts into working physical models."]
  ];
  return `${secHead('facilities','🧪')}` +
    labs.map(a=>`<div class="card-soft"><h3 style="margin-bottom:.3rem">${a[0]} ${esc(a[1])}</h3><p style="margin:0">${esc(a[2])}</p></div>`).join('');
}
function renderAdmissions(){
  return `${secHead('admissions','🎓')}
    <div class="sec-block"><h3>🧭 How to Apply</h3>
      <ul><li>Complete your Iraqi Baccalaureate (or equivalent) in the scientific stream.</li><li>Apply via UoD's central admissions office / Directorate of Higher Education portal.</li><li>Meet the College of Engineering's minimum grade threshold for the year.</li><li>Choose Biomedical Engineering (parallel / paid stream).</li><li>Complete registration and pay the parallel fees.</li></ul></div>
    <div class="sec-block"><h3>💰 Tuition</h3>
      <div class="card-soft"><p style="margin:0">All BME students are on the <strong>parallel (paid)</strong> fee structure. Annual tuition is <strong>US$ 3,500</strong>, recently reduced from US$ 4,000.</p></div></div>`;
}
function renderCurriculum(){
  const tabs = CURRICULUM.map((y,i)=>`<button class="year-tab${i===0?' active':''}" data-y="${i}">${esc(y.year)}</button>`).join('');
  const panes = CURRICULUM.map((y,i)=>`
    <div class="year-pane${i===0?' active':''}" data-y="${i}">
      ${y.sems.map(s=>`
        <div class="sem-title"><span>${esc(s.name)}</span><span>${s.total} ECTS</span></div>
        ${s.courses.map(c=>`<div class="course-row"><span>${esc(c[0])}</span><span class="ects-badge">${c[1]} ECTS</span></div>`).join('')}
      `).join('')}
    </div>`).join('');
  return `${secHead('curriculum','📚')}
    <div class="year-tabs">${tabs}</div>${panes}`;
}
function renderStaff(){
  const sorted = [...FACULTY].sort((a,b)=>(b.isHead?1:0)-(a.isHead?1:0));
  const grid = sorted.map((m,i)=>`
    <div class="staff-mini${m.isHead?' head':''}" data-i="${i}">
      ${avatar(m,'staff-ava')}
      <div class="staff-mini-name">${esc(m.name.split(' ').slice(0,2).join(' '))}</div>
    </div>`).join('');
  window.__staffSorted = sorted;
  return `${secHead('staff','👨‍🏫')}<div class="staff-grid">${grid}</div>`;
}
function renderTools(){
  const c = T.calc;
  return `${secHead('tools','🧮')}
    <div class="calc">
      <div class="calc-inputs">
        <div class="calc-field"><label for="w-absent">${esc(c.absent)}</label>
          <input type="number" id="w-absent" min="0" step="1" value="6" inputmode="numeric"></div>
        <div class="calc-field"><label for="w-hpw">${esc(c.hpw)}</label>
          <input type="number" id="w-hpw" min="1" step="1" value="3" inputmode="numeric"></div>
        <div class="calc-btns">
          <button type="button" class="calc-go" id="w-go">${esc(c.go)}</button>
          <button type="button" class="calc-rst" id="w-rst">${esc(c.reset)}</button>
        </div>
      </div>
      <div class="calc-result ok" id="w-result" aria-live="polite">
        <div class="calc-dial"><span class="calc-pct" id="w-pct">13.3%</span><span class="calc-pct-sub">${esc(c.absence)}</span></div>
        <div class="calc-status" id="w-status">${esc(c.within)}</div>
        <div class="calc-meta">
          <div><span>${esc(c.sem)}</span><strong id="w-total">45</strong></div>
          <div><span>${esc(c.attend)}</span><strong id="w-attend">86.7%</strong></div>
        </div>
      </div>
      <p class="calc-note">${c.note}</p>
    </div>`;
}
function renderContact(){
  const rows = [
    ['👤','Head of Department','Dr. Mohammed Subhi Hadi'],
    ['📞','Phone','<a href="tel:+9647504260149">+964 750 426 0149</a>'],
    ['✉️','Email','<a href="mailto:mohammed.subhi@uod.ac">mohammed.subhi@uod.ac</a>'],
    ['📍','Location','College of Engineering, University of Duhok, Kurdistan Region, Iraq'],
    ['🌐','Website','<a href="https://eng.uod.ac/departments/biomedical-engineering/" target="_blank" rel="noopener">eng.uod.ac/…/biomedical-engineering</a>']
  ];
  return `${secHead('contact','📞')}` +
    rows.map(r=>`<div class="contact-row"><div class="ci">${r[0]}</div><div><div class="cl">${r[1]}</div><div class="cv">${r[2]}</div></div></div>`).join('');
}

/* ---------- SECTIONS ---------- */
const SECTIONS = [
  { id:'college',     icon:'🏛️', c:['#38a3ff','#0757c9','rgba(10,132,255,.55)'],  render:renderCollege },
  { id:'staff',       icon:'👨‍🏫', c:['#34e39a','#12855a','rgba(48,209,88,.5)'],   render:renderStaff, mount:mountStaff },
  { id:'tools',       icon:'🧮', c:['#ffb648','#e07a00','rgba(255,159,10,.5)'],  render:renderTools, mount:mountTools },
  { id:'curriculum',  icon:'📚', c:['#ff7aa8','#c9256a','rgba(255,45,120,.45)'], render:renderCurriculum, mount:mountCurriculum },
  { id:'research',    icon:'🔬', c:['#b78bff','#6a34c9','rgba(120,60,220,.5)'],  render:renderResearch },
  { id:'admissions',  icon:'🎓', c:['#6aa8ff','#3a4fd0','rgba(60,80,220,.5)'],   render:renderAdmissions },
  { id:'facilities',  icon:'🧪', c:['#3ad6e0','#0a8fb0','rgba(10,200,220,.5)'],  render:renderFacilities },
  { id:'partnership', icon:'🤝', c:['#a6e04a','#5a8a00','rgba(124,192,10,.5)'], render:renderPartnership },
  { id:'contact',     icon:'📞', c:['#ffd60a','#c99a00','rgba(255,214,10,.5)'],  render:renderContact }
];

/* ---------- Compact honeycomb layout ---------- */
const HEX = 118;
const BUBBLE_D = 128;
function genLayout(n){
  const xs = HEX * Math.sqrt(3), ys = HEX * 1.5;
  const cells = [];
  for (let r = -1; r <= 1; r++){
    for (let c = -1; c <= 1; c++){
      cells.push({ x: c * xs + ((r & 1) ? xs / 2 : 0), y: r * ys });
    }
  }
  cells.sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));
  return cells.slice(0, n);
}

/* ---------- Build bubbles ---------- */
const field = document.getElementById('field');
const bubbles = [];
(function build(){
  const cells = genLayout(SECTIONS.length);
  SECTIONS.forEach((sec, i) => {
    const p = cells[i];
    const el = document.createElement('div');
    el.className = 'bubble';
    el.dataset.idx = i;
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--d', BUBBLE_D + 'px');
    el.innerHTML = `<div class="bubble-circle" style="--c-light:${sec.c[0]};--c-dark:${sec.c[1]};--c-glow:${sec.c[2]}">${sec.icon}</div><div class="bubble-label">${esc(T.labels[sec.id])}</div>`;
    field.appendChild(el);
    bubbles.push({ el, bx: p.x, by: p.y, sec });
  });
})();

/* ---------- Drag physics + fisheye ---------- */
const canvas = document.getElementById('canvas');
let curX = 0, curY = 0, targetX = 0, targetY = 0, velX = 0, velY = 0;
let dragging = false, moved = false, downBubble = null;
let startPX = 0, startPY = 0, startOX = 0, startOY = 0, lastPX = 0, lastPY = 0;

function extents(){
  let mx = 0, my = 0;
  bubbles.forEach(b => { mx = Math.max(mx, Math.abs(b.bx)); my = Math.max(my, Math.abs(b.by)); });
  return { mx: mx + BUBBLE_D * 0.3, my: my + BUBBLE_D * 0.3 };
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
function clampTarget(){
  const e = extents();
  targetX = clamp(targetX, -e.mx, e.mx);
  targetY = clamp(targetY, -e.my, e.my);
}

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; moved = false;
  downBubble = e.target.closest('.bubble');       // remember what we pressed
  canvas.classList.add('dragging');
  startPX = lastPX = e.clientX; startPY = lastPY = e.clientY;
  startOX = targetX; startOY = targetY; velX = velY = 0;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - startPX, dy = e.clientY - startPY;
  if (Math.hypot(dx, dy) > 6) { moved = true; hideHint(); }
  targetX = startOX + dx; targetY = startOY + dy; clampTarget();
  velX = e.clientX - lastPX; velY = e.clientY - lastPY;
  lastPX = e.clientX; lastPY = e.clientY;
});
let lastOpen = 0;
function tryOpen(i){                                  // debounced so pointerup + click can't double-fire
  const now = Date.now();
  if (now - lastOpen < 500) return;
  lastOpen = now;
  focusBubble(bubbles[i], bubbles[i].sec);
}
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false; canvas.classList.remove('dragging');
  if (!moved && downBubble && downBubble.dataset.idx != null) tryOpen(+downBubble.dataset.idx);
  downBubble = null;
});
canvas.addEventListener('pointercancel', () => { dragging = false; canvas.classList.remove('dragging'); });
/* Universal fallback (mouse/touch/pen + older browsers): a plain click also opens a bubble */
canvas.addEventListener('click', (e) => {
  if (moved) return;                                 // ignore the click that ends a drag
  const b = e.target.closest('.bubble');
  if (b && b.dataset.idx != null) tryOpen(+b.dataset.idx);
});

function scaleFor(dist){
  const R = Math.min(window.innerWidth, window.innerHeight);
  const far = R * 0.6;
  const s = 1.12 - 0.62 * clamp(dist / far, 0, 1.15);
  return clamp(s, 0.4, 1.14);
}
function opacityFor(dist){
  const R = Math.min(window.innerWidth, window.innerHeight);
  return clamp(1 - (dist - R * 0.42) / (R * 0.55), 0.12, 1);
}
function frame(){
  if (!dragging && (Math.abs(velX) > 0.15 || Math.abs(velY) > 0.15)) {
    targetX += velX; targetY += velY; clampTarget();
    velX *= 0.9; velY *= 0.9;
  }
  curX += (targetX - curX) * 0.18;
  curY += (targetY - curY) * 0.18;
  field.style.transform = `translate(${curX}px, ${curY}px)`;
  for (const b of bubbles){
    const dx = curX + b.bx, dy = curY + b.by;
    const dist = Math.hypot(dx, dy);
    b.el.style.transform = `translate(-50%, -50%) scale(${scaleFor(dist)})`;
    b.el.style.opacity = opacityFor(dist);
    b.el.style.zIndex = Math.round(2000 - dist);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function focusBubble(b, sec){
  const e = extents();
  targetX = clamp(-b.bx, -e.mx, e.mx);
  targetY = clamp(-b.by, -e.my, e.my);
  setTimeout(() => openSection(sec), 220);
}
window.addEventListener('resize', clampTarget);

/* ---------- Full-screen views ---------- */
const overlay = document.getElementById('overlay');
const overlayBody = document.getElementById('overlay-body');
const profileOverlay = document.getElementById('profile-overlay');
const profileBody = document.getElementById('profile-body');
let currentSec = null, currentProfile = null;

function openSection(sec){
  currentSec = sec;
  overlayBody.innerHTML = sec.render();
  overlayBody.scrollTop = 0;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  if (sec.mount) sec.mount();
}
function closeOverlay(){ overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true'); currentSec = null; }
function closeProfile(){ profileOverlay.classList.remove('open'); profileOverlay.setAttribute('aria-hidden','true'); currentProfile = null; }

document.getElementById('overlay-close').addEventListener('click', closeOverlay);
document.getElementById('profile-close').addEventListener('click', closeProfile);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (profileOverlay.classList.contains('open')) closeProfile(); else if (overlay.classList.contains('open')) closeOverlay(); }
});

/* ---------- Mounts ---------- */
function mountStaff(){
  overlayBody.querySelectorAll('.staff-mini').forEach(el => {
    el.addEventListener('click', () => openProfile(window.__staffSorted[+el.dataset.i]));
  });
}
function openProfile(m){
  currentProfile = m;
  const links = [
    m.orcid && `<a class="plink" href="${m.orcid}" target="_blank" rel="noopener">🧬 ORCID</a>`,
    m.scholar && `<a class="plink" href="${m.scholar}" target="_blank" rel="noopener">📚 Scholar</a>`,
    m.linkedin && `<a class="plink" href="${m.linkedin}" target="_blank" rel="noopener">💼 LinkedIn</a>`,
    m.email && `<a class="plink" href="mailto:${m.email}" rel="noopener">✉️ Email</a>`,
    m.contact && `<a class="plink" href="tel:${m.contact.replace(/\s/g,'')}">📞 Call</a>`
  ].filter(Boolean).join('');
  profileBody.innerHTML = `
    <div class="profile-top">
      ${avatar(m,'profile-ava')}
      <div><h2>${esc(m.name)}</h2><div class="profile-role">${esc(m.role)}</div><span class="profile-badge">${esc(m.badge)}</span></div>
    </div>
    <div class="profile-section-label">${esc(T.profile.research)}</div>
    <p class="profile-research">${esc(m.research || '—')}</p>
    <div class="profile-section-label">${esc(T.profile.background)}</div>
    <div class="profile-edu">${esc(m.education || '—')}</div>
    <div class="profile-section-label">${esc(T.profile.links)}</div>
    <div class="profile-links">${links || `<span style="color:var(--text-dim);font-size:.85rem">${esc(T.profile.nolinks)}</span>`}</div>`;
  profileBody.scrollTop = 0;
  profileOverlay.classList.add('open');
  profileOverlay.setAttribute('aria-hidden', 'false');
}
function mountCurriculum(){
  const tabs = overlayBody.querySelectorAll('.year-tab');
  const panes = overlayBody.querySelectorAll('.year-pane');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    panes.forEach(p => p.classList.remove('active'));
    t.classList.add('active');
    overlayBody.querySelector(`.year-pane[data-y="${t.dataset.y}"]`).classList.add('active');
  }));
}
function mountTools(){
  const c = T.calc;
  const $ = id => document.getElementById(id);
  const absent = $('w-absent'), hpw = $('w-hpw'), result = $('w-result');
  const pctEl = $('w-pct'), statusEl = $('w-status'), totalEl = $('w-total'), attendEl = $('w-attend');
  const fmt = (n) => (Math.round(n * 10) / 10).toString();
  function update(){
    let a = parseFloat(absent.value), h = parseFloat(hpw.value);
    if (isNaN(a) || a < 0) a = 0;
    if (isNaN(h) || h <= 0){
      pctEl.textContent = '—'; statusEl.textContent = c.enterHpw; totalEl.textContent = '—'; attendEl.textContent = '—';
      result.className = 'calc-result warn'; return;
    }
    const semHours = h * 15;
    let pct = (a / semHours) * 100; if (pct > 100) pct = 100;
    pctEl.textContent = fmt(pct) + '%';
    totalEl.textContent = fmt(semHours);
    attendEl.textContent = fmt(100 - pct) + '%';
    result.className = 'calc-result ' + (pct > 10 ? 'bad' : pct >= 8 ? 'warn' : 'ok');
    statusEl.textContent = pct > 10 ? c.over : pct >= 8 ? c.close : c.within;
  }
  [absent, hpw].forEach(el => { el.addEventListener('input', update); el.addEventListener('change', update); });
  $('w-go').addEventListener('click', update);
  $('w-rst').addEventListener('click', () => { absent.value = ''; hpw.value = ''; absent.focus(); update(); });
  update();
}

/* ---------- Theme engine ---------- */
const THEMES = ['light', 'dark', 'aurora'];
const THEME_ICON = { light:'☀️', dark:'🌙', aurora:'✨' };
const themeBtn = document.getElementById('theme-btn');
function applyTheme(t){
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.textContent = THEME_ICON[t];
  localStorage.setItem('watch-theme', t);
}
themeBtn.addEventListener('click', () => {
  applyTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);
});

/* ---------- Language engine ---------- */
const langBtn = document.getElementById('lang-btn');
const langMenu = document.getElementById('lang-menu');
function applyLang(l){
  lang = l; T = I18N[l];
  localStorage.setItem('watch-lang', l);
  document.documentElement.setAttribute('lang', l);
  document.documentElement.setAttribute('dir', T.dir);
  langBtn.textContent = l.toUpperCase() + ' ▾';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (T[k]) el.textContent = T[k];
  });
  bubbles.forEach(b => { b.el.querySelector('.bubble-label').textContent = T.labels[b.sec.id]; });
  langMenu.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  if (overlay.classList.contains('open') && currentSec) openSection(currentSec);
  if (profileOverlay.classList.contains('open') && currentProfile) openProfile(currentProfile);
}
langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = langMenu.classList.toggle('open');
  langBtn.setAttribute('aria-expanded', open);
});
langMenu.querySelectorAll('button').forEach(b => {
  b.addEventListener('click', () => { applyLang(b.dataset.lang); langMenu.classList.remove('open'); langBtn.setAttribute('aria-expanded','false'); });
});
document.addEventListener('click', () => { langMenu.classList.remove('open'); langBtn.setAttribute('aria-expanded','false'); });

/* ---------- Header / splash ---------- */
document.getElementById('recenter').addEventListener('click', () => { targetX = 0; targetY = 0; });
const hint = document.getElementById('hint');
let hintHidden = false;
function hideHint(){ if (!hintHidden){ hintHidden = true; hint.classList.add('gone'); } }
setTimeout(hideHint, 6000);
const splash = document.getElementById('splash');
function dismissSplash(){ splash.classList.add('hidden'); setTimeout(() => { splash.style.display = 'none'; }, 650); }
document.getElementById('splash-enter').addEventListener('click', dismissSplash);
splash.addEventListener('click', dismissSplash);   // clicking anywhere on the splash also enters (laptop-safe)

/* ---------- Init ---------- */
applyTheme(theme);
applyLang(lang);
