// Project Data
const projects = [
    {
        title: "Data Annotation",
        description: "Annotorix is a web-based data annotation platform designed to simplify the process of labeling textual datasets.",
        tech: ["Python", "Django", "MongoDB"],
        github: "https://github.com",
        live: "https://example.com"
    },
    {
        title: "E-Coomerce Platform",
        description: "A full-featured online store with payment integration, inventory management, and user authentication.",
        tech: ["Python", "Django", "Real-time Database", "Authentication"],
        github: "https://github.com",
        live: "https://example.com"
    },
    {
        title: "Travel App",
        description: "A modern travel platform offering easy booking, curated destinations, and affordable travel packages.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com",
        live: "https://example.com"
    },
    {
        title: "University Website",
        description: "A modern university website with course information, faculty profiles, and student resources.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com",
        live: "https://example.com"
    },
    {
        title: "Weather App",
        description: "Get real-time weather updates and forecasts.",
        tech: ["HTML", "CSS", "JavaScript","Python"],
        github: "https://github.com",
        live: "https://example.com"
    },
    {
        title: "Text to AI Image",
        description: "Convert text descriptions into stunning AI-generated images.",
        tech: ["Python", "NLP", "Flask", "TensorFlow"],
        github: "https://github.com",
        live: "https://example.com"
    }
];

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Check saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// Theme Toggle Event Listener
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close menu on link click
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

// Smooth Scrolling and Active Link
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth'
            });
            
            // Update active link
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Highlight active section on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Modal Functions
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

function viewProject(index) {
    const project = projects[index];
    modalBody.innerHTML = `
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <div style="margin: 1.5rem 0;">
            <h4 style="margin-bottom: 0.5rem; color: var(--primary-color);">Technologies Used:</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${project.tech.map(t => `<span style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${t}</span>`).join('')}
            </div>
        </div>
        <div style="margin-top: 2rem; display: flex; gap: 1rem;">
            <a href="${project.github}" target="_blank" style="flex: 1; padding: 0.8rem; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; text-decoration: none; border-radius: 8px; text-align: center; font-weight: 600; transition: all 0.3s ease;">
                <i class="fab fa-github"></i> View Code
            </a>
            <a href="${project.live}" target="_blank" style="flex: 1; padding: 0.8rem; background: linear-gradient(135deg, var(--secondary-color), var(--accent-color)); color: white; text-decoration: none; border-radius: 8px; text-align: center; font-weight: 600; transition: all 0.3s ease;">
                <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
        </div>
    `;
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal on outside click
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

closeBtn.addEventListener('click', closeModal);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// Scroll indicator click
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
}