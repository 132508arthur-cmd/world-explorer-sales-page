// Connect the official checkout URLs here when they are supplied.
const CHECKOUT_URLS = { basic: "", complete: "" };
const dialog = document.getElementById("checkout");
const planButtons = document.querySelectorAll(".choose");
const nameField = document.getElementById("selected-name");
const priceField = document.getElementById("selected-price");
const titleField = document.getElementById("dialog-title");
const statusField = document.getElementById("checkout-status");
const upgradeBox = document.getElementById("upgrade");
const upgradeButton = document.getElementById("upgrade-btn");
const payButton = document.getElementById("pay");
let selectedPlan = "complete";
const planInfo = {
  basic: { name: "Basic Plan", price: "US$6.90" },
  complete: { name: "Complete Plan", price: "US$12.90" }
};
function choosePlan(plan) {
  selectedPlan = plan;
  nameField.textContent = planInfo[plan].name;
  priceField.textContent = planInfo[plan].price;
  titleField.textContent = plan === "complete" ? "Your world of discovery awaits!" : "Start with the essentials!";
  upgradeBox.hidden = plan === "complete";
  const checkoutUrl = CHECKOUT_URLS[plan];
  statusField.textContent = checkoutUrl
    ? "Your official checkout is ready. Payment will be completed securely with our payment provider."
    : "The official payment link for this plan has not been connected yet. This page will not collect payment details.";
  payButton.disabled = !checkoutUrl;
  payButton.textContent = checkoutUrl ? "CONTINUE TO SECURE CHECKOUT →" : "CHECKOUT LINK NOT CONNECTED";
}
planButtons.forEach(button => button.addEventListener("click", () => {
  choosePlan(button.dataset.plan);
  if (typeof dialog.showModal === "function") dialog.showModal();
}));
upgradeButton.addEventListener("click", () => choosePlan("complete"));
payButton.addEventListener("click", () => {
  const url = CHECKOUT_URLS[selectedPlan];
  if (url) window.location.assign(url);
});
document.querySelectorAll(".answers button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".answers button").forEach(item => item.classList.remove("selected"));
  button.classList.add("selected");
  document.querySelector(".feedback").textContent = button.dataset.answer === "right"
    ? "That's right! The flag belongs to Japan. Great exploring! ✨"
    : "Not quite — take another look and give it another try!";
}));
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", event => {
  const target = document.querySelector(link.getAttribute("href"));
  if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
}));