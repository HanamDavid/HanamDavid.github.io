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
      !event.target.closest("a, button, summary") ||
      event.target.closest("[data-note]")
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
  mountRail(motion.matches, signal);
  mountThemeToggle(motion.matches, signal);
  cleanup.push(mountHall(motion.matches, signal));
  mountNotes(signal);
  mountGild(motion.matches, signal);
  cleanup.push(mountEssay(motion.matches, signal));
  if (!motion.matches && matchMedia("(hover:hover) and (pointer:fine)").matches)
    document
      .querySelectorAll<HTMLElement>("[data-lean]")
      .forEach((card) => mountTilt(card, signal));
  if (!motion.matches) cleanup.push(mountAtmosphere(signal));
  motion.addEventListener("change", mountPage, { signal });
  disposePage = () => {
    abort.abort();
    cleanup.forEach((fn) => fn());
    document.body.classList.remove("motion-ready");
  };
}
// The rail is re-rendered on every navigation; remembering where the indicator
// was lets it glide from the previous section to the new one.
let railFrom: { x: number; y: number; w: number; h: number } | null = null;
function mountRail(still: boolean, signal: AbortSignal) {
  const rail = document.querySelector<HTMLElement>("[data-rail]");
  const indicator = rail?.querySelector<HTMLElement>(".rail-indicator");
  if (!rail || !indicator) return;
  rail.classList.add("rail-ready");
  const current = rail.querySelector<HTMLElement>('.rail-nav [aria-current="page"]');
  if (!current) {
    rail.classList.add("rail-idle");
    railFrom = null;
    return;
  }
  const measure = () => ({
    x: current.offsetLeft,
    y: current.offsetTop,
    w: current.offsetWidth,
    h: current.offsetHeight,
  });
  const place = (box: { x: number; y: number; w: number; h: number }) => {
    indicator.style.setProperty("--x", `${box.x}px`);
    indicator.style.setProperty("--y", `${box.y}px`);
    indicator.style.setProperty("--w", `${box.w}px`);
    indicator.style.setProperty("--h", `${box.h}px`);
  };
  const target = measure();
  if (railFrom && !still) {
    place(railFrom);
    void indicator.offsetWidth; // commit the starting point before gliding
    rail.classList.add("rail-glide");
  }
  place(target);
  railFrom = target;
  addEventListener(
    "resize",
    () => {
      rail.classList.remove("rail-glide");
      place((railFrom = measure()));
    },
    { passive: true, signal },
  );
}
// Light and dark: the visitor's choice is remembered; the new palette opens
// as a slow circle from the button that asked for it.
function mountThemeToggle(still: boolean, signal: AbortSignal) {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;
  const sync = () => {
    const light = root.dataset.theme === "light";
    button.setAttribute("aria-pressed", String(light));
    button.setAttribute(
      "aria-label",
      (light ? button.dataset.labelDark : button.dataset.labelLight) ?? "",
    );
  };
  sync();
  button.addEventListener(
    "click",
    () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", next);
      } catch {}
      const commit = () => {
        root.dataset.theme = next;
        root.style.colorScheme = next;
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute("content", next === "light" ? "#f3eee3" : "#0b111c");
        sync();
      };
      if (still || !document.startViewTransition) return commit();
      const box = button.getBoundingClientRect();
      const x = box.left + box.width / 2,
        y = box.top + box.height / 2;
      root.style.setProperty("--theme-x", `${x}px`);
      root.style.setProperty("--theme-y", `${y}px`);
      root.style.setProperty(
        "--theme-r",
        `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`,
      );
      root.classList.add("theme-shift");
      document
        .startViewTransition(commit)
        .finished.finally(() => root.classList.remove("theme-shift"));
    },
    { signal },
  );
}
// Notes in D-flat major. A soft felt-piano voice: the fundamental, two quiet
// partials, a warm low-pass and a long decay. One shared context, created on
// the first click (browsers only allow audio after a gesture).
let chimeContext: AudioContext | null = null;
function playNote(hz: number) {
  try {
    chimeContext ??= new AudioContext();
    if (chimeContext.state === "suspended") void chimeContext.resume();
  } catch {
    return;
  }
  const ctx = chimeContext;
  const now = ctx.currentTime;
  const out = ctx.createGain();
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.setValueAtTime(Math.min(4200, hz * 6), now);
  tone.frequency.exponentialRampToValueAtTime(Math.max(600, hz * 1.5), now + 2.2);
  out.gain.setValueAtTime(0.0001, now);
  out.gain.exponentialRampToValueAtTime(0.11, now + 0.012);
  out.gain.exponentialRampToValueAtTime(0.035, now + 0.35);
  out.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
  tone.connect(out);
  out.connect(ctx.destination);
  const voices = [
    [1, "triangle", 1],
    [2, "sine", 0.32],
    [3, "sine", 0.1],
  ] as const;
  const oscillators = voices.map(([multiple, type, level]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = hz * multiple;
    gain.gain.value = level;
    osc.connect(gain);
    gain.connect(tone);
    osc.start(now);
    osc.stop(now + 3.3);
    return osc;
  });
  oscillators[0].onended = () => {
    out.disconnect();
    tone.disconnect();
  };
}
function mountNotes(signal: AbortSignal) {
  document.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element | null)?.closest<HTMLElement>("[data-note]");
      if (!button) return;
      playNote(Number(button.dataset.note));
      const host = button.closest<HTMLElement>(".stele, li") ?? button;
      host.classList.remove("chimed");
      void host.offsetWidth;
      host.classList.add("chimed");
      // A small note name rises from what was touched, then dissolves.
      const glyph = document.createElement("span");
      glyph.className = "note-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = `♪ ${button.dataset.noteName ?? ""}`;
      host.append(glyph);
      setTimeout(() => glyph.remove(), 1700);
    },
    { signal },
  );
}
// The skills hall. Desktop walks a 3D corridor; small screens get a simple
// column of candles that kindle as they enter the view; anyone can switch the
// corridor to a plain list or skip the section entirely.
function mountHall(still: boolean, signal: AbortSignal) {
  const hall = document.querySelector<HTMLElement>("[data-hall]");
  if (!hall) return () => {};
  const after = document.getElementById("tras-el-oficio");
  hall.querySelector<HTMLAnchorElement>("[data-hall-skip]")?.addEventListener(
    "click",
    (event) => {
      if (!after) return;
      event.preventDefault();
      skipTo(after, still);
    },
    { signal },
  );
  const narrow = matchMedia("(max-width: 899px)");
  narrow.addEventListener("change", mountPage, { signal });
  if (still) return () => {};
  // Flames only burn while the hall is on screen.
  const awake = new IntersectionObserver(([entry]) =>
    hall.classList.toggle("awake", entry.isIntersecting),
  );
  awake.observe(hall);
  const stop = narrow.matches ? mountCandles(hall) : mountCorridor(hall, signal);
  return () => {
    awake.disconnect();
    stop();
    hall.classList.remove("awake");
  };
}
// Leaving the hall: the corridor dissolves and the next section rises into
// place. Falls back to a gentle eased scroll, or a plain jump for reduced motion.
function skipTo(destination: HTMLElement, still: boolean) {
  const root = document.documentElement;
  const y = () => destination.getBoundingClientRect().top + scrollY - 24;
  const land = () => destination.focus({ preventScroll: true });
  if (still) {
    scrollTo({ top: y(), behavior: "instant" });
    return land();
  }
  if (document.startViewTransition) {
    root.classList.add("skip-shift");
    const transition = document.startViewTransition(() => {
      scrollTo({ top: y(), behavior: "instant" });
    });
    transition.finished.finally(() => {
      root.classList.remove("skip-shift");
      land();
    });
    return;
  }
  const from = scrollY,
    distance = y() - from,
    duration = 1100,
    start = performance.now();
  const ease = (t: number) => 1 - Math.pow(1 - t, 4);
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    scrollTo({ top: from + distance * ease(t), behavior: "instant" });
    if (t < 1) requestAnimationFrame(step);
    else land();
  };
  requestAnimationFrame(step);
}
function mountCandles(hall: HTMLElement) {
  hall.classList.add("is-candles");
  const torches = Array.from(hall.querySelectorAll<HTMLElement>("[data-torch]"));
  const timers: number[] = [];
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          timers.push(window.setTimeout(() => entry.target.classList.add("lit"), i * 140));
          observer.unobserve(entry.target);
        });
    },
    { rootMargin: "0px 0px -18% 0px", threshold: 0.4 },
  );
  torches.forEach((torch) => observer.observe(torch));
  return () => {
    observer.disconnect();
    timers.forEach(clearTimeout);
    hall.classList.remove("is-candles");
  };
}
function mountCorridor(hall: HTMLElement, signal: AbortSignal) {
  const world = hall.querySelector<HTMLElement>(".hall-world")!;
  const items = Array.from(hall.querySelectorAll<HTMLElement>("[data-z]"));
  const torches = items.filter((el) => el.hasAttribute("data-torch"));
  const depths = items.map((el) => Number(el.dataset.z));
  const count = hall.querySelector<HTMLElement>("[data-hall-count]");
  const groupLabel = hall.querySelector<HTMLElement>("[data-hall-group]");
  const caption = hall.querySelector<HTMLElement>("[data-hall-caption]");
  const listButton = hall.querySelector<HTMLButtonElement>("[data-hall-list]");
  const depth = Number(hall.dataset.hallDepth);
  const reach = 1250; // how far ahead a torch catches fire
  const end = depth - 760; // stop just before the door
  const queued = new Set<HTMLElement>();
  const queue: HTMLElement[] = [];
  let travel = 0,
    target = 0,
    engaged = false,
    near = false,
    frame = 0,
    lastLight = 0,
    lit = 0,
    shownCaption: HTMLElement | null = null;
  const measure = () => {
    const box = hall.getBoundingClientRect();
    near = box.top < innerHeight * 1.5 && box.bottom > -innerHeight * 0.5;
    if (!near) return;
    const span = box.height - innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 0;
    engaged = box.top < innerHeight * 0.35 && box.bottom > 0;
    target = p * end;
    hall.style.setProperty("--p", p.toFixed(4));
  };
  const showCaption = (torch: HTMLElement | null) => {
    if (!caption || torch === shownCaption) return;
    shownCaption = torch;
    caption.classList.remove("is-shown");
    if (!torch) return;
    caption.querySelector("[data-cap-num]")!.textContent =
      torch.querySelector(".stele-numeral")?.textContent ?? "";
    caption.querySelector("[data-cap-name]")!.textContent =
      torch.querySelector("h4")?.textContent ?? "";
    caption.querySelector("[data-cap-note]")!.textContent =
      torch.querySelector(".stele-face p")?.textContent ?? "";
    void caption.offsetWidth;
    caption.classList.add("is-shown");
  };
  const tick = (now: number) => {
    frame = 0;
    if (!near) return;
    travel += (target - travel) * 0.1;
    if (Math.abs(target - travel) < 0.4) travel = target;
    world.style.setProperty("--travel", travel.toFixed(1));
    if (engaged)
      items.forEach((el, i) => {
        if (!queued.has(el) && depths[i] - travel < reach) {
          queued.add(el);
          queue.push(el);
        }
      });
    if (queue.length && now - lastLight > 140) {
      const next = queue.shift()!;
      next.classList.add("lit");
      lastLight = now;
      if (next.hasAttribute("data-torch")) lit += 1;
      if (next.dataset.group && groupLabel) groupLabel.textContent = next.dataset.group;
      if (count) count.textContent = String(lit).padStart(2, "0");
    }
    // The subtitle names the lit torch the visitor is walking toward.
    let best: HTMLElement | null = null,
      bestDistance = Infinity;
    torches.forEach((torch) => {
      if (!torch.classList.contains("lit")) return;
      const d = Number(torch.dataset.z) - travel;
      if (d > -150 && d < 1100 && Math.abs(d - 420) < bestDistance) {
        bestDistance = Math.abs(d - 420);
        best = torch;
      }
    });
    showCaption(best);
    if (travel !== target || queue.length) frame = requestAnimationFrame(tick);
  };
  const request = () => {
    measure();
    if (near && !frame) frame = requestAnimationFrame(tick);
  };
  const walk = () => {
    hall.classList.remove("is-list");
    hall.classList.add("is-3d");
    hall.style.setProperty("--scroll", `${Math.round(end / 2.4)}px`);
    addEventListener("scroll", request, { passive: true, signal: walking.signal });
    addEventListener("resize", request, { passive: true, signal: walking.signal });
    request();
  };
  let walking = new AbortController();
  signal.addEventListener("abort", () => walking.abort());
  const setList = (on: boolean) => {
    if (listButton) {
      listButton.setAttribute("aria-pressed", String(on));
      listButton.textContent = (on ? listButton.dataset.labelWalk : listButton.dataset.labelList) ?? "";
    }
    try {
      on ? sessionStorage.setItem("hall-list", "1") : sessionStorage.removeItem("hall-list");
    } catch {}
    if (on) {
      walking.abort();
      cancelAnimationFrame(frame);
      frame = 0;
      hall.classList.remove("is-3d");
      hall.classList.add("is-list");
    } else {
      walking = new AbortController();
      walk();
    }
  };
  listButton?.addEventListener(
    "click",
    () => {
      setList(!hall.classList.contains("is-list"));
      scrollTo({ top: hall.getBoundingClientRect().top + scrollY, behavior: "instant" });
    },
    { signal },
  );
  let preferList = false;
  try {
    preferList = sessionStorage.getItem("hall-list") === "1";
  } catch {}
  setList(preferList);
  return () => {
    walking.abort();
    cancelAnimationFrame(frame);
    hall.classList.remove("is-3d", "is-list");
  };
}
// Golden petals: once the hero has been read, fine gold drifts down and
// gathers on the "Explore my work" button, which keeps a breathing gilt edge.
function mountGild(still: boolean, signal: AbortSignal) {
  const button = document.querySelector<HTMLElement>("[data-gild]");
  const copy = button?.closest<HTMLElement>(".hero-copy");
  const text = copy?.querySelector<HTMLElement>(".hero-description");
  if (!button || !copy || !text) return;
  let seen = false;
  try {
    seen = sessionStorage.getItem("gilded") === "1";
  } catch {}
  if (still || seen || !("animate" in button)) {
    button.classList.add("gilded");
    return;
  }
  const timer = setTimeout(() => {
    if (signal.aborted) return;
    const origin = copy.getBoundingClientRect();
    const from = text.getBoundingClientRect();
    const to = button.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "gild-layer";
    layer.setAttribute("aria-hidden", "true");
    copy.append(layer);
    const perimeter = (t: number) => {
      const w = to.width,
        h = to.height,
        L = 2 * (w + h);
      let d = t * L;
      const x0 = to.left - origin.left,
        y0 = to.top - origin.top;
      if (d < w) return [x0 + d, y0];
      d -= w;
      if (d < h) return [x0 + w, y0 + d];
      d -= h;
      if (d < w) return [x0 + w - d, y0 + h];
      d -= w;
      return [x0, y0 + h - d];
    };
    const total = 38;
    let longest = 0;
    for (let i = 0; i < total; i++) {
      const petal = document.createElement("i");
      petal.className = i % 3 === 0 ? "gild-petal" : "gild-dust";
      layer.append(petal);
      const sx = from.left - origin.left + Math.random() * from.width;
      const sy = from.top - origin.top - 30 + Math.random() * from.height * 0.7;
      const [tx, ty] = perimeter(i / total + Math.random() * 0.01);
      const sway = (Math.random() - 0.5) * 70;
      const spin = (Math.random() - 0.5) * 540;
      const duration = 2300 + Math.random() * 1300;
      const delay = i * 48 + Math.random() * 260;
      longest = Math.max(longest, duration + delay);
      petal
        .animate(
          [
            { transform: `translate(${sx}px,${sy}px) rotate(0deg) scale(.4)`, opacity: 0 },
            { transform: `translate(${sx + sway}px,${sy + (ty - sy) * 0.3}px) rotate(${spin * 0.4}deg) scale(1)`, opacity: 1, offset: 0.3 },
            { transform: `translate(${(sx + sway + tx) / 2}px,${sy + (ty - sy) * 0.75}px) rotate(${spin * 0.8}deg) scale(.9)`, opacity: 1, offset: 0.72 },
            { transform: `translate(${tx}px,${ty}px) rotate(${spin}deg) scale(.35)`, opacity: 0 },
          ],
          { duration, delay, easing: "cubic-bezier(.45,.05,.25,1)", fill: "both" },
        )
        .finished.catch(() => {});
    }
    setTimeout(() => button.classList.add("gilded"), longest * 0.72);
    setTimeout(() => layer.remove(), longest + 100);
    try {
      sessionStorage.setItem("gilded", "1");
    } catch {}
  }, 2100);
  signal.addEventListener("abort", () => {
    clearTimeout(timer);
    document.querySelectorAll(".gild-layer").forEach((el) => el.remove());
  });
}
// Essays: a moon that waxes with the reading, the current section in the
// margin index, and a reading mode that clears everything but the text.
function mountEssay(still: boolean, signal: AbortSignal) {
  const root = document.documentElement;
  const body = document.querySelector<HTMLElement>(".essay-body");
  const moon = document.querySelector<HTMLElement>("[data-essay-moon]");
  const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-reading-toggle]"));
  const setReading = (on: boolean) => {
    root.classList.toggle("reading-mode", on);
    toggles.forEach((b) => {
      b.setAttribute("aria-pressed", String(on));
      const label = on ? b.dataset.labelOff : b.dataset.labelOn;
      if (label) b.querySelector(".reading-label")!.textContent = label;
    });
    try {
      on ? sessionStorage.setItem("reading", "1") : sessionStorage.removeItem("reading");
    } catch {}
  };
  if (!body) {
    root.classList.remove("reading-mode");
    return () => {};
  }
  let stored = false;
  try {
    stored = sessionStorage.getItem("reading") === "1";
  } catch {}
  setReading(stored);
  toggles.forEach((b) =>
    b.addEventListener("click", () => setReading(!root.classList.contains("reading-mode")), { signal }),
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && root.classList.contains("reading-mode")) setReading(false);
    },
    { signal },
  );
  if (!moon) return () => {};
  const lit = moon.querySelector<SVGPathElement>("[data-moon-lit]")!;
  const links = Array.from(moon.querySelectorAll<HTMLAnchorElement>("[data-moon-link]"));
  const headings = links
    .map((a) => document.getElementById(a.dataset.moonLink!))
    .filter((h): h is HTMLElement => Boolean(h));
  const phase = (f: number) => {
    // Waxing moon: lit from the right; the terminator is an ellipse.
    const r = 28,
      rx = Math.abs(1 - 2 * f) * r;
    return `M32 4A${r} ${r} 0 0 1 32 60A${rx.toFixed(2)} ${r} 0 0 ${f > 0.5 ? 1 : 0} 32 4Z`;
  };
  let frame = 0,
    shown = -1;
  const update = () => {
    frame = 0;
    const box = body.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (innerHeight * 0.4 - box.top) / box.height));
    if (Math.abs(f - shown) > 0.002) {
      lit.setAttribute("d", phase(Math.max(0.015, f)));
      moon.style.setProperty("--f", f.toFixed(3));
      shown = f;
    }
    moon.classList.toggle("is-visible", box.top < innerHeight * 0.6 && box.bottom > innerHeight * 0.2);
    let current = -1;
    headings.forEach((h, i) => {
      if (h.getBoundingClientRect().top < innerHeight * 0.35) current = i;
    });
    links.forEach((a, i) => a.toggleAttribute("aria-current", i === current));
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  addEventListener("scroll", request, { passive: true, signal });
  addEventListener("resize", request, { passive: true, signal });
  update();
  void still;
  return () => cancelAnimationFrame(frame);
}
// A letter that leans toward the pointer, never more than a few degrees.
function mountTilt(card: HTMLElement, signal: AbortSignal) {
  let frame = 0;
  let px = 0.5,
    py = 0.5;
  const apply = () => {
    frame = 0;
    card.style.setProperty("--ry", `${((px - 0.5) * 5).toFixed(2)}deg`);
    card.style.setProperty("--rx", `${((0.5 - py) * 4).toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  card.addEventListener(
    "pointermove",
    (event) => {
      const box = card.getBoundingClientRect();
      px = (event.clientX - box.left) / box.width;
      py = (event.clientY - box.top) / box.height;
      card.classList.add("is-leaning");
      if (!frame) frame = requestAnimationFrame(apply);
    },
    { passive: true, signal },
  );
  card.addEventListener(
    "pointerleave",
    () => {
      cancelAnimationFrame(frame);
      frame = 0;
      card.classList.remove("is-leaning");
      ["--rx", "--ry"].forEach((name) => card.style.setProperty(name, "0deg"));
    },
    { signal },
  );
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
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
    const light = document.documentElement.dataset.theme === "light";
    const ink = light ? "38,58,104" : "190,211,235",
      glowInk = light ? "38,58,104" : "171,205,238",
      windInk = light ? "38,58,104" : "198,218,238";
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
        context.strokeStyle = `rgba(${ink},${Math.pow(1 - age, 2) * (0.25 - ring * 0.04)})`;
        context.lineWidth = 0.65;
        context.stroke();
      }
      const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius);
      glow.addColorStop(0, `rgba(${glowInk},${(1 - age) * 0.05})`);
      glow.addColorStop(1, `rgba(${glowInk},0)`);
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
      context.fillStyle = `rgba(${windInk},${(1 - age) * 0.23})`;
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
