// Lightweight motion enhancements:
// 1. Subtle magnetic button hover on fine-pointer desktops
// 2. Scroll-driven reveal animations via IntersectionObserver
// Both automatically respect html.still / prefers-reduced-motion.

export function initMagnetic() {
  if (typeof window === "undefined") return () => {};
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};

  const selector = ".btn-primary, .contact, .verify-cta";
  let active = null;

  function onMove(e) {
    if (document.documentElement.classList.contains("still")) {
      if (active) {
        active.style.transform = "";
        active = null;
      }
      return;
    }
    const target = e.target.closest?.(selector);
    if (active && active !== target) {
      active.style.transform = "";
      active = null;
    }
    if (!target) return;
    active = target;
    const r = target.getBoundingClientRect();
    const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4.5;
    const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3.5;
    target.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }

  function onLeave() {
    if (active) {
      active.style.transform = "";
      active = null;
    }
  }

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  return () => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    onLeave();
  };
}

export function observeReveals(routeKey) {
  if (typeof window === "undefined") return () => {};
  const els = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!els.length) return () => {};

  if (
    document.documentElement.classList.contains("still") ||
    !("IntersectionObserver" in window)
  ) {
    els.forEach((el) => el.classList.add("revealed"));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );

  els.forEach((el) => {
    el.classList.remove("revealed");
    io.observe(el);
  });

  // Safety fallback so nothing ever stays hidden
  const fallback = setTimeout(
    () => els.forEach((el) => el.classList.add("revealed")),
    900,
  );

  return () => {
    clearTimeout(fallback);
    io.disconnect();
  };
}
