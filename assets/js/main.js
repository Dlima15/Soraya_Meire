/*
    Bella Florida Consulting - Custom Scripts
    -----------------------------------------
    Este arquivo contém todas as funcionalidades JavaScript customizadas,
    utilizando apenas JS Vanilla (sem jQuery).
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- Funcionalidade 1: Rolagem suave para links âncora ---
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - (document.querySelector('.navbar').offsetHeight - 1),
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- Funcionalidade 2: Navbar shrink ao rolar ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-shrink');
        } else {
            navbar.classList.remove('navbar-shrink');
        }
    });

    // --- Funcionalidade 3: Botão "Voltar ao topo" ---
    const backToTopButton = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    // --- Funcionalidade 4: Validação e envio do formulário de contato ---
    const contactForm = document.getElementById('contact-form');
    const successToast = document.getElementById('successToast');
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(successToast);

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        // Validação Bootstrap
        if (contactForm.checkValidity()) {
            // Simulação de envio
            console.log('Formulário validado e simulando envio...');

            // Limpa os campos
            contactForm.reset();
            contactForm.classList.remove('was-validated');

            // Exibe o toast de sucesso
            toastBootstrap.show();

        } else {
            // Adiciona a classe de validação se houver erro
            contactForm.classList.add('was-validated');
        }
    });

    // --- Funcionalidade 5: Animações on-scroll (IntersectionObserver) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // A animação dispara quando 20% do elemento está visível
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // observer.unobserve(entry.target); // Opcional: para animar apenas uma vez
            } else {
                 // entry.target.classList.remove('is-visible'); // Opcional: para animar sempre que o elemento entra/sai da tela
            }
        });
    };

    const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll, .fade-in-on-scroll, .slide-in-left-on-scroll, .slide-in-right-on-scroll');
    animatedElements.forEach(el => sectionObserver.observe(el));

    // --- Funcionalidade 6: Lazy-loading de imagens ---
    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded'); // Adiciona classe para a transição de opacidade
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => lazyImageObserver.observe(img));

    // --- Funcionalidade 7: Toggle Modo Claro/Escuro ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Carrega a preferência do usuário
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill" aria-hidden="true"></i>';
        } else {
            themeToggleBtn.innerHTML = '<i class="bi bi-moon-fill" aria-hidden="true"></i>';
        }
    } else {
        // Define o tema padrão (claro) e salva no localStorage
        localStorage.setItem('theme', 'light-mode');
        themeToggleBtn.innerHTML = '<i class="bi bi-moon-fill" aria-hidden="true"></i>';
    }

    // Alterna o tema
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
            themeToggleBtn.innerHTML = '<i class="bi bi-moon-fill" aria-hidden="true"></i>';
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill" aria-hidden="true"></i>';
        }
    });

});