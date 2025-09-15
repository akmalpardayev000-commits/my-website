// Sidebar menyuni ochish/yopish
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
  }
  
  // ESC tugmasi bosilganda menyuni yopish
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.getElementById('sidebar').classList.remove('show');
    }
  });

  console.log("Hero section loaded");




  VANTA.NET({
    el: "#banner",
    mouseControls: true,
    touchControls: true,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: 0xffffff,
    backgroundColor: 0xff00ff,
    points: 10.0,
    maxDistance: 20.0,
    spacing: 15.0
  });

  




// Barcha yuraklarni olish
document.querySelectorAll('.heart').forEach(function(heart) {
  heart.addEventListener('click', function() {
    const icon = heart.querySelector('i');

    if (icon.classList.contains('fa-regular')) {
      icon.classList.remove('fa-regular');
      icon.classList.add('fa-solid');
      icon.style.color = '#f71dfd';
    } else {
      icon.classList.remove('fa-solid');
      icon.classList.add('fa-regular');
      icon.style.color = '';
    }
  });
});

