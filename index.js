document.addEventListener("DOMContentLoaded", () => {
  // -------------------- Loader Logic --------------------
  const loader = document.getElementById("loader");
  if (loader) {
    // Simulate loading time, then hide loader
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.style.overflow = ""; // Restore scroll
    }, 1500); // Loader visible for 1.5 seconds
    document.body.style.overflow = "hidden"; // Prevent scrolling while loader is active
  }

  // -------------------- Header & Navigation Logic --------------------
  const navLinks = document.getElementById("nav-links");
  const menuToggle = document.getElementById("menu-toggle");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("fa-bars");
      menuToggle.classList.toggle("fa-xmark"); // Change icon to 'x' when active
    });

    // Close nav menu when a link is clicked (for mobile)
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          // Only on mobile
          navLinks.classList.remove("active");
          menuToggle.classList.remove("fa-xmark");
          menuToggle.classList.add("fa-bars");
        }
      });
    });
  }

  // -------------------- Active Nav Link on Scroll --------------------
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll("#nav-links a");

  function activateNavLink() {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100; // Adjust offset for fixed header
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href").includes(current)) {
        item.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", activateNavLink);
  window.addEventListener("load", activateNavLink); // Activate on page load

  // -------------------- Typing Effect Logic --------------------
  const typingElement = document.getElementById("typing");
  const words = [" Software Developer", "Software Developer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 150;
  let deletingSpeed = 100;
  let delayBetweenWords = 1000;

  function typeEffect() {
    if (!typingElement) return;

    const currentWord = words[wordIndex];
    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentTypingSpeed = typingSpeed;
    if (isDeleting) {
      currentTypingSpeed = deletingSpeed;
    }

    if (!isDeleting && charIndex === currentWord.length + 1) {
      // Added +1 to ensure full word is shown
      currentTypingSpeed = delayBetweenWords;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      currentTypingSpeed = typingSpeed;
    }

    setTimeout(typeEffect, currentTypingSpeed);
  }

  if (typingElement) {
    typeEffect();
  }

  // -------------------- Skills Section Collapsible Logic --------------------
  const skillHeaders = document.querySelectorAll(".skill-header");

  skillHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const skillItem = header.closest(".skill-item");
      skillItem.classList.toggle("active");
    });
  });

  // -------------------- Contact Form Logic --------------------
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault(); // Prevent default form submission

      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        formMessage.textContent =
          "Message sent successfully! I will get back to you soon.";
        formMessage.className = "success";
        formMessage.style.display = "block";
        contactForm.reset(); // Clear the form
      } else {
        const data = await response.json();
        if (data.errors) {
          formMessage.textContent = data.errors
            .map((error) => error.message)
            .join(", ");
        } else {
          formMessage.textContent =
            "Oops! There was an error sending your message.";
        }
        formMessage.className = "error";
        formMessage.style.display = "block";
      }

      // Hide message after a few seconds
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    });
  }
});
// End of index.js

