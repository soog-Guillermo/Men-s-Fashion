document.addEventListener('DOMContentLoaded', function() {
  // Menú hamburguesa
  const menuBtn = document.getElementById('menuBtn');
  const sideMenu = document.getElementById('sideMenu');
  if(menuBtn && sideMenu) {
    menuBtn.addEventListener('click', function() {
      sideMenu.style.display = sideMenu.style.display === 'block' ? 'none' : 'block';
    });
  }

  // Tabs de productos destacados
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // Aquí podrías cambiar los productos mostrados según la tab
    });
  });
});
