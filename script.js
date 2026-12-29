// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(".reveal");

    // Check whether browser supports IntersectionObserver

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.10
            }

        );

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        // Fallback for older browsers

        revealElements.forEach(function (element) {

            element.classList.add("active");

        });

    }

});