// =============================
// CONFIGURAÇÃO PRINCIPAL
// Troque pelo número real no formato internacional, sem + e sem espaços
// Exemplo Angola: 244900000000
// =============================
const WHATSAPP_NUMBER = "244900000000";

// Gera links do WhatsApp automaticamente
const waLinks = document.querySelectorAll(".wa-link");
waLinks.forEach(link => {
  const text = link.dataset.message || "Olá, gostaria de falar com o advogado.";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  const btn = item.querySelector(".faq-question");
  btn.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach(i => {
      i.classList.remove("active");
      const symbol = i.querySelector(".faq-question span:last-child");
      if (symbol) symbol.textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      const symbol = item.querySelector(".faq-question span:last-child");
      if (symbol) symbol.textContent = "−";
    }
  });
});

// Formulário -> abre WhatsApp com os dados preenchidos
const leadForm = document.getElementById("leadForm");

leadForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !telefone || !mensagem) {
    alert("Por favor, preencha todos os campos antes de enviar.");
    return;
  }

  const texto = `Olá, gostaria de solicitar atendimento jurídico.%0A%0A` +
    `*Nome:* ${nome}%0A` +
    `*Telefone:* ${telefone}%0A` +
    `*Mensagem:* ${mensagem}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  window.open(url, "_blank");
});
