// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Product details data
const productDetails = {
    'macbook-14': {
        title: 'MacBook Pro 14"',
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M3 Pro • 18GB RAM • 512GB SSD',
        price: 'R$ 18.999,00',
        originalPrice: 'R$ 21.999,00',
        features: [
            'Chip Apple M3 Pro com CPU de 11 núcleos e GPU de 14 núcleos',
            'Tela Liquid Retina XDR de 14,2 polegadas',
            '18GB de memória unificada',
            'SSD de 512GB',
            'Bateria com até 18 horas de duração',
            'Três portas Thunderbolt 4, porta HDMI, slot para cartão SDXC',
            'Magic Keyboard com Touch ID',
            'Câmera FaceTime HD 1080p',
            'Sistema de som de seis alto-falantes'
        ],
        description: 'O MacBook Pro de 14 polegadas com chip M3 Pro oferece performance excepcional para profissionais criativos. Perfeito para edição de vídeo, desenvolvimento de software e design gráfico.'
    },
    'macbook-16': {
        title: 'MacBook Pro 16"',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M3 Max • 36GB RAM • 1TB SSD',
        price: 'R$ 28.999,00',
        features: [
            'Chip Apple M3 Max com CPU de 14 núcleos e GPU de 30 núcleos',
            'Tela Liquid Retina XDR de 16,2 polegadas',
            '36GB de memória unificada',
            'SSD de 1TB',
            'Bateria com até 22 horas de duração',
            'Três portas Thunderbolt 4, porta HDMI, slot para cartão SDXC',
            'Magic Keyboard com Touch ID',
            'Câmera FaceTime HD 1080p',
            'Sistema de som de seis alto-falantes com áudio espacial'
        ],
        description: 'O MacBook Pro de 16 polegadas com chip M3 Max é a escolha definitiva para profissionais que exigem máxima performance. Ideal para renderização 3D, edição de vídeo 8K e desenvolvimento intensivo.'
    },
    'macbook-air': {
        title: 'MacBook Air M2',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M2 • 16GB RAM • 256GB SSD',
        price: 'R$ 12.999,00',
        originalPrice: 'R$ 14.999,00',
        features: [
            'Chip Apple M2 com CPU de 8 núcleos e GPU de 8 núcleos',
            'Tela Liquid Retina de 13,6 polegadas',
            '16GB de memória unificada',
            'SSD de 256GB',
            'Bateria com até 18 horas de duração',
            'Duas portas Thunderbolt, entrada para fones de ouvido',
            'Magic Keyboard com Touch ID',
            'Câmera FaceTime HD 1080p',
            'Sistema de som de quatro alto-falantes com áudio espacial'
        ],
        description: 'O MacBook Air M2 combina portabilidade excepcional com performance poderosa. Perfeito para estudantes, profissionais em movimento e tarefas do dia a dia.'
    },
    'imac-24': {
        title: 'iMac 24"',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M3 • 24GB RAM • 512GB SSD • Tela Retina 4.5K',
        price: 'R$ 16.999,00',
        features: [
            'Chip Apple M3 com CPU de 8 núcleos e GPU de 10 núcleos',
            'Tela Retina 4.5K de 24 polegadas com True Tone',
            '24GB de memória unificada',
            'SSD de 512GB',
            'Duas portas Thunderbolt 4, duas portas USB 3',
            'Magic Keyboard e Magic Mouse inclusos',
            'Câmera FaceTime HD 1080p com processador de sinal de imagem',
            'Microfones em array de três elementos',
            'Sistema de som de seis alto-falantes'
        ],
        description: 'O iMac de 24 polegadas oferece uma experiência desktop completa com design elegante e tela impressionante. Ideal para designers, desenvolvedores e uso profissional.'
    },
    'mac-studio': {
        title: 'Mac Studio',
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M2 Ultra • 64GB RAM • 1TB SSD',
        price: 'R$ 24.999,00',
        features: [
            'Chip Apple M2 Ultra com CPU de 24 núcleos e GPU de 60 núcleos',
            '64GB de memória unificada',
            'SSD de 1TB',
            'Quatro portas Thunderbolt 4, duas portas USB-A, porta HDMI',
            'Porta Ethernet 10Gb, entrada para fones de ouvido',
            'Wi-Fi 6E e Bluetooth 5.3',
            'Suporte para até oito displays externos',
            'Resfriamento térmico avançado para performance sustentada'
        ],
        description: 'O Mac Studio com chip M2 Ultra oferece performance extrema em um formato compacto. Projetado para estúdios profissionais e cargas de trabalho intensivas.'
    },
    'mac-mini': {
        title: 'Mac Mini',
        image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: 'Chip M2 • 16GB RAM • 512GB SSD',
        price: 'R$ 8.999,00',
        originalPrice: 'R$ 9.999,00',
        features: [
            'Chip Apple M2 com CPU de 8 núcleos e GPU de 10 núcleos',
            '16GB de memória unificada',
            'SSD de 512GB',
            'Duas portas Thunderbolt 4, duas portas USB-A, porta HDMI',
            'Porta Ethernet Gigabit, entrada para fones de ouvido',
            'Wi-Fi 6E e Bluetooth 5.3',
            'Suporte para até dois displays externos',
            'Design compacto de 19,7 cm x 19,7 cm'
        ],
        description: 'O Mac Mini oferece versatilidade máxima em um design ultracompacto. Perfeito para escritórios, home office e como servidor doméstico.'
    }
};

// Show product details modal
function showProductDetails(productId) {
    const product = productDetails[productId];
    if (!product) return;

    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = `
        <h2>${product.title}</h2>
        <div class="modal-product-content">
            <div class="modal-product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="modal-product-info">
                <p class="modal-specs">${product.specs}</p>
                <div class="modal-price">
                    <span class="modal-current-price">${product.price}</span>
                    ${product.originalPrice ? `<span class="modal-original-price">${product.originalPrice}</span>` : ''}
                </div>
                <p class="modal-description">${product.description}</p>
                <div class="modal-features">
                    <h4>Características principais:</h4>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="requestQuote('${productId}')">Solicitar Orçamento</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Fechar</button>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = `
        <style>
        .modal-product-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-top: 1rem;
        }
        .modal-product-image img {
            width: 100%;
            height: auto;
            border-radius: 8px;
        }
        .modal-specs {
            font-size: 0.9rem;
            color: var(--text-secondary);
            margin-bottom: 1rem;
            font-weight: 500;
        }
        .modal-price {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-current-price {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--primary-color);
        }
        .modal-original-price {
            font-size: 1.1rem;
            color: var(--text-secondary);
            text-decoration: line-through;
        }
        .modal-description {
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        .modal-features h4 {
            margin-bottom: 1rem;
            color: var(--text-primary);
        }
        .modal-features ul {
            list-style: none;
            padding-left: 0;
        }
        .modal-features li {
            padding: 0.5rem 0;
            border-bottom: 1px solid var(--border-color);
            position: relative;
            padding-left: 1.5rem;
        }
        .modal-features li:before {
            content: '✓';
            position: absolute;
            left: 0;
            color: var(--success-color);
            font-weight: bold;
        }
        .modal-actions {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
            flex-wrap: wrap;
        }
        @media (max-width: 768px) {
            .modal-product-content {
                grid-template-columns: 1fr;
                gap: 1rem;
            }
            .modal-actions {
                flex-direction: column;
            }
        }
        </style>
    `;

    modalContent.insertAdjacentHTML('beforebegin', modalStyles);
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Request quote
function requestQuote(productId) {
    const product = productDetails[productId];
    const productSelect = document.getElementById('product');
    
    // Set the product in the contact form
    for (let option of productSelect.options) {
        if (option.value === productId) {
            option.selected = true;
            break;
        }
    }
    
    // Close modal and scroll to contact form
    closeModal();
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
    
    // Focus on name field
    setTimeout(() => {
        document.getElementById('name').focus();
    }, 500);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const product = formData.get('product');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, insira um email válido.', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    this.reset();
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-small);
        box-shadow: var(--shadow-medium);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.product-card, .feature-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8) {
            element.classList.add('animate-on-scroll');
        }
    });
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add scroll listener for animations
window.addEventListener('scroll', throttle(animateOnScroll, 100));

// Run animation check on page load
document.addEventListener('DOMContentLoaded', animateOnScroll);

// Preload images for better performance
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize preloading
document.addEventListener('DOMContentLoaded', preloadImages);

// Add loading animation for page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Performance optimization: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    // Apply lazy loading to images (if implemented in HTML)
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add search functionality (if needed)
function searchProducts(query) {
    const products = document.querySelectorAll('.product-card');
    const searchTerm = query.toLowerCase();
    
    products.forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        const specs = product.querySelector('.product-specs').textContent.toLowerCase();
        const description = product.querySelector('.product-description').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || specs.includes(searchTerm) || description.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Tab navigation enhancements
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        // Add focus ring styling
        focusableElements.forEach(el => {
            el.addEventListener('focus', () => {
                el.style.outline = '2px solid var(--primary-color)';
                el.style.outlineOffset = '2px';
            });
            
            el.addEventListener('blur', () => {
                el.style.outline = 'none';
            });
        });
    }
});

console.log('MacStore Pro - Website carregado com sucesso! 🚀');