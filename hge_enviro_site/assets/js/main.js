
function toggleMenu(){
  const nav = document.getElementById('main-nav');
  if (getComputedStyle(nav).display === 'none'){ nav.style.display='flex'; nav.style.flexDirection='column'; }
  else { nav.style.display='none'; }
}

let currentSlide = 0;
function slide(dir){
  const slides = document.getElementById('slides');
  const total = slides.children.length;
  currentSlide = (currentSlide + dir + total) % total;
  slides.style.transform = `translateX(-${currentSlide*100}%)`;
}
setInterval(()=>slide(1), 5000);

function openQuote(service){
  const modal = document.getElementById('quote-modal');
  modal.style.display='flex';
  modal.setAttribute('aria-hidden','false');
  if(service){
    const sel = document.getElementById('modal-service');
    sel.value = service;
  }
}
function closeQuote(){
  const modal = document.getElementById('quote-modal');
  modal.style.display='none';
  modal.setAttribute('aria-hidden','true');
}
document.getElementById('year').textContent = new Date().getFullYear();
