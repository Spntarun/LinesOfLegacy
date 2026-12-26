/* ============================================================================
   Lines of Legacy — Interactive Studio Experience
   ============================================================================ */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Signature scroll-drawn blood-red ink timeline
  // --------------------------------------------------------------------------
  const timelineLine = document.getElementById("ink-timeline-line");
  const timelineNib = document.getElementById("ink-timeline-nib");

  function updateInkLine() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0.06, scrollTop / docHeight)) : 0.06;
    if (timelineLine) {
      timelineLine.style.transform = "scaleY(" + progress + ")";
    }
    if (timelineNib) {
      timelineNib.style.top = (progress * 100) + "%";
    }
  }
  window.addEventListener("scroll", updateInkLine, { passive: true });
  window.addEventListener("resize", updateInkLine, { passive: true });
  updateInkLine();

  // --------------------------------------------------------------------------
  // 2. Animated SVG Backdrop Controller (lines-of-legacy-backdrop.svg)
  //    Keeps native SVG @keyframes playing continuously & loops intro cleanly
  // --------------------------------------------------------------------------
  const backdropFrame = document.getElementById("backdrop-frame");
  const BACKDROP_LOOP_MS = 15000; // Full intro runs ~5.7s, then rays/shine/glow breathe before next replay
  let backdropLoopTimer = null;
  let isReplaying = false;

  function remountBackdropSvg() {
    if (!backdropFrame || isReplaying) return;
    isReplaying = true;
    backdropFrame.classList.add("is-replaying");

    window.setTimeout(() => {
      const oldObj = document.getElementById("backdrop-svg-object");
      const freshObj = document.createElement("object");
      freshObj.id = "backdrop-svg-object";
      freshObj.className = "svg-backdrop-object";
      freshObj.type = "image/svg+xml";
      freshObj.data = "./lines-of-legacy-backdrop.svg";
      freshObj.tabIndex = -1;
      freshObj.setAttribute("aria-hidden", "true");

      const fallbackImg = document.createElement("img");
      fallbackImg.src = "./lines-of-legacy-backdrop.svg";
      fallbackImg.alt = "";
      fallbackImg.className = "svg-backdrop-object";
      freshObj.appendChild(fallbackImg);

      if (oldObj && oldObj.parentNode) {
        oldObj.parentNode.replaceChild(freshObj, oldObj);
      } else {
        backdropFrame.innerHTML = "";
        backdropFrame.appendChild(freshObj);
      }

      // Allow fresh SVG to parse before smoothly fading back in
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          backdropFrame.classList.remove("is-replaying");
          isReplaying = false;
        }, 80);
      });
    }, 650);
  }

  function stopBackdropLoop() {
    if (backdropLoopTimer) {
      window.clearInterval(backdropLoopTimer);
      backdropLoopTimer = null;
    }
  }

  function startBackdropLoop() {
    stopBackdropLoop();
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    backdropLoopTimer = window.setInterval(() => {
      if (!document.hidden) {
        remountBackdropSvg();
      }
    }, BACKDROP_LOOP_MS);
  }

  window.replayBackdrop = function () {
    remountBackdropSvg();
    startBackdropLoop();
  };

  startBackdropLoop();

  // --------------------------------------------------------------------------
  // 4. Scroll Reveal Animations
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !document.documentElement.classList.contains("reduce-motion")) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // --------------------------------------------------------------------------
  // 5. Chapter 01 — "What are you carrying?" Interactive Cards
  // --------------------------------------------------------------------------
  const storyMatches = {
    lost: "Fine-line handwriting & heirloom stitch work — 14 studio pieces ready to view.",
    chapter: "Minimalist compasses, clean dates & horizon lines — 11 studio pieces ready to view.",
    roots: "Native botanicals, olive branches & heritage script — 16 studio pieces ready to view.",
    selflove: "Gentle reminders, breath lines & organic curves — 9 studio pieces ready to view.",
    art: "Bold micro-blackwork & expressive line studies — 18 studio pieces ready to view."
  };

  let activeStoryGalleryTarget = "script";

  document.querySelectorAll(".carrying-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".carrying-card").forEach((c) => {
        c.setAttribute("aria-pressed", "false");
        c.classList.remove("surface-card-active");
        c.classList.add("surface-card");
        const icon = c.querySelector(".material-symbols-outlined");
        if (icon) {
          icon.textContent = "arrow_forward";
          icon.classList.remove("text-acid-lime");
          icon.classList.add("text-on-surface-variant");
        }
      });
      card.setAttribute("aria-pressed", "true");
      card.classList.remove("surface-card");
      card.classList.add("surface-card-active");
      const activeIcon = card.querySelector(".material-symbols-outlined");
      if (activeIcon) {
        activeIcon.textContent = "check_circle";
        activeIcon.classList.remove("text-on-surface-variant");
        activeIcon.classList.add("text-acid-lime");
      }

      const key = card.getAttribute("data-story-filter");
      activeStoryGalleryTarget = card.getAttribute("data-gallery-target") || "all";
      const matchEl = document.getElementById("carrying-match-text");
      if (matchEl && storyMatches[key]) matchEl.textContent = storyMatches[key];
    });
  });

  const seePiecesBtn = document.getElementById("see-matching-pieces-btn");
  if (seePiecesBtn) {
    seePiecesBtn.addEventListener("click", () => {
      window.setGalleryStyle(activeStoryGalleryTarget);
      const gallerySection = document.getElementById("gallery");
      if (gallerySection) gallerySection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Chapter 04 — Studio Gallery Filtering + Lightbox
  // --------------------------------------------------------------------------
  let activeStyle = "all";
  let activeHeal = "all";

  function applyGalleryFilters() {
    let visibleCount = 0;
    document.querySelectorAll(".gallery-item").forEach((item) => {
      const s = item.getAttribute("data-item-style");
      const h = item.getAttribute("data-item-state");
      const matchStyle = activeStyle === "all" || s === activeStyle;
      const matchHeal = activeHeal === "all" || h === activeHeal;
      const show = matchStyle && matchHeal;
      item.hidden = !show;
      if (show) visibleCount += 1;
    });
    const emptyMsg = document.getElementById("gallery-empty");
    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
  }

  window.setGalleryStyle = function (style) {
    activeStyle = style;
    document.querySelectorAll(".gallery-chip").forEach((chip) => {
      const isCurrent = chip.getAttribute("data-style") === style;
      chip.className = isCurrent
        ? "gallery-chip inline-flex items-center min-h-10 px-gutter-md rounded-full border border-acid-lime bg-acid-lime text-ink-black font-body text-label-sm font-semibold transition-colors"
        : "gallery-chip inline-flex items-center min-h-10 px-gutter-md rounded-full border border-outline-variant bg-surface-container-low/80 text-warm-paper font-body text-label-sm transition-colors hover:border-warm-paper";
    });
    applyGalleryFilters();
  };

  window.setHealState = function (state) {
    activeHeal = activeHeal === state ? "all" : state;
    const freshBtn = document.getElementById("toggle-fresh");
    const healedBtn = document.getElementById("toggle-healed");
    if (freshBtn) {
      freshBtn.setAttribute("aria-pressed", String(activeHeal === "fresh"));
      freshBtn.className = activeHeal === "fresh"
        ? "px-gutter-md py-gutter-xs rounded-full bg-acid-lime text-ink-black font-body text-label-sm font-semibold transition-colors duration-tap-feedback"
        : "px-gutter-md py-gutter-xs rounded-full text-warm-paper font-body text-label-sm transition-colors duration-tap-feedback";
    }
    if (healedBtn) {
      healedBtn.setAttribute("aria-pressed", String(activeHeal === "healed"));
      healedBtn.className = activeHeal === "healed"
        ? "px-gutter-md py-gutter-xs rounded-full bg-acid-lime text-ink-black font-body text-label-sm font-semibold transition-colors duration-tap-feedback"
        : "px-gutter-md py-gutter-xs rounded-full text-warm-paper font-body text-label-sm transition-colors duration-tap-feedback";
    }
    applyGalleryFilters();
  };

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  window.openLightbox = function (btn) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = btn.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = btn.getAttribute("data-caption") || img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  window.closeLightbox = function () {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.closeLightbox();
    }
  });

  // --------------------------------------------------------------------------
  // 7. Chapter 05 — Interactive Pain Body Map
  // --------------------------------------------------------------------------
  const painData = {
    forearm: {
      score: "3 / 10 — Mild",
      note: "Outer & inner forearm feel like a warm cat scratch. Best spot for first-timers.",
      cx: 33, cy: 84, color: "#C8FF3D"
    },
    shoulder: {
      score: "4 / 10 — Easy",
      note: "Cushioned muscle makes it very manageable, with mild vibration near the collarbone.",
      cx: 46, cy: 54, color: "#F2EDE4"
    },
    ribs: {
      score: "7 / 10 — Spicy",
      note: "Thin skin over bone—we take extra breathing breaks and keep sessions gentle.",
      cx: 72, cy: 88, color: "#D7261E"
    },
    ankle: {
      score: "5 / 10 — Moderate",
      note: "Quick sessions here are very doable; mostly a sharp buzz near the ankle bone.",
      cx: 80, cy: 192, color: "#F2EDE4"
    }
  };

  window.selectPainZone = function (zone) {
    const info = painData[zone];
    if (!info) return;
    const scoreEl = document.getElementById("pain-score");
    const noteEl = document.getElementById("pain-note");
    const pulseEl = document.getElementById("pain-pulse-ring");
    if (scoreEl) scoreEl.textContent = info.score;
    if (noteEl) noteEl.textContent = info.note;
    if (pulseEl) {
      pulseEl.setAttribute("cx", String(info.cx));
      pulseEl.setAttribute("cy", String(info.cy));
      pulseEl.setAttribute("stroke", info.color);
    }

    document.querySelectorAll(".pain-btn").forEach((btn) => {
      const match = btn.textContent.trim().toLowerCase() === zone;
      btn.className = match
        ? "pain-btn px-gutter-sm py-gutter-xs rounded-full border border-acid-lime bg-acid-lime text-ink-black font-body text-label-sm font-semibold"
        : "pain-btn px-gutter-sm py-gutter-xs rounded-full border border-outline-variant bg-ink-black/60 text-warm-paper font-body text-label-sm";
    });
  };

  // --------------------------------------------------------------------------
  // 8. Chapter 07 — 4-Step Booking Consultation Flow
  // --------------------------------------------------------------------------
  let currentStep = 1;
  const bookingState = {
    idea: "Someone I lost",
    size: "Tiny (up to 4cm)",
    slot: "Today • 2:00 PM"
  };

  const stepLabels = [
    "Step 1 of 4 — Idea or feeling",
    "Step 2 of 4 — Placement & size",
    "Step 3 of 4 — Reference upload",
    "Step 4 of 4 — Artist & time slot"
  ];

  function renderBookingStep() {
    for (let i = 1; i <= 4; i++) {
      const stepEl = document.getElementById("step-" + i);
      if (stepEl) stepEl.hidden = i !== currentStep;
    }
    const labelEl = document.getElementById("booking-step-label");
    const pctEl = document.getElementById("booking-step-pct");
    const barEl = document.getElementById("booking-progress-bar");
    const prevBtn = document.getElementById("prev-step-btn");
    const nextBtn = document.getElementById("next-step-btn");
    const submitBtn = document.getElementById("submit-booking-btn");

    if (labelEl) labelEl.textContent = stepLabels[currentStep - 1];
    if (pctEl) pctEl.textContent = (currentStep * 25) + "%";
    if (barEl) barEl.style.transform = "scaleX(" + (currentStep * 0.25) + ")";
    if (prevBtn) prevBtn.hidden = currentStep === 1;
    if (nextBtn) nextBtn.hidden = currentStep === 4;
    if (submitBtn) submitBtn.hidden = currentStep !== 4;
  }

  window.changeBookingStep = function (delta) {
    currentStep = Math.min(4, Math.max(1, currentStep + delta));
    renderBookingStep();
  };

  window.pickIdea = function (btn, idea) {
    bookingState.idea = idea || btn.textContent.trim();
    document.querySelectorAll(".idea-chip").forEach((c) => {
      c.className = "idea-chip min-h-10 px-gutter-md rounded-full border border-outline-variant bg-ink-black/60 text-warm-paper font-body text-label-sm";
    });
    btn.className = "idea-chip min-h-10 px-gutter-md rounded-full border border-warm-paper bg-warm-paper text-ink-black font-body text-label-sm";
  };

  window.pickSize = function (btn, size) {
    bookingState.size = size || btn.textContent.trim();
    document.querySelectorAll(".size-btn").forEach((b) => {
      b.className = "size-btn min-h-[44px] rounded-sm border border-outline-variant bg-ink-black/60 text-warm-paper font-body text-label-sm";
    });
    btn.className = "size-btn min-h-[44px] rounded-sm border border-warm-paper bg-warm-paper text-ink-black font-body text-label-sm";
  };

  window.pickSlot = function (btn, slot) {
    bookingState.slot = slot || btn.textContent.trim();
    document.querySelectorAll(".slot-btn").forEach((b) => {
      b.className = "slot-btn min-h-[44px] rounded-sm border border-outline-variant bg-ink-black/60 text-warm-paper font-body text-label-sm";
    });
    btn.className = "slot-btn min-h-[44px] rounded-sm border border-warm-paper bg-warm-paper text-ink-black font-body text-label-sm";
  };

  window.handleRefUpload = function (input) {
    const list = document.getElementById("ref-chip-list");
    if (!input.files || !list) return;
    Array.from(input.files).forEach((file) => {
      const chip = document.createElement("span");
      chip.className = "inline-flex items-center gap-gutter-xs min-h-[36px] pl-gutter-md pr-gutter-sm py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-warm-paper font-body text-label-sm";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = file.name;

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.setAttribute("aria-label", "Remove reference");
      rmBtn.className = "inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-warm-paper hover:text-ink-black";
      rmBtn.innerHTML = '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>';
      rmBtn.addEventListener("click", () => chip.remove());

      chip.appendChild(nameSpan);
      chip.appendChild(rmBtn);
      list.appendChild(chip);
    });
  };

  window.bookWithArtist = function (name) {
    const select = document.getElementById("booking-artist");
    if (select) select.value = name;
    currentStep = 4;
    renderBookingStep();
    const bookingEl = document.getElementById("booking");
    if (bookingEl) bookingEl.scrollIntoView({ behavior: "smooth" });
  };

  window.selectSoftConsult = function () {
    const note = document.getElementById("booking-note");
    if (note && !note.value) {
      note.value = "I'm not sure yet — I'd love to chat with an artist first.";
    }
  };

  window.handleBookingSubmit = function (e) {
    e.preventDefault();
    const placementEl = document.getElementById("booking-placement");
    const artistEl = document.getElementById("booking-artist");
    const noteEl = document.getElementById("booking-note");
    const contactEl = document.getElementById("booking-contact");

    const placement = placementEl ? placementEl.value : "Inner forearm";
    const artist = artistEl ? artistEl.value : "Any available artist";
    const note = noteEl && noteEl.value.trim() ? noteEl.value.trim() : "—";
    const contact = contactEl ? contactEl.value.trim() : "";

    const summaryEl = document.getElementById("booking-summary-text");
    if (summaryEl) {
      summaryEl.textContent =
        "Saved for " + (contact || "you") + " (" + bookingState.idea + " • " + placement +
        " • " + bookingState.size + " • " + artist + " • " + bookingState.slot +
        "). Your artist will reach out within 24 hours to confirm your consultation.";
    }

    const waLink = document.getElementById("booking-whatsapp-link");
    if (waLink) {
      const msg = [
        "Hi Lines of Legacy! I'd like to book a consultation.",
        "Name/Phone: " + contact,
        "Story: " + bookingState.idea,
        "Placement: " + placement,
        "Size: " + bookingState.size,
        "Artist: " + artist,
        "Preferred slot: " + bookingState.slot,
        "Note: " + note
      ].join("\n");
      waLink.href = "https://wa.me/917676842436?text=" + encodeURIComponent(msg);
    }

    const formEl = document.getElementById("booking-form");
    const confEl = document.getElementById("booking-confirmed");
    if (formEl) formEl.hidden = true;
    if (confEl) confEl.hidden = false;
  };

  window.resetBookingForm = function () {
    const formEl = document.getElementById("booking-form");
    const confEl = document.getElementById("booking-confirmed");
    if (formEl) formEl.hidden = false;
    if (confEl) confEl.hidden = true;
    currentStep = 1;
    renderBookingStep();
  };

  renderBookingStep();
})();
