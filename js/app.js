/* OxyCare – proposition 7 : WhatsApp, en-tête, français / arabe */
const WHATSAPP = "212677447844";

const MESSAGES = {
  fr: {
    hero: "Bonjour OxyCare, je souhaite des informations.",
    seniors: "Bonjour OxyCare, je souhaite un accompagnement pour un proche âgé.",
    admin: "Bonjour OxyCare, j’ai besoin d’aide pour une démarche (CNSS, AMO, Moukataâ).",
    auto: "Bonjour OxyCare, je souhaite confier la gestion de mon véhicule.",
    mre: "Bonjour OxyCare, je suis MRE et l’offre Marhaba Bkoum m’intéresse.",
  },
  ar: {
    hero: "السلام عليكم OxyCare، بغيت شي معلومات.",
    seniors: "السلام عليكم OxyCare، بغيت مرافقة لواحد من الوالدين.",
    admin: "السلام عليكم OxyCare، محتاج مساعدة فشي إجراء إداري (CNSS، AMO، المقاطعة).",
    auto: "السلام عليكم OxyCare، بغيت نعطيكم تسيير الطوموبيل ديالي.",
    mre: "السلام عليكم OxyCare، أنا من مغاربة العالم وعرض مرحبا بكم كيهمني.",
  },
};

const AR = {
  "nav.how": "كيفاش كنخدمو",
  "nav.services": "الخدمات",
  "nav.contact": "تواصل معنا",
  "hero.tag": "أكدال · الرباط",
  "hero.title": "حدا والديك، فاش ما تقدرش تكون معاهم.",
  "hero.lead": "مرافقة كبار السن، الإجراءات الإدارية واللوجستيك ديال كل نهار، مع أخبار على واتساب من بعد كل تدخل.",
  "hero.cta": "تواصل مع OxyCare على واتساب",
  "how.title": "كيفاش كنخدمو",
  "how.1t": "كتكتب لينا",
  "how.1p": "على واتساب ولا فالتيليفون، كتشرح لينا الحاجة ديالك فكلمات قليلة.",
  "how.2t": "كنقترحو عليك حل",
  "how.2p": "اقتراح واضح، فيه المراحل والثمن، بلا أي التزام.",
  "how.3t": "كنخدمو وكنعلموك",
  "how.3p": "تصاور، المراحل اللي تدارت والخطوات الجاية: كتبقى عارف كلشي حتى إلا كنتي بعيد.",
  "srv.title": "الخدمات ديالنا",
  "srv.1t": "مرافقة كبار السن",
  "srv.1p": "مواعيد الطبيب، التقضية، الخرجات والزيارات. كنحترمو الإيقاع والاختيارات ديال كل واحد.",
  "srv.2t": "الإجراءات الإدارية",
  "srv.2p": "CNSS، AMO، المقاطعة: كنوجدو الملفات، كنوقفو فالصف وكنتبعو كل طلب حتى للآخر.",
  "srv.3t": "تسيير الطوموبيل",
  "srv.3p": "الصيانة، الفحص التقني، التأمين والفينييت: كناخدو الطوموبيل وكنرجعوها ليك، مع تقرير.",
  "srv.4t": "مرحبا بكم، لمغاربة العالم",
  "srv.4p": "الاستقبال، الإجراءات والكونسيرجري موجدين قبل ما توصل للمغرب، باش تستمتع بالعطلة مع العائلة.",
  "srv.cta": "هضر معانا على واتساب",
  "quote": "ثقتكم، هي التزامنا.",
  "ct.title": "هضر معانا على الوضعية ديالك",
  "ct.lead": "جواب سريع، بالدارجة ولا بالفرنسية.",
  "ct.call": "اتصل",
  "ct.mail": "البريد الإلكتروني",
  "ft.addr": "أكدال، الرباط، المغرب",
};

const $$ = s => [...document.querySelectorAll(s)];
const FR = {};
$$("[data-i18n]").forEach(el => { FR[el.dataset.i18n] = el.textContent; });

const langBtn = document.getElementById("lang");

function applyLang(lang) {
  const dict = lang === "ar" ? AR : FR;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { const t = dict[el.dataset.i18n]; if (t) el.textContent = t; });
  $$("[data-wa]").forEach(a => {
    a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGES[lang][a.dataset.wa] || MESSAGES[lang].hero)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
  langBtn.textContent = lang === "ar" ? "Français" : "عربي";
  langBtn.setAttribute("aria-label", lang === "ar" ? "Passer en français" : "التبديل إلى العربية");
  try { localStorage.setItem("oxycare-lang", lang); } catch (e) {}
}

let saved = "fr";
try { saved = localStorage.getItem("oxycare-lang") || "fr"; } catch (e) {}
applyLang(saved);
langBtn.addEventListener("click", () => applyLang(document.documentElement.lang === "ar" ? "fr" : "ar"));

/* En-tête opaque après le haut de page */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 60);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

$$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
