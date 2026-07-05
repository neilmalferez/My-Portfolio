(() => {
    const scrollTargets = [
        "main > section:not(.home-intro)",
        ".project-card",
        ".mini-card",
        ".current-project-card",
        ".contact-card",
        ".contact-form",
        ".soft-skill-card",
        ".fact-card",
        ".skill-group",
    ];

    const elements = [
        ...new Set(
            scrollTargets.flatMap((selector) =>
                Array.from(document.querySelectorAll(selector)),
            ),
        ),
    ];

    if (!elements.length) {
        return;
    }

    document.body.classList.add("scroll-animate-ready");

    elements.forEach((element, index) => {
        element.dataset.scroll =
            element.dataset.scroll || (index % 2 === 0 ? "left" : "right");
        element.style.setProperty(
            "--scroll-delay",
            `${Math.min(index % 6, 5) * 70}ms`,
        );
    });

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
    ) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.16,
            rootMargin: "0px 0px -8% 0px",
        },
    );

    elements.forEach((element) => observer.observe(element));
})();
