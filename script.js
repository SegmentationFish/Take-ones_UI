(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* Hero section cut */

  const media = document.querySelector("[data-cut]");
  if (media) {
    const frame = media.querySelector(".hero-frame");
    let target = 50;
    let current = 50;
    let raf = 0;

    const apply = (value) => media.style.setProperty("--cut", `${value}%`);

    const tick = () => {
      current += (target - current) * 0.18;
      apply(current);
      if (Math.abs(target - current) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        apply(target);
      }
    };

    const enabled = () => finePointer.matches && !reduceMotion.matches;

    const move = (event) => {
      if (!enabled() || !frame) return;
      const rect = frame.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      target = Math.min(91, Math.max(9, x));
      media.classList.add("is-cutting");
      if (!raf) raf = requestAnimationFrame(tick);
    };

    media.addEventListener("pointerenter", move);
    media.addEventListener("pointermove", move);
    media.addEventListener("pointerleave", () => media.classList.remove("is-cutting"));
  }

  /* Work preview */

  const rows = [...document.querySelectorAll(".work-row")];
  const preview = document.querySelector(".work-preview");
  const previewImage = document.getElementById("preview-image");
  const previewName = document.getElementById("preview-name");
  const previewMeta = document.getElementById("preview-meta");
  let previewActive = null;
  let previewToken = 0;

  const showProjectPreview = (row) => {
    if (!preview || !previewImage || window.innerWidth <= 1300 || row === previewActive) return;
    previewActive = row;
    const token = ++previewToken;
    previewImage.classList.remove("is-loaded");
    const next = new Image();
    next.onload = () => {
      if (token !== previewToken) return;
      previewImage.src = row.dataset.preview;
      previewName.textContent = row.dataset.title || "";
      previewMeta.textContent = row.dataset.meta || "";
      previewImage.classList.add("is-loaded");
    };
    next.src = row.dataset.preview;
    if (next.complete) next.onload();
  };

  rows.forEach((row) => {
    row.addEventListener("pointerenter", () => showProjectPreview(row));
    row.addEventListener("focus", () => showProjectPreview(row));
  });

  /* Project dialog */

  const dialog = document.getElementById("project-dialog");
  const dialogImage = document.getElementById("project-image");
  const dialogIndex = document.getElementById("project-index");
  const dialogTitle = document.getElementById("project-title");
  const dialogMeta = document.getElementById("project-meta");
  const dialogDesc = document.getElementById("project-desc");
  const factLocation = document.getElementById("fact-location");
  const factYear = document.getElementById("fact-year");
  const factScope = document.getElementById("fact-scope");
  const dialogClose = dialog?.querySelector(".dialog-close");
  let lastRow = null;

  rows.forEach((row, index) => {
    row.addEventListener("click", () => {
      if (!dialog || !dialogImage) return;
      lastRow = row;
      dialogIndex.textContent = `Project ${String(index + 1).padStart(2, "0")}`;
      dialogTitle.textContent = row.dataset.title || "";
      dialogMeta.textContent = row.dataset.meta || "";
      dialogDesc.textContent = row.dataset.desc || "";
      factLocation.textContent = row.dataset.location || "";
      factYear.textContent = row.dataset.year || "";
      factScope.textContent = row.dataset.scope || "";
      dialogImage.src = row.dataset.preview || "";
      dialogImage.alt = row.dataset.alt || "";
      dialog.showModal();
      dialogClose?.focus();
    });
  });

  dialogClose?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener("close", () => {
    if (lastRow) lastRow.focus();
  });

  /* Ticker control */

  const ticker = document.querySelector(".ticker");
  const tickerToggle = document.querySelector(".ticker-toggle");
  tickerToggle?.addEventListener("click", () => {
    const paused = ticker.classList.toggle("is-paused");
    tickerToggle.setAttribute("aria-pressed", String(paused));
    tickerToggle.setAttribute("aria-label", paused ? "Resume ticker motion" : "Pause ticker motion");
    tickerToggle.textContent = paused ? "Play" : "Pause";
  });

  /* Lisbon clock */

  const clock = document.getElementById("clock");
  const setClock = () => {
    if (!clock) return;
    try {
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Lisbon",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clock.textContent = `Lisbon / ${time}`;
    } catch {
      clock.textContent = "Lisbon / --:--";
    }
  };
  setClock();
  window.setInterval(setClock, 30000);

  /* Reveals: content is visible by default; this only adds motion */

  const revealElements = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 8% 0px", threshold: 0.01 }
    );
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-in"));
  }

  /* Preload project preview images after the first paint */

  window.addEventListener(
    "load",
    () => {
      ["assets/atelier-house.webp", "assets/atelier-chapel.webp", "assets/atelier-gallery.webp"].forEach((src) => {
        const image = new Image();
        image.src = src;
      });
    },
    { once: true }
  );
})();
