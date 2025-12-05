// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initPricingCalculator();
    initAIAssistant();
    initContactForm();
    initBackToTop();
    initAnimations();
});

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link-mobile');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink(targetId) {
    // Remove active class from all links
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    const activeLink = document.querySelector(`a[href="${targetId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Pricing Calculator
function initPricingCalculator() {
    const distanceSlider = document.getElementById('distanceSlider');
    const distanceInput = document.getElementById('distance');
    const distanceValue = document.getElementById('distanceValue');
    const sizeOptions = document.querySelectorAll('.size-option');
    const propertySizeInput = document.getElementById('propertySize');
    const serviceTypeSelect = document.getElementById('serviceType');
    const calculateBtn = document.getElementById('calculateBtn');
    
    // Price calculation logic
    function calculatePrice() {
        const distance = parseFloat(distanceInput.value) || 50;
        const propertySize = parseFloat(propertySizeInput.value) || 1;
        const serviceType = serviceTypeSelect.value;
        
        // Base pricing logic
        let baseFare = 1200;
        let distanceRate = 15;
        let sizeMultiplier = propertySize * 1200;
        
        // Service type multiplier
        let serviceMultiplier = 1;
        if (serviceType === 'standard') serviceMultiplier = 1.2;
        if (serviceType === 'premium') serviceMultiplier = 1.5;
        
        // Calculate components
        const distanceCharges = distance * distanceRate;
        const serviceFee = sizeMultiplier * serviceMultiplier;
        const totalPrice = baseFare + distanceCharges + serviceFee;
        
        // Update UI
        updatePriceDisplay(baseFare, distanceCharges, serviceFee, totalPrice);
        
        // Animate price change
        animatePriceChange(totalPrice);
    }
    
    // Update price display
    function updatePriceDisplay(baseFare, distanceCharges, serviceFee, totalPrice) {
        document.getElementById('baseFare').textContent = `₹ ${formatNumber(baseFare)}`;
        document.getElementById('distanceCharges').textContent = `₹ ${formatNumber(distanceCharges)}`;
        document.getElementById('serviceFee').textContent = `₹ ${formatNumber(serviceFee)}`;
        document.getElementById('totalPrice').textContent = `₹ ${formatNumber(totalPrice)}`;
    }
    
    // Animate price change
    function animatePriceChange(totalPrice) {
        const priceElement = document.getElementById('estimatedPrice');
        priceElement.style.opacity = '0.5';
        priceElement.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            priceElement.textContent = formatNumber(totalPrice);
            priceElement.style.opacity = '1';
            priceElement.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Format number with commas
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    
    // Event Listeners
    
    // Distance slider sync
    distanceSlider.addEventListener('input', function() {
        const value = this.value;
        distanceInput.value = value;
        distanceValue.textContent = value;
        calculatePrice();
    });
    
    // Distance input sync
    distanceInput.addEventListener('input', function() {
        const value = Math.min(Math.max(this.value, 1), 1000);
        distanceSlider.value = value;
        distanceValue.textContent = value;
        calculatePrice();
    });
    
    // Size options selection
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            sizeOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Update hidden input
            const value = this.getAttribute('data-value');
            propertySizeInput.value = value;
            
            calculatePrice();
        });
    });
    
    // Service type change
    serviceTypeSelect.addEventListener('change', calculatePrice);
    
    // Calculate button
    calculateBtn.addEventListener('click', calculatePrice);
    
    // Initial calculation
    calculatePrice();
}

// AI Assistant
function initAIAssistant() {
    const chatContainer = document.getElementById('chatContainer');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const quickQuestions = document.querySelectorAll('.quick-question');
    
    // AI Response Logic
    function getAIResponse(query) {
        query = query.toLowerCase();
        
        const responses = {
            'services': "We offer comprehensive shifting services including:<br>• Home Shifting<br>• Office Relocation<br>• Packing & Unpacking<br>• Loading & Unloading<br>• Vehicle Transport<br>• International Moving<br><br>Which service are you interested in?",
            'pricing': "Our pricing is based on:<br>• Distance traveled<br>• Size of property (BHK/Office size)<br>• Service type selected<br>• Additional services required<br><br>Try our pricing calculator above for an instant estimate!",
            'time': "Typical time requirements:<br>• Packing: 2-4 hours per room<br>• Loading: 1-2 hours<br>• Transportation: Depends on distance<br>• Unloading & Setup: 2-4 hours<br><br>Want a specific timeline for your move?",
            'materials': "We provide premium packing materials:<br>• Corrugated boxes (multiple sizes)<br>• Bubble wrap & packing paper<br>• Furniture covers & blankets<br>• Mattress covers<br>• Tape & sealing materials<br><br>All materials are included in our service packages!",
            'insurance': "Yes! We provide:<br>• Basic insurance (included)<br>• Comprehensive insurance (optional)<br>• Vehicle insurance for transport<br>• Damage protection coverage<br><br>Would you like to know more about our insurance options?",
            'booking': "To book our services:<br>1. Get a quote (online or call)<br>2. Schedule a free survey<br>3. Confirm date & time<br>4. Sign agreement<br>5. We handle everything!<br><br>Ready to book your move?",
            'default': "I understand you're asking about moving services. For specific questions about pricing, services, timing, or materials, feel free to ask! Our team is also available 24/7 at +91 12345 67890 for immediate assistance."
        };
        
        // Check for keywords
        if (query.includes('service') || query.includes('offer')) return responses.services;
        if (query.includes('price') || query.includes('cost') || query.includes('rate')) return responses.pricing;
        if (query.includes('time') || query.includes('long') || query.includes('duration')) return responses.time;
        if (query.includes('material') || query.includes('pack')) return responses.materials;
        if (query.includes('insur') || query.includes('damage')) return responses.insurance;
        if (query.includes('book') || query.includes('schedule')) return responses.booking;
        
        return responses.default;
    }
    
    // Add message to chat
    function addMessageToChat(message, isAI = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${isAI ? 'ai-response' : 'user-message'}`;
        messageDiv.innerHTML = `<p>${message}</p>`;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message ai-typing';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        return typingDiv;
    }
    
    // Process user query
    function processQuery(query) {
        if (!query.trim()) return;
        
        // Add user message
        addMessageToChat(query, false);
        
        // Clear input
        chatInput.value = '';
        
        // Show typing indicator
        const typingIndicator = showTypingIndicator();
        
        // Simulate AI thinking time
        setTimeout(() => {
            // Remove typing indicator
            typingIndicator.remove();
            
            // Get and add AI response
            const response = getAIResponse(query);
            addMessageToChat(response, true);
        }, 1500);
    }
    
    // Event Listeners
    
    // Send button
    sendButton.addEventListener('click', () => {
        processQuery(chatInput.value);
    });
    
    // Enter key in input
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processQuery(chatInput.value);
        }
    });
    
    // Quick questions
    quickQuestions.forEach(button => {
        button.addEventListener('click', () => {
            const question = button.getAttribute('data-question');
            processQuery(question);
        });
    });
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // Validate required fields
        if (!formData.name || !formData.phone) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Validate phone number (basic)
        if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            showNotification('Please enter a valid 10-digit phone number', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your inquiry! We will contact you shortly.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send the data to a server here
        console.log('Form submitted:', formData);
    });
}

// Show Notification
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hide and remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Animations on Scroll
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .service-card, .feature-card, .testimonial-card').forEach(element => {
        observer.observe(element);
    });
}

// Add notification styles dynamically
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        padding: 1rem 1.5rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 9999;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification-success {
        border-left: 4px solid #10b981;
    }
    
    .notification-error {
        border-left: 4px solid #ef4444;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-content i {
        font-size: 1.25rem;
    }
    
    .notification-success .notification-content i {
        color: #10b981;
    }
    
    .notification-error .notification-content i {
        color: #ef4444;
    }
    
    .typing-indicator {
        display: flex;
        gap: 4px;
    }
    
    .typing-indicator span {
        width: 8px;
        height: 8px;
        background: #94a3b8;
        border-radius: 50%;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
    .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typing {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
    }
    
    .ai-response {
        background: #dbeafe !important;
        margin-left: auto;
    }
    
    .user-message {
        background: #f1f5f9 !important;
        margin-right: auto;
    }
    
    .ai-typing {
        background: #dbeafe !important;
        padding: 0.5rem !important;
    }
`;

// Add notification styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);