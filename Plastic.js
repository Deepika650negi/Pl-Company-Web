document.addEventListener('DOMContentLoaded', function() {

    function animateCounters() {
        const counterElements = document.querySelectorAll('.counter-value');
        
        counterElements.forEach(counter => {
            if (counter.classList.contains('counted')) {
                return;
            }
            counter.classList.add('counted');

            const target = +counter.getAttribute('data-target');
            let count = 0;
            const duration = 2000;
            const step = target / (duration / 16);

            const updateCount = () => {
                count += step;
                if (count < target) {
                    counter.innerText = Math.ceil(count).toLocaleString('en-IN'); 
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target.toLocaleString('en-IN');
                }
            };
            requestAnimationFrame(updateCount);
        });
    }
    const statsSection = document.querySelector('.stats-block-bold');
    if (statsSection) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.8 }); 
        
        observer.observe(statsSection);
    }

    const slides = document.querySelectorAll('.hero-slide');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const heroContent = document.querySelector('.hero-content'); 
    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 5000;

    function updateTextAnimation(index) {
        const heroContent = document.querySelector('.hero-content'); 
        
        if (!heroContent) return;

        heroContent.classList.remove('animate-slide1', 'animate-slide2', 'animate-slide3', 'animate-slide4');
        
        void heroContent.offsetHeight;

        const animationIndex = (index % 4) + 1; 
        
        heroContent.classList.add(`animate-slide${animationIndex}`);
        
        heroContent.style.opacity = '1';
    }


    function nextSlide() {
        if (heroContent) {
            heroContent.style.opacity = '0'; 
        }

        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % slides.length;
        
        slides[currentSlide].classList.add('active');
        
        updateTextAnimation(currentSlide); 
    }

    function prevSlide() {
        if (heroContent) {
            heroContent.style.opacity = '0';
        }

        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        
        updateTextAnimation(currentSlide);
    }
    
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function startSlider() {
        slides[0].classList.add('active'); 
        updateTextAnimation(0);

        slideInterval = setInterval(nextSlide, intervalTime);
    }
    if (nextArrow) {
        nextArrow.addEventListener('click', function() {
            nextSlide();
            resetInterval();
        });
    }

    if (prevArrow) {
        prevArrow.addEventListener('click', function() {
            prevSlide();
            resetInterval();
        });
    }
    
    if (slides.length > 0) {
        startSlider();
    }
});

document.addEventListener('DOMContentLoaded', function() {

    const wrapper = document.querySelector('.logo-grid-wrapper');
    const container = document.querySelector('.logo-scroll-container');
    const items = document.querySelectorAll('.logo-item');
    if (!wrapper || !container || items.length === 0) return;

    function updateLogoScale() {
        const viewportCenter = window.innerWidth / 2;
        
        // Max distance for the effect (Tighter Focus)
        const maxDistance = 300; 

        items.forEach(item => {
            const itemRect = item.getBoundingClientRect();
            const img = item.querySelector('img');

            const itemCenter = itemRect.left + (itemRect.width / 2);
            const distance = Math.abs(itemCenter - viewportCenter);
            
            const normalizedDistance = Math.min(distance, maxDistance) / maxDistance; 
            
            // **SCALE ENHANCED: Max 1.6, Min 0.6**
            const scale = 1.6 - (normalizedDistance * 1.0); 
            
            // Opacity: Max 1.0, Min 0.5
            const opacity = 1 - (normalizedDistance * 0.5);

            // Grayscale: Max 0%, Min 100%
            const grayscale = normalizedDistance * 100;
            img.style.transform = `scale(${scale})`;
            img.style.opacity = opacity;
            img.style.filter = `grayscale(${grayscale}%)`;
        });
    }

    function animateLogoScrollEffect() {
        updateLogoScale();
        requestAnimationFrame(animateLogoScrollEffect); 
    }
    
    setTimeout(() => {
        animateLogoScrollEffect();
    }, 100); 
    
    const slider = document.querySelector('.logo-grid-wrapper'); // Slider element
    
    let isDown = false;
    let startX;
    let scrollLeft;
    function pauseAutoScroll() {
        container.style.animationPlayState = 'paused';
    }

    function resumeAutoScroll() {
        if (!isDown) { 
            container.style.animationPlayState = 'running';
        }
    }

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active'); 
        pauseAutoScroll(); 
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        if (isDown) {
             resumeAutoScroll();
        }
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
        resumeAutoScroll(); 
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return; 
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; 
        slider.scrollLeft = scrollLeft - walk;
    });
    slider.addEventListener('touchstart', (e) => {
        pauseAutoScroll();
        e.clientX = e.touches[0].clientX;
        e.clientY = e.touches[0].clientY;
        slider.dispatchEvent(new MouseEvent('mousedown', e));
    }, {passive: true});

    slider.addEventListener('touchend', (e) => {
        resumeAutoScroll();
        slider.dispatchEvent(new MouseEvent('mouseup', e));
    });

    slider.addEventListener('touchmove', (e) => {
        e.clientX = e.touches[0].clientX;
        e.clientY = e.touches[0].clientY;
        slider.dispatchEvent(new MouseEvent('mousemove', e));
    });
    
    
});   
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const togglerIcon = document.querySelector('.toggler-icon');
    const navCollapse = document.querySelector('#navbarNav');

    if (navbarToggler && togglerIcon && navCollapse) {
        
        // Listen for the Bootstrap collapse event
        navCollapse.addEventListener('show.bs.collapse', function () {
            // When the navbar is opening (showing), change to Cross (fa-times)
            togglerIcon.classList.remove('fa-bars');
            togglerIcon.classList.add('fa-times');
        });

        navCollapse.addEventListener('hide.bs.collapse', function () {
            // When the navbar is closing (hiding), change back to Hamburger (fa-bars)
            togglerIcon.classList.remove('fa-times');
            togglerIcon.classList.add('fa-bars');
        });
    }

}); 



const testimonialBox = document.querySelector('.testimonial-box-dark');

if (testimonialBox) {
    const testimonialObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                testimonialBox.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1 
    }); 
    
    testimonialObserver.observe(testimonialBox);
}   

    const backToTopButton = document.querySelector('.fab-top');
    function toggleBackToTop() {
        if (!backToTopButton) return;
        
        // Show button if scroll position is more than 300px from the top
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    }

    window.addEventListener('scroll', toggleBackToTop);

    toggleBackToTop(); 
