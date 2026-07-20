gsap.registerPlugin(ScrollTrigger);

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorOutline.animate(
        {
            left: `${e.clientX}px`,
            top: `${e.clientY}px`,
        },
        { duration: 500, fill: "forwards" },
    );
});

document.body.addEventListener("mouseover", (e) => {
    if (
        e.target.closest(
            "a, button, input, textarea, .hover-target, .project-card",
        )
    ) {
        cursorOutline.classList.add("cursor-hover");
    }
});

document.body.addEventListener("mouseout", (e) => {
    if (
        e.target.closest(
            "a, button, input, textarea, .hover-target, .project-card",
        )
    ) {
        cursorOutline.classList.remove("cursor-hover");
    }
});

document.querySelectorAll(".project-card").forEach((card) => {
    const projectId = card.getAttribute("data-project");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");

    const goToProject = () => {
        window.location.href = `project.html?id=${encodeURIComponent(projectId)}`;
    };

    card.addEventListener("click", goToProject);
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            goToProject();
        }
    });
});

const revealElements = document.querySelectorAll(".gsap-reveal");
revealElements.forEach((element) => {
    gsap.fromTo(
        element,
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse",
            },
        },
    );
});

const sections = document.querySelectorAll(".content-section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector("button");
        const originalText = btn.innerHTML;
        const originalAction = contactForm.action;

        btn.innerHTML = 'Sending... <i class="ph ph-spinner-gap"></i>';
        btn.style.backgroundColor = "var(--text-secondary)";
        btn.disabled = true;

        try {
            const response = await fetch(originalAction, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            btn.innerHTML = 'Message Sent <i class="ph ph-check-circle"></i>';
            btn.style.backgroundColor = "var(--accent)";
            btn.style.color = "var(--bg-main)";
            contactForm.reset();
        } catch (error) {
            btn.innerHTML =
                'Use Email Link <i class="ph ph-envelope-simple"></i>';
            btn.style.backgroundColor = "var(--text-primary)";
            btn.style.color = "var(--bg-main)";
        } finally {
            btn.disabled = false;

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = "";
                btn.style.color = "";
            }, 3000);
        }
    });
}

if (sessionStorage.getItem("portfolioIntro") === "play") {
    document.documentElement.classList.remove("intro-active");

    gsap.fromTo(
        ".sidebar",
        { x: "-100%", autoAlpha: 0 },
        { x: "0%", autoAlpha: 1, duration: 1.2, ease: "power3.out" },
    );

    gsap.fromTo(
        ".content",
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 1.2, delay: 0.4, ease: "power3.out" },
    );

    sessionStorage.removeItem("portfolioIntro");
}

fetch("https://neilmalferez.goatcounter.com/counter/TOTAL.json")
    .then((response) => response.json())
    .then((data) => {
        const countElements = document.querySelectorAll("#view-count");
        if (countElements.length > 0 && data.count) {
            countElements.forEach((el) => (el.innerText = data.count));
        }
    })
    .catch((error) => console.error("Error fetching counter:", error));

const profileNameEl = document.querySelector(".profile-header h1");
if (profileNameEl && !profileNameEl.querySelector(".name-letter")) {
    const text = profileNameEl.innerText;
    profileNameEl.innerHTML = "";

    for (let char of text) {
        if (char === " ") {
            profileNameEl.appendChild(document.createTextNode(" "));
        } else {
            const span = document.createElement("span");
            span.innerText = char;
            span.classList.add("name-letter");
            profileNameEl.appendChild(span);
        }
    }

    const letters = profileNameEl.querySelectorAll(".name-letter");

    if (letters.length > 0) {
        const animateRandomLetter = () => {
            const randomIdx = Math.floor(Math.random() * letters.length);
            const letter = letters[randomIdx];

            letter.classList.add("letter-anim");

            setTimeout(() => {
                letter.classList.remove("letter-anim");
            }, 800);

            const nextTime = Math.random() * 2000 + 1000;
            setTimeout(animateRandomLetter, nextTime);
        };

        setTimeout(animateRandomLetter, 2000);
    }
}
