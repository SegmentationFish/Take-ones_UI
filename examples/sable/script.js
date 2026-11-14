(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || "");
  const keyLabel = isMac ? "⌘K" : "Ctrl K";

  const paletteKey = document.getElementById("palette-key");
  const captionKey = document.getElementById("caption-key");
  if (paletteKey) paletteKey.textContent = keyLabel;
  if (captionKey) captionKey.textContent = keyLabel;

  /* Nav scroll state */

  const nav = document.querySelector(".site-nav");
  const onScroll = () => nav?.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* App appearance */

  const app = document.getElementById("app");
  const themeToggle = document.getElementById("theme-toggle");

  const setAppearance = (dark) => {
    if (!app) return;
    app.classList.toggle("is-dark", dark);
    themeToggle?.setAttribute("aria-pressed", String(dark));
    themeToggle?.setAttribute("aria-label", dark ? "Switch to light appearance" : "Switch to dark appearance");
  };

  themeToggle?.addEventListener("click", () => {
    setAppearance(!app.classList.contains("is-dark"));
  });

  /* Editor tabs */

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  const appPath = document.getElementById("app-path");
  const statusFile = document.getElementById("status-file");
  const fileItems = [...document.querySelectorAll(".file-item")];

  const activateTab = (key, focus = false) => {
    tabs.forEach((tab, index) => {
      const active = tab.id === `tab-${key}`;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (panels[index]) panels[index].hidden = !active;
      if (active && focus) tab.focus();
    });
    if (!tabs.some((tab) => tab.id === `tab-${key}`)) return;
    const file = `${key}.rs`;
    if (appPath) appPath.textContent = `sable / src / ${file}`;
    if (statusFile) statusFile.textContent = file;
    fileItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.file === key);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      activateTab(tab.id.replace("tab-", ""));
    });
    tab.addEventListener("keydown", (event) => {
      const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      activateTab(tabs[next].id.replace("tab-", ""), true);
    });
  });

  fileItems.forEach((item) => {
    item.addEventListener("click", () => activateTab(item.dataset.file));
  });

  /* Command palette */

  const palette = document.getElementById("palette");
  const paletteTrigger = document.getElementById("palette-trigger");
  const paletteInput = document.getElementById("palette-input");
  const paletteClose = document.getElementById("palette-close");
  const paletteList = document.getElementById("palette-list");
  const paletteEmpty = document.getElementById("palette-empty");
  const commands = [...paletteList.querySelectorAll('[role="option"]')];
  let visibleCommands = [...commands];
  let activeIndex = 0;
  let lastTrigger = null;

  const setActive = (index) => {
    if (!visibleCommands.length) {
      paletteInput?.removeAttribute("aria-activedescendant");
      return;
    }
    activeIndex = (index + visibleCommands.length) % visibleCommands.length;
    visibleCommands.forEach((command, i) => {
      const active = i === activeIndex;
      command.classList.toggle("is-active", active);
      command.setAttribute("aria-selected", String(active));
    });
    paletteInput?.setAttribute("aria-activedescendant", visibleCommands[activeIndex].id);
    visibleCommands[activeIndex].scrollIntoView({ block: "nearest" });
  };

  const filterCommands = () => {
    const query = (paletteInput?.value || "").trim().toLowerCase();
    visibleCommands = commands.filter((command) => {
      const match = command.textContent.toLowerCase().includes(query);
      command.hidden = !match;
      return match;
    });
    paletteEmpty.hidden = visibleCommands.length > 0;
    setActive(0);
  };

  const closePalette = () => {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    lastTrigger?.focus();
  };

  const executeCommand = (command) => {
    const action = command.dataset.command;
    if (action === "appearance") {
      setAppearance(!app.classList.contains("is-dark"));
    } else {
      activateTab(action);
    }
    closePalette();
  };

  const openPalette = (trigger) => {
    if (!palette || !paletteInput) return;
    lastTrigger = trigger || document.activeElement;
    palette.hidden = false;
    paletteInput.value = "";
    filterCommands();
    paletteInput.focus();
  };

  paletteTrigger?.addEventListener("click", () => openPalette(paletteTrigger));
  paletteClose?.addEventListener("click", closePalette);
  paletteInput?.addEventListener("input", filterCommands);

  paletteInput?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(activeIndex + 1);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(activeIndex - 1);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const current = visibleCommands[activeIndex];
      if (current) executeCommand(current);
    }
  });

  palette?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const next = document.activeElement === paletteClose ? paletteInput : paletteClose;
      next?.focus();
    }
  });

  palette?.addEventListener("click", (event) => {
    if (event.target === palette) closePalette();
  });

  commands.forEach((command) => {
    command.addEventListener("click", () => executeCommand(command));
    command.addEventListener("mouseenter", () => {
      const index = visibleCommands.indexOf(command);
      if (index >= 0) setActive(index);
    });
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette?.hidden) openPalette(paletteTrigger);
      else closePalette();
    }
    if (event.key === "Escape" && palette && !palette.hidden) {
      closePalette();
    }
    if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setAppearance(!app.classList.contains("is-dark"));
    }
  });

  /* Download demo toast */

  const toast = document.getElementById("toast");
  let toastTimer = 0;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => {
        toast.textContent = "";
      }, 300);
    }, 3200);
  };

  document.querySelectorAll("[data-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`Sable for ${button.dataset.demo} is fictional. This is a demo.`);
    });
  });

  /* Reveals for lower sections */

  const revealTargets = [...document.querySelectorAll(".speed-copy, .quick-panel, .privacy-grid, .shortcuts-grid, .download-inner")];

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    revealTargets.forEach((target) => target.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 10% 0px", threshold: 0.01 }
    );
    revealTargets.forEach((target) => observer.observe(target));
  }
})();
