const hamburger = document.querySelector(".hamburger");
const navMenu   = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Lukker meny når du klikker på vanlig lenke
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    if (!link.classList.contains('submenu-toggle')) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
});

// === Dropdown ===
const toggler = document.querySelector(".submenu-toggle");
const parent  = toggler?.closest(".has-submenu");

// Åpne/lukk på mobil
if (toggler && parent){
  toggler.addEventListener("click", (e) => {
    const isMobile = window.matchMedia("(max-width: 980px)").matches;

    if (isMobile) {
      e.preventDefault(); // Forhindre direkte navigasjon på første trykk
      parent.classList.toggle("open");

      // Lukk andre åpne dropdowns hvis flere finnes
      document.querySelectorAll(".has-submenu").forEach(el => {
        if (el !== parent) el.classList.remove("open");
      });
    }
  });
}

// Lukk meny og dropdown etter at du trykker et valg
document.querySelectorAll(".submenu a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    document.querySelectorAll(".has-submenu").forEach(el => el.classList.remove("open"));
  });
});

//hero js effects
document.addEventListener("DOMContentLoaded", () => {
  const lazyElements = document.querySelectorAll(".lazy-reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Fjerner observering etter visning
      }
    });
  }, {
    threshold: 0.2 // Trigger når 20% av elementet er synlig
  });

  lazyElements.forEach(el => observer.observe(el));
});





//FAQ JS 
// FAQ JS - Vanilla JavaScript
document.addEventListener("DOMContentLoaded", () => {
  const faqs = document.querySelectorAll(".faq-singular");

  // Åpne første FAQ automatisk
  if (faqs.length > 0) {
    faqs[0].classList.add("active");
    const firstAnswer = faqs[0].querySelector(".faq-answer");
    if (firstAnswer) firstAnswer.style.display = "block";
  }

  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const currentFaq = question.parentElement;
      const isActive = currentFaq.classList.contains("active");

      document.querySelectorAll(".faq-answer").forEach((answer) => {
        answer.style.display = "none";
      });
      document.querySelectorAll(".faq-singular").forEach((faq) => {
        faq.classList.remove("active");
      });

      if (!isActive) {
        currentFaq.classList.add("active");
        const answer = question.nextElementSibling;
        if (answer) answer.style.display = "block";
      }
    });
  });
});









// Funksjon for å endre header-stil ved scroll
window.onscroll = function() {changeHeaderStyle()};

function changeHeaderStyle() {
  const header = document.querySelector('header'); // Henter header-elementet
  if (window.pageYOffset > 50) {  // Hvis brukeren har rullet mer enn 50px
    header.classList.add("scrolled");  // Legg til "scrolled"-klassen
  } else {
    header.classList.remove("scrolled");  // Fjern "scrolled"-klassen
  }
}


document.querySelectorAll(".solution-menu li").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".solution-menu li").forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    const target = item.getAttribute("data-target");

    document.querySelectorAll(".solution-box").forEach((box) => {
      box.classList.remove("active");
    });
    document.getElementById(target).classList.add("active");
  });
});







 function countUp(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 10);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(start) + "+";
    }, 10);
  }

  window.addEventListener("DOMContentLoaded", () => {
    const countEl = document.getElementById("client-count");
    countUp(countEl, 800, 1500); // Teller fra 0 til 800 på 1.5 sekunder
  });



// Toggle dropdown menu
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('langToggle');
  const dropdown = document.getElementById('langOptions');

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !expanded);
    dropdown.style.display = expanded ? 'none' : 'block';
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
      dropdown.style.display = 'none';
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Language selection and Google Translate trigger
  document.querySelectorAll('.lang-options a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const lang = this.getAttribute('data-lang');

      // Update button text
      toggleBtn.textContent = `${this.textContent} 🌐`;

      // Use Google Translate
      const frame = document.querySelector('iframe.goog-te-menu-frame');
      if (frame) {
        const innerDoc = frame.contentDocument || frame.contentWindow.document;
        const langAnchor = Array.from(innerDoc.querySelectorAll('.goog-te-menu2-item'))
          .find(el => el.innerText.toLowerCase().includes(lang));

        if (langAnchor) langAnchor.click();
      } else {
        console.warn("Google Translate iframe not found yet.");
      }

      dropdown.style.display = 'none';
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
});