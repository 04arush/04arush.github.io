/* Pointer parallax: sets --mx/--my (-1…1) on [data-parallax]; children with data-depth move by it. */
export function initParallax() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        let frame = 0;
        el.addEventListener('pointermove', (e) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
                el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
            });
        });
        el.addEventListener('pointerleave', () => {
            el.style.setProperty('--mx', '0');
            el.style.setProperty('--my', '0');
        });
    });
}
