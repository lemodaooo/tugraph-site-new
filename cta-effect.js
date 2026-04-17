(function () {
  function setupSparkles(canvas) {
    if (!canvas || canvas.dataset.sparklesReady === "true") return;
    canvas.dataset.sparklesReady = "true";

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = [];
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let lastTime = 0;

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.2,
        alpha: 0.22 + Math.random() * 0.5,
        twinkleSpeed: 0.008 + Math.random() * 0.02,
        twinkleOffset: Math.random() * Math.PI * 2,
        speedX: (Math.random() - 0.5) * 0.16,
        speedY: -0.12 - Math.random() * 0.22,
      };
    }

    function resetParticles() {
      particles.length = 0;
      const count = Math.max(260, Math.round(width * 0.5));
      for (let index = 0; index < count; index += 1) {
        particles.push(createParticle());
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      resetParticles();
    }

    function drawGlow() {
      const gradient = context.createRadialGradient(
        width / 2,
        height * 0.1,
        0,
        width / 2,
        height * 0.1,
        width * 0.45,
      );

      gradient.addColorStop(0, "rgba(99, 102, 241, 0.34)");
      gradient.addColorStop(0.45, "rgba(14, 165, 233, 0.18)");
      gradient.addColorStop(1, "rgba(14, 165, 233, 0)");

      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    }

    function step(timestamp) {
      const delta = Math.min((timestamp - lastTime) / 16.67 || 1, 2);
      lastTime = timestamp;

      context.clearRect(0, 0, width, height);
      drawGlow();

      for (const particle of particles) {
        particle.x += particle.speedX * delta;
        particle.y += particle.speedY * delta;

        if (particle.y < -8 || particle.x < -8 || particle.x > width + 8) {
          Object.assign(particle, createParticle(), {
            x: Math.random() * width,
            y: height + Math.random() * 24,
          });
        }

        const shimmer = 0.55 + 0.45 * Math.sin(timestamp * particle.twinkleSpeed + particle.twinkleOffset);
        const opacity = particle.alpha * shimmer;

        context.beginPath();
        context.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      if (!reduceMotion) {
        animationFrame = window.requestAnimationFrame(step);
      }
    }

    resize();

    if (!reduceMotion) {
      animationFrame = window.requestAnimationFrame(step);
    } else {
      drawGlow();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    window.addEventListener("beforeunload", function cleanup() {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("beforeunload", cleanup);
    });
  }

  function initExistingEffects() {
    const canvases = document.querySelectorAll(".cta-effect__canvas");
    for (const canvas of canvases) {
      const effect = canvas.closest(".cta-effect");
      const section = effect?.closest("section");
      if (effect && section && /CHOOSE EDITION/.test(section.textContent || "")) {
        const shell = effect.querySelector(".cta-effect__sparkle-shell");
        effect.style.marginTop = "0px";
        effect.style.minHeight = "360px";
        if (shell) {
          shell.style.top = "5px";
        }
      }
      setupSparkles(canvas);
    }
  }

  function boot() {
    initExistingEffects();
    const observer = new MutationObserver(() => {
      initExistingEffects();
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
