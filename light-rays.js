const followMouse = true;
const mouseInfluence = 0.2;

export function initLightRays() {
  const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!followMouse || !pointer.matches || reducedMotion.matches) return;

  document.querySelectorAll(".light-rays").forEach((layer) => {
    const region = layer.parentElement;
    let frame = 0;
    let lastPointer;

    region.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen")
          return;
        lastPointer = event;
        if (frame) return;

        frame = window.requestAnimationFrame(() => {
          frame = 0;
          const bounds = region.getBoundingClientRect();
          const pointerX = Math.max(
            0,
            Math.min(1, (lastPointer.clientX - bounds.left) / bounds.width),
          );
          const pointerY = Math.max(
            0,
            Math.min(1, (lastPointer.clientY - bounds.top) / bounds.height),
          );
          const x = 0.5 + (pointerX - 0.5) * mouseInfluence;
          const y = 0.45 + (pointerY - 0.45) * mouseInfluence;
          const dx = (x - 0.5) * bounds.width;
          const dy = Math.max(1, y * bounds.height);
          const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI;

          layer.style.setProperty("--mouse-x", `${x * 100}%`);
          layer.style.setProperty("--mouse-y", `${y * 100}%`);
          layer.style.setProperty("--ray-angle", `${angle}deg`);
        });
      },
      { passive: true },
    );

    region.addEventListener("pointerleave", () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      layer.style.removeProperty("--mouse-x");
      layer.style.removeProperty("--mouse-y");
      layer.style.removeProperty("--ray-angle");
    });
  });
}
