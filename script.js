const container = document.getElementById('scroll-container');
let current = 0;
let target = 0;
let ease = 0.07;

function lerp(start, end, t) {
  return start * (1 - t) + end * t;
}

function setBodyHeight() {
  document.body.style.height = container.getBoundingClientRect().height + "px";
}

function smoothScroll() {
    target = window.scrollY;
  
    const maxScroll = container.getBoundingClientRect().height - window.innerHeight;
    target = Math.min(target, maxScroll); // 👈 clamp the target so it doesn’t go too far
  
    current = lerp(current, target, ease);
    container.style.transform = `translateY(-${current}px)`;
  
    requestAnimationFrame(smoothScroll);
  }
  

window.addEventListener("resize", setBodyHeight);
setBodyHeight();
smoothScroll();
