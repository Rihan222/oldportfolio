// Set default language
document.documentElement.lang = 'en';
document.documentElement.dir = 'ltr';

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Language Toggle
const langToggle = document.getElementById('langToggle');

langToggle.addEventListener('click', () => {
    if (document.documentElement.lang === 'en') {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    }
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMenuBtn = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

// Toggle mobile menu function
function toggleMobileMenu() {
    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('block');
    } else {
        mobileMenu.classList.remove('block');
        mobileMenu.classList.add('hidden');
    }
}

// Event listeners for mobile menu
mobileMenuBtn.addEventListener('click', toggleMobileMenu);
closeMenuBtn.addEventListener('click', toggleMobileMenu);

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('block');
        mobileMenu.classList.add('hidden');
    });
});

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    // e.preventDefault();

    // 
    // const name = document.getElementById('name').value;
    // const email = document.getElementById('email').value;
    // const subject = document.getElementById('subject').value;
    // const message = document.getElementById('message').value;

    // In a real application, you would send this data to a server
    // console.log({ name, email, subject, message });

    // Show success message based on current language
    // if (document.documentElement.lang === 'en') {
    //     alert('Thank you for your message! I will get back to you soon.');
    // } else {
    //     alert('شكراً لرسالتك! سأرد عليك قريباً.');
    // }
    // contactForm.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {


        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});
function showSuccessMessage() {
    setTimeout(() => {
        document.getElementById('successMessage').classList.remove('hidden');
    }, 500);
    return true;
}
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});