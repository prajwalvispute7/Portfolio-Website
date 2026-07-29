const words=[
"Full Stack Developer",
"MERN Stack Developer",
"Java Developer",
"React Developer",
"Open Source Enthusiast",
"Always Learning..."
];

let wordIndex=0;
let charIndex=0;
let isDeleting=false;

const typing=document.getElementById("typing");

function type(){

const current=words[wordIndex];

if(!isDeleting){

typing.textContent=current.substring(0,charIndex++);

if(charIndex>current.length){
isDeleting=true;
setTimeout(type,1200);
return;
}

}

else{

typing.textContent=current.substring(0,charIndex--);

if(charIndex<0){
isDeleting=false;
wordIndex=(wordIndex+1)%words.length;
}

}

setTimeout(type,isDeleting?60:120);

}

type();

window.addEventListener("scroll",()=>{

document.querySelectorAll("section").forEach(sec=>{

const top=window.scrollY;
const offset=sec.offsetTop-300;

if(top>offset){

sec.style.opacity=1;
sec.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity=0;
sec.style.transform="translateY(40px)";
sec.style.transition="1s";

});

document.getElementById("home").style.opacity=1;
document.getElementById("home").style.transform="translateY(0)";
