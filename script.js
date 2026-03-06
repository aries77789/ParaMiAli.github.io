const gift = document.getElementById("giftBox");
const modal = document.getElementById("modal");
const music = document.getElementById("music");
const closeBtn = document.getElementById("closeBtn");
const confettiContainer = document.getElementById("confetti-container");
const fireworksContainer = document.getElementById("fireworks-container");

gift.addEventListener("click", function(){

setTimeout(()=>{
modal.style.display="flex";
music.play(); // 🎵 la canción empieza sola
},1000);

startConfetti();
startFireworks();

});

closeBtn.addEventListener("click",function(){

modal.style.display="none";
music.pause();
music.currentTime=0;

});

function startConfetti(){

for(let i=0;i<80;i++){

let confetti=document.createElement("div");
confetti.classList.add("confetti");

confetti.style.left=Math.random()*100+"vw";
confetti.style.background=`hsl(${Math.random()*360},100%,50%)`;
confetti.style.animationDuration=(Math.random()*3+2)+"s";

confettiContainer.appendChild(confetti);

setTimeout(()=>{confetti.remove()},4000);

}

}

function startFireworks(){

for(let i=0;i<10;i++){

setTimeout(()=>{

let fire=document.createElement("div");
fire.classList.add("firework");

fire.style.left=Math.random()*100+"vw";
fire.style.top=Math.random()*100+"vh";

fireworksContainer.appendChild(fire);

setTimeout(()=>{fire.remove()},1000);

},i*300);

}

}