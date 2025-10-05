/* ================== NAV TOGGLE (MOBILE) ================== */
const toggleMenu = () => {
  const links = document.getElementById("nav-links");
  const menuIcon = document.getElementById("menu-icon");

  links.classList.toggle("show"); // updated to smooth dropdown

  if (links.classList.contains("show")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-times");
  } else {
    menuIcon.classList.remove("fa-times");
    menuIcon.classList.add("fa-bars");
  }
};

const menuIcon = document.getElementById("menu-icon");
if (menuIcon) {
  menuIcon.addEventListener("click", toggleMenu);
}

/* ================== STICKY NAVBAR EFFECT ================== */
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* ================== SMOOTH SCROLLING ================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href").substring(1);
    const targetEl = document.getElementById(targetId);

    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth" });

      // close nav menu on mobile
      const navLinks = document.getElementById("nav-links");
      if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
        document.getElementById("menu-icon").classList.remove("fa-times");
        document.getElementById("menu-icon").classList.add("fa-bars");
      }
    }
  });
});

/* ================== APPOINTMENT FORM ================== */
const form = document.getElementById("appointment-form");
const messageEl = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  // Validation
  if (!name || !email || !phone || !date || !time) {
    showMessage("⚠️ Please fill all fields.", "error");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    showMessage("📱 Phone number must be 10 digits.", "error");
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    showMessage("✉️ Please enter a valid email.", "error");
    return;
  }

  // Simulate submit success
  setTimeout(() => {
    showMessage(`✅ Thank you ${name}, your appointment is booked for ${date} at ${time}.`, "success");
    form.reset();
  }, 800);
});

function showMessage(msg, type) {
  messageEl.textContent = msg;
  messageEl.style.padding = "10px";
  messageEl.style.marginTop = "15px";
  messageEl.style.borderRadius = "6px";
  messageEl.style.fontWeight = "500";

  if (type === "success") {
    messageEl.style.color = "#0f5132";
    messageEl.style.background = "#d1e7dd";
    messageEl.style.border = "1px solid #badbcc";
  } else {
    messageEl.style.color = "#842029";
    messageEl.style.background = "#f8d7da";
    messageEl.style.border = "1px solid #f5c2c7";
  }
}

/* ================== SCROLL FADE-IN ANIMATIONS ================== */
const revealElements = document.querySelectorAll(
  ".info-box, .about-text, .about-img, .treatment-card, .opd, .appointment, .contact"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 100;

  revealElements.forEach(el => {
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ================== PHONE INPUT DIGIT RESTRICTION ================== */
const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
  });
}

/* ================== PRELOADER ================== */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hide");
  }, 300); // faster fade

});
const langElements = document.querySelectorAll('.lang');
const enBtn = document.getElementById('en-btn');
const arBtn = document.getElementById('ar-btn');

// Load default language from localStorage
let currentLang = localStorage.getItem('siteLang') || 'en';
setLanguage(currentLang);

enBtn.addEventListener('click', () => setLanguage('en'));
arBtn.addEventListener('click', () => setLanguage('ar'));

function setLanguage(lang) {
  langElements.forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  if (lang === 'ar') {
    document.documentElement.setAttribute("dir", "rtl");
    document.documentElement.setAttribute("lang", "ar");
  } else {
    document.documentElement.setAttribute("dir", "ltr");
    document.documentElement.setAttribute("lang", "en");
  }

  // Save choice
  localStorage.setItem('siteLang', lang);
}


