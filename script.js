document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const copy = document.getElementById("copy-text");
  if (copy) copy.textContent = `© ${new Date().getFullYear()} TechNova Bilgisayar - Tüm hakları saklıdır.`;

  // Back to top
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const onScroll = () => backToTop.style.display = window.scrollY > 240 ? "inline-flex" : "none";
    window.addEventListener("scroll", onScroll);
    onScroll();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Theme toggle (Bootstrap 5.3 dark mode)
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  const setTheme = (t) => { html.setAttribute("data-bs-theme", t); localStorage.setItem("theme", t); };
  const saved = localStorage.getItem("theme");
  if (saved) setTheme(saved);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-bs-theme") || "light";
      setTheme(current === "light" ? "dark" : "light");
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      const result = document.getElementById("form-result");
      if (result) {
        result.className = "alert alert-success mt-3";
        result.textContent = "Teşekkürler! Mesajınız alındı. En kısa sürede dönüş yapacağız.";
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  // Blog subscribe
  const blogForm = document.getElementById("blogSubscribeForm");
  if (blogForm) {
    blogForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!blogForm.checkValidity()) {
        blogForm.classList.add("was-validated");
        return;
      }
      const r = document.getElementById("blog-sub-result");
      if (r) {
        r.className = "alert alert-success mt-3";
        r.textContent = "Harika! Bültene kaydoldun.";
      }
      blogForm.reset();
      blogForm.classList.remove("was-validated");
    });
  }

  // Products filtering
  const filterBtns = document.querySelectorAll("[data-filter]");
  const productCols = document.querySelectorAll("[data-category]");
  if (filterBtns.length && productCols.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-filter");
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        productCols.forEach((el) => {
          const c = el.getAttribute("data-category");
          el.style.display = (cat === "all" || cat === c) ? "" : "none";
        });
      });
    });
  }
});
