
// script.js
// small helpers: year, scroll reveal, and animate skill bars

(function(){
  // set current year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.innerText = new Date().getFullYear();

  // IntersectionObserver for reveal animations
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        // animate bar fills when skill cards become visible
        const fills = entry.target.querySelectorAll ? entry.target.querySelectorAll('.bar-fill') : [];
        fills.forEach(f => {
          const w = f.getAttribute('style') ? f.style.width : '0%';
          requestAnimationFrame(() => { f.style.width = w; });
        });
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});

  reveals.forEach(r => obs.observe(r));

  // simple typing effect for subtitle (optional)
  const sub = document.querySelector('.sub');
  if(sub){
    const full = sub.textContent.trim();
    sub.textContent = '';
    let i=0;
    const t = setInterval(()=>{
      sub.textContent += full.charAt(i);
      i++;
      if(i>=full.length) clearInterval(t);
    },20);
  }

  // small demo: contact form "send" — show a friendly message
  const form = document.querySelector('.contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Thank you! Your message was received (demo). Replace this with a real backend to handle messages.');
    });
  }
})();
