/* Floating particles */

function createParticles(){

const hero=document.getElementById("hero");

for(let i=0;i<50;i++){

let particle=document.createElement("div");

particle.classList.add("particle");

let colors=["red","yellow","blue","green","pink","orange","purple"];

particle.style.background=colors[Math.floor(Math.random()*colors.length)];

particle.style.left=Math.random()*window.innerWidth+"px";

particle.style.top=Math.random()*window.innerHeight+"px";

particle.style.animationDuration=(5+Math.random()*10)+"s";

hero.appendChild(particle);

}

}

createParticles();


/* Color explosion */

function explode(){

for(let i=0;i<60;i++){

let splash=document.createElement("div");

splash.classList.add("splash");

let colors=["red","yellow","blue","green","pink","orange","purple"];

splash.style.background=colors[Math.floor(Math.random()*colors.length)];

splash.style.left=Math.random()*window.innerWidth+"px";

splash.style.top=Math.random()*window.innerHeight+"px";

document.body.appendChild(splash);

setTimeout(()=>{
splash.remove();
},1000)

}

}


/* Mouse color splash */

document.addEventListener("mousemove",(e)=>{

let splash=document.createElement("div");

splash.classList.add("splash");

let colors=["red","yellow","blue","green","pink","orange","purple"];

splash.style.background=colors[Math.floor(Math.random()*colors.length)];

splash.style.left=e.pageX+"px";
splash.style.top=e.pageY+"px";

document.body.appendChild(splash);

setTimeout(()=>{
splash.remove();
},600)

});