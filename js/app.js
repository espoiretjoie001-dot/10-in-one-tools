const langData = {
  en: {
    app_title: "UtilityX",
    ar_color_title: "AR Color Paint", ar_color_desc: "Try colors on your wall",
    qr_title: "QR Scanner", qr_desc: "Scan & Create",
    flash_title: "Flashlight", flash_desc: "Normal + SOS",
    level_title: "Spirit Level", level_desc: "Horizontal & Vertical",
    convert_title: "Unit Converter", convert_desc: "Weight, Length, Temp",
    notes_title: "Quick Notes", notes_desc: "Save ideas instantly",
    compass_title: "Compass & GPS", compass_desc: "Coordinates + Qibla",
    ruler_title: "AR Ruler", ruler_desc: "Measure with camera",
    timer_title: "Timer & Stopwatch", timer_desc: "For cooking & sports",
    magnify_title: "Magnifier", magnify_desc: "Zoom & Mirror"
  },
  ar: {
    app_title: "يوتيليتي إكس",
    ar_color_title: "تلوين AR", ar_color_desc: "جرب الألوان على الحائط",
    qr_title: "ماسح QR", qr_desc: "مسح و إنشاء",
    flash_title: "مصباح يدوي", flash_desc: "عادي + SOS",
    level_title: "ميزان الماء", level_desc: "أفقي و عمودي",
    convert_title: "محول الوحدات", convert_desc: "وزن، طول، حرارة",
    notes_title: "مفكرة سريعة", notes_desc: "احفظ أفكارك فورا",
    compass_title: "بوصلة و GPS", compass_desc: "إحداثيات + قبلة",
    ruler_title: "مسطرة AR", ruler_desc: "قياس بالكاميرا",
    timer_title: "مؤقت و ساعة", timer_desc: "للطبخ و الرياضة",
    magnify_title: "مكبر", magnify_desc: "تكبير و مرآة"
  },
  fr: {
    app_title: "UtilityX",
    ar_color_title: "Peinture AR", ar_color_desc: "Essayez les couleurs sur votre mur",
    qr_title: "Scanner QR", qr_desc: "Scanner et Créer",
    flash_title: "Lampe Torche", flash_desc: "Normal + SOS",
    level_title: "Niveau à Bulle", level_desc: "Horizontal et Vertical",
    convert_title: "Convertisseur", convert_desc: "Poids, Longueur, Temp",
    notes_title: "Notes Rapides", notes_desc: "Enregistrez vos idées",
    compass_title: "Boussole & GPS", compass_desc: "Coordonnées + Qibla",
    ruler_title: "Règle AR", ruler_desc: "Mesurer avec caméra",
    timer_title: "Minuteur", timer_desc: "Pour cuisine & sport",
    magnify_title: "Loupe", magnify_desc: "Zoom & Miroir"
  },
  es: {
    app_title: "UtilityX",
    ar_color_title: "Pintura AR", ar_color_desc: "Prueba colores en tu pared",
    qr_title: "Escáner QR", qr_desc: "Escanear y Crear",
    flash_title: "Linterna", flash_desc: "Normal + SOS",
    level_title: "Nivel de Burbuja", level_desc: "Horizontal y Vertical",
    convert_title: "Convertidor", convert_desc: "Peso, Longitud, Temp",
    notes_title: "Notas Rápidas", notes_desc: "Guarda ideas al instante",
    compass_title: "Brújula y GPS", compass_desc: "Coordenadas + Qibla",
    ruler_title: "Regla AR", ruler_desc: "Medir con cámara",
    timer_title: "Temporizador", timer_desc: "Para cocina y deportes",
    magnify_title: "Lupa", magnify_desc: "Zoom y Espejo"
  },
  hi: {
    app_title: "यूटिलिटीएक्स",
    ar_color_title: "AR रंग", ar_color_desc: "अपनी दीवार पर रंग आज़माएं",
    qr_title: "QR स्कैनर", qr_desc: "स्कैन और बनाएं",
    flash_title: "टॉर्च", flash_desc: "सामान्य + SOS",
    level_title: "स्पिरिट लेवल", level_desc: "क्षैतिज और ऊर्ध्वाधर",
    convert_title: "यूनिट कनवर्टर", convert_desc: "वजन, लंबाई, तापमान",
    notes_title: "त्वरित नोट्स", notes_desc: "तुरंत विचार सहेजें",
    compass_title: "कम्पास और GPS", compass_desc: "निर्देशांक + किबला",
    ruler_title: "AR रूलर", ruler_desc: "कैमरे से मापें",
    timer_title: "टाइमर", timer_desc: "खाना पकाने और खेल के लिए",
    magnify_title: "मैग्निफायर", magnify_desc: "ज़ूम और मिरर"
  }
};

function setLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    if (langData[lang] && langData[lang][key]) {
      el.textContent = langData[lang][key];
    }
  });
  localStorage.setItem('lang', lang);
}

function toggleTheme() {
  const isLight = document.body.classList.contains('light');
  if (isLight) {
    document.body.classList.remove('light');
    localStorage.setItem('theme', 'dark');
    document.querySelector('.theme-icon').textContent = '☀️';
  } else {
    document.body.classList.add('light');
    localStorage.setItem('theme', 'light');
    document.querySelector('.theme-icon').textContent = '🌙';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('lang') || 'en';
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  document.getElementById('lang-switcher').value = savedLang;
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    document.querySelector('.theme-icon').textContent = '🌙';
  }
  setLang(savedLang);

  document.getElementById('lang-switcher').addEventListener('change', e => setLang(e.target.value));
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  
  document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('click', () => {
      const tool = card.getAttribute('data-tool');
      // من بعد غادي نبدلو alert ب window.location.href
      alert('Opening ' + tool + ' - Coming next!');
    });
  });
});
