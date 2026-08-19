/* =====================================================
   NAMRATHA PORTFOLIO
===================================================== */


/* =========================
   TYPING ANIMATION
========================= */

const typingElement =
    document.querySelector(".typing");


const roles = [

    "Computer Science Student",

    "AI / ML Enthusiast",

    "Web Developer",

    "Google Student Ambassador"

];


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeRole() {

    const currentRole =
        roles[roleIndex];


    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex ===
            currentRole.length
        ) {

            deleting = true;

            setTimeout(
                typeRole,
                1500
            );

            return;

        }


        setTimeout(
            typeRole,
            70
        );

    } else {

        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) %
                roles.length;

            setTimeout(
                typeRole,
                350
            );

            return;

        }


        setTimeout(
            typeRole,
            40
        );

    }

}


typeRole();



/* =========================
   MOBILE MENU
========================= */

const menuButton =
    document.querySelector(".menu-btn");


const navbar =
    document.querySelector(".navbar");


menuButton.addEventListener(
    "click",
    () => {

        navbar.classList.toggle(
            "open"
        );

    }
);



/* Close mobile menu */

document
    .querySelectorAll(".navbar a")
    .forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                navbar.classList.remove(
                    "open"
                );

            }
        );

    });



/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(
    (element) => {

        observer.observe(element);

    }
);



/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".navbar a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(
            (section) => {

                const sectionTop =
                    section.offsetTop - 180;

                const sectionBottom =
                    sectionTop +
                    section.offsetHeight;


                if (
                    window.scrollY >=
                        sectionTop &&
                    window.scrollY <
                        sectionBottom
                ) {

                    current =
                        section.id;

                }

            }
        );


        navLinks.forEach(
            (link) => {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute(
                        "href"
                    ) === "#" + current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);



/* =========================
   SMOOTH SCROLL
========================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(
        (link) => {

            link.addEventListener(
                "click",
                function(event) {

                    const targetId =
                        this.getAttribute(
                            "href"
                        );


                    if (
                        targetId === "#"
                    ) {

                        return;

                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {

                        return;

                    }


                    event.preventDefault();


                    const headerHeight =
                        72;


                    const position =
                        target.offsetTop -
                        headerHeight;


                    window.scrollTo({

                        top: position,

                        behavior: "smooth"

                    });

                }
            );

        }
    );



/* =========================
   PHOTO MOUSE MOVEMENT
========================= */

const imageBox =
    document.querySelector(
        ".image-box"
    );


const homeImage =
    document.querySelector(
        ".home-image"
    );


homeImage.addEventListener(
    "mousemove",
    (event) => {

        if (
            window.innerWidth < 900
        ) {

            return;

        }


        const rect =
            homeImage.getBoundingClientRect();


        const x =
            event.clientX -
            rect.left -
            rect.width / 2;


        const y =
            event.clientY -
            rect.top -
            rect.height / 2;


        const rotateX =
            -(y / rect.height) * 3;


        const rotateY =
            (x / rect.width) * 3;


        imageBox.style.transform =
            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    }
);


homeImage.addEventListener(
    "mouseleave",
    () => {

        imageBox.style.transform =
            "perspective(900px) rotateX(0) rotateY(0)";

    }
);



/* =========================
   PROJECT CARD TILT
========================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(
    (card) => {

        card.addEventListener(
            "mousemove",
            (event) => {

                if (
                    window.innerWidth < 900
                ) {

                    return;

                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    ((x / rect.width) - .5) * 3;


                const rotateX =
                    -((y / rect.height) - .5) * 3;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-7px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    }
);



/* =========================
   INITIAL HERO ANIMATION
========================= */

window.addEventListener(
    "load",
    () => {

        const heroElements =
            document.querySelectorAll(
                ".home .reveal"
            );


        heroElements.forEach(
            (element, index) => {

                setTimeout(
                    () => {

                        element.classList.add(
                            "show"
                        );

                    },
                    index * 180
                );

            }
        );

    }
);