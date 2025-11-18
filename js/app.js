window.addEventListener("DOMContentLoaded", () => {
  loadContent("home");

  document.querySelectorAll("[data-route]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const route = e.target.getAttribute("data-route");
      loadContent(route);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Modo Claro";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
    themeToggle.textContent = theme === "dark" ? "☀️ Modo Claro" : "🌙 Modo Escuro";
    localStorage.setItem("theme", theme);
  });
});