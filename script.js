// Бургер-меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.classList.contains("nav__link")) {
      nav.classList.remove("nav--open");
    }
  });
}

// Подсветка активного пункта меню
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

function updateActiveNav() {
  let currentId = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("nav__link--active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("nav__link--active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

// Аккордеон FAQ
const accordion = document.getElementById("faq-accordion");

if (accordion) {
  accordion.addEventListener("click", (event) => {
    const header = event.target.closest(".accordion__header");
    if (!header) return;

    const item = header.parentElement;
    const isOpen = item.classList.contains("accordion__item--open");

    accordion.querySelectorAll(".accordion__item").forEach((el) => {
      el.classList.remove("accordion__item--open");
    });

    if (!isOpen) {
      item.classList.add("accordion__item--open");
    }
  });
}

// Форма заявки (демо)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");

    alert(
      `Спасибо, ${name || "студент"}!\n` +
      `В демо-версии заявка никуда не отправляется.\n` +
      `На реальном сайте письмо ушло бы на адрес: ${email || "teacher@mail.com"}.`
    );

    contactForm.reset();
  });
}
