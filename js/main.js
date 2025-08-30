document.addEventListener('DOMContentLoaded', function() {
  // Modo oscuro
  const btn = document.getElementById('modoOscuroBtn');
  btn?.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');
    btn.classList.toggle('btn-outline-light');
    btn.classList.toggle('btn-outline-dark');
    btn.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });

  // Animación simple al añadir producto
  document.querySelectorAll('.btn-outline-dark').forEach(boton => {
    boton.addEventListener('click', function() {
      boton.classList.add('pulse');
      setTimeout(() => boton.classList.remove('pulse'), 400);
    });
  });
});
