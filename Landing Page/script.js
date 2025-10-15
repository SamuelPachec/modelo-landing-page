const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Ativa o menu hamburger
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
navLinks.forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// Animação de fade-in ao rolar (opcional, mas moderno)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-animation');
        }
    });
});

const hiddenElements = document.querySelectorAll('.section, .product-card, .testimonial-card'); // Adicione as classes que quer animar
hiddenElements.forEach((el) => observer.observe(el));

// Adicione este CSS extra em seu arquivo style.css para a animação funcionar
/*
.section, .product-card, .testimonial-card {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.show-animation {
    opacity: 1;
    transform: translateY(0);
}
*/