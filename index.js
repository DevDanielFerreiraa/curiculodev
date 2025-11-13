// Animação das barras de progresso
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress-bar");
  progressBars.forEach(bar => {
    const value = bar.getAttribute("data-skill");
    setTimeout(() => {
      bar.style.width = value;
    }, 300);
  });
});
