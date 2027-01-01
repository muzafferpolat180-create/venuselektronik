const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".main-nav");
const navLinks=[...document.querySelectorAll(".main-nav a[href^='#']")];
function setActiveNav(hash){
  navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===hash));
}
if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Menüyü kapat":"Menüyü aç");
  });
  navLinks.forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    if(menuButton)menuButton.setAttribute("aria-expanded","false");
    setActiveNav(link.getAttribute("href"));
  }));
}
const yearElement=document.querySelector("#year");
if(yearElement)yearElement.textContent=new Date().getFullYear();
const header=document.querySelector(".site-header");
const progress=document.querySelector("#pageProgress");
const backToTop=document.querySelector("#backToTop");
const navTargets=navLinks.map(link=>({link,target:document.querySelector(link.getAttribute("href"))})).filter(item=>item.target);
let scrollTicking=false;
function updateScrollUI(){
  const y=window.scrollY||0;
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  if(header)header.classList.toggle("is-scrolled",y>30);
  if(progress)progress.style.width=(y/max*100)+"%";
  if(backToTop)backToTop.classList.toggle("visible",y>450);
  let current=navTargets[0];
  for(const item of navTargets){
    if(item.target.getBoundingClientRect().top<=125)current=item;
  }
  if(current)setActiveNav(current.link.getAttribute("href"));
}
window.addEventListener("scroll",()=>{if(!scrollTicking){window.requestAnimationFrame(()=>{updateScrollUI();scrollTicking=false;});scrollTicking=true;}},{passive:true});
window.addEventListener("resize",updateScrollUI);
window.addEventListener("hashchange",()=>{
  if(location.hash)setActiveNav(location.hash);
});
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