// Drives the small step-by-step figures of the home page (LaunchFlow.svelte,
// LegacyFlow.svelte): counts from 0 to `steps`, holds on the last step, then
// starts again. It only runs while the figure is on screen, and not at all
// for people who asked for reduced motion: the figure then keeps the step it
// was drawn with.

/**
 * @param {Element} node the figure to watch
 * @param {{ steps: number, ms: number, hold?: number }} options `hold` is how many ticks the last step stays up
 * @param {(step: number) => void} set called with the step to draw
 * @returns {() => void} stops the cycle
 */
export function cycle(node, { steps, ms, hold = 4 }, set) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let n = 0;
  let timer = 0;
  set(0);
  const tick = () => {
    n = n >= steps + hold ? 0 : n + 1;
    set(Math.min(n, steps));
  };
  const view = new IntersectionObserver(
    ([entry]) => {
      clearInterval(timer);
      timer = entry.isIntersecting ? setInterval(tick, ms) : 0;
    },
    { threshold: 0.2 }
  );
  view.observe(node);
  return () => {
    clearInterval(timer);
    view.disconnect();
  };
}
