/* =========================================
   IRSHAD SKYLINE
   Main JavaScript File
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }


    // =====================================
    // 2. CURRENT YEAR
    // =====================================

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // =====================================
    // 3. FLIGHT SEARCH VALIDATION
    // =====================================

    const flightSearchForm = document.querySelector("#flightSearchForm");

    if (flightSearchForm) {
        flightSearchForm.addEventListener("submit", function (event) {

            const from = document.querySelector("#from");
            const to = document.querySelector("#to");
            const departure = document.querySelector("#departure");

            if (from && to && from.value === to.value) {
                event.preventDefault();
                alert("Departure aur destination alag hone chahiye!");
                return;
            }

            if (departure && departure.value) {
                const selectedDate = new Date(departure.value);
                const today = new Date();

                today.setHours(0, 0, 0, 0);

                if (selectedDate < today) {
                    event.preventDefault();
                    alert("Please future date select karein.");
                    return;
                }
            }

            alert("Flight search submit ho gaya! Demo website mein live flight results available nahi hain.");
        });
    }


    // =====================================
    // 4. REGISTRATION VALIDATION
    // =====================================

    const registerForm = document.querySelector("#registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {

            const password = document.querySelector("#password");
            const confirmPassword = document.querySelector("#confirmPassword");

            if (password && confirmPassword) {

                if (password.value.length < 8) {
                    event.preventDefault();
                    alert("Password kam se kam 8 characters ka hona chahiye.");
                    return;
                }

                if (password.value !== confirmPassword.value) {
                    event.preventDefault();
                    alert("Password aur confirm password match nahi kar rahe!");
                    return;
                }
            }

            event.preventDefault();
            alert("Registration form validation successful! Account creation ke liye backend/database connect karna hoga.");
        });
    }


    // =====================================
    // 5. LOGIN VALIDATION
    // =====================================

    const loginForm = document.querySelector("#loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.querySelector("#email");
            const password = document.querySelector("#password");

            if (!email || !password) return;

            if (!email.value.trim() || !password.value.trim()) {
                alert("Please email aur password enter karein.");
                return;
            }

            alert("Login form validation successful! Real login ke liye secure backend required hai.");
        });
    }


    // =====================================
    // 6. CONTACT FORM
    // =====================================

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#name");
            const email = document.querySelector("#email");
            const message = document.querySelector("#message");

            if (!name || !email || !message) return;

            if (
                !name.value.trim() ||
                !email.value.trim() ||
                !message.value.trim()
            ) {
                alert("Please saari required details fill karein.");
                return;
            }

            alert("Thank you! Your message has passed the demo validation. Email sending abhi connect nahi hai.");

            contactForm.reset();
        });
    }


    // =====================================
    // 7. BOOKING FORM
    // =====================================

    const bookingForm = document.querySelector("#bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            const bookingReference =
                "ISK" + Math.random().toString(36).substring(2, 8).toUpperCase();

            alert(
                "Demo booking request received!\n\n" +
                "Reference: " + bookingReference +
                "\n\nYe real ticket nahi hai. Actual reservation ke liye airline booking API aur secure backend required hai."
            );

        });
    }


    // =====================================
    // 8. CHECK-IN FORM
    // =====================================

    const checkinForm = document.querySelector("#checkinForm");

    if (checkinForm) {
        checkinForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const pnr = document.querySelector("#pnr");
            const surname = document.querySelector("#surname");

            if (!pnr || !surname) return;

            if (!pnr.value.trim() || !surname.value.trim()) {
                alert("Please PNR aur surname enter karein.");
                return;
            }

            alert("Details entered successfully! Real check-in ke liye airline system integration required hai.");
        });
    }


    // =====================================
    // 9. PASSWORD SHOW / HIDE
    // =====================================

    const passwordToggles = document.querySelectorAll(".password-toggle");

    passwordToggles.forEach(toggle => {

        toggle.addEventListener("click", function () {

            const input = toggle.parentElement.querySelector("input");

            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                toggle.textContent = "Hide";
            } else {
                input.type = "password";
                toggle.textContent = "Show";
            }

        });

    });


    // =====================================
    // 10. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // =====================================
    // 11. BUTTON CLICK EFFECT
    // =====================================

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function () {

            button.classList.add("button-clicked");

            setTimeout(() => {
                button.classList.remove("button-clicked");
            }, 250);

        });

    });


    // =====================================
    // 12. BACK TO TOP
    // =====================================

    const backToTop = document.querySelector("#backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                backToTop.style.display = "flex";
            } else {
                backToTop.style.display = "none";
            }

        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

    }


    // =====================================
    // 13. DATE INPUT MINIMUM DATE
    // =====================================

    const dateInputs = document.querySelectorAll('input[type="date"]');

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInputs.forEach(input => {
        input.min = localToday;
    });


    console.log("IRSHAD SKYLINE JavaScript Loaded Successfully!");

});