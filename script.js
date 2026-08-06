
// 🎁 Opening Animation

function openGift(){

    const intro = document.querySelector(".intro");

    intro.classList.add("hide-intro");

}



// ⏳ Love Counter


const startDate = new Date("2025-03-06");

const today = new Date();


const difference = today - startDate;


const loveDays = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);


document.getElementById("days").innerHTML = loveDays;






// 🎵 Music Player


const song = document.getElementById("song");

const musicButton = document.querySelector(".music");

const musicStatus = document.getElementById("musicStatus");



function toggleMusic(){


    if(song.paused){


        song.play();


        musicButton.innerHTML =
        "⏸️ Pause Love Song";


        musicButton.classList.add("playing");


        musicStatus.innerHTML =
        "Playing our special song ❤️";


    }


    else{


        song.pause();


        musicButton.innerHTML =
        "▶️ Play Love Song";


        musicButton.classList.remove("playing");


        musicStatus.innerHTML =
        "A song that reminds me of you ❤️";


    }


}








// 🌹 Falling Rose Petals


function createPetal(){


    const petal =
    document.createElement("div");


    petal.className="petal";


    petal.innerHTML="🌹";


    petal.style.left =
    Math.random()*100+"vw";


    petal.style.animationDuration =
    Math.random()*5+5+"s";


    petal.style.fontSize =
    Math.random()*20+15+"px";



    document.body.appendChild(petal);



    setTimeout(()=>{


        petal.remove();


    },10000);


}



setInterval(createPetal,700);









// ❤️ Floating Hearts


function createHeart(){


    const heart =
    document.createElement("div");


    heart.className="heart";


    heart.innerHTML="❤️";


    heart.style.left =
    Math.random()*100+"vw";


    heart.style.animationDuration =
    Math.random()*3+3+"s";



    document.body.appendChild(heart);



    setTimeout(()=>{


        heart.remove();


    },5000);


}



setInterval(createHeart,1200);









// 💖 Cursor Heart Trail


document.addEventListener(
"mousemove",
function(e){


const heart =
document.createElement("div");


heart.className="cursor-heart";


heart.innerHTML="❤️";


heart.style.left =
e.clientX+"px";


heart.style.top =
e.clientY+"px";



document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},1000);



});









// 💌 Typewriter Love Letter


const loveMessage = `

My Love ❤️


The day you came into my life,
everything changed.


You brought happiness where there was silence
and light where there was darkness.


Your smile is my favourite view.

Your voice is my favourite sound.

Your happiness is my biggest wish.


I don't promise a perfect life,

but I promise to always choose you.


I will hold your hand in every situation,

support your dreams,

and love you more every day.


You are not just a part of my life...

You are my life.


Forever yours ❤️

`;



let letterIndex = 0;


function typeLetter(){


    if(letterIndex < loveMessage.length){


        document.getElementById("loveText").innerHTML +=
        loveMessage.charAt(letterIndex);


        letterIndex++;


        setTimeout(typeLetter,45);


    }


}




const letterSection =
document.querySelector(".letter");



const observer =
new IntersectionObserver((entries)=>{


    if(entries[0].isIntersecting){


        typeLetter();


        observer.disconnect();


    }


});



observer.observe(letterSection);









// ✨ Gallery Sparkles


const images =
document.querySelectorAll(".gallery img");



images.forEach(image=>{


image.addEventListener(
"mouseenter",
function(e){


for(let i=0;i<8;i++){


createSparkle(
e.clientX,
e.clientY
);


}


});


});





function createSparkle(x,y){


const sparkle =
document.createElement("div");


sparkle.className="sparkle";


sparkle.innerHTML="✨";


sparkle.style.left =
x + Math.random()*50-25+"px";


sparkle.style.top =
y + Math.random()*50-25+"px";



document.body.appendChild(sparkle);



setTimeout(()=>{


sparkle.remove();


},2000);



}

// 🔐 Secret Message Unlock


function unlockMessage(){


const password =
document.getElementById("secretPassword").value;



const hidden =
document.getElementById("hiddenMessage");



if(password.toLowerCase()=="200825"){


hidden.style.display="block";


}


else{


alert("Wrong secret word ❤️");


}


}

// 💯 100 Reasons Generator

const reasons = [

"❤️ I love you because you make my world brighter.",

"😊 I love your beautiful smile that can fix my worst days.",

"💖 I love the way you care about me.",

"🥹 I love how you understand me without me saying anything.",

"💕 I love your cute little habits.",

"🌹 I love the way you make me feel special.",

"🤍 I love your kindness and pure heart.",

"🫶 I love how you always support me.",

"👀 I love your beautiful eyes that I can get lost in.",

"🎶 I love your voice because it brings me peace.",

"😂 I love your laugh because it is my favorite sound.",

"✨ I love how you make ordinary moments feel magical.",

"🫂 I love how comfortable I feel being myself with you.",

"🌸 I love your honesty.",

"🌷 I love your patience with me.",

"⭐ I love how you believe in me.",

"🥰 I love your little jealous moments because they show you care.",

"💗 I love how you make me feel loved.",

"🦋 I love your innocence.",

"💎 I love your beautiful soul.",

"💞 I love the way you say my name.",

"🌙 I love our late-night conversations.",

"📸 I love every memory we create together.",

"🌈 I love how you can turn my sadness into happiness.",

"😍 I love your cute reactions.",

"🎁 I love your little surprises.",

"😊 I love how you make me smile randomly.",

"🌟 I love your dreams and ambitions.",

"🚀 I love how you inspire me to become better.",

"❤️ I love your presence in my life.",

"🤗 I love your hugs because they feel like home.",

"🏡 I love how safe I feel with you.",

"🌺 I love your caring nature.",

"🧠 I love how you remember small things about me.",

"🥹 I love your adorable expressions.",

"💕 I love your emotional side.",

"💓 I love how deeply you love.",

"🌹 I love your beautiful personality.",

"🔥 I love your confidence.",

"🦢 I love your uniqueness.",

"✨ I love your imperfections because they make you perfect for me.",

"💓 I love how you make my heart race.",

"📱 I love how one message from you can change my mood.",

"😤❤️ I love our silly fights and cute moments after them.",

"🤝 I love how we always find our way back to each other.",

"🍀 I love the way you make me feel lucky.",

"☀️ I love your warmth.",

"🔐 I love your loyalty.",

"🤍 I love your trust in me.",

"👑 I love how you became my favorite person.",

"📷 I love every picture of you because it captures your beauty.",

"😴 I love your sleepy talks.",

"🥺 I love your cute anger.",

"😊 I love making you happy.",

"💖 I love seeing you smile because of me.",

"🤣 I love your little jokes.",

"🌷 I love your beautiful thoughts.",

"💌 I love your caring words.",

"🌟 I love your encouragement.",

"💍 I love how you complete my life.",

"👂 I love the way you listen to me.",

"🫂 I love how you never make me feel alone.",

"💞 I love your affection.",

"🌎 I love your kindness toward others.",

"🌸 I love your sweet nature.",

"⏳ I love every moment spent with you.",

"📖 I love the memories we have created.",

"💭 I love imagining a future with you.",

"🕊️ I love how you make my heart feel peaceful.",

"❤️ I love how you are my happiness.",

"💗 I love your beautiful heart more than anything.",

"⚡ I love your energy.",

"🎨 I love your creativity.",

"🥰 I love your cute little mistakes.",

"🌹 I love your beautiful smile in every situation.",

"⭐ I love how you make me feel important.",

"🫶 I love your emotional support.",

"💖 I love your love for me.",

"💑 I love the way you care about our relationship.",

"❤️ I love that you are my person.",

"🌅 I love waking up knowing you are in my life.",

"💬 I love every 'I love you' from you.",

"💞 I love how you make my heart feel complete.",

"🌺 I love your beautiful presence.",

"📩 I love your sweet messages.",

"🥹 I love your little cute moments.",

"🌈 I love how you bring happiness into my life.",

"🧠 I love your beautiful mind.",

"🤍 I love your gentle heart.",

"✨ I love everything that makes you YOU.",

"🌧️❤️ I love you because you are my peace after every storm.",

"🌹 I love you because you make life more beautiful.",

"🍀 I love you because you are my biggest blessing.",

"💫 I love you because you make me believe in love.",

"📖 I love you because you are my favorite chapter of my life.",

"❤️ I love you because my heart chose you.",

"🌙 I love you because every day with you feels special.",

"💎 I love you because you are irreplaceable.",

"♾️ I love you because you are my forever.",

"🥰 I love you simply because you are you ❤️",

];


const container =
document.getElementById("reasonContainer");



reasons.forEach((reason,index)=>{


container.innerHTML += `

<div class="flip-card">

<div class="flip-inner">


<div class="flip-front">

❤️ #${index+1}

</div>


<div class="flip-back">

${reason}

</div>


</div>

</div>

`;

});

// ❤️ Photo Heart Burst Effect

document.querySelectorAll(".gallery img, .polaroid img").forEach(photo => {

    photo.addEventListener("click", function(e){

        for(let i = 0; i < 8; i++){

            let heart = document.createElement("span");

            heart.innerHTML = "❤️";

            heart.className = "photo-heart";


            heart.style.left = e.clientX + (Math.random()*60-30) + "px";

            heart.style.top = e.clientY + (Math.random()*60-30) + "px";


            document.body.appendChild(heart);


            setTimeout(()=>{

                heart.remove();

            },1500);

        }

    });

});

// 💌 Open Love Letter

function openLetter(){

let envelope = document.querySelector(".envelope");

let letter = document.getElementById("loveLetter");


envelope.classList.add("open");


createLetterPetals();


setTimeout(()=>{

letter.classList.add("show");


},1200);

}

// 🌹 Rose Petals When Letter Opens

function createLetterPetals(){


for(let i=0;i<20;i++){


let petal=document.createElement("div");


petal.className="letter-petal";


petal.innerHTML="🌹";


petal.style.left=Math.random()*100+"vw";


petal.style.animationDuration=(3+Math.random()*3)+"s";


document.body.appendChild(petal);



setTimeout(()=>{

petal.remove();

},5000);



}


}

// 🎬 Saree Scroll Animation


const sareeCard = document.querySelector(".saree-card");


window.addEventListener("scroll",()=>{


if(!sareeCard) return;


let position = sareeCard.getBoundingClientRect().top;


let screenHeight = window.innerHeight;



if(position < screenHeight - 150){


sareeCard.classList.add("show");


}



});