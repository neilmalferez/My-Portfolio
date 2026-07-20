if (history.scrollRestoration) {
    history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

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
    if (e.target.closest("a, button, .hover-target, .project-thumb")) {
        cursorOutline.classList.add("cursor-hover");
    }
});

document.body.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .hover-target, .project-thumb")) {
        cursorOutline.classList.remove("cursor-hover");
    }
});

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id") || "conquerfit-system";
const project = projectData[projectId] || projectData["conquerfit-system"];

const title = document.getElementById("projectTitle");
const type = document.getElementById("projectType");
const sideBrief = document.getElementById("projectSideBrief");
const description = document.getElementById("projectDescription");
const tech = document.getElementById("projectTech");
const mainImage = document.getElementById("projectMainImage");
const thumbs = document.getElementById("projectThumbs");

document.title = `Neil M. Alferez | ${project.title}`;
title.textContent = project.title;
type.textContent = project.type;
sideBrief.textContent = project.summary;
description.textContent = project.desc;

tech.innerHTML = project.tech.map((item) => `<span>${item}</span>`).join("");

let currentImageIndex = 0;

const setActiveImage = (image, index, direction = "next") => {
    if (currentImageIndex === index && mainImage.src.includes(image)) return;

    thumbs.querySelectorAll(".project-thumb").forEach((button, buttonIndex) => {
        button.classList.toggle("active", buttonIndex === index);
    });

    const xOffset = direction === "next" ? 80 : -80;

    // Create clone of current image for slide out
    const clone = mainImage.cloneNode(true);
    clone.id = "";
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "0";
    clone.style.width = "100%";
    clone.style.height = "100%";
    clone.style.zIndex = "1";
    clone.style.objectFit = "contain";
    mainImage.parentNode.insertBefore(clone, mainImage);

    // Update main image
    currentImageIndex = index;
    mainImage.src = image;
    mainImage.style.position = "relative";
    mainImage.style.zIndex = "2";

    // Animate clone out
    gsap.to(clone, {
        opacity: 0,
        x: -xOffset,
        duration: 0.5,
        ease: "power2.inOut",
        onComplete: () => clone.remove()
    });

    // Animate new image in
    gsap.fromTo(mainImage,
        { opacity: 0, x: xOffset },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.inOut" }
    );
};

const prevBtn = document.getElementById("prevImageBtn");
const nextBtn = document.getElementById("nextImageBtn");

if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
        let newIndex = currentImageIndex - 1;
        if (newIndex < 0) {
            newIndex = project.images.length - 1;
        }
        setActiveImage(project.images[newIndex], newIndex, "prev");
    });

    nextBtn.addEventListener("click", () => {
        let newIndex = currentImageIndex + 1;
        if (newIndex >= project.images.length) {
            newIndex = 0;
        }
        setActiveImage(project.images[newIndex], newIndex, "next");
    });
}

mainImage.src = project.images[0];
thumbs.innerHTML = project.images
    .map(
        (image, index) => `
            <button class="project-thumb hover-target${index === 0 ? " active" : ""}" type="button" data-image-index="${index}">
                <img src="${image}" alt="">
            </button>
        `,
    )
    .join("");

thumbs.querySelectorAll(".project-thumb").forEach((button) => {
    button.addEventListener("click", () => {
        const imageIndex = Number(button.dataset.imageIndex);
        const direction = imageIndex > currentImageIndex ? "next" : "prev";
        if (imageIndex !== currentImageIndex) {
            setActiveImage(project.images[imageIndex], imageIndex, direction);
        }
    });
});

gsap.registerPlugin(ScrollTrigger);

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
