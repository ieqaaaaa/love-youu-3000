let music=document.getElementById("bgMusic");
let unlocked=false;

let slider=document.getElementById("sliderBtn");
let sliderBox=document.querySelector(".sliderBox");
let isDragging=false;

slider.addEventListener("mousedown",startDrag);
slider.addEventListener("touchstart",startDrag);

document.addEventListener("mousemove",drag);
document.addEventListener("touchmove",drag);

document.addEventListener("mouseup",endDrag);
document.addEventListener("touchend",endDrag);

function startDrag(){
isDragging=true;
}

function drag(e){
if(!isDragging || unlocked)return;

let clientX=e.touches ? e.touches[0].clientX : e.clientX;
let box=sliderBox.getBoundingClientRect();
let x=clientX-box.left-25;

if(x<5)x=5;
if(x>box.width-55)x=box.width-55;

slider.style.left=x+"px";

if(x>box.width-80){
unlockExperience();
}
}

function endDrag(){
if(!unlocked){
slider.style.left="5px";
}
isDragging=false;
}

function unlockExperience(){
unlocked=true;
document.getElementById("unlockScreen").style.display="none";

music.volume=1;
music.play().catch(()=>{});

confetti();
fireworks();
}

let txt="Happy Anniversary Biy 💕 Semoga biy dipanjangkan cepat kaya kita cepat kahwin .Thank you sebab tak pernah jemu untuk terus cintakan sayang hehe. Rasanya lagu ni macam tak function haish . dah habis effort dah ni wish  guna html untuk biy😭💖berubah lah jangan buat hal sama dah okay?";
let i=0;

function type(){
if(i<txt.length){
document.getElementById("typing").innerHTML+=txt.charAt(i);
i++;
setTimeout(type,60);
}
}
type();

function goPage(n){
document.querySelectorAll(".page").forEach(x=>{
x.classList.remove("active");
});

document.getElementById("page"+n).classList.add("active");

if(n==3 || n==8 || n==9){
confetti();
fireworks();
}

if(n==5){
setTimeout(initScratch,300);
}
}

let no=document.getElementById("noBtn");

no.addEventListener("mouseover",()=>{
no.style.left=Math.random()*260+"px";
no.style.top=Math.random()*120+"px";
});

let foreverNo=document.getElementById("foreverNo");

foreverNo.addEventListener("mouseover",()=>{
foreverNo.style.left=Math.random()*260+"px";
foreverNo.style.top=Math.random()*120+"px";
});

let wrong=document.getElementById("quizWrong");

wrong.addEventListener("mouseover",()=>{
wrong.style.transform=`translate(${Math.random()*180-90}px,${Math.random()*100-50}px)`;
});

function correctQuiz(){
document.getElementById("quizResult").innerHTML="Correct 😭💕 ieqa is your first & last love ever !";
confetti();
}

function blowCandle(){
document.getElementById("cakeFlame").style.display="none";
document.getElementById("wishText").innerHTML="Wish made ✨ May all your dreams come true 💕";
confetti();
}

function initScratch(){
let canvas=document.getElementById("scratchCanvas");
let ctx=canvas.getContext("2d");

canvas.width=330;
canvas.height=180;

ctx.fillStyle="#c0c0c0";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#ffffff";
ctx.font="22px Arial";
ctx.fillText("Scratch here 💕",95,95);

let scratching=false;

canvas.onmousedown=()=>scratching=true;
canvas.onmouseup=()=>scratching=false;
canvas.onmousemove=(e)=>{
if(!scratching)return;
scratch(e.offsetX,e.offsetY);
};

canvas.ontouchstart=()=>scratching=true;
canvas.ontouchend=()=>scratching=false;
canvas.ontouchmove=(e)=>{
let rect=canvas.getBoundingClientRect();
let x=e.touches[0].clientX-rect.left;
let y=e.touches[0].clientY-rect.top;
scratch(x,y);
};

function scratch(x,y){
ctx.globalCompositeOperation="destination-out";
ctx.beginPath();
ctx.arc(x,y,22,0,Math.PI*2);
ctx.fill();
}
}

function confetti(){
let canvas=document.getElementById("confetti");
let ctx=canvas.getContext("2d");

canvas.width=innerWidth;
canvas.height=innerHeight;

let pieces=[];

for(let i=0;i<180;i++){
pieces.push({
x:Math.random()*innerWidth,
y:Math.random()*-500,
r:Math.random()*7+3,
d:Math.random()*30,
color:`hsl(${Math.random()*360},100%,60%)`
});
}

let time=0;

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);

pieces.forEach(p=>{
ctx.fillStyle=p.color;
ctx.fillRect(p.x,p.y,p.r,p.r);
p.y+=4;
p.x+=Math.sin(p.d);

if(p.y>innerHeight){
p.y=-50;
p.x=Math.random()*innerWidth;
}
});

time++;
if(time<220){
requestAnimationFrame(draw);
}else{
ctx.clearRect(0,0,canvas.width,canvas.height);
}
}

draw();
}

let fireworkRunning=false;

function fireworks(){
if(fireworkRunning)return;
fireworkRunning=true;

let canvas=document.getElementById("fireworks");
let ctx=canvas.getContext("2d");

canvas.width=innerWidth;
canvas.height=innerHeight;

let particles=[];

function boom(){
let x=Math.random()*innerWidth;
let y=Math.random()*innerHeight/2;

for(let i=0;i<60;i++){
particles.push({
x:x,
y:y,
angle:Math.random()*Math.PI*2,
speed:Math.random()*5+2,
life:100,
color:`hsl(${Math.random()*360},100%,60%)`
});
}
}

let boomInterval=setInterval(boom,800);

setTimeout(()=>{
clearInterval(boomInterval);
fireworkRunning=false;
},5500);

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{
p.x+=Math.cos(p.angle)*p.speed;
p.y+=Math.sin(p.angle)*p.speed;
p.life--;

ctx.fillStyle=p.color;
ctx.beginPath();
ctx.arc(p.x,p.y,3,0,Math.PI*2);
ctx.fill();

if(p.life<=0){
particles.splice(index,1);
}
});

if(particles.length>0 || fireworkRunning){
requestAnimationFrame(animate);
}else{
ctx.clearRect(0,0,canvas.width,canvas.height);
}
}

boom();
animate();
}

setInterval(()=>{
if(music.duration){
let percent=(music.currentTime/music.duration)*100;
document.getElementById("musicProgress").style.width=percent+"%";
}
},500);

setInterval(()=>{
let h=document.createElement("div");
h.innerHTML="💕";
h.className="heart";
h.style.left=Math.random()*100+"vw";
h.style.animationDuration=Math.random()*3+3+"s";
h.style.fontSize=Math.random()*20+18+"px";
document.body.appendChild(h);

setTimeout(()=>h.remove(),5000);
},350);

setInterval(()=>{
let star=document.createElement("div");
star.className="meteor";
star.innerHTML="🌠";
star.style.top=Math.random()*350+"px";
document.body.appendChild(star);

setTimeout(()=>star.style.left="120%",50);
setTimeout(()=>star.remove(),5000);
},7000);

setInterval(()=>{
let f=document.createElement("div");
f.className="firefly";
f.style.left=Math.random()*innerWidth+"px";
f.style.top=Math.random()*innerHeight+"px";
f.style.setProperty("--x",(Math.random()*200-100)+"px");
f.style.setProperty("--y",(Math.random()*200-100)+"px");
document.body.appendChild(f);

setTimeout(()=>f.remove(),6000);
},300);

document.addEventListener("mousemove",(e)=>{
let sp=document.createElement("div");
sp.className="sparkle";
sp.innerHTML="✨";
sp.style.left=e.clientX+"px";
sp.style.top=e.clientY+"px";
document.body.appendChild(sp);

setTimeout(()=>sp.remove(),800);
});

function finalYes(){
document.getElementById("finalScreen").style.display="flex";
confetti();
fireworks();
}
