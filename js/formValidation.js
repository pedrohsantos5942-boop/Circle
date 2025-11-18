document.addEventListener("submit", e => {
  if (e.target.id === "volunteer-form") {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();

    if (!name || !email.includes("@")) {
      alert("Por favor, preencha os campos corretamente.");
      return;
    }

    alert("Formulário enviado com sucesso! Obrigado por se voluntariar.");
    e.target.reset();
  }
});
