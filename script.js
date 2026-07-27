/* ===========================================
   CloudOps Cyber Dashboard
   script.js - Part 1
===========================================*/

// ===========================================
// AOS Initialization
// ===========================================

AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out"
});

// ===========================================
// Typing Animation
// ===========================================

const typingElement = document.getElementById("typing");

const words = [
    "AWS EC2 Deployment",
    "Amazon Linux 2023",
    "Nginx Web Server",
    "Linux Administration",
    "DevOps Portfolio",
    "Cloud Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();

// ===========================================
// Navbar Scroll Effect
// ===========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 70) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

// ===========================================
// Smooth Scroll
// ===========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===========================================
// Active Navbar Link
// ===========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});
/* ===========================================
   Terminal Typing Animation
=========================================== */

const terminal = document.getElementById("typing-terminal");

if (terminal) {

    const terminalText = terminal.textContent;

    terminal.textContent = "";

    let terminalIndex = 0;

    function typeTerminal() {

        if (terminalIndex < terminalText.length) {

            terminal.textContent += terminalText.charAt(terminalIndex);

            terminalIndex++;

            setTimeout(typeTerminal, 15);

        }

    }

    window.addEventListener("load", () => {

        setTimeout(typeTerminal, 800);

    });

}

/* ===========================================
   Animated Counters
=========================================== */

const counters = document.querySelectorAll(".counter");

const speed = 40;

const animateCounter = (counter) => {

    const target = counter.innerText.replace(/[^0-9]/g, "");

    if (target === "") return;

    const targetValue = parseInt(target);

    let count = 0;

    const increment = Math.ceil(targetValue / speed);

    const updateCounter = () => {

        count += increment;

        if (count >= targetValue) {

            counter.innerText = counter.dataset.suffix
                ? targetValue + counter.dataset.suffix
                : counter.innerText;

            if (!counter.dataset.suffix) {

                counter.innerText = targetValue;

            }

            return;

        }

        counter.innerText = count;

        requestAnimationFrame(updateCounter);

    };

    updateCounter();

};

/* ===========================================
   Counter Observer
=========================================== */

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    if (counter.innerText.includes("%")) {

        counter.dataset.suffix = "%";

    }

    if (counter.innerText.includes("+")) {

        counter.dataset.suffix = "+";

    }

    counterObserver.observe(counter);

});

/* ===========================================
   Back To Top Button
=========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ===========================================
   Card Hover Glow
=========================================== */

const cards = document.querySelectorAll(

    ".glass-card"

);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background = `radial-gradient(circle at ${x}px ${y}px,
        rgba(0,217,255,.18),
        rgba(255,255,255,.06))`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "";

    });

});

/* ===========================================
   Console Welcome Message
=========================================== */

console.log("%cCloudOps Cyber Dashboard",

"color:#00d9ff;font-size:24px;font-weight:bold;");

console.log("%cBuilt by Abhinav Singh",

"color:#00ff9d;font-size:16px;");
/* ===========================================
Loading Screen
=========================================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},700);

},1800);

});

/* ===========================================
Scroll Progress
=========================================== */

window.addEventListener("scroll",()=>{

const winScroll=document.documentElement.scrollTop;

const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const scrolled=(winScroll/height)*100;

document.getElementById("progressBar").style.width=scrolled+"%";

});

/* ===========================================
Digital Clock
=========================================== */

function updateClock(){

const now=new Date();

document.getElementById("clock").innerHTML=

now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

/* ===========================================
Cloud Monitor
=========================================== */

function random(min,max){

return Math.floor(Math.random()*(max-min+1))+min;

}

setInterval(()=>{

document.getElementById("cpuUsage").innerHTML=

random(18,42)+"%";

document.getElementById("ramUsage").innerHTML=

random(40,65)+"%";

document.getElementById("diskUsage").innerHTML=

random(55,80)+"%";

},2500);