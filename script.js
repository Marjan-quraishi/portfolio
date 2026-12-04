window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),1200));
const menu=document.getElementById("menu"),nav=document.getElementById("navLinks");
const themeToggle=document.getElementById("themeToggle");
const savedTheme=localStorage.getItem("marjan-portfolio-theme");
if(savedTheme==="dark") {
    document.documentElement.dataset.theme="dark";
    themeToggle.textContent="☀";
    themeToggle.setAttribute("aria-label","Switch to day mode")
}
themeToggle.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";if(dark){document.documentElement.dataset.theme="dark";themeToggle.textContent="☀";themeToggle.setAttribute("aria-label","Switch to day mode");localStorage.setItem("marjan-portfolio-theme","dark")}else{delete document.documentElement.dataset.theme;themeToggle.textContent="☾";themeToggle.setAttribute("aria-label","Switch to night mode");localStorage.setItem("marjan-portfolio-theme","light")}});
menu.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));menu.setAttribute("aria-label",opened?"Close menu":"Open menu");});
document.querySelectorAll(".signature-link, .signature-cta").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open menu");}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open menu");}});
// Keep the current section highlighted while scrolling.
const sectionLinks=[...document.querySelectorAll('.signature-link')];
const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){sectionLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}})},{rootMargin:'-28% 0px -62% 0px',threshold:0});
document.querySelectorAll('main section[id]').forEach(section=>sectionObserver.observe(section));
const siteHeader=document.getElementById("siteHeader");
const updateHeader=()=>siteHeader.classList.toggle("scrolled",window.scrollY>24);
updateHeader();
window.addEventListener("scroll",updateHeader,{passive:true});
const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{let max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+"%"},{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("year").textContent=new Date().getFullYear();
// Subtle pointer-responsive butterfly sculpture
const orb=document.getElementById("orb");
const visual=document.querySelector(".visual");
visual.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const r=visual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;orb.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg)`});
visual.addEventListener("pointerleave",()=>orb.style.transform="rotateY(0) rotateX(0)");
// Lightweight ambient particles
const canvas=document.getElementById("particles"),ctx=canvas.getContext("2d");let w,h,pts=[],raf;
function resize(){let d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(85,Math.floor(w/14))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.3,s:.08+Math.random()*.2,a:.12+Math.random()*.25}))}
function draw(){ctx.clearRect(0,0,w,h);for(const p of pts){p.y-=p.s;if(p.y<0){p.y=h;p.x=Math.random()*w}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(142,121,184,${p.a})`;ctx.fill()}raf=requestAnimationFrame(draw)}
resize();draw();addEventListener("resize",resize);document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else draw()});
