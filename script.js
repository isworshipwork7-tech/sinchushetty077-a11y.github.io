const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const particles = document.getElementById("particles");
for(let i=0;i<45;i++){
  const p=document.createElement("span");
  p.className="particle";
  p.style.left=Math.random()*100+"%";
  p.style.top=(60+Math.random()*45)+"%";
  p.style.animationDuration=(8+Math.random()*13)+"s";
  p.style.animationDelay=(-Math.random()*15)+"s";
  particles.appendChild(p);
}

const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...document.querySelectorAll("nav a")];
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>navObserver.observe(s));

document.querySelector(".menu-btn")?.addEventListener("click",()=>{
  const nav=document.querySelector("nav");
  nav.style.display=nav.style.display==="flex"?"none":"flex";
  if(nav.style.display==="flex"){
    nav.style.position="absolute";
    nav.style.top="66px";
    nav.style.left="0";
    nav.style.right="0";
    nav.style.padding="20px";
    nav.style.background="rgba(2,7,14,.97)";
    nav.style.flexDirection="column";
    nav.style.alignItems="center";
  }
});
