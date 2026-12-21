export {};
let disposePage = () => {};
function mountSound() {
  const audio = document.querySelector<HTMLAudioElement>("#moon-audio");
  const toggle = document.querySelector<HTMLButtonElement>("#sound-toggle");
  const effects = document.querySelector<HTMLButtonElement>("#effects-toggle");
  const audioStatus = document.querySelector("#audio-status");
  if (!audio || !toggle || !effects || !audioStatus || audio.dataset.bound)
    return;
  audio.dataset.bound = "true";
  const label = toggle.querySelector(".sound-label")!;
  const es = () => document.documentElement.lang === "es";
  const t = {
    pause: () => (es() ? "Pausar Clair de lune" : "Pause Clair de lune"),
    play: () => (es() ? "Reproducir Clair de lune" : "Play Clair de lune"),
    listen: () => (es() ? "Escuchar Clair de lune" : "Listen to Clair de lune"),
    loadError: () =>
      es()
        ? "No se pudo cargar el audio. Puedes seguir explorando el portafolio."
        : "The audio could not be loaded. You can keep exploring the portfolio.",
    effectsOff: () =>
      es() ? "Desactivar sonidos de interacción" : "Turn off interaction sounds",
    effectsOn: () =>
      es() ? "Activar sonidos de interacción" : "Turn on interaction sounds",
    effectsUnavailable: () =>
      es()
        ? "Los sonidos de interacción no están disponibles en este navegador."
        : "Interaction sounds are not available in this browser.",
  };
  let effectsEnabled = false;
  let context: AudioContext | undefined;
  let starting = false;
  let pausedByVisitor = false;
  audio.volume = 0.28;
  const update = () => {
    const playing = !audio.paused;
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.setAttribute(
      "aria-label",
      playing ? t.pause() : t.play(),
    );
    toggle.classList.toggle("is-playing", playing);
    label.textContent = playing
      ? "Clair de lune · Debussy"
      : t.listen();
  };
  const play = async () => {
    if (starting) return;
    starting = true;
    try {
      await audio.play();
    } catch {
      update();
    } finally {
      starting = false;
    }
  };
  audio.addEventListener("play", update);
  audio.addEventListener("pause", update);
  // The player persists across navigation; relabel it when the language changes.
  document.addEventListener("astro:page-load", () => {
    update();
    effects.setAttribute(
      "aria-label",
      effectsEnabled ? t.effectsOff() : t.effectsOn(),
    );
    effects.title = es() ? "Sonidos de interacción" : "Interaction sounds";
  });
  audio.addEventListener("error", () => {
    audioStatus.textContent =
      t.loadError();
    update();
  });
  toggle.addEventListener("click", () => {
    if (audio.paused) {
      pausedByVisitor = false;
      void play();
    } else {
      pausedByVisitor = true;
      audio.pause();
    }
  });
  // Keep one handler on the persistent player instead of accumulating handlers on document.
  document.addEventListener("click", function unlock(event) {
    if (
      !(event.target instanceof Element) ||
      event.target.closest(".sound-player")
    )
      return;
    if (audio.paused && !pausedByVisitor) void play();
    document.removeEventListener("click", unlock);
  });
  effects.addEventListener("click", async () => {
    effectsEnabled = !effectsEnabled;
    effects.setAttribute("aria-pressed", String(effectsEnabled));
    effects.setAttribute(
      "aria-label",
      effectsEnabled
        ? t.effectsOff()
        : t.effectsOn(),
    );
    if (effectsEnabled) {
      try {
        context ??= new AudioContext();
        await context.resume();
      } catch {
        effectsEnabled = false;
        effects.setAttribute("aria-pressed", "false");
        effects.setAttribute("aria-label", t.effectsOn());
        audioStatus.textContent =
          t.effectsUnavailable();
      }
    }
  });
  document.addEventListener("click", (event) => {
    if (
      !effectsEnabled ||
      !context ||
      context.state !== "running" ||
      !(event.target instanceof Element) ||
      !event.target.closest("a, button, summary")
    )
      return;
    const now = context.currentTime;
    for (const [frequency, offset, volume] of [
      [523.25, 0, 0.014],
      [783.99, 0.085, 0.006],
      [1046.5, 0.18, 0.0025],
    ]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(volume, now + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 1.2);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now + offset);
      oscillator.stop(now + offset + 1.25);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
    }
  });
  void play();
}
function mountPage() {
  disposePage();
  if (!document.querySelector(".nocturne")) return;
  mountSound();
  const abort = new AbortController();
  const { signal } = abort;
  const cleanup: (() => void)[] = [];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const reveal = (element: Element) =>
    element.classList.add("visible", "is-visible");
  if ("IntersectionObserver" in window && !motion.matches) {
    document.body.classList.add("motion-ready");
    const watched = new Map<Element, Element[]>();
    document.querySelectorAll(".reveal, .unveil, .draw").forEach((el) => {
      const frame = el.classList.contains("unveil") ? el.parentElement! : el;
      watched.set(frame, [...(watched.get(frame) ?? []), el]);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            watched.get(entry.target)?.forEach(reveal);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    watched.forEach((_, element) => observer.observe(element));
    cleanup.push(() => observer.disconnect());
  } else document.querySelectorAll(".reveal,.unveil,.draw").forEach(reveal);
  const progress = document.querySelector<HTMLElement>(".reading-line")!;
  let progressFrame = 0;
  const updateProgress = () => {
    progressFrame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener(
    "scroll",
    () => {
      if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    },
    { passive: true, signal },
  );
  updateProgress();
  cleanup.push(() => cancelAnimationFrame(progressFrame));
  // Architecture views and component selection work with native keyboard buttons.
  document
    .querySelectorAll<HTMLElement>("[data-architecture]")
    .forEach((root) => {
      root
        .querySelectorAll<HTMLButtonElement>("[data-diagram-mode]")
        .forEach((button) =>
          button.addEventListener(
            "click",
            () => {
              const flow = button.dataset.diagramMode === "flow";
              root
                .querySelectorAll<HTMLButtonElement>("[data-diagram-mode]")
                .forEach((b) =>
                  b.setAttribute("aria-pressed", String(b === button)),
                );
              root
                .querySelectorAll<SVGTextElement>("[data-architecture-label]")
                .forEach(
                  (label) =>
                    (label.textContent = (
                      flow
                        ? label.dataset.flowLabel
                        : label.dataset.architectureLabel
                    )!),
                );
              root.classList.toggle("flow-view", flow);
            },
            { signal },
          ),
        );
      root
        .querySelectorAll<HTMLButtonElement>("[data-node]")
        .forEach((button) =>
          button.addEventListener(
            "click",
            () => {
              root
                .querySelectorAll<HTMLButtonElement>("[data-node]")
                .forEach((b) =>
                  b.setAttribute("aria-pressed", String(b === button)),
                );
              root
                .querySelectorAll("[data-node-visual]")
                .forEach((node) =>
                  node.setAttribute(
                    "data-active",
                    String(
                      node.getAttribute("data-node-visual") ===
                        button.dataset.node,
                    ),
                  ),
                );
              root.querySelector(".diagram-detail")!.textContent =
                button.dataset.description!;
            },
            { signal },
          ),
        );
    });
  if (!motion.matches) cleanup.push(mountAtmosphere(signal));
  motion.addEventListener("change", mountPage, { signal });
  disposePage = () => {
    abort.abort();
    cleanup.forEach((fn) => fn());
    document.body.classList.remove("motion-ready");
  };
}
function mountAtmosphere(signal: AbortSignal) {
  const canvas = document.querySelector<HTMLCanvasElement>(".water-surface")!;
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  let width = innerWidth,
    height = innerHeight;
  const size = () => {
    width = innerWidth;
    height = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();
  addEventListener("resize", size, { passive: true, signal });
  type Wave = { x: number; y: number; born: number };
  const waves: Wave[] = [];
  const wind: Wave[] = [];
  const depths = Array.from(
    document.querySelectorAll<HTMLElement>("[data-depth]"),
  );
  let frame = 0,
    currentScroll = scrollY,
    mouseX = width * 0.7,
    mouseY = height * 0.25,
    lastWind = 0;
  const draw = (now: number) => {
    frame = 0;
    context.clearRect(0, 0, width, height);
    currentScroll += (scrollY - currentScroll) * 0.055;
    depths.forEach((el) =>
      el.style.setProperty(
        "--depth-y",
        `${-Math.min(currentScroll * Number(el.dataset.depth), 150)}px`,
      ),
    );
    for (let i = waves.length - 1; i >= 0; i--) {
      const wave = waves[i],
        age = (now - wave.born) / 2300;
      if (age >= 1) {
        waves.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - age, 3),
        radius = 9 + ease * 175;
      context.save();
      context.translate(wave.x, wave.y);
      for (let ring = 0; ring < 4; ring++) {
        const r = radius - ring * 13;
        if (r <= 0) continue;
        context.beginPath();
        context.ellipse(0, ring * 2, r, r * 0.46, 0, 0, Math.PI * 2);
        context.strokeStyle = `rgba(190,211,235,${Math.pow(1 - age, 2) * (0.25 - ring * 0.04)})`;
        context.lineWidth = 0.65;
        context.stroke();
      }
      const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius);
      glow.addColorStop(0, `rgba(171,205,238,${(1 - age) * 0.05})`);
      glow.addColorStop(1, "rgba(171,205,238,0)");
      context.fillStyle = glow;
      context.fillRect(-radius, -radius, radius * 2, radius * 2);
      context.restore();
    }
    for (let i = wind.length - 1; i >= 0; i--) {
      const point = wind[i],
        age = (now - point.born) / 1100;
      if (age >= 1) {
        wind.splice(i, 1);
        continue;
      }
      context.beginPath();
      context.arc(
        point.x - age * 16,
        point.y - Math.sin(age * Math.PI) * 7,
        0.65 * (1 - age),
        0,
        Math.PI * 2,
      );
      context.fillStyle = `rgba(198,218,238,${(1 - age) * 0.23})`;
      context.fill();
    }
    document.body.style.setProperty("--light-x", `${mouseX}px`);
    document.body.style.setProperty("--light-y", `${mouseY}px`);
    if (waves.length || wind.length || Math.abs(scrollY - currentScroll) > 0.3)
      frame = requestAnimationFrame(draw);
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button !== 0) return;
      if (waves.length >= 7) waves.shift();
      waves.push({
        x: event.clientX,
        y: event.clientY,
        born: performance.now(),
      });
      request();
    },
    { passive: true, signal },
  );
  if (matchMedia("(hover:hover) and (pointer:fine)").matches)
    document.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;
        mouseX = event.clientX;
        mouseY = event.clientY;
        const now = performance.now();
        if (now - lastWind > 24) {
          wind.push({ x: mouseX, y: mouseY, born: now });
          lastWind = now;
          if (wind.length > 46) wind.shift();
        }
        request();
      },
      { passive: true, signal },
    );
  addEventListener("scroll", request, { passive: true, signal });
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        waves.length = 0;
        wind.length = 0;
        context.clearRect(0, 0, width, height);
      } else request();
    },
    { signal },
  );
  request();
  return () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
    depths.forEach((el) => el.style.removeProperty("--depth-y"));
  };
}
document.addEventListener("astro:page-load", mountPage);
document.addEventListener("astro:before-swap", () => disposePage());
