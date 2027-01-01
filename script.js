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
    navigation.querySelectorAll("a").forEach(item=>item.classList.remove("active"));
    link.classList.add("active");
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
const navLinks=[...document.querySelectorAll(".main-nav a[href^='#']")];
const navSections=navLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver"in window&&navSections.length){
  const navObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!visible)return;
    navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+visible.target.id));
  },{rootMargin:"-25% 0px -55% 0px",threshold:[0,.15,.35,.6]});
  navSections.forEach(section=>navObserver.observe(section));
}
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