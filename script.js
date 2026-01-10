document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('newsTrack');

    // Load data from news.js (newsData variable)
    if (typeof newsData !== 'undefined' && track) {
        newsData.forEach(news => {
            const card = document.createElement('div');
            card.classList.add('news-card');

            // Limit summary if not explicitly provided (though we have it now)
            const summaryText = news.summary || news.fullText.substring(0, 100) + '...';

            card.innerHTML = `
                <span class="news-date">${news.date}</span>
                <h3 class="news-title">${news.title}</h3>
                <p>${summaryText}</p>
                <a href="blog.html?id=${news.id}" class="btn btn-secondary" style="margin-top: 1rem; display: inline-block; font-size: 0.9rem; padding: 0.5rem 1rem;">Read More</a>
            `;

            track.appendChild(card);
        });
    }

    // Carousel Logic
    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');

        let currentIndex = 0;

        const updateCarousel = () => {
            const slideWidth = slides[0].getBoundingClientRect().width;
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        };

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentIndex < slides.length - 1) {
                    currentIndex++;
                    updateCarousel();
                } else {
                    // Loop back to start
                    currentIndex = 0;
                    updateCarousel();
                }
            });

            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                } else {
                    // Loop to end
                    currentIndex = slides.length - 1;
                    updateCarousel();
                }
            });
        }

        // Handle Window Resize to reset position
        window.addEventListener('resize', updateCarousel);

        // Touch Slider Logic
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        const handleSwipe = () => {
            if (touchEndX < touchStartX - 50) {
                // Swiped Left -> Next Slide
                if (currentIndex < slides.length - 1) {
                    currentIndex++;
                    updateCarousel();
                } else {
                    currentIndex = 0; // Loop to start
                    updateCarousel();
                }
            }
            if (touchEndX > touchStartX + 50) {
                // Swiped Right -> Prev Slide
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                } else {
                    currentIndex = slides.length - 1; // Loop to end
                    updateCarousel();
                }
            }
        };
    }

    // Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Auto-close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });


        // Scroll-Aware Navbar
        let lastScrollY = window.scrollY;
        const navbar = document.querySelector('.navbar');

        window.addEventListener('scroll', () => {
            if (!navbar) return;

            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // Scrolling Down
                navbar.classList.add('hidden');
            } else {
                // Scrolling Up
                navbar.classList.remove('hidden');
            }
            lastScrollY = window.scrollY;
        });
    });
