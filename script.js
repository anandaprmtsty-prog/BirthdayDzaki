/* =========================
   BIRTHDAY DZAKI 🤎
========================= */

const pages =
document.querySelectorAll(".page");

let currentPage = 1;

/* =========================
   OPEN GIFT
========================= */

function openGift(){

const music =
document.getElementById("music");

music.play();

showPage(2);

currentPage = 2;

createConfetti();

}

/* =========================
   SHOW PAGE
========================= */

function showPage(page){

pages.forEach(item=>{

item.classList.remove(
"active"
);

});

document
.getElementById(
"page"+page
)
.classList.add(
"active"
);

}

/* =========================
   NEXT PAGE
========================= */

function nextPage(){

if(currentPage < 5){

currentPage++;

showPage(
currentPage
);

}

}

/* =========================
   PREVIOUS PAGE
========================= */

function prevPage(){

if(currentPage > 1){

currentPage--;

showPage(
currentPage
);

}

}

/* =========================
   OPEN LETTER
========================= */

function openLetter(){

const letter =
document.getElementById(
"letter"
);

letter.classList.remove(
"hidden"
);

document
.querySelector(
".envelope"
)
.style.display =
"none";

}

/* =========================
   FLOATING HEARTS
========================= */

function createHeart(){

const heart =
document.createElement(
"div"
);

heart.className =
"heart";

heart.innerHTML =
"🤎";

heart.style.left =
Math.random()*100
+ "vw";

heart.style.fontSize =
(
Math.random()*20
+ 15
)
+ "px";

document.body
.appendChild(
heart
);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(
createHeart,
700
);

/* =========================
   SPARKLE EFFECT
========================= */

function createSparkle(){

const sparkle =
document.createElement(
"div"
);

sparkle.innerHTML =
"✨";

sparkle.style.position =
"fixed";

sparkle.style.left =
Math.random()*100
+ "vw";

sparkle.style.top =
Math.random()*100
+ "vh";

sparkle.style.fontSize =
(
Math.random()*12
+ 10
)
+ "px";

sparkle.style.opacity =
".8";

sparkle.style.pointerEvents =
"none";

sparkle.style.zIndex =
"999";

document.body
.appendChild(
sparkle
);

setTimeout(()=>{

sparkle.remove();

},2000);

}

setInterval(
createSparkle,
500
);

/* =========================
   CONFETTI
========================= */

function createConfetti(){

for(
let i=0;
i<80;
i++
){

const item =
document.createElement(
"div"
);

const symbols =

[
"🤎",
"✨",
"🎂",
"🎁",
"🤍"
];

item.innerHTML =

symbols[
Math.floor(
Math.random()
* symbols.length
)
];

item.style.position =
"fixed";

item.style.left =
Math.random()*100
+ "vw";

item.style.top =
"-20px";

item.style.fontSize =
(
Math.random()*20
+ 15
)
+ "px";

item.style.zIndex =
"999";

item.style.transition =
"3s linear";

document.body
.appendChild(
item
);

setTimeout(()=>{

item.style.top =
"110vh";

item.style.transform =
"rotate(720deg)";

},10);

setTimeout(()=>{

item.remove();

},3000);

}

}

/* =========================
   POLAROID RANDOM MOVE
========================= */

const polaroids =
document.querySelectorAll(
".polaroid"
);

polaroids.forEach(
(card)=>{

card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"scale(1.08) rotate(0deg)";

}
);

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"";

}
);

}
);

/* =========================
   KEYBOARD
========================= */

document.addEventListener(
"keydown",
function(event){

if(
event.key ===
"ArrowRight"
){

nextPage();

}

if(
event.key ===
"ArrowLeft"
){

prevPage();

}

}
);

/* =========================
   MOBILE SWIPE
========================= */

let startX = 0;

document.addEventListener(
"touchstart",
e=>{

startX =
e.touches[0].clientX;

}
);

document.addEventListener(
"touchend",
e=>{

let endX =
e.changedTouches[0]
.clientX;

if(
startX - endX > 50
){

nextPage();

}

if(
endX - startX > 50
){

prevPage();

}

}
);

/* =========================
   START
========================= */

showPage(1);