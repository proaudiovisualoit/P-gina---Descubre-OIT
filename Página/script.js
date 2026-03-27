// Efecto vibración ligera al hacer click
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.transform = "scale(0.95)";
    setTimeout(() => {
      card.style.transform = "";
    }, 150);
  });
});