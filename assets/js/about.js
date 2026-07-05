const journeyImages = [
    {
        src: "../assets/images/cuisine/cuisine1.png",
        alt: "Filipino Cuisine project screenshot",
    },
    {
        src: "../assets/images/crud/crud2.png",
        alt: "Basic CRUD project screenshot",
    },
    {
        src: "../assets/images/adminlte/adminlte1.png",
        alt: "AdminLTE dashboard project screenshot",
    },
    {
        src: "../assets/images/conquerfit/conquerfit1.png",
        alt: "ConquerFit project screenshot",
    },
];

const journeyImage = document.querySelector("#journey-gallery-image");
const journeyPrevButton = document.querySelector(".journey-gallery__button--prev");
const journeyNextButton = document.querySelector(".journey-gallery__button--next");
let activeJourneyImage = 0;

const renderJourneyImage = () => {
    const image = journeyImages[activeJourneyImage];
    journeyImage.src = image.src;
    journeyImage.alt = image.alt;
};

const showJourneyImage = (direction) => {
    const animationClass = direction > 0 ? "is-switching-next" : "is-switching-prev";

    journeyImage.classList.add(animationClass);

    window.setTimeout(() => {
        activeJourneyImage =
            (activeJourneyImage + direction + journeyImages.length) %
            journeyImages.length;
        renderJourneyImage();
        journeyImage.classList.remove(animationClass);
    }, 220);
};

if (journeyImage && journeyPrevButton && journeyNextButton) {
    journeyPrevButton.addEventListener("click", () => showJourneyImage(-1));
    journeyNextButton.addEventListener("click", () => showJourneyImage(1));
}