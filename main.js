// Main JavaScript functionality for Win Win Platform

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initTypewriter();
    initScrollAnimations();
    initStatsCounters();
    initImpactChart();
    initSmoothScroll();
    initMobileMenu();
});

// Typewriter effect for hero text
function initTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Win Win',
            'الفوز المزدوج',
            'مكافحة الهدر',
            'استدامة المستقبل'
        ],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Scroll animations
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Animated statistics counters
function initStatsCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// Environmental impact chart
function initImpactChart() {
    const chartElement = document.getElementById('impact-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        title: {
            text: 'أثرنا البيئي عبر الزمن',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold',
                color: '#1E293B'
            }
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#6B46C1',
            borderWidth: 1,
            textStyle: {
                color: '#1E293B'
            }
        },
        legend: {
            data: ['الطعام المُنقذ', 'النفايات المُقللة', 'الطاقة المُوفررة'],
            bottom: 10,
            textStyle: {
                color: '#64748B'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
            axisLine: {
                lineStyle: {
                    color: '#E2E8F0'
                }
            },
            axisLabel: {
                color: '#64748B'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#E2E8F0'
                }
            },
            axisLabel: {
                color: '#64748B'
            },
            splitLine: {
                lineStyle: {
                    color: '#F1F5F9'
                }
            }
        },
        series: [
            {
                name: 'الطعام المُنقذ',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#6B46C1',
                    width: 3
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(107, 70, 193, 0.3)' },
                            { offset: 1, color: 'rgba(107, 70, 193, 0.1)' }
                        ]
                    }
                },
                data: [120, 132, 101, 134, 90, 230, 210, 182, 191, 234, 290, 330]
            },
            {
                name: 'النفايات المُقللة',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#8B5CF6',
                    width: 3
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(139, 92, 246, 0.3)' },
                            { offset: 1, color: 'rgba(139, 92, 246, 0.1)' }
                        ]
                    }
                },
                data: [220, 182, 191, 234, 290, 330, 310, 273, 282, 325, 381, 421]
            },
            {
                name: 'الطاقة المُوفررة',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#A78BFA',
                    width: 3
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(167, 139, 250, 0.3)' },
                            { offset: 1, color: 'rgba(167, 139, 250, 0.1)' }
                        ]
                    }
                },
                data: [150, 232, 201, 154, 190, 330, 410, 373, 382, 425, 481, 521]
            }
        ]
    };
    
    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Smooth scroll navigation
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    // Add mobile menu toggle if needed
    const nav = document.querySelector('nav');
    if (window.innerWidth <= 768) {
        // Mobile-specific functionality can be added here
    }
}

// Payment information modal
function showPaymentInfo() {
    const modal = createModal(`
        <div class="text-center">
            <h3 class="text-2xl font-bold mb-4 text-purple-600 arabic-text">خيارات الدفع المرنة</h3>
            <div class="space-y-4 text-right">
                <div class="bg-purple-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-purple-800 arabic-text">تقسيط بدون فوائد</h4>
                    <p class="text-gray-600 arabic-text">قسّم مشترياتك من 2 إلى 6 أشهر بدون أي فوائد إضافية</p>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-purple-800 arabic-text">موافقة فورية</h4>
                    <p class="text-gray-600 arabic-text">احصل على الموافقة خلال دقائق بناءً على سجل استخدامك</p>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-purple-800 arabic-text">تذكيرات تلقائية</h4>
                    <p class="text-gray-600 arabic-text">نذكّرك بمواعيد السداد لتجنب أي تأخير</p>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Utility function to create modal
function createModal(content) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full max-h-96 overflow-y-auto">
            <button class="float-left text-gray-500 hover:text-gray-700 text-2xl" onclick="this.closest('.fixed').remove()">&times;</button>
            ${content}
        </div>
    `;
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Product data for offers page
const sampleProducts = [
    {
        id: 1,
        name: 'خبز طازج',
        category: 'مخبوزات',
        originalPrice: 50,
        discountedPrice: 25,
        discount: 50,
        expiryDate: '2025-10-30',
        quantity: 20,
        distance: '0.5 كم',
        image: '🍞',
        rating: 4.8,
        store: 'مخبز الأصيل'
    },
    {
        id: 2,
        name: 'حليب طازج',
        category: 'ألبان',
        originalPrice: 120,
        discountedPrice: 70,
        discount: 42,
        expiryDate: '2025-10-29',
        quantity: 15,
        distance: '1.2 كم',
        image: '🥛',
        rating: 4.6,
        store: 'سوبرماركت العائلة'
    },
    {
        id: 3,
        name: 'خضار موسمية',
        category: 'خضروات',
        originalPrice: 200,
        discountedPrice: 120,
        discount: 40,
        expiryDate: '2025-10-28',
        quantity: 30,
        distance: '0.8 كم',
        image: '🥬',
        rating: 4.9,
        store: 'خضار اليوم'
    },
    {
        id: 4,
        name: 'أدوية شائعة',
        category: 'صيدلية',
        originalPrice: 300,
        discountedPrice: 200,
        discount: 33,
        expiryDate: '2025-11-15',
        quantity: 8,
        distance: '1.5 كم',
        image: '💊',
        rating: 4.7,
        store: 'صيدلية الحكمة'
    },
    {
        id: 5,
        name: 'وجبات سريعة',
        category: 'مطاعم',
        originalPrice: 500,
        discountedPrice: 300,
        discount: 40,
        expiryDate: '2025-10-28',
        quantity: 12,
        distance: '2.1 كم',
        image: '🍕',
        rating: 4.5,
        store: 'بيتزا هت'
    },
    {
        id: 6,
        name: 'ملابس شتوية',
        category: 'ملابس',
        originalPrice: 1500,
        discountedPrice: 750,
        discount: 50,
        expiryDate: '2025-12-31',
        quantity: 5,
        distance: '3.2 كم',
        image: '👕',
        rating: 4.4,
        store: 'ماركة الأزياء'
    }
];

// Exchange marketplace data
const sampleExchangeItems = [
    {
        id: 1,
        name: 'هاتف محمول',
        category: 'إلكترونيات',
        condition: 'ممتاز',
        estimatedValue: 8000,
        location: 'الجزائر العاصمة',
        image: '📱',
        user: 'أحمد',
        rating: 4.8,
        description: 'هاتف آيفون بحالة ممتازة مع جميع الملحقات'
    },
    {
        id: 2,
        name: 'كتب دراسية',
        category: 'كتب',
        condition: 'جيد',
        estimatedValue: 500,
        location: 'وهران',
        image: '📚',
        user: 'فاطمة',
        rating: 4.9,
        description: 'كتب جامعية في علوم الحاسب'
    },
    {
        id: 3,
        name: 'طاولة قهوة',
        category: 'أثاث',
        condition: 'جيد',
        estimatedValue: 2000,
        location: 'قسنطينة',
        image: '🪑',
        user: 'علي',
        rating: 4.6,
        description: 'طاولة خشبية كلاسيكية'
    }
];

// Recycling centers data
const recyclingCenters = [
    {
        id: 1,
        name: 'مركز إعادة التدوير الأخضر',
        lat: 36.7783,
        lng: 3.0588,
        types: ['إلكترونيات', 'ورق', 'بلاستيك'],
        hours: '8ص - 6م',
        phone: '021-234567'
    },
    {
        id: 2,
        name: 'مركز النفايات الصلبة',
        lat: 36.8000,
        lng: 3.1000,
        types: ['ملابس', 'أثاث', 'معدن'],
        hours: '9ص - 5م',
        phone: '021-345678'
    },
    {
        id: 3,
        name: 'محطة إعادة التدوير الحديثة',
        lat: 36.7500,
        lng: 3.0200,
        types: ['زجاج', 'ورق', 'بلاستيك'],
        hours: '24/7',
        phone: '021-456789'
    }
];

// Local storage functions
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// User preferences
function saveUserPreferences(preferences) {
    saveToStorage('userPreferences', preferences);
}

function getUserPreferences() {
    return getFromStorage('userPreferences') || {
        location: 'الجزائر العاصمة',
        categories: [],
        notifications: true
    };
}

// Animation utilities
function fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';
    
    anime({
        targets: element,
        opacity: 1,
        duration: duration,
        easing: 'easeOutQuad'
    });
}

function fadeOut(element, duration = 300) {
    anime({
        targets: element,
        opacity: 0,
        duration: duration,
        easing: 'easeOutQuad',
        complete: () => {
            element.style.display = 'none';
        }
    });
}

// Form validation utilities
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

// Distance calculation (simplified)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1);
}

// Date utilities
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-DZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getDaysUntilExpiry(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span class="arabic-text">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="mr-2 text-lg">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
    
    // Animate in
    fadeIn(notification);
}

// Initialize tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'absolute bg-gray-800 text-white p-2 rounded text-sm z-50';
    tooltip.textContent = e.target.dataset.tooltip;
    tooltip.id = 'tooltip';
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
}

function hideTooltip() {
    const tooltip = document.getElementById('tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Export functions for use in other pages
window.WinWinPlatform = {
    sampleProducts,
    sampleExchangeItems,
    recyclingCenters,
    saveToStorage,
    getFromStorage,
    showNotification,
    validateEmail,
    validatePhone,
    calculateDistance,
    formatDate,
    getDaysUntilExpiry,
    fadeIn,
    fadeOut,
    createModal
};