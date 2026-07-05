const profileGate = document.querySelector(".profile-gate");

profileGate.addEventListener("click", () => {
    document.body.classList.add("is-leaving");
    sessionStorage.setItem("portfolioIntro", "play");

    window.setTimeout(() => {
        window.location.href = "index/home.html";
    }, 620);
});
