function loadContent(route) {
  const app = document.getElementById("app-content");
  app.innerHTML = templates[route] || templates.home;
}

document.getElementById("menu-btn").addEventListener("click", () => {
  const navLinks = document.getElementById("nav-links");
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
});
