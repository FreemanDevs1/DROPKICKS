// NAVBAR JS
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".dk-link");

// navbar scroll effect
window.addEventListener("scroll", () => {
  navbar.classList.toggle(
    "scrolled",
    window.scrollY > 40
  );
});

// toggle mobile menu
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// close when clicking nav link
navItems.forEach(link => {
  link.addEventListener("click", (e) => {
    // Remove active class from all links
    navItems.forEach(item => item.classList.remove('active'));

    // Add active class to clicked link
    link.classList.add('active');

    // Close mobile menu
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// close if screen resized bigger
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// SCROLL ANIMATIONS - ABOUT SECTION
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe about section elements
const aboutImage = document.querySelector('.about-image');
const aboutContent = document.querySelector('.about-content');
const skillsSection = document.querySelector('.skills');
const aboutCards = document.querySelectorAll('.about-card');

if (aboutImage) observer.observe(aboutImage);
if (aboutContent) observer.observe(aboutContent);
if (skillsSection) observer.observe(skillsSection);
aboutCards.forEach(card => observer.observe(card));

// ACTIVE NAV LINK ON SCROLL
const navLinkElements = document.querySelectorAll('.dk-link');
const sections = document.querySelectorAll('section, footer');

function updateActiveNavLink() {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinkElements.forEach(link => {
    link.classList.remove('active');
  });

  if (current) {
    const activeLink = document.querySelector(`.dk-link[href="#${current}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
}

window.addEventListener('scroll', updateActiveNavLink);
updateActiveNavLink(); // Call once on page load


// COLLECTION JS
const reveals = document.querySelectorAll('.reveal');

const collectionObserver =
  new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }

    });

  }, {
    threshold: 0.15
  });

reveals.forEach(reveal => {
  collectionObserver.observe(reveal);
});

// CONTACT JS
const contactReveals =
document.querySelectorAll('.reveal');

const contactObserver =
new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }

  });

}, {
  threshold: 0.15
});

contactReveals.forEach(item => {
  contactObserver.observe(item);
});
