/* ==========================================================
   SHRADDHA DAMSE - PORTFOLIO JAVASCRIPT (WEEK 3)

   CONTENTS
   1. Helper used by more than one feature
   2. Dark / light mode
   3. Contact form validation
   4. Back to Top button

   index.html loads this file with "defer", so the whole page
   is ready before any of this code runs.
   ========================================================== */


/* ---------- 1. HELPER ---------- */

// Returns true if the visitor's device asks for less animation.
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}


/* ---------- 2. DARK / LIGHT MODE ----------
   The theme is stored on the <html> element as data-theme="dark".
   style.css then swaps the colour variables. */

const THEME_KEY = "portfolio-theme";   // the name used in localStorage
const pageRoot = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

// Some browsers block localStorage in private mode. "try" stops that
// from breaking the rest of the page.
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // The theme still changes, but it will not be remembered.
  }
}

// Changes the page colours and updates the button's description.
function applyTheme(theme) {
  if (theme === "dark") {
    pageRoot.dataset.theme = "dark";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    delete pageRoot.dataset.theme;
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
}

// Plays the CSS fade called "theme-fade" on the whole page.
function playThemeFade() {
  document.body.classList.remove("theme-fade");
  void document.body.offsetWidth;   // makes the browser restart the animation
  document.body.classList.add("theme-fade");
}

function toggleTheme() {
  const newTheme = pageRoot.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(newTheme);
  saveTheme(newTheme);
  playThemeFade();
}

applyTheme(getSavedTheme());   // restore the saved choice
themeToggle.addEventListener("click", toggleTheme);


/* ---------- 3. CONTACT FORM VALIDATION ----------
   This is a frontend demo. Nothing is emailed, sent or stored. */

const contactForm = document.querySelector(".contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const successMessage = document.querySelector("#form-success");
const formFields = [nameInput, emailInput, messageInput];

// Checks for text, then @, then a domain with a dot: name@example.com
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  return emailPattern.test(email);
}

// Returns the error text for a field, or "" if the field is correct.
function getErrorMessage(field) {
  const value = field.value.trim();   // ignore spaces at the start and end

  if (field === nameInput) {
    if (value === "") return "Please enter your full name.";
    if (value.length < 2) return "Your name must have at least 2 characters.";
  }

  if (field === emailInput) {
    if (value === "") return "Please enter your email address.";
    if (!isValidEmail(value)) return "Please enter a valid email, such as name@example.com.";
  }

  if (field === messageInput) {
    if (value === "") return "Please write a message.";
    if (value.length < 10) return "Your message must have at least 10 characters.";
  }

  return "";
}

// Shows or clears one field's error. Returns true if the field is valid.
function validateField(field) {
  const errorText = getErrorMessage(field);
  const errorElement = document.querySelector("#" + field.id + "-error");

  errorElement.textContent = errorText;

  if (errorText === "") {
    field.removeAttribute("aria-invalid");
    return true;
  }

  field.setAttribute("aria-invalid", "true");   // style.css adds the red border
  return false;
}

function showSuccessMessage() {
  successMessage.classList.add("is-visible");
  successMessage.focus({ preventScroll: true });
  successMessage.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "center"
  });
}

function handleFormSubmit(event) {
  // Stop the browser's normal submit. There is no server to send to.
  event.preventDefault();
  successMessage.classList.remove("is-visible");

  let firstInvalidField = null;

  // Check every field, so all the errors appear together.
  formFields.forEach(function (field) {
    const isValid = validateField(field);
    if (!isValid && firstInvalidField === null) {
      firstInvalidField = field;
    }
  });

  if (firstInvalidField !== null) {
    firstInvalidField.focus();   // take the visitor to the first problem
    return;
  }

  contactForm.reset();
  showSuccessMessage();
}

// While the visitor types, hide the old success message and
// re-check a field that is already showing an error.
function handleFieldInput(event) {
  const field = event.target;
  successMessage.classList.remove("is-visible");

  if (field.getAttribute("aria-invalid") === "true") {
    validateField(field);
  }
}

contactForm.noValidate = true;   // use our messages, not the browser's pop-ups
contactForm.addEventListener("submit", handleFormSubmit);
formFields.forEach(function (field) {
  field.addEventListener("input", handleFieldInput);
});


/* ---------- 4. BACK TO TOP BUTTON ---------- */

const SHOW_AFTER_PIXELS = 300;
const backToTopButton = document.querySelector("#back-to-top");

function updateBackToTopButton() {
  if (window.scrollY > SHOW_AFTER_PIXELS) {
    backToTopButton.classList.add("is-visible");
  } else {
    backToTopButton.classList.remove("is-visible");
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? "auto" : "smooth"
  });
}

window.addEventListener("scroll", updateBackToTopButton, { passive: true });
backToTopButton.addEventListener("click", scrollToTop);
updateBackToTopButton();   // correct if the page opens part-way down
