// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Language Switcher
const langSwitcher = document.getElementById('lang-switcher');
const translations = {
  ar: {
    ar_color: 'تلوين AR',
    qr_scanner: 'ماسح QR',
    flashlight: 'المصباح',
    level: 'الميزان',
    unit_converter: 'محول الوحدات',
    notepad: 'المفكرة',
    compass: 'البوصلة',
    timer: 'المؤقت',
    calculator: 'الحاسبة',
    weather: 'الطقس'
  },
  en: {
    ar_color: 'AR Color Paint',
    qr_scanner: 'QR Scanner',
    flashlight: 'Flashlight',
    level: 'Level',
    unit_converter: 'Unit Converter',
    notepad: 'Notepad',
    compass: 'Compass',
    timer: 'Timer',
    calculator: 'Calculator',
    weather: 'Weather'
  },
  fr: {
    ar_color: 'Peinture AR',
    qr_scanner: 'Scanner QR',
    flashlight: 'Lampe Torche',
    level: 'Niveau',
    unit_converter: 'Convertisseur',
    notepad: 'Bloc-notes',
    compass: 'Boussole',
    timer: 'Minuteur',
    calculator: 'Calculatrice',
    weather: 'Météo'
  }
};

const savedLang = localStorage.getItem('lang') || 'ar';
langSwitcher.value = savedLang;
updateLanguage(savedLang);

langSwitcher.addEventListener('change', (e) => {
  const lang = e.target.value;
  localStorage.setItem('lang', lang);
  updateLanguage(lang);
});

function updateLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}
