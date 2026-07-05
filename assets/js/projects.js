const projectModal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#project-modal-image");
const modalCase = document.querySelector("#project-modal-case");
const modalTech = document.querySelector("#project-modal-tech");
const modalThumbnails = document.querySelector("#project-modal-thumbnails");
const prevButton = document.querySelector(".modal-arrow--prev");
const nextButton = document.querySelector(".modal-arrow--next");
const clickableCards = document.querySelectorAll("[data-project-key]");
const closeButtons = document.querySelectorAll("[data-modal-close]");
const modalTabButtons = document.querySelectorAll("[data-modal-tab]");
const modalTabPanels = document.querySelectorAll("[data-modal-panel]");
const screenshotPath = "../assets/images/Example.jpg";
let activeProject = null;
let activeScreenshotIndex = 0;
let isProjectImageSwitching = false;

const projectDetails = {
    "conquerfit-system": {
        caseStudy:
            "This was our capstone project during my 4th year in college. We worked with a real client, ConquerFit Gym in Casuntingan, to build a system that could improve their daily operations. Their previous third-party system was slow and lacked some important features, so we developed a custom gym management system with modules for membership management, attendance and check-ins, POS, branch management, messages, notifications, and other tools to help make their workflow more convenient and efficient.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "MySQL", "React"],
        screenshots: [
            { src: "../assets/images/conquerfit/conquerfit1.png" },
            { src: "../assets/images/conquerfit/conquerfit2.png" },
            { src: "../assets/images/conquerfit/conquerfit3.png" },
            { src: "../assets/images/conquerfit/conquerfit4.png" },
            { src: "../assets/images/conquerfit/conquerfit5.png" },
            { src: "../assets/images/conquerfit/conquerfit7.png" },
            { src: "../assets/images/conquerfit/conquerfit8.png" },
            { src: "../assets/images/conquerfit/conquerfit9.png" },
            { src: "../assets/images/conquerfit/conquerfit10.png" },
            { src: "../assets/images/conquerfit/conquerfit11.png" },
            { src: "../assets/images/conquerfit/conquerfit12.png" },
            { src: "../assets/images/conquerfit/conquerfit13.png" },
            { src: "../assets/images/conquerfit/conquerfit14.png" },
            { src: "../assets/images/conquerfit/conquerfit15.png" },
            { src: "../assets/images/conquerfit/conquerfit16.png" },
            { src: "../assets/images/conquerfit/conquerfit17.png" },
            { src: "../assets/images/conquerfit/conquerfit18.png" },
            { src: "../assets/images/conquerfit/conquerfit19.png" },
            { src: "../assets/images/conquerfit/conquerfit20.png" },
            { src: "../assets/images/conquerfit/conquerfit21.png" },
        ],
    },
    "conquerfit-app": {
        caseStudy:
            "This is the mobile version of the ConquerFit system, designed specifically for gym members. Members can manage their profile, update account security, check branch status, view and manage their membership plan, contact staff support, and download a virtual gym member card for check-ins. The UI is still simple because this was the first mobile project I created, but it helped me learn more about mobile app structure, user flow, and member-focused features.",
        tech: ["Flutter", "Dart", "Rest API"],
        screenshots: [
            { src: "../assets/images/conquerfitapp/app1.jpg" },
            { src: "../assets/images/conquerfitapp/app2.jpg" },
            { src: "../assets/images/conquerfitapp/app3.jpg" },
            { src: "../assets/images/conquerfitapp/app4.jpg" },
            { src: "../assets/images/conquerfitapp/app5.jpg" },
            { src: "../assets/images/conquerfitapp/app6.jpg" },
            { src: "../assets/images/conquerfitapp/app7.jpg" },
            { src: "../assets/images/conquerfitapp/app8.jpg" },
            { src: "../assets/images/conquerfitapp/app9.jpg" },
            { src: "../assets/images/conquerfitapp/app10.jpg" },
        ],
    },
    "citizens-charter": {
        caseStudy:
            "This system was built for a touchscreen kiosk device at Mandaue City Hall. It provides public service information such as guidelines, step-by-step processes, and procedures. This was an internship project that I worked on together with two of my fellow interns, and we successfully deployed it on the kiosk device.",
        tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
        screenshots: [
            { src: "../assets/images/citizenscharter/citizenscharter1.png" },
            { src: "../assets/images/citizenscharter/citizenscharter9.png" },
            { src: "../assets/images/citizenscharter/citizenscharter2.png" },
            { src: "../assets/images/citizenscharter/citizenscharter3.png" },
            { src: "../assets/images/citizenscharter/citizenscharter4.png" },
            { src: "../assets/images/citizenscharter/citizenscharter5.png" },
            { src: "../assets/images/citizenscharter/citizenscharter6.png" },
            { src: "../assets/images/citizenscharter/citizenscharter7.png" },
            { src: "../assets/images/citizenscharter/citizenscharter8.png" },
        ],
    },
    "document-records": {
        caseStudy:
            "This was the second internship project we worked on for the Treasurer’s Office. The system was built to help employees record and manage documents through a web application instead of relying only on spreadsheets or Microsoft Access. It was based on their existing Document Records Management system in Access, and we created a web app version with additional important features to make document tracking more organized and easier to manage.",
        tech: [
            "HTML",
            "CSS",
            "PHP",
            "MySQL",
            "JavaScript",
            "Boostrap",
            "Tailwindcss",
        ],
        screenshots: [
            { src: "../assets/images/documentsys/documentsys1.png" },
            { src: "../assets/images/documentsys/documentsys2.png" },
            { src: "../assets/images/documentsys/documentsys3.png" },
            { src: "../assets/images/documentsys/documentsys4.png" },
            { src: "../assets/images/documentsys/documentsys5.png" },
            { src: "../assets/images/documentsys/documentsys6.png" },
            { src: "../assets/images/documentsys/documentsys7.png" },
            { src: "../assets/images/documentsys/documentsys8.png" },
            { src: "../assets/images/documentsys/documentsys9.png" },
            { src: "../assets/images/documentsys/documentsys10.png" },
            { src: "../assets/images/documentsys/documentsys11.png" },
        ],
    },
    dara: {
        caseStudy:
            "This system was built during our 4th year, 1st semester. It originally came from my classmate’s native PHP version, and we converted it into Laravel to make development more organized and convenient. We used the Agile/Sprint methodology for this project. My main role was backend development, but I also helped with the frontend later on because our team had only a few developers, while most members focused on documentation and testing. This project was a great experience because it helped me understand how Agile/Sprint software development works in a more realistic team setting.",
        tech: [
            "HTML",
            "CSS",
            "JavaScript",
            "Laravel",
            "PHP",
            "MySQL",
            "Boostrap",
        ],
        screenshots: [
            { src: "../assets/images/dara/dara1.png" },
            { src: "../assets/images/dara/dara2.png" },
            { src: "../assets/images/dara/dara3.png" },
            { src: "../assets/images/dara/dara4.png" },
            { src: "../assets/images/dara/dara5.png" },
            { src: "../assets/images/dara/dara6.png" },
            { src: "../assets/images/dara/dara7.png" },
            { src: "../assets/images/dara/dara8.png" },
            { src: "../assets/images/dara/dara9.png" },
            { src: "../assets/images/dara/dara10.png" },
            { src: "../assets/images/dara/dara11.png" },
            { src: "../assets/images/dara/dara12.png" },
            { src: "../assets/images/dara/dara13.png" },
            { src: "../assets/images/dara/dara14.png" },
        ],
    },
    scholarsfind: {
        caseStudy:
            "This system was inspired by my previous scholarship experience with the Liloan Scholarship by Duke Frasco. I thought of creating a website where scholarship providers can post their scholarship programs, and students can use the system to search for scholarship opportunities more easily. This project was built using native PHP during my 3rd year in college.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
        screenshots: [
            { src: "../assets/images/scholarsfind/scholarsfind1.png" },
            { src: "../assets/images/scholarsfind/scholarsfind2.png" },
            { src: "../assets/images/scholarsfind/scholarsfind3.png" },
            { src: "../assets/images/scholarsfind/scholarsfind4.png" },
            { src: "../assets/images/scholarsfind/scholarsfind5.png" },
            { src: "../assets/images/scholarsfind/scholarsfind6.png" },
            { src: "../assets/images/scholarsfind/scholarsfind7.png" },
            { src: "../assets/images/scholarsfind/scholarsfind8.png" },
            { src: "../assets/images/scholarsfind/scholarsfind9.png" },
            { src: "../assets/images/scholarsfind/scholarsfind10.png" },
            { src: "../assets/images/scholarsfind/scholarsfind11.png" },
            { src: "../assets/images/scholarsfind/scholarsfind12.png" },
            { src: "../assets/images/scholarsfind/scholarsfind13.png" },
            { src: "../assets/images/scholarsfind/scholarsfind14.png" },
        ],
    },
    seamless: {
        caseStudy:
            "I built this system during my 2nd year in college. The UI was still simple, but I tried to design it manually instead of relying on Bootstrap. It was built using native PHP without any frameworks. The system focuses only on attendance tracking and does not include HRMS or employee management features.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],

        screenshots: [
            { src: "../assets/images/seamless/seamles1.png" },
            { src: "../assets/images/seamless/seamles2.png" },
            { src: "../assets/images/seamless/seamles3.png" },
            { src: "../assets/images/seamless/seamles4.png" },
            { src: "../assets/images/seamless/seamles5.png" },
            { src: "../assets/images/seamless/seamles6.png" },
            { src: "../assets/images/seamless/seamles7.png" },
            { src: "../assets/images/seamless/seamles8.png" },
            { src: "../assets/images/seamless/seamles9.png" },
            { src: "../assets/images/seamless/seamles10.png" },
            { src: "../assets/images/seamless/seamles11.png" },
        ],
    },
    compresolution: {
        caseStudy:
            "This system was only a prototype, but I included it in my main projects because it was proposed to our instructor to be developed using the Laravel framework and the Agile/Sprint software development methodology. Unfortunately, it was not selected for full development. The system was intended for campus use, where students could submit complaints to different school departments, and each department could manage the complaints assigned to them. Since it was only a prototype, it still lacked some important features and improvements.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

        screenshots: [
            { src: "../assets/images/compresolution/compresolution1.png" },
            { src: "../assets/images/compresolution/compresolution2.png" },
            { src: "../assets/images/compresolution/compresolution3.png" },
            { src: "../assets/images/compresolution/compresolution4.png" },
            { src: "../assets/images/compresolution/compresolution5.png" },
            { src: "../assets/images/compresolution/compresolution6.png" },
            { src: "../assets/images/compresolution/compresolution7.png" },
            { src: "../assets/images/compresolution/compresolution8.png" },
            { src: "../assets/images/compresolution/compresolution9.png" },
            { src: "../assets/images/compresolution/compresolution10.png" },
        ],
    },
    cuisine: {
        caseStudy:
            "This was the very first web app system I created during my 2nd year in college. Everything in this project was manually built, including the UI and basic functionalities. It does not have many advanced features, but it displays Filipino food recipes and cooking instructions. This project was a great start to my web development journey because it helped me understand HTML, CSS, JavaScript, and basic PHP. I also used native PHP for login and simple user CRUD features.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

        screenshots: [
            { src: "../assets/images/cuisine/cuisine1.png" },
            { src: "../assets/images/cuisine/cuisine2.png" },
            { src: "../assets/images/cuisine/cuisine3.png" },
            { src: "../assets/images/cuisine/cuisine4.png" },
            { src: "../assets/images/cuisine/cuisine5.png" },
            { src: "../assets/images/cuisine/cuisine6.png" },
            { src: "../assets/images/cuisine/cuisine7.png" },
            { src: "../assets/images/cuisine/cuisine8.png" },
            { src: "../assets/images/cuisine/cuisine9.png" },
            { src: "../assets/images/cuisine/cuisine10.png" },
            { src: "../assets/images/cuisine/cuisine11.png" },
            { src: "../assets/images/cuisine/cuisine12.png" },
        ],
    },
    adminlte: {
        caseStudy:
            "This system was built during my 3rd year in college. It is a CRUD system where we were instructed to use the AdminLTE template, especially for the admin dashboard. This project also introduced me to PHPMailer, where I learned how to send emails from the system using PHP.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],

        screenshots: [
            { src: "../assets/images/adminlte/adminlte1.png" },
            { src: "../assets/images/adminlte/adminlte2.png" },
            { src: "../assets/images/adminlte/adminlte3.png" },
            { src: "../assets/images/adminlte/adminlte4.png" },
            { src: "../assets/images/adminlte/adminlte5.png" },
            { src: "../assets/images/adminlte/adminlte6.png" },
        ],
    },
    crud: {
        caseStudy:
            "This is a basic CRUD system for managing users. It can create, view, update, delete, archive, and restore user records. The system is simple, but it was an important project during my 2nd year in college because it helped me understand how CRUD operations and archiving work.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

        screenshots: [
            { src: "../assets/images/crud/crud1.png" },
            { src: "../assets/images/crud/crud2.png" },
            { src: "../assets/images/crud/crud3.png" },
            { src: "../assets/images/crud/crud4.png" },
            { src: "../assets/images/crud/crud5.png" },
            { src: "../assets/images/crud/crud6.png" },
            { src: "../assets/images/crud/crud7.png" },
            { src: "../assets/images/crud/crud8.png" },
            { src: "../assets/images/crud/crud9.png" },
        ],
    },

    flashcards: {
        caseStudy:
            "This is a simple flashcards app for studying and learning using flashcards, quiz, and review. I built this while practicing JavaScript, and use this for storing my notes and memorization materials specially in technical interview questions.",
        tech: ["HTML", "Tailwindcss", "JavaScript"],

        screenshots: [
            { src: "../assets/images/flashcards/pic1.png" },
            { src: "../assets/images/flashcards/pic2.png" },
            { src: "../assets/images/flashcards/pic3.png" },
            { src: "../assets/images/flashcards/pic4.png" },
            { src: "../assets/images/flashcards/pic5.png" },
        ],
    },

    registration: {
        caseStudy:
            "This is a simple registration system where users can create an account and edit their profile. I built this while practicing PHP, and it helped me understand how user registration works and how to connect the system to a MySQL database.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

        screenshots: [
            { src: "../assets/images/registration/registration1.png" },
            { src: "../assets/images/registration/registration2.png" },
            { src: "../assets/images/registration/registration3.png" },
            { src: "../assets/images/registration/registration4.png" },
        ],
    },
};

const techLabels = {
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript",
    php: "PHP",
    laravel: "Laravel",
    mysql: "MySQL",
    flutter: "Flutter",
    dart: "Dart",
    api: "API",
    mobile: "Mobile UI",
    responsive: "Responsive",
};

const setActiveModalTab = (activeTab) => {
    modalTabButtons.forEach((button) => {
        const isActive = button.dataset.modalTab === activeTab;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
    });

    modalTabPanels.forEach((panel) => {
        const isActive = panel.dataset.modalPanel === activeTab;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
    });
};
const formatTechLabel = (tech) => techLabels[tech.toLowerCase()] || tech;

const renderTechList = (techs) => {
    modalTech.innerHTML = techs
        .map((tech) => {
            const label = formatTechLabel(tech);
            return `<span class="modal-tech-item">${label}</span>`;
        })
        .join("");
};

const renderScreenshot = () => {
    const screenshot = activeProject.screenshots[activeScreenshotIndex];

    modalImage.src = screenshot.src;
    modalImage.alt = "Project screenshot";
    modalThumbnails.querySelectorAll("button").forEach((button, index) => {
        button.classList.toggle("is-active", index === activeScreenshotIndex);
    });
};

const renderThumbnails = () => {
    modalThumbnails.innerHTML = activeProject.screenshots
        .map(
            (screenshot, index) => `
    <button class="modal-thumbnail" type="button" aria-label="Show screenshot ${index + 1}" data-screenshot-index="${index}">
      <img src="${screenshot.src}" alt="">
    </button>
  `,
        )
        .join("");

    modalThumbnails.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            const nextIndex = Number(button.dataset.screenshotIndex);
            const direction = nextIndex > activeScreenshotIndex ? 1 : -1;
            switchProjectScreenshot(nextIndex, direction);
        });
    });
};

const switchProjectScreenshot = (nextIndex, direction) => {
    if (isProjectImageSwitching || nextIndex === activeScreenshotIndex) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
        activeScreenshotIndex = nextIndex;
        renderScreenshot();
        return;
    }

    isProjectImageSwitching = true;
    const animationClass =
        direction > 0 ? "is-switching-next" : "is-switching-prev";

    modalImage.classList.add(animationClass);

    window.setTimeout(() => {
        activeScreenshotIndex = nextIndex;
        renderScreenshot();
        modalImage.classList.remove(animationClass);
        isProjectImageSwitching = false;
    }, 220);
};

const showNextScreenshot = (direction) => {
    const nextIndex =
        (activeScreenshotIndex + direction + activeProject.screenshots.length) %
        activeProject.screenshots.length;
    switchProjectScreenshot(nextIndex, direction);
};

const openProjectModal = (card) => {
    activeProject = projectDetails[card.dataset.projectKey];
    if (!activeProject) {
        return;
    }

    activeScreenshotIndex = 0;

    modalCase.textContent = activeProject.caseStudy;
    setActiveModalTab("overview");
    renderTechList(activeProject.tech);
    renderThumbnails();
    renderScreenshot();
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
};

const closeProjectModal = () => {
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
};

modalTabButtons.forEach((button) => {
    button.addEventListener("click", () =>
        setActiveModalTab(button.dataset.modalTab),
    );
});

prevButton.addEventListener("click", () => showNextScreenshot(-1));
nextButton.addEventListener("click", () => showNextScreenshot(1));

clickableCards.forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card));
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProjectModal(card);
        }
    });
});

closeButtons.forEach((button) => {
    button.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal.classList.contains("is-open")) {
        closeProjectModal();
    }
});
