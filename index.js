document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  const scrolled = window.pageYOffset;
  const opacity = Math.min(scrolled / 100, 0.95);
  header.style.background = `rgba(10, 10, 10, ${opacity})`;
});

// Form
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = this.querySelector(".submit-btn");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.style.background = "#666";

    setTimeout(() => {
      submitBtn.textContent = "Message Sent!";
      submitBtn.style.background = "linear-gradient(135deg, #4CAF50, #45a049)";

      // Reset form
      this.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background =
          "linear-gradient(135deg, #ff6b6b, #ff8e53)";
      }, 2000);
    }, 1500);
  });

const cursor = document.createElement("div");
cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(255,107,107,0.8) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            mix-blend-mode: difference;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX - 10 + "px";
  cursor.style.top = e.clientY - 10 + "px";
});

document
  .querySelectorAll("a, button, .gallery-item, .feature-card")
  .forEach((el) => {
    el.addEventListener(
      "mouseenter",
      () => (cursor.style.transform = "scale(2)")
    );
    el.addEventListener(
      "mouseleave",
      () => (cursor.style.transform = "scale(1)")
    );
  });
