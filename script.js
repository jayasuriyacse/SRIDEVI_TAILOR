// Page visit tracking
let visits = localStorage.getItem("visits") || 0;
visits++;
localStorage.setItem("visits", visits);
console.log("Total Visits: " + visits);

function toggleMenu() {
  const nav = document.getElementById("siteNav");
  const btn = document.querySelector(".navToggle");
  if (!nav || !btn) return;

  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
}

// Close mobile menu after clicking a link
document.addEventListener("click", (e) => {
  const nav = document.getElementById("siteNav");
  const btn = document.querySelector(".navToggle");
  if (!nav || !btn) return;

  const target = e.target;
  if (!(target instanceof Element)) return;

  const clickedLink = target.closest && target.closest("#siteNav a");
  if (clickedLink && nav.classList.contains("open")) {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
});

// Button click tracking
function trackClick() {
  alert("Thanks for your interest! We will contact you soon.");
  console.log("Contact button clicked");
}

function openContactModal() {
  const modal = document.getElementById("contactModal");
  if (!modal) return;

  const form = document.getElementById("contactModalForm");
  const success = document.getElementById("contactModalSuccess");
  modal.classList.remove("submitted");
  if (form) form.hidden = false;
  if (success) success.hidden = true;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  const first = document.getElementById("mf_name");
  if (first && typeof first.focus === "function") first.focus();
}

function closeContactModal() {
  const modal = document.getElementById("contactModal");
  if (!modal) return;

  const form = document.getElementById("contactModalForm");
  if (form instanceof HTMLFormElement) form.reset();

  modal.classList.remove("submitted");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function submitModalForm(event) {
  event.preventDefault();

  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  const data = new FormData(form);
  console.log("Quick Enquiry:", Object.fromEntries(data.entries()));

  const success = document.getElementById("contactModalSuccess");
  const modal = document.getElementById("contactModal");
  if (modal) modal.classList.add("submitted");
  if (success) success.hidden = false;
}

// Close modal on ESC or outside click
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeContactModal();
});

document.addEventListener("click", (e) => {
  const modal = document.getElementById("contactModal");
  if (!modal || !modal.classList.contains("open")) return;
  if (e.target === modal) closeContactModal();
});

// Form submission
function handleSubmit(event) {
  event.preventDefault();
  alert("Form submitted successfully!");
}