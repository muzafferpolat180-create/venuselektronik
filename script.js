const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".main-nav");
if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Menüyü kapat":"Menüyü aç");
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
  }));
}
const yearElement=document.querySelector("#year");
if(yearElement)yearElement.textContent=new Date().getFullYear();
const header=document.querySelector(".site-header");
const progress=document.querySelector("#pageProgress");
const backToTop=document.querySelector("#backToTop");
function updateScrollUI(){
  const y=window.scrollY||0;
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  if(header)header.classList.toggle("is-scrolled",y>30);
  if(progress)progress.style.width=(y/max*100)+"%";
  if(backToTop)backToTop.classList.toggle("visible",y>450);
}
window.addEventListener("scroll",updateScrollUI,{passive:true});
updateScrollUI();
const revealTargets=document.querySelectorAll(".service-card,.why-card,.process-item,.about-copy,.about-visual,.contact-box");
if("IntersectionObserver"in window){
  document.body.classList.add("reveal-ready");
  revealTargets.forEach(el=>el.classList.add("reveal"));
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
    });
  },{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));
}