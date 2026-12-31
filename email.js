/* Puts the email from games.js wherever a page has data-email. */
document.querySelectorAll("[data-email]").forEach(n => {
  const mail = window.RUSTKEY.email;
  if (!mail) return;
  const a = document.createElement("a");
  a.href = "mailto:" + mail; a.textContent = mail;
  n.replaceChildren(n.dataset.email ? n.dataset.email + " " : "", a);
});
