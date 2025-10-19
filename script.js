const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

(function(){
  const nav = document.querySelector('.navbar');
  function onScroll(){
    if(window.scrollY > 60){
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
})();

(function(){
  const form = document.getElementById('admissionForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    const modalEl = document.getElementById('thankYouModal');
    if(modalEl){
      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
      setTimeout(() => bsModal.hide(), 4000); 
    }
    form.reset();
  });
})();

(function(){
  const navLinks = document.querySelectorAll('.nav-link');
  const navCollapseEl = document.querySelector('.navbar-collapse');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if(navCollapseEl && navCollapseEl.classList.contains('show')){
        new bootstrap.Collapse(navCollapseEl).toggle();
      }
    });
  });
})();
