'use strict';

/**
 * Helper: add event listener to one or multiple elements
 */
const addEventOnElem = function (elem, type, callback) {
  if (!elem) return;

  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
};

/**
 * NAVBAR TOGGLE
 */
const navbar = document.querySelector('[data-navbar]');
const navTogglers = document.querySelectorAll('[data-nav-toggler]');
const navLinks = document.querySelectorAll('[data-nav-link]');

const toggleNavbar = function () {
  if (navbar) {
    navbar.classList.toggle('active');
  }
};

addEventOnElem(navTogglers, 'click', toggleNavbar);

const closeNavbar = function () {
  if (navbar) {
    navbar.classList.remove('active');
  }
};

addEventOnElem(navLinks, 'click', closeNavbar);

/**
 * HEADER & BACK TO TOP BUTTON
 */
const header = document.querySelector('[data-header]');
const backTopBtn = document.querySelector('[data-back-top-btn]');

window.addEventListener('scroll', function () {
  if (window.scrollY >= 100) {
    if (header) {
      header.classList.add('active');
    }

    if (backTopBtn) {
      backTopBtn.classList.add('active');
    }
  } else {
    if (header) {
      header.classList.remove('active');
    }

    if (backTopBtn) {
      backTopBtn.classList.remove('active');
    }
  }
});

/**
 * CURRENT YEAR
 */
const year = document.getElementById('year');

if (year) {
  const thisYear = new Date().getFullYear();
  year.setAttribute('datetime', thisYear);
  year.textContent = thisYear;
}

/**
 * ENGLISH / SWEDISH LANGUAGE SWITCHER
 *
 * English:
 * /                  = homepage
 * /en/about         = About
 * /en/contact       = Contact
 * /en/treatments    = Treatments
 * /en/fitness        = F.I.T
 * /en/wellness       = Wellness
 *
 * Swedish:
 * /sv/              = homepage
 * /sv/om-oss        = About
 * /sv/kontakt       = Contact
 * /sv/behandlingar  = Treatments
 * /sv/fitness        = F.I.T
 * /sv/valbefinnande  = Wellness
 */
document.addEventListener('DOMContentLoaded', function () {
  const langEnLink = document.getElementById('lang-en');
  const langSvLink = document.getElementById('lang-sv');

  /**
   * Page names shared between English and Swedish
   */
  const pageMap = {
    index: {
      en: '/',
      sv: '/sv/',
    },

    about: {
      en: '/en/about',
      sv: '/sv/om-oss',
    },

    contact: {
      en: '/en/contact',
      sv: '/sv/kontakt',
    },

    treatments: {
      en: '/en/treatments',
      sv: '/sv/behandlingar',
    },

    fitness: {
      en: '/en/fitness',
      sv: '/sv/fitness',
    },

    wellness: {
      en: '/en/wellness',
      sv: '/sv/valbefinnande',
    },
  };

  /**
   * Convert current URL into a simple page key.
   *
   * Examples:
   *
   * /
   * /en/
   * /en/index.html
   * /sv/
   * /sv/index.html
   *
   * all become:
   * index
   *
   * /en/about
   * /en/about.html
   * become:
   * about
   *
   * /sv/om-oss
   * /sv/om-oss.html
   * become:
   * about
   */
  function getCurrentPageKey() {
    let path = window.location.pathname;

    // Remove trailing slash
    path = path.replace(/\/$/, '');

    // Homepage
    if (
      path === '' ||
      path === '/' ||
      path === '/en' ||
      path === '/en/index.html' ||
      path === '/sv' ||
      path === '/sv/index.html'
    ) {
      return 'index';
    }

    // Remove language folder
    path = path.replace(/^\/en\//, '');
    path = path.replace(/^\/sv\//, '');

    // Remove .html if someone visits the old URL
    path = path.replace(/\.html$/, '');

    /**
     * Swedish → English page names
     */
    const swedishToEnglish = {
      'om-oss': 'about',
      kontakt: 'contact',
      behandlingar: 'treatments',
      fitness: 'fitness',
      valbefinnande: 'wellness',
    };

    if (swedishToEnglish[path]) {
      return swedishToEnglish[path];
    }

    /**
     * English page names
     */
    const englishPages = [
      'about',
      'contact',
      'treatments',
      'fitness',
      'wellness',
    ];

    if (englishPages.includes(path)) {
      return path;
    }

    // If page cannot be identified, use homepage
    return 'index';
  }

  /**
   * Get translated URL
   */
  function getTranslatedPage(targetLanguage) {
    const currentPageKey = getCurrentPageKey();

    if (pageMap[currentPageKey] && pageMap[currentPageKey][targetLanguage]) {
      return pageMap[currentPageKey][targetLanguage];
    }

    // Safe fallback
    return targetLanguage === 'sv' ? '/sv/' : '/';
  }

  /**
   * Set correct href values
   */
  if (langEnLink) {
    langEnLink.href = getTranslatedPage('en');
  }

  if (langSvLink) {
    langSvLink.href = getTranslatedPage('sv');
  }

  /**
   * English button
   */
  if (langEnLink) {
    langEnLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = getTranslatedPage('en');
    });
  }

  /**
   * Swedish button
   */
  if (langSvLink) {
    langSvLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = getTranslatedPage('sv');
    });
  }
});

/**
 * REVIEWS SLIDER
 */
const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.review');
const dotsContainer = document.querySelector('.dots');

let dots = [];
let index = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;
let interval;

/**
 * Stop if this page does not contain the review slider
 */
if (track && slides.length > 0 && dotsContainer) {
  /**
   * Move slider
   */
  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }

  /**
   * Next slide
   */
  function nextSlide() {
    index = (index + 1) % slides.length;
    updateSlide();
  }

  /**
   * Previous slide
   */
  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    updateSlide();
  }

  /**
   * Auto slider
   */
  function startAuto() {
    stopAuto();
    interval = setInterval(nextSlide, 30000);
  }

  /**
   * Stop auto slider
   */
  function stopAuto() {
    if (interval) {
      clearInterval(interval);
    }
  }

  /**
   * Drag start
   */
  function startDrag(x) {
    isDragging = true;
    startX = x;
    currentX = x;
    stopAuto();
    track.style.transition = 'none';
  }

  /**
   * Drag move
   */
  function moveDrag(x) {
    if (!isDragging) return;

    currentX = x;

    const diff = currentX - startX;

    track.style.transform = `translateX(calc(-${index * 100}% + ${diff}px))`;
  }

  /**
   * Drag end
   */
  function endDrag() {
    if (!isDragging) return;

    isDragging = false;

    const diff = currentX - startX;

    track.style.transition = 'transform 0.4s ease';

    if (diff < -50) {
      nextSlide();
    } else if (diff > 50) {
      prevSlide();
    } else {
      updateSlide();
    }

    startAuto();
  }

  /**
   * Touch events
   */
  track.addEventListener(
    'touchstart',
    function (e) {
      startDrag(e.touches[0].clientX);
    },
    { passive: true },
  );

  track.addEventListener(
    'touchmove',
    function (e) {
      moveDrag(e.touches[0].clientX);
    },
    { passive: true },
  );

  track.addEventListener('touchend', endDrag);

  /**
   * Mouse events
   */
  track.addEventListener('mousedown', function (e) {
    startDrag(e.clientX);
  });

  track.addEventListener('mousemove', function (e) {
    moveDrag(e.clientX);
  });

  track.addEventListener('mouseup', endDrag);
  track.addEventListener('mouseleave', endDrag);

  /**
   * Create dots
   */
  function createDots() {
    slides.forEach(function (_, i) {
      const dot = document.createElement('div');

      dot.classList.add('dot');

      dot.addEventListener('click', function () {
        index = i;
        updateSlide();
        stopAuto();
        startAuto();
      });

      dotsContainer.appendChild(dot);
      dots.push(dot);
    });
  }

  /**
   * Update active dot
   */
  function updateDots() {
    dots.forEach(function (dot) {
      dot.classList.remove('active');
    });

    if (dots[index]) {
      dots[index].classList.add('active');
    }
  }

  /**
   * Initialize slider
   */
  document.addEventListener('DOMContentLoaded', function () {
    createDots();
    updateSlide();
    startAuto();
  });
}




// GALLERY SLIDER - Certificates & Memberships

document.querySelectorAll('.gallery-slider').forEach((slider) => {

  const track = slider.querySelector('.gallery-track');
  const slides = slider.querySelectorAll('.gallery-slide');
  const prev = slider.querySelector('.prev');
  const next = slider.querySelector('.next');

  let index = 0;
  let autoSlide;

  function visibleSlides() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    return 3;
  }

  function updateSlider() {

    const slideWidth = slider.clientWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    const maxIndex = Math.max(
      0,
      slides.length - visibleSlides()
    );

    index = Math.min(index, maxIndex);

    const actualSlideWidth =
      slides[0].getBoundingClientRect().width;

    track.style.transform =
      `translateX(-${index * (actualSlideWidth + gap)}px)`;
  }

  function nextSlide() {
    const maxIndex = Math.max(0, slides.length - visibleSlides());

    index = index >= maxIndex ? 0 : index + 1;

    updateSlider();
  }

  function prevSlide() {
    const maxIndex = Math.max(0, slides.length - visibleSlides());

    index = index <= 0 ? maxIndex : index - 1;

    updateSlider();
  }

  next.addEventListener('click', nextSlide);
  prev.addEventListener('click', prevSlide);

  function startAutoSlide() {
    clearInterval(autoSlide);

    if (slides.length > visibleSlides()) {
      autoSlide = setInterval(nextSlide, 4000);
    }
  }

  slider.addEventListener('mouseenter', () => {
    clearInterval(autoSlide);
  });

  slider.addEventListener('mouseleave', startAutoSlide);

  window.addEventListener('resize', () => {
    updateSlider();
    startAutoSlide();
  });

  updateSlider();
  startAutoSlide();

});




/* =========================================
   BILINGUAL FAQ - ENGLISH / SWEDISH
========================================= */

document.addEventListener('DOMContentLoaded', function () {

  const faqList = document.getElementById('faq-list');

  if (!faqList) return;

  // Detect website language from URL
  const isSwedish = window.location.pathname
    .toLowerCase()
    .startsWith('/sv');

  const translations = {
    en: {
      subtitle: 'WE ARE HERE FOR YOU',
      title: 'Frequently Asked Questions',
      intro: 'Find answers to common questions before your visit.',
      contactTitle: 'Have more questions?',
      contactText: 'Feel free to contact us. We are happy to help!',
      contactButton: 'Contact us',
      contactUrl: '/en/contact',

      questions: [
        {
          q: 'How do I book a treatment?',
          a: 'You can easily book your treatment online through our booking system. Choose your treatment, preferred date and time, and complete your booking.',
        },
        {
          q: 'How do I pay?',
          a: 'Payment is made when booking through our online booking system. Your appointment is confirmed once your booking and payment have been completed.',
        },
        {
          q: 'Can I cancel my appointment?',
          a: 'You can cancel your appointment free of charge up to 24 hours before your scheduled treatment. Cancellations made less than 24 hours before the appointment are subject to our cancellation terms.',
        },
        {
          q: 'How can I cancel my appointment?',
          a: 'If you booked through Boka.se, you can cancel your appointment directly on Boka.se by entering the cancellation code provided with your booking. Our cancellation policy applies. If you booked using Epassi, please contact us for assistance.',
        },
        {
          q: 'Can I reschedule my appointment?',
          a: 'Yes! Please contact us at least 24 hours before your scheduled appointment. Rescheduling is subject to availability.',
        },
        {
          q: 'What happens if I do not show up?',
          a: 'If you do not attend your scheduled appointment without cancelling in advance, our cancellation terms apply.',
        },
        {
          q: 'When should I arrive?',
          a: 'We recommend arriving approximately 5 minutes before your appointment so you can relax and prepare for your treatment.',
        },
        {
          q: 'Do I need to prepare for my massage?',
          a: 'No special preparation is needed. Please wear comfortable clothing and let your therapist know if you have any preferences or requests.',
        },
        {
          q: 'Can I purchase a gift card online?',
          a: 'Yes! You can purchase a gift card directly through our online booking page. Choose your preferred amount and enter the recipient’s details. The gift card is delivered by email and is valid for 12 months.',
          link: 'https://boka.se/kbwellnessstudio/gift-card',
          linkText: 'Buy a gift card',
        },
      ],
    },

    sv: {
      subtitle: 'VI FINNS HÄR FÖR DIG',
      title: 'Vanliga frågor',
      intro: 'Här hittar du svar på vanliga frågor inför ditt besök.',
      contactTitle: 'Har du fler frågor?',
      contactText: 'Tveka inte att kontakta oss. Vi hjälper dig gärna!',
      contactButton: 'Kontakta oss',
      contactUrl: '/sv/kontakt',

      questions: [
        {
          q: 'Hur bokar jag en behandling?',
          a: 'Du bokar enkelt din behandling online via vårt bokningssystem. Välj behandling, önskat datum och tid och slutför din bokning.',
        },
        {
          q: 'Hur betalar jag?',
          a: 'Betalning sker i samband med bokningen via vårt bokningssystem. Din tid bekräftas när bokningen och betalningen är genomförda.',
        },
        {
          q: 'Kan jag avboka min behandling?',
          a: 'Du kan avboka din behandling kostnadsfritt senast 24 timmar före din bokade tid. Vid avbokning senare än 24 timmar före behandlingen gäller våra avbokningsvillkor.',
        },
        {
          q: 'Hur avbokar jag min behandling?',
          a: 'Om du har bokat via Boka.se kan du själv avboka din tid direkt på Boka.se genom att ange avbokningskoden som du fick vid bokningen. Våra avbokningsvillkor gäller. Om du har bokat med Epassi, vänligen kontakta oss för hjälp med avbokningen.',
        },
        {
          q: 'Kan jag omboka min tid?',
          a: 'Ja! Kontakta oss minst 24 timmar före din bokade tid. Ombokning sker i mån av tillgänglighet.',
        },
        {
          q: 'Vad händer om jag inte kommer till min bokade tid?',
          a: 'Om du uteblir från din bokade behandling utan att avboka i förväg gäller våra avbokningsvillkor.',
        },
        {
          q: 'När bör jag komma till min behandling?',
          a: 'Vi rekommenderar att du kommer cirka 5 minuter före din bokade tid så att du kan landa och förbereda dig i lugn och ro.',
        },
        {
          q: 'Behöver jag förbereda mig inför massagen?',
          a: 'Du behöver inte förbereda något särskilt. Kom gärna i bekväma kläder och berätta för din terapeut om du har några önskemål.',
        },
        {
          q: 'Kan jag köpa presentkort online?',
          a: 'Ja! Du kan köpa presentkort direkt via vår onlinebokning. Välj önskat belopp och fyll i mottagarens uppgifter. Presentkortet levereras via e-post och är giltigt i 12 månader.',
          link: 'https://boka.se/kbwellnessstudio/gift-card',
          linkText: 'Köp presentkort',
        },
      ],
    },
  };

  const lang = isSwedish ? translations.sv : translations.en;

  // Update headings
  document.getElementById('faq-subtitle').textContent = lang.subtitle;
  document.getElementById('faq-title').textContent = lang.title;
  document.getElementById('faq-intro').textContent = lang.intro;

  // Update contact section
  document.getElementById('faq-contact-title').textContent = lang.contactTitle;
  document.getElementById('faq-contact-text').textContent = lang.contactText;

  const contactButton = document.getElementById('faq-contact-button');
  contactButton.textContent = lang.contactButton;
  contactButton.href = lang.contactUrl;

  // Create FAQ questions
  faqList.innerHTML = '';

  lang.questions.forEach(function (item, index) {

    const faqItem = document.createElement('div');
    faqItem.className = 'faq-item';

    const button = document.createElement('button');
    button.className = 'faq-question';
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `faq-answer-${index}`);

    const questionText = document.createElement('span');
    questionText.textContent = item.q;

    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.textContent = '+';
    icon.setAttribute('aria-hidden', 'true');

    button.appendChild(questionText);
    button.appendChild(icon);

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    answer.id = `faq-answer-${index}`;

    const paragraph = document.createElement('p');
    paragraph.textContent = item.a;

    if (item.link) {
      const link = document.createElement('a');

      link.href = item.link;
      link.textContent = item.linkText;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      link.className = 'faq-answer-link';

      answer.appendChild(paragraph);
      answer.appendChild(link);
    } else {
      answer.appendChild(paragraph);
    }

    button.addEventListener('click', function () {

      const isOpen = faqItem.classList.contains('active');

      // Close other questions
      faqList.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('active');

        other.querySelector('.faq-answer').style.maxHeight = null;

        other.querySelector('.faq-question')
          .setAttribute('aria-expanded', 'false');
      });

      // Open selected question
      if (!isOpen) {
        faqItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        button.setAttribute('aria-expanded', 'true');
      }

    });

    faqItem.appendChild(button);
    faqItem.appendChild(answer);

    faqList.appendChild(faqItem);

  });

});
