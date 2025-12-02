document.addEventListener('DOMContentLoaded', ()=>{
  // Menu toggle for mobile
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.navlinks');
  menuBtn && menuBtn.addEventListener('click', ()=>{
    const expanded = navLinks.style.display === 'flex';
    navLinks.style.display = expanded ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Modal image viewer
  const modal = document.querySelector('.modal');
  const modalImg = modal?.querySelector('img');
  document.querySelectorAll('.gallery img, .hero-image img').forEach(img=>{
    img.addEventListener('click', ()=>{
      if(!modal) return;
      modalImg.src = img.src;
      modal.classList.add('open');
    });
  });
  modal?.addEventListener('click', (e)=>{
    if(e.target === modal || e.target.tagName === 'BUTTON') modal.classList.remove('open');
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const onScroll = ()=>{
    const top = window.innerHeight * 0.85;
    reveals.forEach(r=>{
      const rect = r.getBoundingClientRect();
      if(rect.top < top) r.classList.add('visible');
    });
  }
  onScroll();
  window.addEventListener('scroll', onScroll);
});
