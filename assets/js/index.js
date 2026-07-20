const profileGate = document.querySelector(".profile-gate");

profileGate.addEventListener("click", () => {
    document.body.classList.add("is-leaving");
    sessionStorage.setItem("portfolioIntro", "play");

    window.setTimeout(() => {
        window.location.href = "home.html";
    }, 620);
});

window.addEventListener("pageshow", (event) => {
    if (event.persisted || document.body.classList.contains("is-leaving")) {
        document.body.classList.remove("is-leaving");
    }
});

const clickSpans = document.querySelectorAll(".click-background span");
const allLetters = [];

clickSpans.forEach((span) => {
    const text = span.innerText;
    span.innerHTML = "";
    for (let char of text) {
        if (char === " ") {
            span.appendChild(document.createTextNode(" "));
        } else {
            const letterSpan = document.createElement("span");
            letterSpan.innerText = char;
            letterSpan.classList.add("name-letter");
            span.appendChild(letterSpan);
            allLetters.push(letterSpan);
        }
    }
});

if (allLetters.length > 0) {
    const animateRandomClickLetter = () => {
        const randomIdx = Math.floor(Math.random() * allLetters.length);
        const letter = allLetters[randomIdx];

        letter.classList.add("letter-anim");

        setTimeout(() => {
            letter.classList.remove("letter-anim");
        }, 800);

        const nextTime = Math.random() * 1500 + 500;
        setTimeout(animateRandomClickLetter, nextTime);
    };

    setTimeout(animateRandomClickLetter, 1000);
}

if (typeof gsap !== "undefined") {
    clickSpans.forEach((span) => {
        const randomDrift = () => {
            const xOffset = (Math.random() - 0.5) * 80;
            const yOffset = (Math.random() - 0.5) * 80;
            const duration = Math.random() * 6 + 6;

            gsap.to(span, {
                x: xOffset,
                y: yOffset,
                duration: duration,
                ease: "sine.inOut",
                onComplete: randomDrift,
            });
        };

        randomDrift();
    });
}
