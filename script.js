/* 
  SCRIPT.JS — This file defines all behavior and interactivity.
  The logic follows calm technology principles: 
  lightweight, immediate feedback with minimal cognitive demand.
*/

(function () {

  /* 
    Data structure: Each palette defines a name, gradient colors, 
    a circle color, and related mindfulness quotes. 
    This modular design simplifies maintenance and future expansion.
  */
  const paletteItems = [
    {
      name: "Ocean Calm",
      colors: ["#00E0FF", "#3ABEFF"],
      circleColor: "#00D4FF",
      quotes: [
        "Breathe in calm, breathe out tension.",
        "Let your thoughts float by like clouds."
      ]
    },
    {
      name: "Tropical Mint",
      colors: ["#00F7A0", "#00E0FF"],
      circleColor: "#00E7BE",
      quotes: [
        "This moment is enough.",
        "Notice the small kindnesses today."
      ]
    },
    {
      name: "Lavender Evening",
      colors: ["#B39DFF", "#FFB6E6"],
      circleColor: "#CBA1FF",
      quotes: [
        "Softness is a form of strength.",
        "Allow yourself a calm breath."
      ]
    },
    {
      name: "Sunset Glow",
      colors: ["#FF6B6B", "#FFB86B"],
      circleColor: "#FF8F6B",
      quotes: [
        "Let the day close gently.",
        "Remember: you did enough today."
      ]
    },
    {
      name: "Forest Hush",
      colors: ["#7AE582", "#4BD68A"],
      circleColor: "#6FE0A0",
      quotes: [
        "Ground yourself in a steady breath.",
        "Stillness reconnects you to what matters."
      ]
    },
    {
      name: "Monochrome Calm",
      colors: ["#F5F7FA", "#E9EDF2"],
      circleColor: "#E8EEF6",
      quotes: [
        "Quiet is not empty; it is full of possibility.",
        "Pause. Notice. Return."
      ]
    }
  ];

  /* 
    Cached DOM references for performance.
    This aligns with efficient coding practice and supports real-time interaction.
  */
  const circlesEl = document.getElementById("circles");
  const quoteEl = document.getElementById("quote");
  const body = document.body;

  // Helper: returns a random element from an array (used for quote variation).
  function rand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* 
    Create circle buttons dynamically for each palette. 
    Each button triggers color and quote updates. 
    The use of programmatic generation reduces code repetition and allows scalability.
  */
  paletteItems.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.className = "circle-btn";
    btn.style.background = `linear-gradient(180deg, ${p.circleColor}, rgba(0,0,0,0.06))`;
    btn.setAttribute("aria-label", `${p.name} color`);
    btn.setAttribute("title", p.name);
    btn.dataset.index = idx;
    btn.type = "button";
    btn.addEventListener("click", () => applyPalette(idx));
    circlesEl.appendChild(btn);
  });

  /* 
    This function handles all user interactions. 
    It changes the background color gradient and displays a random quote.
    The gentle fade transitions support relaxation and slow interaction.
  */
  let isAnimating = false;
  function applyPalette(index) {
    if (!paletteItems[index] || isAnimating) return;
    isAnimating = true;

    const palette = paletteItems[index];
    const gradient = `linear-gradient(135deg, ${palette.colors[0]} 0%, ${palette.colors[1]} 100%)`;

    body.style.transition = "background 900ms ease";
    body.style.background = gradient;

    const newQuote = rand(palette.quotes);

    fadeOut(quoteEl, 150)
      .then(() => {
        quoteEl.textContent = newQuote;
        return fadeIn(quoteEl, 300);
      })
      .finally(() => {
        // Lock prevents multiple overlapping transitions.
        setTimeout(() => (isAnimating = false), 900);
      });
  }

  // Helper functions for fading text in and out — softens feedback.
  function fadeOut(el, duration) {
    return new Promise((resolve) => {
      el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      setTimeout(resolve, duration + 20);
    });
  }

  function fadeIn(el, duration) {
    return new Promise((resolve) => {
      el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      setTimeout(resolve, duration + 20);
    });
  }

  /* 
    Keyboard accessibility:
    Allows navigation using arrow keys, Home, and End keys.
    This inclusion supports users with different input preferences or limitations.
  */
  circlesEl.addEventListener("keydown", (e) => {
    const focused = document.activeElement;
    if (!focused.classList.contains("circle-btn")) return;
    const idx = parseInt(focused.dataset.index, 10);
    const total = paletteItems.length;
    let next;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;

    if (next !== undefined) {
      circlesEl.querySelector(`[data-index="${next}"]`).focus();
      e.preventDefault();
    }
  });

  // Ensures all buttons are reachable via keyboard navigation.
  Array.from(circlesEl.children).forEach((b) => (b.tabIndex = 0));

  /* 
    A gentle pulse animation on first load subtly hints at interactivity 
    without demanding user attention — reflecting calm technology’s ethos of unobtrusive engagement.
  */
  window.addEventListener("load", () => {
    const firstBtn = circlesEl.querySelector('[data-index="0"]');
    if (firstBtn) {
      firstBtn.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
        { duration: 700, easing: "ease-in-out" }
      );
    }
  });
})();
