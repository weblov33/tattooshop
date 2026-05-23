const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");
const year = document.querySelector("#year");
const subscribeForm = document.querySelector(".subscribe-form");

function closeMenu() {
  burger.classList.remove("active");
  nav.classList.remove("active");
  document.body.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", "false");
}

burger.addEventListener("click", () => {
  const isOpen = burger.classList.toggle("active");
  nav.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("active")) {
      closeMenu();
    }
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Спасибо, мы скоро ответим.";
  contactForm.reset();
});

subscribeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  subscribeForm.reset();
});

year.textContent = new Date().getFullYear();
