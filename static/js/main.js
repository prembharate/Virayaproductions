// Main JavaScript file for Viraya Django project

document.addEventListener('DOMContentLoaded', function() {
    // Luxury Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.hero-content, .intro-section, .highlights-section, .featured-gallery, .service-section, .testimonial-item, .product-item, .blog-item, .faq-item, .job-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Luxury Parallax Effect for Hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }

    // Luxury Smooth Scrolling
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Luxury Button Ripple Effect
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Luxury Image Hover Effects
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Luxury Navigation Scroll Effect
    const nav = document.querySelector('header');
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(255, 255, 255, 0.95)';
                nav.style.backdropFilter = 'blur(20px)';
                nav.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
            } else {
                nav.style.background = 'linear-gradient(135deg, var(--luxury-white) 0%, var(--luxury-cream) 100%)';
                nav.style.backdropFilter = 'blur(10px)';
                nav.style.boxShadow = '0 8px 32px var(--luxury-shadow)';
            }
        });
    });

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Add click animation to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Gallery Filter Functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                    item.style.animation = 'slideInUp 0.6s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Lightbox functionality
    window.openLightbox = function(imageSrc, title) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        
        lightboxImage.src = imageSrc;
        lightboxImage.alt = title;
        lightboxTitle.textContent = title;
        
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Close lightbox
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightbox = document.getElementById('lightbox');

    lightboxClose.addEventListener('click', function() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close lightbox when clicking outside
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Shop Category Filter Functionality
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productItems = document.querySelectorAll('.product-item');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const categoryValue = this.getAttribute('data-category');

            productItems.forEach(item => {
                if (categoryValue === 'all' || item.getAttribute('data-category') === categoryValue) {
                    item.classList.remove('hidden');
                    item.style.animation = 'slideInUp 0.6s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Product Modal functionality
    window.openProductModal = function(title, imageSrc, description, purchasePrice, rentalPrice) {
        const modal = document.getElementById('productModal');
        const modalTitle = document.getElementById('modalProductTitle');
        const modalImage = document.getElementById('modalProductImage');
        const modalDescription = document.getElementById('modalProductDescription');
        const modalPurchasePrice = document.getElementById('modalPurchasePrice');
        const modalRentalPrice = document.getElementById('modalRentalPrice');
        
        modalTitle.textContent = title;
        modalImage.src = imageSrc;
        modalImage.alt = title;
        modalDescription.textContent = description;
        modalPurchasePrice.textContent = purchasePrice;
        modalRentalPrice.textContent = rentalPrice;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Close product modal
    const productModalClose = document.querySelector('.modal-close');
    const productModal = document.getElementById('productModal');

    if (productModalClose) {
        productModalClose.addEventListener('click', function() {
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close product modal when clicking outside
    if (productModal) {
        productModal.addEventListener('click', function(e) {
            if (e.target === productModal) {
                productModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close product modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && productModal && productModal.style.display === 'block') {
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Blog Category Filter Functionality
    const blogCategoryButtons = document.querySelectorAll('.blog-categories .category-btn');
    const blogItems = document.querySelectorAll('.blog-item');

    blogCategoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            blogCategoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const categoryValue = this.getAttribute('data-category');

            blogItems.forEach(item => {
                if (categoryValue === 'all' || item.getAttribute('data-category') === categoryValue) {
                    item.classList.remove('hidden');
                    item.style.animation = 'slideInUp 0.6s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // FAQ Functionality
    const faqCategoryButtons = document.querySelectorAll('.faq-category-btn');
    const faqItems = document.querySelectorAll('.faq-item');

    // FAQ Category Filter
    faqCategoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            faqCategoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const categoryValue = this.getAttribute('data-category');

            faqItems.forEach(item => {
                if (categoryValue === 'all' || item.getAttribute('data-category') === categoryValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // FAQ Accordion
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Show success message (in real implementation, you'd send to server)
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Application Form Submission
    const applicationForm = document.getElementById('applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(applicationForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Show success message (in real implementation, you'd send to server)
            alert('Thank you for your application! We will review it and get back to you soon.');
            applicationForm.reset();
        });
    }

    // Newsletter Form Submission
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                this.querySelector('input[type="email"]').value = '';
            }
        });
    });

    // Job Application Buttons
    const applyButtons = document.querySelectorAll('.apply-btn');
    applyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const jobTitle = this.getAttribute('data-job');
            const positionSelect = document.getElementById('position');
            if (positionSelect) {
                positionSelect.value = jobTitle;
                // Scroll to application form
                document.querySelector('.application-form-section').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // View Details Buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const jobTitle = this.getAttribute('data-job');
            // In a real implementation, you'd show a modal with job details
            alert('Job details for ' + jobTitle + ' would be displayed here.');
        });
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Console welcome message
    console.log('🚀 Viraya Django Project Loaded Successfully!');
    console.log('Built with Django and modern web technologies.');
});
