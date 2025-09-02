const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");
const strixRef = document.getElementById("strix");
const digitalRef = document.getElementById("digital");
const hubRef = document.getElementById("hub");
const allContentRef = document.getElementById("allContent");
const brandRef = document.getElementById("brand");
const lineRef = document.getElementById("line");
const cubeContainer = document.getElementById("cubeContainer");
gsap.registerPlugin(ScrollTrigger);

digitalRef.style.visibility = "hidden";
hubRef.style.visibility = "hidden";

dropdownToggle.addEventListener("mouseenter", () => {
  gsap.to(dropdownMenu, { duration: 0.4, opacity: 1, y: 0, display: "block", ease: "power3.out" });
});
dropdownToggle.addEventListener("mouseleave", () => {
  gsap.to(dropdownMenu, { duration: 0.3, opacity: 0, y: -20, display: "none", ease: "power3.in" });
});
dropdownMenu.addEventListener("mouseenter", () => {
  gsap.to(dropdownMenu, { opacity: 1, y: 0, display: "block" });
});
dropdownMenu.addEventListener("mouseleave", () => {
  gsap.to(dropdownMenu, { opacity: 0, y: -20, display: "none" });
});

// Function to animate text sequentially
function animateText(element, callback) {
  element.style.visibility = "visible"; // Make element visible before animation
  const letters = element.textContent.split("");
  element.textContent = "";
  letters.forEach((letter, i) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.display = "inline-block";
    span.style.filter = "blur(5px)";
    span.style.letterSpacing = "20px";
    span.style.opacity = "0";
    span.style.transform = "translateX(20px)";
    span.style.willChange = "filter, letter-spacing, opacity, transform";
    element.appendChild(span);
    gsap.to(span, { 
      opacity: 1, 
      filter: "blur(0px)", 
      letterSpacing: "0px", 
      transform: "translateX(0)", 
      duration: 1, 
      delay: i * 0.04, 
      ease: "expo.out",
      onComplete: i === letters.length - 1 ? callback : null
    });
  });
}

// Start sequential animation
animateText(strixRef, () => {
  animateText(digitalRef, () => {
    animateText(hubRef);
  });
});

// Responsive adjustments
function handleResize() {
  const width = window.innerWidth;
  
  // Cube container positioning
  if (width <= 380) {
    strixRef.style.fontSize = "3.5rem";
    digitalRef.style.fontSize = "3.5rem";
    hubRef.style.fontSize = "3.5rem";
    allContentRef.style.marginTop = "-30px";
    allContentRef.style.paddingLeft = "20px";
    strixRef.style.paddingLeft = "5px";
    digitalRef.style.paddingLeft = "10px";
    hubRef.style.paddingLeft = "10px";
    brandRef.style.fontSize = "15px";
    lineRef.style.display = "none";
    cubeContainer.style.marginBottom = "20px";
  } else if (width <= 430) {
    strixRef.style.fontSize = "4.5rem";
    digitalRef.style.fontSize = "4.5rem";
    hubRef.style.fontSize = "4.5rem";
    allContentRef.style.marginTop = "-30px";
    allContentRef.style.paddingLeft = "20px";
    strixRef.style.paddingLeft = "5px";
    digitalRef.style.paddingLeft = "50px";
    hubRef.style.paddingLeft = "50px";
    lineRef.style.display = "block";
    cubeContainer.style.marginBottom = "30px";
  } else if (width <= 768) {
    strixRef.style.fontSize = "6rem";
    digitalRef.style.fontSize = "6rem";
    hubRef.style.fontSize = "6rem";
    allContentRef.style.paddingLeft = "40px";
    strixRef.style.paddingLeft = "8px";
    digitalRef.style.paddingLeft = "120px";
    hubRef.style.paddingLeft = "120px";
    lineRef.style.display = "block";
    cubeContainer.style.marginBottom = "40px";
  } else if (width <= 1012) {
    strixRef.style.fontSize = "7rem";
    digitalRef.style.fontSize = "7rem";
    hubRef.style.fontSize = "7rem";
    allContentRef.style.paddingLeft = "60px";
    strixRef.style.paddingLeft = "10px";
    digitalRef.style.paddingLeft = "160px";
    hubRef.style.paddingLeft = "160px";
    lineRef.style.display = "block";
  } else if (width <= 1200) {
    strixRef.style.fontSize = "8rem";
    digitalRef.style.fontSize = "8rem";
    hubRef.style.fontSize = "8rem";
    allContentRef.style.paddingLeft = "80px";
    strixRef.style.paddingLeft = "12px";
    digitalRef.style.paddingLeft = "180px";
    hubRef.style.paddingLeft = "180px";
    lineRef.style.display = "block";
  } else {
    strixRef.style.fontSize = "14rem";
    digitalRef.style.fontSize = "9rem";
    hubRef.style.fontSize = "9rem";
    allContentRef.style.paddingLeft = "100px";
    strixRef.style.paddingLeft = "14px";
    digitalRef.style.paddingLeft = "250px";
    hubRef.style.paddingLeft = "50px";
    lineRef.style.display = "block";
  }
}

handleResize();
window.addEventListener("resize", handleResize);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Close mobile menu if open
      if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        mobileMenu.classList.add('opacity-0');
        mobileMenu.classList.add('pointer-events-none');
        document.body.style.overflow = 'auto';
      }
    }
  });
});



    
// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const closeMenuButton = document.getElementById('close-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  
  // Open mobile menu
  mobileMenuButton.addEventListener('click', function() {
    mobileMenu.classList.remove('opacity-0');
    mobileMenu.classList.remove('pointer-events-none');
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  
  // Close mobile menu
  closeMenuButton.addEventListener('click', function() {
    mobileMenu.classList.remove('active');
    mobileMenu.classList.add('opacity-0');
    mobileMenu.classList.add('pointer-events-none');
    document.body.style.overflow = 'auto';
  });
  
  // Close menu when clicking outside
  mobileMenu.addEventListener('click', function(e) {
    if (e.target === mobileMenu) {
      mobileMenu.classList.remove('active');
      mobileMenu.classList.add('opacity-0');
      mobileMenu.classList.add('pointer-events-none');
      document.body.style.overflow = 'auto';
    }
  });
});


  gsap.registerPlugin(ScrollTrigger);

    // Left Side Animation
    gsap.fromTo(".contact-left", 
      { x: -100, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".contact-left", start: "top 80%" } }
    );

    // Stagger Icons + Text
    gsap.fromTo(".contact-item", 
      { x: -50, opacity: 0, scale: 0.8 }, 
      { x: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)", 
        scrollTrigger: { trigger: ".contact-left", start: "top 80%" } 
      }
    );

    // Right Form Slide In
    gsap.fromTo(".contact-form", 
      { x: 100, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".contact-form", start: "top 80%" } }
    );

    // Stagger Form Fields
    gsap.fromTo(".form-field", 
      { y: 40, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "power2.out",
        scrollTrigger: { trigger: ".contact-form", start: "top 80%" }
      }
    );

    // Button Pulse Effect
    gsap.fromTo(".submit-btn", 
      { scale: 0.8, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".contact-form", start: "top 80%" }
      }
    );
