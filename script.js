// ====================================
// PROJECT INFORMATION
// ====================================

const projects = [

    {
        category: "ELECTRONICS / PROTECTION SYSTEM",

        title: "Temperature-Controlled Overheat Protection System",

        details: [

            {
                heading: "Project Overview",
                text: "I developed a temperature sensing and overheat protection system that identifies when temperature increases and automatically initiates a cooling process along with an alarm."
            },

            {
                heading: "Objective – Avoid Overheating",
                text: "The main objective of this project is to identify excessive temperature and activate a protection mechanism to help prevent overheating."
            },

            {
                heading: "How It Works",
                text: "A thermistor is used as the temperature sensing element. When the temperature reaches a predefined level, the control unit activates a cooling fan and an alarm."
            },

            {
                heading: "Components Used",
                text: "Thermistor, cooling fan, alarm, control unit and associated electronic components."
            },

            {
                heading: "What I Learned",
                text: "I learned about temperature sensing, electronic control systems, threshold-based operation and the use of electronic circuits for protection applications."
            }

        ]
    },


    {
        category: "ANALOG ELECTRONICS / SIGNAL GENERATION",

        title: "1 MHz Function Generator",

        details: [

            {
                heading: "Project Overview",
                text: "I developed an electronic circuit designed to produce a 1 MHz signal."
            },

            {
                heading: "Objective – Understanding Oscillators",
                text: "The objective was to understand how electronic oscillators generate periodic signals and explore their frequency characteristics."
            },

            {
                heading: "How It Works",
                text: "An electronic oscillator generates a periodic electrical signal. The output can be observed using suitable measurement equipment to analyse its frequency and waveform."
            },

            {
                heading: "Components Used",
                text: "Electronic oscillator circuit and associated electronic components."
            },

            {
                heading: "What I Learned",
                text: "I gained an understanding of oscillator operation, signal generation, frequency measurement and waveform analysis."
            }

        ]
    },


    {
        category: "COMMUNICATION SYSTEMS",

        title: "Amplitude Modulation (AM) Circuit",

        details: [

            {
                heading: "Project Overview",
                text: "I constructed an amplitude modulation system to investigate analogue communication methods and understand how information can be transmitted using a carrier signal."
            },

            {
                heading: "Objective – Modulating Information",
                text: "The objective was to understand how the amplitude of a carrier signal can be varied according to an information-bearing message signal."
            },

            {
                heading: "How It Works",
                text: "A message signal is used to vary the amplitude of a higher-frequency carrier signal. The carrier frequency remains unchanged during the amplitude modulation process."
            },

            {
                heading: "Components Used",
                text: "Message signal source, carrier signal source, amplitude modulation circuit and associated electronic components."
            },

            {
                heading: "What I Learned",
                text: "I learned about analogue transmission methods, carrier signals, message signals and the fundamentals of amplitude modulation."
            }

        ]
    },


    {
        category: "ANALOG ELECTRONICS / SENSOR SYSTEM",

        title: "Light Sensing Using a Darlington Pair",

        details: [

            {
                heading: "Project Overview",
                text: "I constructed an electronic light sensing circuit using a Darlington transistor pair to detect variations in ambient light levels."
            },

            {
                heading: "Objective – Detecting and Analysing Light",
                text: "The objective was to detect changes in surrounding light intensity and understand the amplification characteristics of a Darlington transistor."
            },

            {
                heading: "How It Works",
                text: "A light-sensitive sensing element detects changes in the surrounding light. The Darlington transistor pair provides high current amplification, allowing the circuit to respond to the sensor signal."
            },

            {
                heading: "Components Used",
                text: "Light-sensitive sensor, Darlington transistor arrangement and associated electronic components."
            },

            {
                heading: "What I Learned",
                text: "I developed an understanding of light sensing, transistor amplification and the practical application of Darlington transistor configurations."
            }

        ]
    }

];


// ====================================
// PROJECT MODAL
// ====================================

const projectModal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

const projectButtons = document.querySelectorAll(".project-button");


function openProjectModal(projectIndex) {

    if (!projectModal || !modalBody) return;

    const project = projects[projectIndex];

    if (!project) return;

    let content = `
        <p class="modal-category">
            ${project.category}
        </p>

        <h2 class="modal-title">
            ${project.title}
        </h2>
    `;

    project.details.forEach(detail => {

        content += `
            <div class="modal-detail">

                <h3>${detail.heading}</h3>

                <p>${detail.text}</p>

            </div>
        `;

    });

    modalBody.innerHTML = content;

    projectModal.classList.add("show");

    document.body.style.overflow = "hidden";

    if (modalClose) {
        modalClose.focus();
    }

}


projectButtons.forEach(button => {

    button.addEventListener("click", function () {

        const projectIndex = Number(this.dataset.project);

        openProjectModal(projectIndex);

    });

});


// Close project modal

function closeModal() {

    if (!projectModal) return;

    projectModal.classList.remove("show");

    document.body.style.overflow = "";

}


if (modalClose) {

    modalClose.addEventListener("click", closeModal);

}


if (projectModal) {

    projectModal.addEventListener("click", function (event) {

        if (event.target === projectModal) {

            closeModal();

        }

    });

}


// Close modal using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// ====================================
// MOBILE NAVIGATION
// ====================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (icon) {

            if (navLinks.classList.contains("show")) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-times");

                menuToggle.setAttribute("aria-expanded", "true");

            } else {

                icon.classList.remove("fa-times");

                icon.classList.add("fa-bars");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        }

    });


    // Close menu after clicking navigation links

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-times");

                icon.classList.add("fa-bars");

            }

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ====================================
// SCROLL REVEAL ANIMATION
// ====================================

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    // Fallback for older browsers

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


// ====================================
// ACTIVE NAVIGATION
// ====================================

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(".nav-link");


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveNavigation);

window.addEventListener("load", updateActiveNavigation);


// ====================================
// CONTACT LINKS
// ====================================

const contactLinks = {

    email: "mailto:mansurshakir4@gmail.com",

    linkedin: "https://www.linkedin.com/in/s-mohammed-mansur-basha-075280379/",

    github: "https://github.com/MohammedMansurbashas"

};


// Automatically connect contact buttons if their IDs exist

const emailButton = document.getElementById("emailButton");

const linkedinButton = document.getElementById("linkedinButton");

const githubButton = document.getElementById("githubButton");


if (emailButton) {

    emailButton.href = contactLinks.email;

}

if (linkedinButton) {

    linkedinButton.href = contactLinks.linkedin;

    linkedinButton.target = "_blank";

    linkedinButton.rel = "noopener noreferrer";

}

if (githubButton) {

    githubButton.href = contactLinks.github;

    githubButton.target = "_blank";

    githubButton.rel = "noopener noreferrer";

}


// ====================================
// PAGE LOAD ANIMATION
// ====================================

window.addEventListener("load", function () {

    document.body.classList.add("page-loaded");

});