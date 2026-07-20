if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 800,
                },
            },
            color: {
                value: "#00ffcc",
            },
            shape: {
                type: "circle",
            },
            opacity: {
                value: 0.4,
                random: false,
            },
            size: {
                value: 3,
                random: true,
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#00ffcc",
                opacity: 0.15,
                width: 1,
            },
            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false,
            },
        },
        interactivity: {
            detect_on: "window",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab",
                },
                onclick: {
                    enable: true,
                    mode: "push",
                },
                resize: true,
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.6,
                    },
                },
                push: {
                    particles_nb: 3,
                },
            },
        },
        retina_detect: true,
    });
}
