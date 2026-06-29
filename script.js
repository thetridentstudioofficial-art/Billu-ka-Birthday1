// =====================================
// TYPEWRITER
// =====================================

const title = document.getElementById("title");

const message = "Happy Birthday Billu 🐱🤌";

let i = 0;

function typeWriter(){

    if(i < message.length){

        title.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,80);

    }

}

typeWriter();


// =====================================
// STARS
// =====================================

const stars = document.getElementById("stars");

for(let i=0;i<220;i++){

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random()*100 + "%";

    star.style.top = Math.random()*100 + "%";

    const size = Math.random()*3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDuration =
    (2 + Math.random()*3) + "s";

    star.style.animationDelay =
    Math.random()*3 + "s";

    stars.appendChild(star);

}


// =====================================
// FLOATING PARTICLES
// =====================================

const particles = document.getElementById("particles");

for(let i=0;i<35;i++){

    const p = document.createElement("div");

    p.style.position="absolute";

    p.style.width="4px";

    p.style.height="4px";

    p.style.borderRadius="50%";

    p.style.background="rgba(255,255,255,.45)";

    p.style.left=Math.random()*100+"%";

    p.style.top=Math.random()*100+"%";

    p.style.animation=`float ${6+Math.random()*6}s linear infinite`;

    particles.appendChild(p);

}


// =====================================
// FLOAT ANIMATION
// =====================================

const style=document.createElement("style");

style.innerHTML=`

@keyframes float{

0%{

transform:translateY(0);

opacity:.15;

}

50%{

opacity:.8;

}

100%{

transform:translateY(-120px);

opacity:0;

}

}

`;

document.head.appendChild(style);

// ==============================
// BEGIN JOURNEY BUTTON
// ==============================

const startBtn = document.getElementById("startBtn");
const subtitle = document.getElementById("subtitle");
const center = document.querySelector(".center");

startBtn.addEventListener("click", function () {

    startBtn.disabled = true;

    center.style.transition = "opacity 1.5s ease";
    center.style.opacity = "0";

    setTimeout(function () {

        // Scene 2
        title.innerHTML = "The Journey Begins...";
       subtitle.innerHTML = `
🌠 A tiny star is searching for you...<br><br>
Click it to follow the magic.
`;

        startBtn.style.display = "none";

        center.style.opacity = "1";

        // Create orb
        const orb = document.createElement("div");
        orb.id = "orb";

        document.body.appendChild(orb);

        orb.onclick = function () {

            orb.style.pointerEvents = "none";
            const trail = setInterval(function(){

    const dot = document.createElement("div");

    dot.className = "trail";

    dot.style.left = orb.offsetLeft + 35 + "px";

    dot.style.top = orb.offsetTop + 35 + "px";

    document.body.appendChild(dot);

    setTimeout(function(){

        dot.remove();

    },800);

},50);
            orb.style.transition = "all 2s ease";

            orb.style.left = "85%";
            orb.style.top = "15%";
            orb.style.transform = "translate(-50%,-50%) scale(0.4)";

            setTimeout(function () {

                center.style.transition = "opacity 1s";
                center.style.opacity = "0";

            }, 1800);

            setTimeout(function () {
for(let i=0;i<25;i++){

    const flash = document.createElement("div");

    flash.className = "trail";

    flash.style.left = orb.offsetLeft + 35 + "px";
    flash.style.top = orb.offsetTop + 35 + "px";

    flash.style.width = "14px";
    flash.style.height = "14px";

    flash.style.animationDuration = "1.2s";

    flash.style.transform =
        `translate(${Math.random()*300-150}px,
                   ${Math.random()*300-150}px)`;

    document.body.appendChild(flash);

    setTimeout(function(){

        flash.remove();

    },1200);

}
clearInterval(trail);

                orb.remove();

                title.innerHTML = "A New Adventure Awaits";
                subtitle.innerHTML = `
🔮 Magic is waiting<br>
on the other side.<br><br>
Enter the portal.
`;

                center.style.opacity = "1";

                // Create Portal
const portal = document.createElement("div");

portal.id = "portal";

document.body.appendChild(portal);

// Open portal after a short delay
setTimeout(function(){

    portal.classList.add("portalOpen");

},200);

// Click portal
portal.onclick = function(){

  portal.classList.add("portalZoom");
document.getElementById("screenGlow").style.opacity = "1";
setTimeout(function(){

    document.body.style.transition = "background 2s";

    document.body.style.background = "white";

},400);

setTimeout(function(){

    document.body.style.background = "black";

    title.innerHTML = "Travelling Through The Portal...";
    subtitle.innerHTML = "";

    center.style.opacity = "1";

    setTimeout(function(){

    document.getElementById("scene5").style.display = "block";

    const snowContainer = document.getElementById("snow");

snowContainer.innerHTML = "";

for(let i = 0; i < 120; i++){

    const snow = document.createElement("div");

    snow.className = "snowflake";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.animationDelay = Math.random() * 8 + "s";

    snow.style.animationDuration = (6 + Math.random() * 6) + "s";

    snow.style.opacity = Math.random();

    snow.style.transform = `scale(${0.4 + Math.random()})`;

    snow.style.filter = `blur(${Math.random()*1.5}px)`;

    snowContainer.appendChild(snow);

}

const scene5 = document.getElementById("scene5");
const scene6 = document.getElementById("scene6");

// Stay in Antarctica for 6 seconds
setTimeout(function(){

    // Fade Scene 5 out
// Show Scene 6 first
scene6.style.display = "block";

// Give the browser one frame to render it
setTimeout(function(){

    scene6.style.opacity = "1";

    setTimeout(() => {

    document.getElementById("scene6Title").style.opacity = "0";

},7000);

setTimeout(() => {

    document.getElementById("scene6Ending").style.opacity = "1";

},8000);

setTimeout(function(){

    const ending = document.getElementById("scene6Ending");

    ending.innerHTML = "";

    const text = "✨ Let's open today's wishes...";

    let index = 0;

    const typing = setInterval(function(){

        ending.innerHTML += text.charAt(index);

        index++;

        if(index >= text.length){

            clearInterval(typing);

            setTimeout(function(){

                document.getElementById("goldGlow").style.transform = "scale(1.35)";
                document.getElementById("goldGlow").style.opacity = "1";

            },600);

            // Transition to Scene 7
            setTimeout(function(){

                const scene6 = document.getElementById("scene6");
                const scene7 = document.getElementById("scene7");

                scene7.style.display = "block";

                setTimeout(function(){

                    scene7.style.opacity = "1";

                    const particleContainer = document.getElementById("wishParticles");

for(let i=0;i<80;i++){

    const p=document.createElement("div");

    p.style.position="absolute";

    p.style.width=(2+Math.random()*5)+"px";

    p.style.height=p.style.width;

    p.style.borderRadius="50%";

    p.style.background="rgba(255,220,120,.9)";

    p.style.left=Math.random()*100+"%";

    p.style.top=Math.random()*100+"%";

    p.style.opacity=Math.random();

    p.style.boxShadow="0 0 12px gold";

    p.style.animation=`float ${6+Math.random()*8}s linear infinite`;

    particleContainer.appendChild(p);

}

                    setTimeout(function(){

    document.getElementById("wishStar").style.animation =
    "starGlow 2s forwards";

},500);

setTimeout(function(){

    document.getElementById("wishStar").style.animation =
    "starGlow 2s forwards";

},500);

setTimeout(function(){

    const card = document.getElementById("wishCard");

    card.style.animation = "cardRise 1.6s ease forwards";

    setTimeout(function(){

    showWish1();

    setTimeout(function(){

    const card = document.getElementById("wishCard");

    // Fade out
    card.style.transition = "1.2s ease";
    card.style.opacity = "0";
    card.style.transform = "translate(-50%,-120%) scale(.9)";

},8000);

setTimeout(function(){

    const card = document.getElementById("wishCard");

    // Instantly move below the screen
    card.style.transition = "none";
    card.style.opacity = "0";
    card.style.transform = "translate(-50%,120px) scale(.82)";

    // Force browser reflow
    void card.offsetWidth;

    // Animate back up
    card.style.transition = "1.5s ease";
    card.style.opacity = "1";
    card.style.transform = "translate(-50%,-50%) scale(1)";

    showWish2();

    setTimeout(function(){

    const card = document.getElementById("wishCard");

    card.style.transition = "1.2s ease";
    card.style.opacity = "0";
    card.style.transform = "translate(-50%,-120%) scale(.9)";

},8000);

setTimeout(function(){

    const card = document.getElementById("wishCard");

    card.style.transition = "none";
    card.style.opacity = "0";
    card.style.transform = "translate(-50%,120px) scale(.82)";

    void card.offsetWidth;

    card.style.transition = "1.5s ease";
    card.style.opacity = "1";
    card.style.transform = "translate(-50%,-50%) scale(1)";

    showWish3();

    setTimeout(function(){

    showScene8();

},14000);

},10000);

},11500);

},1600);

},2200);

setTimeout(function(){

    scene6.style.opacity = "0";

},1200);

                },50);

                setTimeout(function(){

                    scene6.style.display = "none";

                },2000);

            },2500);

        }

    },60);

},13000);

    createBalloons();

    const sparkleContainer = document.getElementById("sparkles");

setInterval(function(){

    const s = document.createElement("div");

    s.className = "sparkle";

    s.style.left = Math.random()*100 + "%";

    s.style.animationDuration = (6 + Math.random()*6) + "s";

    s.style.opacity = Math.random()* 0.6;

    const size = 12 + Math.random() * 28;

s.style.width = size + "px";
s.style.height = size + "px";

    sparkleContainer.appendChild(s);

    setTimeout(()=>s.remove(),12000);

},180);

function createBalloons() {

    const container = document.getElementById("balloons");

    container.innerHTML = "";

    const colors = [
        "#ff5b77",
        "#ffd93d",
        "#6bcBff",
        "#c77dff",
        "#7dff9b"
    ];

    for (let i = 0; i < 50; i++) {

        setTimeout(() => {

            const balloon = document.createElement("div");

            balloon.className = "balloon";

            balloon.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            balloon.style.left = (5 + Math.random() * 90) + "%";

            balloon.style.animationDuration =
                (5 + Math.random() * 2) + "s";

            container.appendChild(balloon);

            setTimeout(() => {

                balloon.remove();

            }, 7000);

        }, i * 170);   // 50 balloons appear over 8.5 seconds

    }

}

    scene5.style.opacity = "0";

    setTimeout(function(){

        scene5.style.display = "none";

    },2000);

},50);

},6000);

},1500);

},800);

};

            }, 3000);

        };

    }, 1500);

});function showWish(title, lines){

    document.querySelector(".cardHeader").innerHTML = title;

    const box = document.getElementById("wishContent");

    box.innerHTML = "";

    let index = 0;

    function nextLine(){

        if(index >= lines.length){
            return;
        }

        const p = document.createElement("p");

        p.className = "line";

        p.innerHTML = lines[index];

        box.appendChild(p);

        requestAnimationFrame(function(){

            p.classList.add("show");

        });

        index++;

        setTimeout(nextLine,2000);

    }

    nextLine();

}function showWish1(){

    showWish(

        "✨ Chapter One<br><span style='font-size:22px;'>A Little Reminder</span>",

        [

            "Hey Billu...",

            "Today, the universe decided to slow down...",

            "Because today isn't just another day.",

            "<strong>Today belongs to Billu.</strong>",

            "✨ Enjoy every smile.<br>🌟 Collect every memory.<br>🎇 Let today become unforgettable."

        ]

    );

}function showWish2(){

    showWish(

        "🔮 Chapter Two<br><span style='font-size:22px;'>A Letter From Tomorrow</span>",

        [

            "Hello, Birthday Girl...",

            "I'm writing from a day you'll one day reach.",

            "The doubts you carry today won't stay forever.",

            "One day, you'll smile at how far you've come.",

            "✨ Keep believing.<br>🌙 Keep growing.<br>🌟 Your story has only begun."

        ]

    );

}function showWish3(){

    showWish(

        "🎇 Final Chapter<br><span style='font-size:22px;'>One Last Wish</span>",

        [

            "Before this journey comes to an end...",

            "Take one deep breath...",

            "Close your eyes...",

            "Make one wish...",

            "✨ May every dream you hold in your heart become reality.<br><br>🐱✨ Happy Birthday Billu ✨🐱"

        ]

    );

}function showScene8(){

    document.getElementById("scene7").style.opacity="0";

    setTimeout(function(){

        document.getElementById("scene7").style.display="none";

        const scene8=document.getElementById("scene8");

        scene8.style.display="block";

        setTimeout(function(){

            scene8.style.opacity="1";

            

            createFinalSparkles();

            launchFireworks();

            setTimeout(function(){

                setTimeout(function(){

    document.getElementById("scene8").style.opacity="0";

},12000);

setTimeout(function(){

    document.body.innerHTML="";

    document.body.style.background="black";

},14000);

            },1500);

        },50);

    },2000);

}function createFinalSparkles(){

    const container =
    document.getElementById("finalSparkles");

    setInterval(function(){

        const s=document.createElement("div");

        s.className="finalSpark";

        const size=
        12+Math.random()*28;

        s.style.width=size+"px";
        s.style.height=size+"px";

        s.style.left=Math.random()*100+"%";

        s.style.animationDuration=
        (6+Math.random()*5)+"s";

        container.appendChild(s);

        setTimeout(function(){

            s.remove();

        },11000);

    },180);

}