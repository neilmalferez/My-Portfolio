const introFlag = "portfolioIntro";
const returnIntroFlag = "portfolioHomeReturnIntro";

const getNavigationType = () => {
    const [navigation] = performance.getEntriesByType("navigation");
    return navigation?.type || "";
};

const cameFromAnotherPortfolioPage = () => {
    if (!document.referrer) {
        return false;
    }

    try {
        const referrer = new URL(document.referrer);
        const current = new URL(window.location.href);

        return (
            referrer.origin === current.origin &&
            referrer.pathname !== current.pathname &&
            referrer.pathname.endsWith(".html")
        );
    } catch {
        return false;
    }
};

const playIntro = () => {
    document.body.classList.remove("intro-ready", "intro-play");
    document.body.offsetHeight;
    document.body.classList.add("intro-play");
    sessionStorage.removeItem(introFlag);
    sessionStorage.removeItem(returnIntroFlag);
};

const showReady = () => {
    document.body.classList.remove("intro-play");
    document.body.classList.add("intro-ready");
};

const shouldPlayIntro =
    sessionStorage.getItem(introFlag) === "play" ||
    sessionStorage.getItem(returnIntroFlag) === "play" ||
    (getNavigationType() !== "reload" && cameFromAnotherPortfolioPage());

if (shouldPlayIntro) {
    playIntro();
} else {
    showReady();
}

document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");

    if (!link) {
        return;
    }

    const destination = new URL(link.href, window.location.href);
    const current = new URL(window.location.href);

    if (
        destination.origin === current.origin &&
        destination.pathname !== current.pathname &&
        destination.pathname.endsWith(".html")
    ) {
        sessionStorage.setItem(returnIntroFlag, "play");
    }
});

window.addEventListener("pageshow", (event) => {
    if (event.persisted && sessionStorage.getItem(returnIntroFlag) === "play") {
        playIntro();
    }
});
