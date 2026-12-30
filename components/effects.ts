import { extraMotion } from "@/content";

function enabled() {
  return (
    extraMotion && new URLSearchParams(location.search).get("effects") !== "off"
  );
}

// Sample only the last pointer position per frame, without re-rendering React.
function track(
  element: HTMLElement,
  move: (x: number, y: number, box: DOMRect) => void,
  reset: () => void,
) {
  let frame = 0;
  let x = 0;
  let y = 0;
  function update(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = element.getBoundingClientRect();
      move(x - box.left, y - box.top, box);
    });
  }
  function leave() {
    cancelAnimationFrame(frame);
    frame = 0;
    reset();
  }
  element.addEventListener("pointermove", update);
  element.addEventListener("pointerleave", leave);
  return () => {
    element.removeEventListener("pointermove", update);
    element.removeEventListener("pointerleave", leave);
    leave();
  };
}

export function attachPointerEffects(section: HTMLElement) {
  if (!enabled()) return;
  const media = matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const hero = section.closest("main")?.querySelector<HTMLElement>(".hero");
  const portrait = hero?.querySelector<HTMLElement>(".portrait");
  const cleanups: (() => void)[] = [];
  function reset() {
    cleanups.splice(0).forEach((stop) => stop());
  }
  function sync() {
    reset();
    if (!media.matches) return;
    if (hero && portrait) {
      cleanups.push(
        track(
          hero,
          (x, y, box) => {
            portrait.style.setProperty(
              "--drift-x",
              String((2 * x) / box.width - 1),
            );
            portrait.style.setProperty(
              "--drift-y",
              String((2 * y) / box.height - 1),
            );
          },
          () => {
            portrait.style.removeProperty("--drift-x");
            portrait.style.removeProperty("--drift-y");
          },
        ),
      );
    }
    section.querySelectorAll<HTMLElement>(".project").forEach((card) => {
      cleanups.push(
        track(
          card,
          (x, y) => {
            card.style.setProperty("--spot", `${x}px ${y}px`);
            card.classList.add("lit");
          },
          () => card.classList.remove("lit"),
        ),
      );
    });
  }
  sync();
  media.addEventListener("change", sync);
  return () => {
    media.removeEventListener("change", sync);
    reset();
  };
}

export function changeTheme(button: HTMLButtonElement, apply: () => void) {
  const root = document.documentElement;
  if (
    !enabled() ||
    !document.startViewTransition ||
    root.classList.contains("theme-wipe") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply();
    return;
  }
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  root.classList.add("theme-wipe");
  root.style.setProperty("--theme-center", `${x}px ${y}px`);
  root.style.setProperty("--theme-radius", `${Math.ceil(radius)}px`);
  const transition = document.startViewTransition(apply);
  transition.finished.then(() => {
    root.classList.remove("theme-wipe");
    root.style.removeProperty("--theme-center");
    root.style.removeProperty("--theme-radius");
  });
}
