const careEl = document.getElementById("care-type");
const titleEl = document.getElementById("c-title");
const descEl = document.getElementById("c-desc");
const taskEl = document.getElementById("m-task");
let selectedCat = "Повседневная одежда";

function updateCare() {
  const care = careEl.value;
  titleEl.textContent = selectedCat;
  descEl.textContent = `${care} с учётом ярлыка и состава ткани.`;
  taskEl.value = `${selectedCat} — ${care}`;
}

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCat = btn.dataset.cat;
    updateCare();
  });
});

careEl.addEventListener("change", updateCare);

document.getElementById("use-care-btn").addEventListener("click", () => {
  updateCare();
  document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
  document.getElementById("m-name").focus();
});

const form = document.getElementById("m-form");
const res = document.getElementById("m-res");
const pre = document.getElementById("m-pre");
const mail = document.getElementById("m-mail");
const copyBtn = document.getElementById("m-copy");
const statusEl = document.getElementById("m-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("m-name").value.trim();
  const phone = document.getElementById("m-phone").value.trim();
  const task = taskEl.value.trim();
  const agree = document.getElementById("m-agree").checked;

  if (!name || !phone || !task || !agree) {
    res.hidden = false;
    pre.textContent = "Заполните имя, телефон, услугу и подтвердите согласие.";
    return;
  }
  const text = `Заявка в Мирамакс (Коломна)\nИмя: ${name}\nТелефон: ${phone}\nЗаказ: ${task}`;
  pre.textContent = text;
  res.hidden = false;
  statusEl.textContent = "";
  mail.href = `mailto:miramax2025@mail.ru?subject=${encodeURIComponent("Заказ в прачечную: " + name)}&body=${encodeURIComponent(text)}`;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    statusEl.textContent = "Скопировано. Телефон: +7 (916) 069-06-57.";
  } catch { statusEl.textContent = "Выделите текст вручную."; }
});

document.querySelectorAll("[data-modal]").forEach(t => {
  t.addEventListener("click", () => { const m = document.getElementById(t.dataset.modal); if (m) m.hidden = false; });
});
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true; });
});

updateCare();
