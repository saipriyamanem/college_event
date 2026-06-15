// What is Local Storage?

// Stores data inside browser.
// ======================
// SELECT ELEMENTS
// ======================

const form = document.querySelector(".register-form");

const registerBtn = document.querySelector("#register-btn");

const exploreBtn = document.querySelector("#explore-btn");

const eventCards = document.querySelectorAll(".event-card");

const eventSelect = document.querySelector("select");

const registrationCount = document.querySelector("#registration-count");

const navLinks = document.querySelectorAll("nav a");

const sections = document.querySelectorAll("section");

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");

// ======================
// REGISTRATION COUNTER
// ======================

let count = localStorage.getItem("registrations") || 0;

registrationCount.textContent = `Total Registrations: ${count}`;

// ======================
// FORM SUBMISSION
// ======================

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector('input[placeholder="Name"]').value;

  const email = form.querySelector('input[type="email"]').value;

  const department = form.querySelector(
    'input[placeholder="Department"]',
  ).value;

  const selectedEvent = eventSelect.value;

  if (
    name.trim() === "" ||
    email.trim() === "" ||
    department.trim() === "" ||
    selectedEvent === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  count++;
  localStorage.setItem("registrations", count);

  registrationCount.textContent = `Total Registrations: ${count}`;

  alert(
    `Thanks ${name}! You have successfully registered for ${selectedEvent}.`,
  );

  form.reset();
});

// ======================
// EVENT CARDS
// ======================

eventCards.forEach(function (card) {
  card.addEventListener("click", function () {
    const eventName = card.querySelector("h3").textContent;

    alert(`You selected ${eventName}`);
  });
});

// ======================
// HERO BUTTONS
// ======================

registerBtn.addEventListener("click", function () {
  document.querySelector("#register").scrollIntoView({
    behavior: "smooth",
  });
});

exploreBtn.addEventListener("click", function () {
  document.querySelector("#events").scrollIntoView({
    behavior: "smooth",
  });
});

// ======================
// ACTIVE NAVIGATION
// ======================

window.addEventListener("scroll", function () {
  const currentScroll = window.scrollY;

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (
      currentScroll >= sectionTop - 100 &&
      currentScroll < sectionTop + sectionHeight - 100
    ) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
      });

      const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
});

// ======================
// GALLERY LIGHTBOX
// ======================

galleryImages.forEach(function (image) {
  image.addEventListener("click", function () {
    lightbox.style.display = "flex";

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
  });
});

// Close by clicking X

closeBtn.addEventListener("click", function () {
  lightbox.style.display = "none";
});

// Close by clicking outside image

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

const allSections = document.querySelectorAll("section");

allSections.forEach(function (section) {
  section.classList.add("hidden");
});

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

allSections.forEach(function (section) {
  observer.observe(section);
});

const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});
