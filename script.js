// ===== WhatsApp number (international format, no + or spaces) =====
const WHATSAPP_NUMBER = "212660576239";

// ===== Texts in 4 languages =====
const T = {
  ar: {
    nav_video: "الفيديو", nav_services: "خدماتنا", nav_minerals: "المعادن", nav_about: "شراكات", nav_contact: "اتصل بنا",
    tagline: "فرص منجمية، قيمة مستدامة",
    hero_title: "نقل وتوصيل المعادن والخامات من المنجم إلى وجهتك",
    hero_q1: "عندك خامات تحتاج نقلها؟",
    hero_q2: "نحمّل وننقل ونسلّم شحنتك بأمان وفي الوقت المحدد. كما نربط البائعين بالمشترين في قطاع المعادن.",
    cta_whatsapp: "تواصل عبر واتساب", cta_more: "شاهد الفيديو",
    video_title: "من المنجم إلى وجهتك",
    video_text: "شاهد كيف نعمل: تحميل الخامات في موقع المنجم، ثم نقلها بشاحناتنا نحو المصانع والموانئ أو أي وجهة تختارها.",
    srv_1: "تحميل الخامات في موقع المنجم",
    srv_2: "النقل بالشاحنات إلى الوجهة المطلوبة",
    srv_3: "تسليم آمن وفي الوقت المحدد",
    services_title: "خدمات توصيل المعادن",
    services_text: "نوفر خدمة نقل وتوصيل المعادن والخامات من المنجم إلى المشتري بشاحناتنا، بشكل آمن ومنظم وفي الوقت المحدد.",
    legal_title: "حماية قانونية للصفقات",
    legal_text: "أي تعاون أو صفقة تتم من خلال اتفاقية أو عقد قانوني مكتوب بين الأطراف المعنية، يحدد بوضوح الحقوق والالتزامات وشروط المعاملة، بما في ذلك السرية، عدم تجاوز الأطراف، وشروط المقابل التجاري عند الاتفاق عليه.",
    minerals_title: "المعادن والخامات التي ننقلها",
    m_gold: "ذهب", m_silver: "فضة", m_copper: "نحاس", m_iron: "حديد",
    m_manganese: "منغنيز", m_ironoxide: "أكسيد الحديد", m_other: "معادن وخامات أخرى",
    about_title: "كما نتعاون أيضاً مع:",
    about_1: "أصحاب المناجم والمشاريع المنجمية الراغبين في البيع أو التفويت.",
    about_2: "مالكي الخامات والمعادن الراغبين في تسويق وبيع إنتاجهم.",
    about_3: "الشركات التي تبحث عن شريك استثماري أو تمويل لمشروع منجمي.",
    about_4: "المستثمرين الراغبين في الاستثمار في المناجم والمعادن.",
    about_5: "الشركات والمشترين الباحثين عن خامات معدنية بمواصفات وكميات محددة.",
    contact_title: "للتواصل والاستفسار",
    slogan: "معاً نبني فرص الغد",
    phone: "الهاتف",
    footer_text: "نقل وتوصيل المعادن والخامات بأمان وفي الوقت المحدد.",
    wa_online: "متصل الآن",
    wa_popup: "مرحباً 👋 كيف يمكننا مساعدتك؟",
    wa_start: "ابدأ المحادثة",
  },
  fr: {
    nav_video: "Vidéo", nav_services: "Services", nav_minerals: "Minerais", nav_about: "Partenariats", nav_contact: "Contact",
    tagline: "Des opportunités minières, une valeur durable",
    hero_title: "Transport et livraison de minerais, de la mine à votre destination",
    hero_q1: "Vous avez du minerai à transporter ?",
    hero_q2: "Nous chargeons, transportons et livrons votre marchandise en toute sécurité et dans les délais. Nous mettons aussi en relation vendeurs et acheteurs du secteur minier.",
    cta_whatsapp: "Contactez-nous sur WhatsApp", cta_more: "Voir la vidéo",
    video_title: "De la mine à votre destination",
    video_text: "Découvrez notre travail : chargement du minerai sur le site minier, puis transport par nos camions vers les usines, les ports ou toute destination de votre choix.",
    srv_1: "Chargement des minerais sur le site minier",
    srv_2: "Transport par camion jusqu'à la destination",
    srv_3: "Livraison sûre et dans les délais",
    services_title: "Services de livraison de minerais",
    services_text: "Nous assurons le transport et la livraison des minerais, de la mine jusqu'à l'acheteur, avec nos camions, en toute sécurité et dans les délais.",
    legal_title: "Protection juridique des transactions",
    legal_text: "Toute collaboration ou transaction se fait par un accord ou un contrat écrit entre les parties concernées, qui définit clairement les droits, les obligations et les conditions de l'opération, y compris la confidentialité, la non-contournement des parties et les conditions de rémunération convenues.",
    minerals_title: "Les minerais que nous transportons",
    m_gold: "Or", m_silver: "Argent", m_copper: "Cuivre", m_iron: "Fer",
    m_manganese: "Manganèse", m_ironoxide: "Oxyde de fer", m_other: "Autres minerais",
    about_title: "Nous collaborons aussi avec :",
    about_1: "Les propriétaires de mines et de projets miniers souhaitant vendre ou céder.",
    about_2: "Les détenteurs de minerais souhaitant commercialiser et vendre leur production.",
    about_3: "Les sociétés à la recherche d'un partenaire investisseur ou d'un financement minier.",
    about_4: "Les investisseurs souhaitant investir dans les mines et les minerais.",
    about_5: "Les entreprises et acheteurs recherchant des minerais aux spécifications et quantités précises.",
    contact_title: "Contact et renseignements",
    slogan: "Ensemble, construisons les opportunités de demain",
    phone: "Téléphone",
    footer_text: "Transport et livraison de minerais, en toute sécurité et dans les délais.",
    wa_online: "En ligne",
    wa_popup: "Bonjour 👋 Comment pouvons-nous vous aider ?",
    wa_start: "Démarrer la discussion",
  },
  en: {
    nav_video: "Video", nav_services: "Services", nav_minerals: "Minerals", nav_about: "Partnerships", nav_contact: "Contact",
    tagline: "Mining opportunities, lasting value",
    hero_title: "Mineral and ore transport, from the mine to your destination",
    hero_q1: "Do you have ore to transport?",
    hero_q2: "We load, transport and deliver your cargo safely and on time. We also connect sellers and buyers in the mining sector.",
    cta_whatsapp: "Chat on WhatsApp", cta_more: "Watch the video",
    video_title: "From the mine to your destination",
    video_text: "See how we work: ore is loaded at the mine site, then our trucks carry it to factories, ports or any destination you choose.",
    srv_1: "Loading ore at the mine site",
    srv_2: "Truck transport to your destination",
    srv_3: "Safe, on-time delivery",
    services_title: "Mineral delivery services",
    services_text: "We transport and deliver minerals and ores from the mine to the buyer with our trucks — safely, in an organised way and on time.",
    legal_title: "Legal protection for every deal",
    legal_text: "Every collaboration or deal is made through a written legal agreement or contract between the parties, clearly defining rights, obligations and terms — including confidentiality, non-circumvention, and the agreed commercial fee.",
    minerals_title: "Minerals & ores we transport",
    m_gold: "Gold", m_silver: "Silver", m_copper: "Copper", m_iron: "Iron",
    m_manganese: "Manganese", m_ironoxide: "Iron oxide", m_other: "Other minerals & ores",
    about_title: "We also work with:",
    about_1: "Owners of mines and mining projects who want to sell or transfer them.",
    about_2: "Owners of ores and minerals who want to market and sell their production.",
    about_3: "Companies looking for an investment partner or financing for a mining project.",
    about_4: "Investors who want to invest in mines and minerals.",
    about_5: "Companies and buyers looking for ores with specific specifications and quantities.",
    contact_title: "Contact & enquiries",
    slogan: "Together we build tomorrow's opportunities",
    phone: "Phone",
    footer_text: "Safe, on-time transport and delivery of minerals and ores.",
    wa_online: "Online now",
    wa_popup: "Hello 👋 How can we help you?",
    wa_start: "Start chat",
  },
  tr: {
    nav_video: "Video", nav_services: "Hizmetler", nav_minerals: "Madenler", nav_about: "İş Ortaklığı", nav_contact: "İletişim",
    tagline: "Maden fırsatları, kalıcı değer",
    hero_title: "Maden ve cevherlerin ocaktan varış noktanıza taşınması",
    hero_q1: "Taşınması gereken cevheriniz mi var?",
    hero_q2: "Yükünüzü güvenle ve zamanında yüklüyor, taşıyor ve teslim ediyoruz. Ayrıca maden sektöründe satıcıları alıcılarla buluşturuyoruz.",
    cta_whatsapp: "WhatsApp'tan yazın", cta_more: "Videoyu izleyin",
    video_title: "Maden ocağından varış noktanıza",
    video_text: "Nasıl çalıştığımızı izleyin: cevher maden sahasında yükleniyor, ardından kamyonlarımızla fabrikalara, limanlara veya seçtiğiniz herhangi bir yere taşınıyor.",
    srv_1: "Cevherin maden sahasında yüklenmesi",
    srv_2: "Varış noktasına kamyonla taşıma",
    srv_3: "Güvenli ve zamanında teslimat",
    services_title: "Maden taşımacılığı hizmetleri",
    services_text: "Maden ve cevherleri kendi kamyonlarımızla ocaktan alıcıya kadar güvenli, düzenli ve zamanında taşıyor ve teslim ediyoruz.",
    legal_title: "İşlemlerde hukuki güvence",
    legal_text: "Her iş birliği veya işlem, taraflar arasında yazılı bir sözleşmeyle yapılır. Bu sözleşme; gizlilik, tarafların atlanmaması ve kararlaştırılan ticari bedel dahil olmak üzere hakları, yükümlülükleri ve koşulları açıkça belirler.",
    minerals_title: "Taşıdığımız maden ve cevherler",
    m_gold: "Altın", m_silver: "Gümüş", m_copper: "Bakır", m_iron: "Demir",
    m_manganese: "Manganez", m_ironoxide: "Demir oksit", m_other: "Diğer maden ve cevherler",
    about_title: "Ayrıca şu taraflarla da çalışıyoruz:",
    about_1: "Madenlerini veya maden projelerini satmak ya da devretmek isteyen sahipler.",
    about_2: "Üretimlerini pazarlamak ve satmak isteyen cevher sahipleri.",
    about_3: "Maden projesi için yatırım ortağı veya finansman arayan şirketler.",
    about_4: "Madencilik sektörüne yatırım yapmak isteyen yatırımcılar.",
    about_5: "Belirli özelliklerde ve miktarlarda cevher arayan şirketler ve alıcılar.",
    contact_title: "İletişim ve bilgi",
    slogan: "Yarının fırsatlarını birlikte inşa ediyoruz",
    phone: "Telefon",
    footer_text: "Maden ve cevherlerin güvenli ve zamanında taşınması.",
    wa_online: "Çevrimiçi",
    wa_popup: "Merhaba 👋 Size nasıl yardımcı olabiliriz?",
    wa_start: "Sohbeti başlat",
  },
};

// ===== Apply a language =====
function setLang(lang, save) {
  if (!T[lang]) lang = "ar";
  const dict = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang));
  if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
}

document.querySelectorAll(".lang-switch button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang, true)));

// First visit: use the visitor's phone/browser language (Arabic if not supported).
// After they choose a language with the buttons, that choice is remembered.
function detectLang() {
  try { const saved = localStorage.getItem("lang"); if (saved && T[saved]) return saved; } catch (e) {}
  const langs = navigator.languages || [navigator.language || ""];
  for (const l of langs) {
    const code = (l || "").slice(0, 2).toLowerCase();
    if (T[code]) return code;
  }
  return "ar";
}
setLang(detectLang(), false);

// ===== WhatsApp links (opens app on phone, WhatsApp Web on computer) =====
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = "https://wa.me/" + WHATSAPP_NUMBER;
});

// ===== Presentation video: big play button, then normal controls =====
const video = document.getElementById("promoVideo");
const frame = document.getElementById("videoFrame");
document.getElementById("playBtn").addEventListener("click", () => {
  video.controls = true;
  frame.classList.add("playing");
  video.play();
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
