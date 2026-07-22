/* =========================================================
   Bruce Chauke — portfolio JS
   Vanilla. No dependencies. Runs on file:// or any static host.
   ========================================================= */

(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- footer year ---------- */
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- typed hero role ---------- */
  const roles = [
    "Final-Year BSc IT Student",
    "Aspiring Data Professional",
  ];
  const typedEl = document.getElementById("typed");
  if (typedEl && !reduce) {
    let i = 0, j = 0, del = false;
    const tick = () => {
      const word = roles[i];
      typedEl.textContent = word.slice(0, j);
      if (!del && j < word.length) {
        j++;
        setTimeout(tick, 70);
      } else if (del && j > 0) {
        j--;
        setTimeout(tick, 35);
      } else {
        del = !del;
        if (!del) i = (i + 1) % roles.length;
        setTimeout(tick, del ? 1400 : 400);
      }
    };
    tick();
  }

  /* ---------- IntersectionObserver: reveal + skill bars + nav highlight ---------- */

  // Auto-tag sections & cards for reveal animation
  document
    .querySelectorAll(
      ".section, .hero-copy, .hero-portrait, .skill-card, .project, .tl-card, .stat"
    )
    .forEach((el) => el.classList.add("reveal"));

  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-vis");
          revealIO.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

  // Skill bars: fill width based on data-level
  document.querySelectorAll(".bars li").forEach((li) => {
    const lvl = li.dataset.level || 60;
    li.style.setProperty("--w", lvl + "%");
    const label = li.querySelector("span");
    if (label) label.setAttribute("data-lvl", lvl + "%");
  });
  const barIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-vis");
          barIO.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll(".bars li").forEach((li) => barIO.observe(li));

  // Nav highlight based on section in view
  const navMap = new Map();
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    const sec = document.getElementById(id);
    if (sec) navMap.set(sec, a);
  });
  const navIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const a = navMap.get(e.target);
        if (!a) return;
        if (e.isIntersecting) {
          document
            .querySelectorAll(".nav-links a.is-active")
            .forEach((x) => x.classList.remove("is-active"));
          a.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  navMap.forEach((_, sec) => navIO.observe(sec));

  /* ---------- project filter ---------- */
  const chips = document.querySelectorAll(".chip");
  const projects = document.querySelectorAll(".project");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const f = chip.dataset.filter;
      projects.forEach((p) => {
        const tags = (p.dataset.tags || "").split(" ");
        const show = f === "all" || tags.includes(f);
        p.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- copy-to-clipboard ---------- */
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast("Copied: " + val);
      } catch {
        showToast("Copy failed — " + val);
      }
    });
  });
})();
