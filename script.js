/* ===== EDIT YOUR PHOTOS & CAPTIONS HERE ===== */
const PHOTOS=[
{src:"assets/images/photo-01.jpeg",cap:"A memory I’ll always keep."},
{src:"assets/images/photo-02.jpeg",cap:"Just us being us."},
{src:"assets/images/photo-03.jpeg",cap:"One of those unforgettable days."},
{src:"assets/images/photo-04.jpeg",cap:"Our little moments."},
{src:"assets/images/photo-05.jpeg",cap:"Forever one of my favourites."},
{src:"assets/images/photo-06.jpeg",cap:"A memory I’ll always keep."},
{src:"assets/images/photo-07.jpeg",cap:"Just us being us."},
{src:"assets/images/photo-08.jpeg",cap:"One of those unforgettable days."},
{src:"assets/images/photo-09.jpeg",cap:"Our little moments."},
{src:"assets/images/photo-10.jpeg",cap:"Forever one of my favourites."},
{src:"assets/images/photo-11.jpeg",cap:"A memory I’ll always keep."},
{src:"assets/images/photo-12.jpeg",cap:"Just us being us."},
{src:"assets/images/photo-14.jpeg",cap:"One of those unforgettable days."}];
const REASONS=["Because you make ordinary days memorable.","Because every bus journey became special with you.","Because we can laugh over the smallest things.","Because even after fights, we find our way back.","Because we share countless memories.","Because life gave me a beautiful friendship through one random seat."];
/* Chapters: set photo to a PHOTOS index (e.g. photo:3) to show a real picture, or null for the illustration */
const TIMELINE=[
{icon:"🚌",t:"A random bus seat",d:"Two B.Tech students from different branches and classes happened to sit beside each other on the college bus. Neither of us knew that one random seat would turn into such a special friendship.",photo:null},
{icon:"🎧",t:"Our little musical world",d:"Everyday bus journeys became ours: listening to songs together, playing music, sharing favourites and talking about random things until ordinary rides felt special.",photo:null},
{icon:"🪟",t:"The legendary window-seat fights",d:"Both of us wanted the window seat. One opened the window, the other closed it. Open, closed, open again – the great debate that never ended. 😂",photo:null},
{icon:"🌿",t:"Different branches, same bond",d:"Our classrooms were different, but our friendship grew outside them. It was never about sharing a class – it was about staying connected across different routines and paths.",photo:null},
{icon:"🤍",t:"Different buses, still together",d:"Eventually we changed buses. Different seats, different journeys – yet somehow, we still stayed together.",photo:null},
{icon:"🫶",t:"Fights, arguments and making up",d:"We fought, argued, disagreed and sometimes got angry. But we always understood each other and found our way back. Our strength isn’t never fighting – it’s never letting a fight define us.",photo:null},
{icon:"💚",t:"From bus companions to best friends",d:"What began beside each other on a college bus became music, laughter, silly fights, memories and understanding. Who knew that one random bus seat would introduce me to someone who would become such an important part of my life?",photo:null}];
const FUN=[["🪟","The window-seat competition","Status: still undecided. Negotiations ongoing since day one."],["🌬️","Window open or closed?","One opens it, the other shuts it. Repeat until the bus reaches college."],["🎧","Bus DJs","Songs, playlists and one shared soundtrack for every ride."],["😤","Fighting over little things","Topic: nothing. Duration: very long. Winner: nobody."],["🚌","Changing buses","New bus, new seat – same best friend."],["🫶","Making up","Angry for a while, best friends again by the next chat."]];
/* ============================================ */
const $=s=>document.querySelector(s);
const pol=(i,cls="")=>`<button class="pol ${cls}" data-i="${i}"><img src="${PHOTOS[i].src}" alt="${PHOTOS[i].cap}" loading="lazy"><span>${PHOTOS[i].cap}</span></button>`;
$("#grid").innerHTML=PHOTOS.map((p,i)=>pol(i)).join("");
$("#rs").innerHTML=REASONS.map(r=>`<div class="reason">${r}</div>`).join("");
$("#tl").innerHTML=TIMELINE.map((e,i)=>`<div class="ev">${e.photo!=null?pol(e.photo):`<div class="pol ph"><div class="em">${e.icon}</div></div>`}<div><small class="ch">Chapter ${i+1}</small><h3>${e.t}</h3><p>${e.d}</p></div></div>`).join("");
$("#fun").innerHTML=FUN.map(f=>`<button class="fc"><span class="in"><span class="fa">${f[0]}<b>${f[1]}</b></span><span class="fa bk">${f[2]}</span></span></button>`).join("");
document.querySelectorAll(".fc").forEach(c=>c.onclick=()=>c.classList.toggle("on"));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.2});document.querySelectorAll(".ev").forEach(e=>io.observe(e));
// lightbox
let cur=0;const show=i=>{cur=(i+PHOTOS.length)%PHOTOS.length;$("#lbi").src=PHOTOS[cur].src;$("#lbc").textContent=PHOTOS[cur].cap;$("#lb").classList.add("on")};
document.addEventListener("click",e=>{const p=e.target.closest(".pol");if(p)show(+p.dataset.i)});
$("#lbx").onclick=()=>$("#lb").classList.remove("on");$("#lbp").onclick=()=>show(cur-1);$("#lbn").onclick=()=>show(cur+1);
$("#lb").onclick=e=>{if(e.target.id==="lb")$("#lb").classList.remove("on")};
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("on"))return;if(e.key==="Escape")$("#lb").classList.remove("on");if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)});
// floating butterflies, leaves, stars
const sky=$("#sky"),deco=["🦋","🌿","✦","🦋","🍃","✧"];
for(let i=0;i<14;i++){const s=document.createElement("span");s.textContent=deco[i%deco.length];s.style.left=Math.random()*100+"%";s.style.fontSize=(14+Math.random()*16)+"px";s.style.animationDuration=(16+Math.random()*18)+"s";s.style.animationDelay=(-Math.random()*30)+"s";s.style.color="#A3B18A";sky.appendChild(s)}
// balloons
const bc=["#A3B18A","#344E41","#DAD7CD","#c7d3b4"];
$("#bl").innerHTML=Array.from({length:8},(_,i)=>`<i style="left:${5+i*12}%;background:${bc[i%4]};animation-delay:${-i*1.6}s;animation-duration:${10+i%3*3}s"></i>`).join("");
// confetti
const cv=$("#fx"),cx=cv.getContext("2d");let parts=[];
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener("resize",fit);
function burst(n=140,hearts=false){const cols=["#A3B18A","#344E41","#DAD7CD","#fff","#e9c46a"];for(let i=0;i<n;i++)parts.push({x:innerWidth/2,y:innerHeight*.55,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,c:cols[i%5],r:Math.random()*6+3,a:Math.random()*6,h:hearts&&i%4===0?(i%8?"🤍":"✦"):null,life:0});if(parts.length===n)tick()}
function tick(){cx.clearRect(0,0,cv.width,cv.height);parts.forEach(p=>{p.vy+=.25;p.x+=p.vx;p.y+=p.vy;p.a+=.1;p.life++;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);if(p.h){cx.font="20px serif";cx.fillText(p.h,0,0)}else{cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6)}cx.restore()});parts=parts.filter(p=>p.y<innerHeight+40&&p.life<400);if(parts.length)requestAnimationFrame(tick);else cx.clearRect(0,0,cv.width,cv.height)}
$("#open").onclick=()=>{burst();$("#letter").scrollIntoView()};
$("#more").onclick=()=>{$("#more2").classList.add("show");$("#more").style.display="none";burst(160,true)};
$("#box").onclick=()=>{const b=$("#box");if(b.classList.contains("open"))return;b.classList.add("open");$("#msg").classList.add("show");burst(180,true)};
// candles
$("#cd").innerHTML=Array.from({length:5},()=>`<button class="candle" aria-label="Blow out candle"></button>`).join("");
document.querySelectorAll(".candle").forEach(c=>c.onclick=()=>{c.classList.add("out");if(!document.querySelector(".candle:not(.out)")){$("#cmsg").textContent="Your wish is on its way. Happy birthday, Iqra! 🤍";burst(160,true)}});
// countdown to 9 December
function count(){const n=new Date(),y=n.getFullYear(),s=new Date(y,11,9),e=new Date(y,11,10);let t;if(n>=s&&n<e)t="🎉 It’s your birthday today! 🎉";else{const nx=n<s?s:new Date(y+1,11,9),ms=nx-n,d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,sc=Math.floor(ms/1e3)%60;t=`${d}d ${h}h ${m}m ${sc}s until your birthday`}$("#count").textContent=t}count();setInterval(count,1000);
// Happy Birthday melody (Web Audio)
let ac,playing=false,timer;const N={G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G5:784};
const tune=[["G4",.75],["G4",.25],["A4",1],["G4",1],["C5",1],["B4",2],["G4",.75],["G4",.25],["A4",1],["G4",1],["D5",1],["C5",2],["G4",.75],["G4",.25],["G5",1],["E5",1],["C5",1],["B4",1],["A4",2],["F5",.75],["F5",.25],["E5",1],["C5",1],["D5",1],["C5",3]];
function playTune(){const b=.42;let t=ac.currentTime+.1;tune.forEach(([n,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=N[n];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.15,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d*b);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*b+.05);t+=d*b});timer=setTimeout(()=>playing&&playTune(),(t-ac.currentTime+1.5)*1000)}
$("#music").onclick=()=>{ac=ac||new AudioContext();playing=!playing;$("#music").textContent=playing?"❚❚":"♫";$("#music").setAttribute("aria-label",playing?"Pause music":"Play music");if(playing){ac.resume();playTune()}else{clearTimeout(timer);ac.suspend()}};
