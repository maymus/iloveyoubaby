

const heart = document.getElementById("heart");

let texts = [];
let time = 0;

for(let i=0;i<120;i++){

let span = document.createElement("span");
span.innerText = "I love you";
span.className = "love";

heart.appendChild(span);
texts.push(span);

}

function animate(){

time += 0.005;

texts.forEach((span,i)=>{

let t = i * 0.15 + time;

let x = 16*Math.pow(Math.sin(t),3);
let y = 13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);

span.style.left = (x*20 + 300) + "px";
span.style.top = (-y*20 + 300) + "px";

});

requestAnimationFrame(animate);

}

animate();

