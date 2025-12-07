// -------- Smooth Scroll --------
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// -------- Botón "Back to Top" --------
const btnTop = document.createElement("button");
btnTop.innerText = "↑";
btnTop.style.position = "fixed";
btnTop.style.bottom = "20px";
btnTop.style.right = "20px";
btnTop.style.padding = "10px 15px";
btnTop.style.borderRadius = "50%";
btnTop.style.border = "none";
btnTop.style.fontSize = "18px";
btnTop.style.cursor = "pointer";
btnTop.style.display = "none";
btnTop.style.background = "#0c0c0cff";
btnTop.style.color = "#fff";
btnTop.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
btnTop.style.zIndex = "999";

document.body.appendChild(btnTop);

window.addEventListener("scroll", () => {
    btnTop.style.display = window.scrollY > 300 ? "block" : "none";
});

btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// -------- Fade-in Animations --------
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
        }
    });
});

document.querySelectorAll(".fade").forEach(el => observer.observe(el));

