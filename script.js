// ===== WhatsApp number (international format, no + or spaces) =====
const WHATSAPP_NUMBER = "212661828085";

// ===== Texts in 3 languages =====
const T = {
  ar: {
    nav_about: "من نحن", nav_minerals: "المعادن", nav_services: "خدماتنا", nav_contact: "اتصل بنا",
    hero_title: "فرص استثمار وشراكات في قطاع المناجم والمعادن",
    hero_q1: "هل لديك منجم للبيع؟",
    hero_q2: "أو خامة معدنية؟ أو تبحث عن شريك أو مستثمر؟",
    cta_whatsapp: "تواصل عبر واتساب", cta_more: "اكتشف المزيد",
    about_title: "تعلن شركة AIT SULEIMAN-EX عن فتح باب التعاون مع:",
    about_1: "أصحاب المناجم والمشاريع المنجمية الراغبين في البيع أو التفويت.",
    about_2: "مالكي الخامات والمعادن الراغبين في تسويق وبيع إنتاجهم.",
    about_3: "الشركات التي تبحث عن شريك استثماري أو تمويل لمشروع منجمي.",
    about_4: "المستثمرين الراغبين في الاستثمار في المناجم والمعادن.",
    about_5: "الشركات والمشترين الباحثين عن خامات معدنية بمواصفات وكميات محددة.",
    minerals_title: "المعادن والخامات",
    m_gold: "ذهب", m_silver: "فضة", m_copper: "نحاس", m_iron: "حديد",
    m_manganese: "منغنيز", m_ironoxide: "أكسيد الحديد", m_other: "معادن وخامات أخرى",
    nav_videos: "فيديوهات",
    services_title: "خدمات توصيل المعادن",
    services_text: "نوفر خدمة نقل وتوصيل المعادن والخامات من المنجم إلى المشتري بشاحناتنا، بشكل آمن ومنظم وفي الوقت المحدد.",
    srv_1: "تحميل الخامات في موقع المنجم",
    srv_2: "النقل بالشاحنات إلى الوجهة المطلوبة",
    srv_3: "تسليم آمن وفي الوقت المحدد",
    videos_title: "من أعمالنا في الميدان",
    videos_sub: "شاهد عمليات التحميل والنقل التي نقوم بها",
    legal_title: "حماية قانونية للصفقات",
    legal_text: "أي تعاون أو صفقة تتم من خلال اتفاقية أو عقد قانوني مكتوب بين الأطراف المعنية، يحدد بوضوح الحقوق والالتزامات وشروط المعاملة، بما في ذلك السرية، عدم تجاوز الأطراف، وشروط المقابل التجاري عند الاتفاق عليه.",
    contact_title: "للتواصل والاستفسار",
    slogan: "معاً نبني فرص الغد",
    phone: "الهاتف",
    footer_text: "نربط الفرص المنجمية بالمستثمرين والمشترين.",
    wa_online: "متصل الآن",
    wa_popup: "مرحباً 👋 كيف يمكننا مساعدتك؟",
    wa_start: "ابدأ المحادثة",
  },
  fr: {
    nav_about: "À propos", nav_minerals: "Minerais", nav_services: "Services", nav_contact: "Contact",
    hero_title: "Opportunités d'investissement et de partenariat dans le secteur minier",
    hero_q1: "Vous avez une mine à vendre ?",
    hero_q2: "Un minerai ? Vous cherchez un partenaire ou un investisseur ?",
    cta_whatsapp: "Contactez-nous sur WhatsApp", cta_more: "En savoir plus",
    about_title: "AIT SULEIMAN-EX ouvre la porte à la collaboration avec :",
    about_1: "Les propriétaires de mines et de projets miniers souhaitant vendre ou céder.",
    about_2: "Les détenteurs de minerais souhaitant commercialiser et vendre leur production.",
    about_3: "Les sociétés à la recherche d'un partenaire investisseur ou d'un financement minier.",
    about_4: "Les investisseurs souhaitant investir dans les mines et les minerais.",
    about_5: "Les entreprises et acheteurs recherchant des minerais aux spécifications et quantités précises.",
    minerals_title: "Minerais et métaux",
    m_gold: "Or", m_silver: "Argent", m_copper: "Cuivre", m_iron: "Fer",
    m_manganese: "Manganèse", m_ironoxide: "Oxyde de fer", m_other: "Autres minerais",
    nav_videos: "Vidéos",
    services_title: "Services de livraison de minerais",
    services_text: "Nous assurons le transport et la livraison des minerais, de la mine jusqu'à l'acheteur, avec nos camions, en toute sécurité et dans les délais.",
    srv_1: "Chargement des minerais sur le site minier",
    srv_2: "Transport par camion jusqu'à la destination",
    srv_3: "Livraison sûre et dans les délais",
    videos_title: "Nos travaux sur le terrain",
    videos_sub: "Découvrez nos opérations de chargement et de transport",
    legal_title: "Protection juridique des transactions",
    legal_text: "Toute collaboration ou transaction se fait par un accord ou un contrat écrit entre les parties concernées, qui définit clairement les droits, les obligations et les conditions de l'opération, y compris la confidentialité, la non-contournement des parties et les conditions de rémunération convenues.",
    contact_title: "Contact et renseignements",
    slogan: "Ensemble, construisons les opportunités de demain",
    phone: "Téléphone",
    footer_text: "Nous relions les opportunités minières aux investisseurs et aux acheteurs.",
    wa_online: "En ligne",
    wa_popup: "Bonjour 👋 Comment pouvons-nous vous aider ?",
    wa_start: "Démarrer la discussion",
  },
  en: {
    nav_about: "About", nav_minerals: "Minerals", nav_services: "Services", nav_contact: "Contact",
    hero_title: "Investment and partnership opportunities in mining and minerals",
    hero_q1: "Do you have a mine for sale?",
    hero_q2: "Or mineral ore? Looking for a partner or an investor?",
    cta_whatsapp: "Chat on WhatsApp", cta_more: "Learn more",
    about_title: "AIT SULEIMAN-EX is open to working with:",
    about_1: "Owners of mines and mining projects who want to sell or transfer them.",
    about_2: "Owners of ores and minerals who want to market and sell their production.",
    about_3: "Companies looking for an investment partner or financing for a mining project.",
    about_4: "Investors who want to invest in mines and minerals.",
    about_5: "Companies and buyers looking for ores with specific specifications and quantities.",
    minerals_title: "Minerals & ores",
    m_gold: "Gold", m_silver: "Silver", m_copper: "Copper", m_iron: "Iron",
    m_manganese: "Manganese", m_ironoxide: "Iron oxide", m_other: "Other minerals & ores",
    nav_videos: "Videos",
    services_title: "Mineral delivery services",
    services_text: "We transport and deliver minerals and ores from the mine to the buyer with our trucks — safely, in an organised way and on time.",
    srv_1: "Loading ore at the mine site",
    srv_2: "Truck transport to your destination",
    srv_3: "Safe, on-time delivery",
    videos_title: "Our work in the field",
    videos_sub: "See our loading and transport operations",
    legal_title: "Legal protection for every deal",
    legal_text: "Every collaboration or deal is made through a written legal agreement or contract between the parties, clearly defining rights, obligations and terms — including confidentiality, non-circumvention, and the agreed commercial fee.",
    contact_title: "Contact & enquiries",
    slogan: "Together we build tomorrow's opportunities",
    phone: "Phone",
    footer_text: "Connecting mining opportunities with investors and buyers.",
    wa_online: "Online now",
    wa_popup: "Hello 👋 How can we help you?",
    wa_start: "Start chat",
  },
};

// ===== Apply a language =====
function setLang(lang) {
  const dict = T[lang] || T.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang-switch button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang)));

let startLang = "ar";
try { startLang = localStorage.getItem("lang") || "ar"; } catch (e) {}
setLang(startLang);

// ===== WhatsApp links (opens app on phone, WhatsApp Web on computer) =====
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = "https://wa.me/" + WHATSAPP_NUMBER;
});

// ===== WhatsApp popup: appears after 4 seconds, can be closed =====
const popup = document.getElementById("waPopup");
let popupClosed = false;
try { popupClosed = sessionStorage.getItem("waClosed") === "1"; } catch (e) {}
if (!popupClosed) setTimeout(() => popup.classList.add("show"), 4000);
document.getElementById("waPopupClose").addEventListener("click", () => {
  popup.classList.remove("show");
  try { sessionStorage.setItem("waClosed", "1"); } catch (e) {}
});

// ===== Mobile menu =====
const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

document.getElementById("year").textContent = new Date().getFullYear();
