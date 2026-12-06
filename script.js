console.log("Скрипт подключен");


const options = {
    threshold: 0.3,                    // сколько процентов элемента должно быть видно (0–1)
    rootMargin: "0px 0px -80px 0px"    // сдвиг границ области видимости
};


const recipeObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            obs.unobserve(entry.target);
        }
    });
}, options);


const cards = document.querySelectorAll(
    ".animate-on-scroll:not(.stagger-item), .slide-left:not(.stagger-item), .slide-right:not(.stagger-item), .scale-up:not(.stagger-item), .fade-in:not(.stagger-item)"
);

cards.forEach((card) => {
    recipeObserver.observe(card);
});


const staggeredCont = document.querySelectorAll(".services-grid, .stats-grid, .testimonials");


const staggerObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const parentElement = entry.target;

            const items = parentElement.querySelectorAll(".stagger-item");

            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add("animate");
                }, index * 200);
            });

            obs.unobserve(entry.target);
        }
    });
}, options);

staggeredCont.forEach((el) => {
    staggerObserver.observe(el);
});



const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollTop / docHeight * 100;

    progressBar.style.width = percent + "%";
});



const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        header.style.background = "rgba(10, 10, 10, 1)";
    } else {
        header.style.background = "rgba(10, 10, 10, 0.9)";
    }
});


const topLinks = document.querySelectorAll('a[href^="#"]');

topLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();                 // браузер не прыгает сам
        const id = link.getAttribute("href");   // например, "#chapter-2"

        if (id !== "#") {
            const targetSection = document.querySelector(id);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});


const container = document.querySelector(".particles");

for (let i = 0; i < 50; i++) {
    const flake = document.createElement("div");
    flake.classList.add("particle");
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDelay = Math.random() * 5 + "s";
    flake.style.animationDuration = Math.random() * 3 + 2 + "s";
    container.appendChild(flake);
}


function countUp(element, target, duration = 2000) {
    let current = 0;
    const originalText = element.textContent;
    const number = originalText.match(/^[0-9]+(?:\.[0-9]+)?/);
    const suffix = number ? originalText.slice(number[0].length) : "";
    const step = target / (duration / 16);

   
    const updateCounter = () => {
        current += step;

        if (current < target) {
            element.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = originalText;
        }
    };

    requestAnimationFrame(updateCounter);
}


const statsSection = document.querySelector(".stats");

const statsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const numbers = statsSection.querySelectorAll(".stat-number");

            numbers.forEach((num) => {
                const text = num.textContent;
                const targetValue = parseFloat(text.replace(/[^0-9.]/g, ''));

                if (!isNaN(targetValue)) {
                    countUp(num, targetValue);
                }
            });

            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statsObserver.observe(statsSection);
