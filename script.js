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

// Smoothly rotate through the three uploaded homepage videos.
(function initHeroVideoSequence(){
  const videos=[...document.querySelectorAll(".hero-video-wrap .hero-video")];
  if(videos.length<2)return;
  const playlist=["assets/videovenus.mp4","assets/videovenus2.mp4","assets/videovenus3.mp4"];
  const counter=document.querySelector("#heroVideoCount");
  const progress=document.querySelector("#heroVideoProgress");
  let currentIndex=0;
  let currentVideo=videos[0];
  let busy=false;

  function showIndex(index){
    if(counter)counter.textContent=String(index+1).padStart(2,"0")+" / 03";
    if(progress)progress.style.width=((index+1)/3*100)+"%";
  }

  async function advance(){
    if(busy)return;
    busy=true;
    const nextIndex=(currentIndex+1)%playlist.length;
    const nextVideo=currentVideo===videos[0]?videos[1]:videos[0];
    nextVideo.classList.remove("is-active");
    nextVideo.src=playlist[nextIndex];
    nextVideo.load();
    try{
      await nextVideo.play();
      nextVideo.classList.add("is-active");
      const oldVideo=currentVideo;
      currentVideo=nextVideo;
      currentIndex=nextIndex;
      showIndex(currentIndex);
      window.setTimeout(()=>{
        oldVideo.pause();
        oldVideo.removeAttribute("src");
        oldVideo.load();
        oldVideo.classList.remove("is-active");
        busy=false;
      },1300);
    }catch(error){
      nextVideo.removeAttribute("src");
      nextVideo.load();
      busy=false;
      // Skip a video that the browser cannot decode and try the following one.
      currentIndex=nextIndex;
      currentVideo.dispatchEvent(new Event("ended"));
    }
  }

  // Change video every five seconds, regardless of source duration.
  window.setInterval(advance,5000);
  currentVideo.muted=true;
  currentVideo.play().catch(()=>{});
  showIndex(0);
})();


/* Keep one-page navigation clean: scroll to sections without showing #anchors in the URL. */
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",event=>{
    const hash=link.getAttribute("href");
    if(!hash)return;
    event.preventDefault();
    const target=hash==="#"?document.documentElement:document.querySelector(hash);
    if(!target)return;
    target.scrollIntoView({behavior:"smooth",block:"start"});
    if(history.replaceState){
      history.replaceState(null,"",location.pathname+location.search);
    }
    if(link.closest(".main-nav"))setActiveNav(hash);
  });
});
