import './style.css'

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.benefits': 'Why Adopt?',
    'nav.gallery': 'Our Friends',
    'nav.contact': 'Contact Us',
    'hero.title.start': 'Find Your New',
    'hero.title.highlight': 'Best Friend',
    'hero.subtitle': 'Open your heart and home to a furry companion. Experience the unconditional love that only a rescue pet can give.',
    'hero.cta_primary': 'Adopt Now',
    'hero.cta_secondary': 'Learn More',
    'benefits.title': 'Why Adopt?',
    'benefits.subtitle': 'Adopting a pet is a rewarding experience that changes lives.',
    'benefits.card1.title': 'Save a Life',
    'benefits.card1.desc': 'By adopting, you\'re giving a second chance to a deserving animal.',
    'benefits.card2.title': 'Unconditional Love',
    'benefits.card2.desc': 'Rescue pets are known for their immense gratitude and loyalty.',
    'benefits.card3.title': 'Support Shelters',
    'benefits.card3.desc': 'Your adoption helps shelters rescue and care for more animals.',
    'gallery.title': 'Meet Our Friends',
    'gallery.subtitle': 'These cuties are waiting for a forever home.',
    'pet.age.2y': '2 years',
    'pet.age.4m': '4 months',
    'pet.age.3y': '3 years',
    'pet.gender.female': 'Female',
    'pet.gender.male': 'Male',
    'footer.tagline': 'Connecting pets with loving families.',
    'footer.copyright': '© 2024 PawPal Adoption. All rights reserved.'
  },
  pt: {
    'nav.home': 'Início',
    'nav.benefits': 'Por que Adotar?',
    'nav.gallery': 'Nossos Amigos',
    'nav.contact': 'Fale Conosco',
    'hero.title.start': 'Encontre seu Novo',
    'hero.title.highlight': 'Melhor Amigo',
    'hero.subtitle': 'Abra seu coração e sua casa para um companheiro peludo. Experimente o amor incondicional que apenas um animal resgatado pode dar.',
    'hero.cta_primary': 'Adote Agora',
    'hero.cta_secondary': 'Saiba Mais',
    'benefits.title': 'Por que Adotar?',
    'benefits.subtitle': 'Adotar um animal é uma experiência gratificante que muda vidas.',
    'benefits.card1.title': 'Salve uma Vida',
    'benefits.card1.desc': 'Ao adotar, você está dando uma segunda chance a um animal que merece.',
    'benefits.card2.title': 'Amor Incondicional',
    'benefits.card2.desc': 'Animais resgatados são conhecidos por sua imensa gratidão e lealdade.',
    'benefits.card3.title': 'Apoie Abrigos',
    'benefits.card3.desc': 'Sua adoção ajuda abrigos a resgatar e cuidar de mais animais.',
    'gallery.title': 'Conheça Nossos Amigos',
    'gallery.subtitle': 'Essas fofuras estão esperando por um lar para sempre.',
    'pet.age.2y': '2 anos',
    'pet.age.4m': '4 meses',
    'pet.age.3y': '3 anos',
    'pet.gender.female': 'Fêmea',
    'pet.gender.male': 'Macho',
    'footer.tagline': 'Conectando pets a famílias amorosas.',
    'footer.copyright': '© 2024 PawPal Adoption. Todos os direitos reservados.'
  }
};

function updateLanguage(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const switcher = document.getElementById('language-switcher');
  
  // Set default language based on browser or default to 'en'
  const userLang = navigator.language.startsWith('pt') ? 'pt' : 'en';
  switcher.value = userLang;
  updateLanguage(userLang);

  switcher.addEventListener('change', (e) => {
    updateLanguage(e.target.value);
  });

  // Mobile Menu Logic
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }));
});

console.log('PawPal App Started');
