document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("themeToggle");
  const body = document.body;

  // Check for saved theme preference, or default to light
  const currentTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", currentTheme);

  function toggleTheme() {
    const newTheme =
      body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeToggleIcon(newTheme);
  }

  function updateThemeToggleIcon(theme) {
    if (!themeToggleBtn) return;
    if (theme === "dark") {
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
  }

  // Initialize icon based on current theme
  updateThemeToggleIcon(currentTheme);

  if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);

  /* ===== AOS ANIMATION INITIALIZATION ===== */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true,
      disable: "mobile",
    });
  }

  /* ===== BACK TO TOP BUTTON ===== */
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.display = "flex";
      } else {
        backToTopBtn.style.display = "none";
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* ===== DYNAMIC STATS COUNTER ===== */
  const statNumbers = document.querySelectorAll(".stat-number");
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.5,
  };

  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const numberElement = entry.target;
        const finalNumber =
          parseInt(numberElement.getAttribute("data-count"), 10) || 0;
        animateNumber(numberElement, finalNumber);
        observer.unobserve(numberElement);
      }
    });
  }, observerOptions);

  statNumbers.forEach((number) => statObserver.observe(number));

  function animateNumber(element, final) {
    let current = 0;
    const duration = 2000;
    const increment = final / (duration / 16); // ~60fps

    const updateCounter = () => {
      current += increment;
      if (current < final) {
        element.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = final;
      }
    };
    requestAnimationFrame(updateCounter);
  }

  /* ===== SKILL PROGRESS BARS ===== */
  const skillProgressBars = document.querySelectorAll(
    ".skill-progress .progress-bar"
  );

  const progressObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressBar = entry.target;
          const width =
            progressBar.getAttribute("data-width") || progressBar.dataset.width;
          progressBar.style.width = width ? width + "%" : "0%";
          observer.unobserve(progressBar);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillProgressBars.forEach((bar) => progressObserver.observe(bar));

  /* ===== FORM SUBMISSION (PREVENTS DEFAULT BEHAVIOR) ===== */
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Form submitted successfully!");
      contactForm.reset();
    });
  }

  /* ===== KONAMI CODE EASTER EGG ===== */
  const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let konamiIndex = 0;

  document.addEventListener("keydown", (e) => {
    const key = e.key;
    if (key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        triggerEasterEgg();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  function triggerEasterEgg() {
    // Create confetti effect
    const colors = ["#667eea", "#764ba2", "#f093fb", "#f5576c"];
    for (let i = 0; i < 100; i++) {
      createConfetti(colors[Math.floor(Math.random() * colors.length)]);
    }
    showNotification(
      "Konami Code activated! You found the easter egg!",
      "success"
    );
  }

  function createConfetti(color) {
    const confetti = document.createElement("div");
    confetti.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background: ${color};
      top: -10px;
      left: ${Math.random() * window.innerWidth}px;
      z-index: 9999;
      pointer-events: none;
      border-radius: 2px;
    `;
    document.body.appendChild(confetti);

    const animation = confetti.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        {
          transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "linear",
        fill: "forwards",
      }
    );

    animation.onfinish = () => confetti.remove();
  }

  function showNotification(message, type) {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("hide");
      notification.addEventListener("transitionend", () =>
        notification.remove()
      );
    }, 3000);
  }
});
