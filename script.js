// Lara Santos — Design gráfico
// Desenvolvido por Letícia Cúgnier.

// Se a imagem de um projeto ainda não estiver em assets/,
// esconde o <img> quebrado e deixa o placeholder elegante aparecer.
document.querySelectorAll(".projeto-imagem img").forEach(function (img) {
  function esconder() {
    img.classList.add("sem-imagem");
  }
  if (img.complete && img.naturalWidth === 0) {
    esconder();
  }
  img.addEventListener("error", esconder);
});

// Animação suave de entrada dos cards ao rolar a página.
var observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(function (elemento) {
  observador.observe(elemento);
});

