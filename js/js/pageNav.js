// js/pageNav.js

document.addEventListener("DOMContentLoaded", () => {
  const nextBtn = document.getElementById("nextPageBtn");
  const prevBtn = document.getElementById("prevPageBtn");

  // Ordem cíclica das páginas
  const pages = [
    "index.html",
    "informacoes.html",
    "galeria.html",
    "mapa_midia.html"
  ];

  const currentPage = window.location.pathname.split("/").pop();
  const currentIndex = pages.indexOf(currentPage);

  // Próxima e anterior (com ciclo)
  const nextPage = pages[(currentIndex + 1) % pages.length];
  const prevPage = pages[(currentIndex - 1 + pages.length) % pages.length];

  // Efeito de fade
  const fadeAndNavigate = (target) => {
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = target;
    }, 600);
  };

  nextBtn.addEventListener("click", () => fadeAndNavigate(nextPage));
  prevBtn.addEventListener("click", () => fadeAndNavigate(prevPage));
});
