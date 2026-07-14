// =========================
// Animated Gradient
// =========================

const colors = [

"#ff9a9e",
"#fad0c4",
"#fbc2eb",
"#a18cd1",
"#84fab0",
"#8fd3f4",
"#fccb90",
"#f6d365",
"#96e6a1",
"#a6c1ee",
"#d4fc79",
"#43e97b",
"#fa709a",
"#30cfd0",
"#667eea"

];

let step=0;

let index=[0,1,2,3];

let speed=.003;

function hexToRgb(hex){

return[
parseInt(hex.substr(1,2),16),
parseInt(hex.substr(3,2),16),
parseInt(hex.substr(5,2),16)
];

}

function updateGradient(){

let c0=hexToRgb(colors[index[0]]);
let c1=hexToRgb(colors[index[1]]);
let c2=hexToRgb(colors[index[2]]);
let c3=hexToRgb(colors[index[3]]);

let istep=1-step;

let color1=`rgb(
${Math.round(istep*c0[0]+step*c1[0])},
${Math.round(istep*c0[1]+step*c1[1])},
${Math.round(istep*c0[2]+step*c1[2])}
)`;

let color2=`rgb(
${Math.round(istep*c2[0]+step*c3[0])},
${Math.round(istep*c2[1]+step*c3[1])},
${Math.round(istep*c2[2]+step*c3[2])}
)`;

$("#gradient").css({

background:`linear-gradient(135deg,${color1},${color2})`

});

step+=speed;

if(step>=1){

step%=1;

index[0]=index[1];
index[2]=index[3];

index[1]=Math.floor(Math.random()*colors.length);
index[3]=Math.floor(Math.random()*colors.length);

}

}

setInterval(updateGradient,20);

// =========================
// Mouse Glow
// =========================

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

// =========================
// Typing Effect
// =========================

const words=[

"Welcome",
"Developer",
"Designer",
"Creator",
"Dreamer"

];

let i=0;

let j=0;

let current="";

let isDeleting=false;

function typing(){

current=words[i];

if(!isDeleting){

j++;

}

else{

j--;

}

document.getElementById("typing").innerHTML=current.substring(0,j);

if(j==current.length){

isDeleting=true;

setTimeout(typing,1000);

return;

}

if(j==0){

isDeleting=false;

i=(i+1)%words.length;

}

setTimeout(typing,isDeleting?50:120);

}

typing();

// =========================
// Particles
// =========================

const particleBox=document.getElementById("particles");

for(let i=0;i<80;i++){

const p=document.createElement("div");

p.className="particle";

let size=Math.random()*6+2;

p.style.width=size+"px";
p.style.height=size+"px";

p.style.left=Math.random()*100+"%";

p.style.animationDuration=8+Math.random()*12+"s";

p.style.animationDelay=Math.random()*10+"s";

particleBox.appendChild(p);

}