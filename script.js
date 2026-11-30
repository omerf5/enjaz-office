document.addEventListener("DOMContentLoaded", () => {
  // 1. حركة الظهور الناعمة عند التمرير (Scroll Reveal)
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 2. عداد المتدربين المتحرك (+70,000 متدرب) - مدة 2800ms
  const counterEl = document.getElementById("traineesCounter");
  let counterStarted = false;

  function animateCounter(element, target, duration = 2800) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easeOut * target);

      element.textContent = currentValue.toLocaleString("en-US");

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString("en-US");
      }
    }

    requestAnimationFrame(update);
  }

  if (counterEl) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counterStarted) {
            counterStarted = true;
            const target = parseInt(counterEl.dataset.target || "70000", 10);
            animateCounter(counterEl, target, 2800);
            observer.unobserve(counterEl);
          }
        });
      },
      { threshold: 0.35 }
    );

    counterObserver.observe(counterEl);
  }

  // 3. زر الصعود السلس إلى الأعلى
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 320) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // 4. الدخول المخفي للإدارة عبر 5 نقرات سريعة على شعار المكتب
  const secretLogo = document.getElementById("secretAdminLogo");
  if (secretLogo) {
    let clickCount = 0;
    let resetTimer = null;

    secretLogo.addEventListener("click", () => {
      clickCount++;

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        clickCount = 0;
      }, 2500);

      if (clickCount >= 5) {
        clickCount = 0;
        window.location.href = "admin.html";
      }
    });
  }
});