// ===== DOM ELEMENTS =====
const navbar = document.querySelector('.navbar');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
const cartBtn = document.querySelector('.cart-btn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.querySelector('.cart-count');
const totalAmount = document.getElementById('totalAmount');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const contactForm = document.getElementById('contactForm');

// ===== CART STATE =====
let cart = [];

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU =====
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

navAnchors.forEach(anchor => {
    anchor.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navAnchors.forEach(a => a.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
});

// ===== PRODUCT FILTER =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        productCards.forEach((card, index) => {
            const category = card.dataset.category;

            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                card.offsetHeight; // trigger reflow
                card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== CART FUNCTIONS =====
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function getProductIcon(name) {
    const icons = {
        'Netflix': 'fas fa-play',
        'Spotify': 'fab fa-spotify',
        'Disney': 'fas fa-wand-magic-sparkles',
        'YouTube': 'fab fa-youtube',
        'Xbox': 'fab fa-xbox',
        'NordVPN': 'fas fa-shield-alt',
        'Adobe': 'fas fa-palette',
        'ChatGPT': 'fas fa-robot',
        'Apple': 'fab fa-apple',
        'Tinder': 'fas fa-fire',
        'Canva': 'fas fa-pen-nib',
        'Duolingo': 'fas fa-language',
        'Tidal': 'fas fa-music',
        'Fortnite': 'fas fa-gamepad',
        'Autodesk': 'fas fa-cube',
        'Microsoft': 'fab fa-microsoft'
    };
    for (const [key, icon] of Object.entries(icons)) {
        if (name.includes(key)) return icon;
    }
    return 'fas fa-box';
}

function updateCart() {
    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-img">
                    <i class="${getProductIcon(item.name)}"></i>
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>$${item.price}/mo</span>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
        totalAmount.textContent = `$${total.toFixed(2)}/mo`;
        cartFooter.style.display = 'block';
    }
}

function addToCart(name, price) {
    const exists = cart.find(item => item.name === name);
    if (exists) {
        showToast(`${name} is already in your cart!`);
        return;
    }

    cart.push({ name, price });
    updateCart();
    showToast(`${name} added to cart!`);
}

function removeFromCart(index) {
    const removed = cart[index].name;
    cart.splice(index, 1);
    updateCart();
    showToast(`${removed} removed from cart`);
}

// Cart event listeners
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('checkoutModal').classList.contains('active')) closeCart();
});

// Add to cart buttons
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        addToCart(name, price);
    });
});

// Hero floating card cart buttons
document.querySelectorAll('.card-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.floating-card');
        const name = card.querySelector('h4').textContent;
        const price = card.querySelector('.card-price').textContent.replace('$', '');
        addToCart(name, price);
    });
});

// ===== STAT COUNTER ANIMATION =====
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            stat.textContent = Math.floor(current).toLocaleString() + (stat.parentElement.querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
        }, 16);
    });
}

const aboutSection = document.getElementById('about');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
        }
    });
}, { threshold: 0.3 });

if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.feature-box, .product-card, .testimonial-card, .stat-item, .contact-method');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== CONTACT FORM =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent successfully!');
    contactForm.reset();
});

// ===== CHECKOUT =====
const checkoutModal = document.getElementById('checkoutModal');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const closeCheckoutBtn = document.getElementById('closeCheckout');
const checkoutItems = document.getElementById('checkoutItems');

function openCheckout() {
    closeCart();
    setTimeout(() => {
        populateCheckout();
        goToStep(1);
        checkoutModal.classList.add('active');
        checkoutOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }, 300);
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function populateCheckout() {
    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-icon">
                <i class="${getProductIcon(item.name)}"></i>
            </div>
            <div class="checkout-item-details">
                <h5>${item.name}</h5>
                <span>Monthly subscription</span>
            </div>
            <div class="checkout-item-price">$${item.price}</div>
        </div>
    `).join('');

    document.getElementById('checkoutSubtotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}/mo`;
    document.getElementById('finalAmount').textContent = `$${total.toFixed(2)}/mo`;
}

function goToStep(step) {
    document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
    const target = document.querySelector(`.checkout-step[data-step="${step}"]`);
    if (target) target.classList.add('active');
}

// Checkout button in cart
document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        openCheckout();
    }
});

// Close checkout
closeCheckoutBtn.addEventListener('click', closeCheckout);
checkoutOverlay.addEventListener('click', closeCheckout);

// Step navigation
document.querySelectorAll('.checkout-next-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const next = btn.dataset.next;
        if (next === '3') {
            const email = document.getElementById('checkoutEmail').value;
            if (!email || !email.includes('@')) {
                showToast('Please enter a valid email address');
                document.getElementById('checkoutEmail').focus();
                return;
            }
        }
        goToStep(next);
    });
});

document.querySelectorAll('.checkout-back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        goToStep(btn.dataset.back);
    });
});

// Payment method selection
document.querySelectorAll('.payment-option').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
        option.classList.add('active');
    });
});

// Promo code
document.getElementById('promoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim();
    if (code.toUpperCase() === 'VUE10') {
        const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
        const discount = total * 0.10;
        const newTotal = total - discount;
        document.querySelector('.discount-amount').textContent = `-$${discount.toFixed(2)}`;
        document.getElementById('checkoutTotal').textContent = `$${newTotal.toFixed(2)}/mo`;
        document.getElementById('finalAmount').textContent = `$${newTotal.toFixed(2)}/mo`;
        showToast('Promo code applied! 10% off');
    } else if (code) {
        showToast('Invalid promo code');
    }
});

// Place order
document.getElementById('payBtn').addEventListener('click', () => {
    const orderId = Math.random().toString(36).substring(2, 8).toUpperCase();
    document.getElementById('orderId').textContent = orderId;
    goToStep('success');
});

// Done / continue shopping
document.getElementById('checkoutDone').addEventListener('click', () => {
    cart = [];
    updateCart();
    closeCheckout();
    showToast('Thank you for your order!');
});

// Escape key closes checkout
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && checkoutModal.classList.contains('active')) {
        closeCheckout();
    }
});

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('mousemove', (e) => {
    const heroCards = document.querySelector('.hero-cards');
    if (!heroCards) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    heroCards.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
});
