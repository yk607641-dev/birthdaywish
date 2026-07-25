// Typing Effect
const text = "Happy Birthday Zoya ❤️";
const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

typeWriter();


// Sections
const hero = document.querySelector(".hero");
const letter = document.querySelector(".letter");
const cake = document.querySelector(".cake-section");
const wishes = document.querySelector(".wishes");
const gift = document.querySelector(".gift");


// Buttons
const startBtn = document.getElementById("startBtn");
const next1 = document.getElementById("next1");
const cakeBtn = document.getElementById("cakeBtn");
const giftBtn = document.getElementById("giftBtn");
const openGift = document.getElementById("openGift");
const finalMessage = document.getElementById("finalMessage");


// Start Surprise
startBtn.addEventListener("click", () => {

    hero.classList.add("hidden");

    letter.classList.remove("hidden");

    letter.scrollIntoView({
        behavior: "smooth"
    });

});


// Letter -> Cake
next1.addEventListener("click", () => {

    letter.classList.add("hidden");

    cake.classList.remove("hidden");

    cake.scrollIntoView({
        behavior: "smooth"
    });

});


// Cake -> Wishes
cakeBtn.addEventListener("click", () => {

    confetti();

    setTimeout(() => {

        cake.classList.add("hidden");

        wishes.classList.remove("hidden");

        wishes.scrollIntoView({
            behavior: "smooth"
        });

    }, 1200);

});


// Wishes -> Gift
giftBtn.addEventListener("click", () => {

    wishes.classList.add("hidden");

    gift.classList.remove("hidden");

    gift.scrollIntoView({
        behavior: "smooth"
    });

});


// Open Gift
openGift.addEventListener("click", () => {

    finalMessage.classList.remove("hidden");

    openGift.style.display = "none";

    confetti();

});



// --------- Simple Confetti ---------

function confetti() {

    for (let i = 0; i < 120; i++) {

        const dot = document.createElement("div");

        dot.style.position = "fixed";
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.borderRadius = "50%";

        const colors = [
            "#ff4d88",
            "#ffd166",
            "#06d6a0",
            "#118ab2",
            "#ffffff",
            "#ff8fab"
        ];

        dot.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        dot.style.left = Math.random() * window.innerWidth + "px";
        dot.style.top = "-20px";

        dot.style.zIndex = "9999";

        document.body.appendChild(dot);

        const duration = Math.random() * 3000 + 2000;

        dot.animate([
            {
                transform: "translateY(0px) rotate(0deg)",
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-out"
        });

        setTimeout(() => {

            dot.remove();

        }, duration);

    }

}