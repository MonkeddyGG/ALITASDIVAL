document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    /* ==========================================================================
       1. Scroll Optimizado con requestAnimationFrame (Progreso, Logo, Alas Voladoras y Nav)
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scroll-progress');
    const wingLeftWrap = document.getElementById('wing-flight-left');
    const wingRightWrap = document.getElementById('wing-flight-right');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    let ticking = false;

    const updateOnScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar && docHeight > 0) {
            progressBar.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
        }

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 40);
        }

        const flightProgress = Math.min(scrollY / 520, 1);
        if (wingLeftWrap && wingRightWrap) {
            const spreadX = flightProgress * 34;
            const liftY = flightProgress * -24;
            const tiltDeg = flightProgress * 18;

            wingLeftWrap.style.setProperty('--wing-scroll-x', `${-spreadX.toFixed(1)}px`);
            wingLeftWrap.style.setProperty('--wing-scroll-y', `${liftY.toFixed(1)}px`);
            wingLeftWrap.style.setProperty('--wing-scroll-rot', `${-tiltDeg.toFixed(1)}deg`);

            wingRightWrap.style.setProperty('--wing-scroll-x', `${spreadX.toFixed(1)}px`);
            wingRightWrap.style.setProperty('--wing-scroll-y', `${liftY.toFixed(1)}px`);
            wingRightWrap.style.setProperty('--wing-scroll-rot', `${tiltDeg.toFixed(1)}deg`);
        }

        sections.forEach(sec => {
            const top = sec.offsetTop - 160;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navItems.forEach(link => {
                    link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
                });
            }
        });

        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }, { passive: true });
    updateOnScroll();

    /* ==========================================================================
       2. Burbuja WhatsApp Cerrable
       ========================================================================== */
    const waBubble = document.getElementById('whatsapp-bubble');
    const closeWaBtn = document.getElementById('close-wa-bubble');

    if (waBubble && closeWaBtn) {
        closeWaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            waBubble.classList.add('closed');
        });
    }

    /* ==========================================================================
       3. Menú Móvil Accesible (Con cierre por Escape)
       ========================================================================== */
    const menuToggle = document.getElementById('mobile-menu');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

    const toggleMobileMenu = (forceClose = false) => {
        if (!menuToggle || !mobileDrawer) return;
        const isOpen = forceClose ? false : !mobileDrawer.classList.contains('active');
        mobileDrawer.classList.toggle('active', isOpen);
        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        body.style.overflow = isOpen ? 'hidden' : '';
    };

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', () => toggleMobileMenu());
        mobileLinks.forEach(link => link.addEventListener('click', () => toggleMobileMenu(true)));
    }

    /* ==========================================================================
       4. Animaciones Reveal + Contador Dinámico de Estadísticas
       ========================================================================== */
    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.target);
        if (isNaN(target)) return;

        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1200;
        const startTime = performance.now();

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = (target * eased).toFixed(decimals);
            el.textContent = `${prefix}${value}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                entry.target.querySelectorAll('.stat-number[data-target]').forEach(animateCounter);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       5. Filtros Interactivos del Menú
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const categoryBlocks = document.querySelectorAll('.menu-category-block');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            categoryBlocks.forEach(block => {
                const match = filter === 'all' || block.dataset.category === filter;
                block.classList.toggle('hidden-category', !match);

                if (match) {
                    block.querySelectorAll('.reveal').forEach(card => card.classList.add('active'));
                }
            });
        });
    });

    /* ==========================================================================
       6. Acordeón Carta Oficial
       ========================================================================== */
    const toggleMenuBtn = document.getElementById('toggle-menu-btn');
    const menuDropdown = document.getElementById('menu-dropdown-content');

    if (toggleMenuBtn && menuDropdown) {
        toggleMenuBtn.addEventListener('click', () => {
            const isOpen = menuDropdown.classList.toggle('open');
            toggleMenuBtn.setAttribute('aria-expanded', String(isOpen));

            const chevron = toggleMenuBtn.querySelector('.chevron-icon');
            if (chevron) {
                chevron.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
            }

            if (isOpen) {
                setTimeout(() => {
                    menuDropdown.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 220);
            }
        });
    }

    /* ==========================================================================
       7. Carrusel Hero Automático y al Tocar la Imagen (Sin botones indicadores)
       ========================================================================== */
    const heroCarousel = document.getElementById('hero-carousel');
    const heroSlides = document.querySelectorAll('.carousel-slide');
    let currentHeroSlide = 0;
    let carouselTimer;
    let heroTouchStartX = 0;

    const goToSlide = (index) => {
        if (!heroSlides.length) return;
        heroSlides[currentHeroSlide].classList.remove('active');
        currentHeroSlide = (index + heroSlides.length) % heroSlides.length;
        heroSlides[currentHeroSlide].classList.add('active');
    };

    const startCarousel = () => {
        clearInterval(carouselTimer);
        carouselTimer = setInterval(() => {
            if (!document.hidden) goToSlide(currentHeroSlide + 1);
        }, 4200);
    };

    if (heroSlides.length > 1) {
        startCarousel();

        if (heroCarousel) {
            heroCarousel.addEventListener('click', () => {
                goToSlide(currentHeroSlide + 1);
                startCarousel();
            });

            heroCarousel.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goToSlide(currentHeroSlide + 1);
                    startCarousel();
                }
            });

            heroCarousel.addEventListener('touchstart', (e) => {
                heroTouchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            heroCarousel.addEventListener('touchend', (e) => {
                const diff = e.changedTouches[0].screenX - heroTouchStartX;
                if (Math.abs(diff) > 35) {
                    goToSlide(diff > 0 ? currentHeroSlide - 1 : currentHeroSlide + 1);
                    startCarousel();
                }
            }, { passive: true });

            heroCarousel.addEventListener('mousemove', (e) => {
                const rect = heroCarousel.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
                const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
                heroCarousel.style.transform = `perspective(700px) rotateX(${y.toFixed(1)}deg) rotateY(${x.toFixed(1)}deg)`;
            });

            heroCarousel.addEventListener('mouseleave', () => {
                heroCarousel.style.transform = '';
            });
        }
    }

    /* ==========================================================================
       8. Lightbox de Galería y Bento Boxes con Navegación por Teclado y Swipe
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    let currentGalleryIndex = 0;
    let touchStartX = 0;

    const showGalleryImage = (index) => {
        if (!galleryItems.length) return;
        currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
        const item = galleryItems[currentGalleryIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('h4');

        if (img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = title ? title.textContent : img.alt;
        }
    };

    const openLightbox = (index) => {
        showGalleryImage(index);
        lightbox.classList.add('active');
        body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        body.style.overflow = '';
        setTimeout(() => { lightboxImg.src = ''; }, 250);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showGalleryImage(currentGalleryIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showGalleryImage(currentGalleryIndex + 1); });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            const diffX = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diffX) > 45) {
                showGalleryImage(diffX > 0 ? currentGalleryIndex - 1 : currentGalleryIndex + 1);
            }
        }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (mobileDrawer && mobileDrawer.classList.contains('active')) toggleMobileMenu(true);
            if (lightbox && lightbox.classList.contains('active')) closeLightbox();
        }
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') showGalleryImage(currentGalleryIndex - 1);
            if (e.key === 'ArrowRight') showGalleryImage(currentGalleryIndex + 1);
        }
    });
});