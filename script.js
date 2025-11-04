const boton = document.getElementById("modoBtn");

boton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  boton.textContent = document.body.classList.contains("dark") ? "☀️ Claro" : "🌙 Oscuro";
});

document.addEventListener("DOMContentLoaded", () => {
  const scrollSpy = new bootstrap.ScrollSpy(document.body, {
    target: "#menu",
    offset: 70
  });
});