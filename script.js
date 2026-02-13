const unlockBtn = document.getElementById("unlockBtn");
const openLetterBtn = document.getElementById("openLetterBtn");
const yesBtn = document.getElementById("yesBtn");
const letter = document.getElementById("letter");
const closeLetter = document.getElementById("closeLetter");
const main = document.getElementById("main");
const foreverScreen = document.getElementById("foreverScreen");
const typeText = document.getElementById("typeText");
const music = document.getElementById("bgMusic");

/* 🔐 Unlock + Start Music */
/* 🔐 Unlock + Case-Insensitive Password */

unlockBtn.addEventListener("click", function(){

    const entered = document.getElementById("pass").value.trim().toLowerCase();
    const correctPassword = "thighs";

    if(entered === correctPassword){

        document.getElementById("lockScreen").style.opacity = "0";

        setTimeout(()=>{
            document.getElementById("lockScreen").style.display = "none";
            main.style.display = "block";
            music.play().catch(()=>{});
        },800);

    } else {
        alert("Wrong password 😘 Try again...");
    }

});


/* 💌 Typewriter Letter */
const message = `I love you deeply.

All my love is for you.
If I ever call someone my Valentine, it is only you.

Your presence changes my whole day.
When you smile, I feel peace.
When you talk, my heart feels calm.

I want to be your bestie for life.
No matter what happens, I will not leave.
I choose you every single day.

You are beautiful. You are powerful.
You are the most attractive woman in my world.

And my heart belongs to you.`;

let i=0;

function typeWriter(){
    if(i < message.length){
        typeText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter,25);
    }
}

openLetterBtn.addEventListener("click", ()=>{
    letter.classList.add("show");
    main.classList.add("blur");
    typeText.innerHTML="";
    i=0;
    typeWriter();
});

closeLetter.addEventListener("click", ()=>{
    letter.classList.remove("show");
    main.classList.remove("blur");
});

/* 🎆 REAL Fireworks */
yesBtn.addEventListener("click", ()=>{
    main.style.opacity="0";

    setTimeout(()=>{
        main.style.display="none";
        foreverScreen.style.display="flex";
        setTimeout(()=>{
            foreverScreen.style.opacity="1";
        },50);
        startFireworks();
    },800);
});

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles=[];

function startFireworks(){
    setInterval(()=>{
        const x = Math.random()*canvas.width;
        const y = Math.random()*canvas.height/2;

        for(let i=0;i<120;i++){
            particles.push({
                x:x,
                y:y,
                angle:Math.random()*2*Math.PI,
                speed:Math.random()*4+2,
                life:80
            });
        }
    },900);

    animate();
}

function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,canvas.width,canvas.height);  // FIXED

    particles.forEach((p,index)=>{
        p.x += Math.cos(p.angle)*p.speed;
        p.y += Math.sin(p.angle)*p.speed;
        p.life--;

        ctx.fillStyle = `hsl(${Math.random()*360},100%,70%)`;

        ctx.fillRect(p.x,p.y,3,3);

        if(p.life<=0){
            particles.splice(index,1);
        }
    });
}

