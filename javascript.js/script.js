// ULAP BREW - all JavaScript in one file (menu, nav, carousel, weather)

// ---------- 1. IMAGES: if a .jpg is missing, try .jpeg / .png / .webp ----------
const fileTypes = ["jpg", "jpeg", "png", "webp"];
function fixImage(img) {
    img.addEventListener("error", () => {
        const base = img.getAttribute("src").replace(/\.\w+$/, "");
        const next = Number(img.dataset.tried || 0) + 1;
        if (next < fileTypes.length) {
            img.dataset.tried = next;
            img.src = base + "." + fileTypes[next];
        }
    });
    // the image may already have failed before this script ran
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
}
document.querySelectorAll("main img").forEach(fixImage);

// ---------- 1b. MENU FILTER BUTTONS (the dishes are written in index.html) ----------
const filterBtns = document.querySelectorAll(".filter");
const groups = document.querySelectorAll(".menu-group");
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        groups.forEach(g => {
            g.style.display = (btn.dataset.filter === "All" || g.dataset.cat === btn.dataset.filter) ? "block" : "none";
        });
    });
});

// ---------- 2. MOBILE MENU: close after clicking a link ----------
const toggle = document.getElementById("menu-toggle");
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => { if (toggle) toggle.checked = false; });
});

// ---------- 3. HIGHLIGHT THE NAV LINK OF THE SECTION IN VIEW ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// ---------- 4. REVIEWS CAROUSEL ----------
const carousel = document.getElementById("carousel");
if (carousel) {
    const slide = () => carousel.clientWidth * 0.6;
    const next = document.getElementById("next");
    const prev = document.getElementById("prev");
    if (next) next.addEventListener("click", () => carousel.scrollBy({ left: slide(), behavior: "smooth" }));
    if (prev) prev.addEventListener("click", () => carousel.scrollBy({ left: -slide(), behavior: "smooth" }));
    setInterval(() => {
        const end = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 5;
        carousel.scrollTo({ left: end ? 0 : carousel.scrollLeft + slide(), behavior: "smooth" });
    }, 5000);
}

// ---------- 5. LIVE TAGAYTAY WEATHER (free Open-Meteo API) ----------
const weather = document.getElementById("weather");
if (weather) {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=14.11&longitude=120.96&current=temperature_2m,relative_humidity_2m")
        .then(res => res.json())
        .then(data => {
            const t = data.current.temperature_2m, h = data.current.relative_humidity_2m;
            weather.textContent = t + "°C, humidity " + h + "%" + (h > 85 ? " - foggy view expected!" : " - clear skies likely.");
        })
        .catch(() => { weather.textContent = "Weather unavailable right now."; });
}
