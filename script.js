// Business WhatsApp number with country code, digits only
const whatsapp = "";
const get = selector => document.querySelector(selector);
const modal = get("dialog"), form = get("form"), result = get("#result");
const message = get("#result textarea");
if (whatsapp) {
  get("#chat").hidden = false;
  get("#chat").href = "https://wa.me/" + whatsapp;
}
document.querySelectorAll("[data-open]").forEach(button => {
  button.onclick = () => modal.showModal();
});
get("#closeBtn").onclick = () => modal.close();
get("#edit").onclick = () => {
  result.hidden = true;
  form.hidden = false;
};
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  message.value = ["Hello Ifeuche Logistic,","From: " + data.get("origin"),
    "To: " + data.get("destination"),"Items: " + data.get("items"),
    "Can you confirm availability, packaging, cost and estimated delivery time?"].join("\n");
  form.hidden = true;
  result.hidden = false;
  get("#copy").textContent = "Copy message";
  if (whatsapp) {
    get("#send").hidden = false;
    get("#send").href = get("#chat").href + "?text=" + encodeURIComponent(message.value);
  }
};
get("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    get("#copy").textContent = "Copied!";
  } catch {
    message.select();
    get("#copy").textContent = "Use your device’s Copy command";
  }
};

const menu = get("#menu");
const closeMenu = () => menu.setAttribute("aria-expanded", "false");
menu.onclick = () => menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia("(max-width:850px)").addEventListener("change", closeMenu);
