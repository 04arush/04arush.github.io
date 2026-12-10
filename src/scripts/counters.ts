/* Count stats up from zero when they come into view. */
export function initCounters(reduced: boolean) {
    const els = document.querySelectorAll<HTMLElement>('[data-count]');
    if (reduced || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (!en.isIntersecting) return;
            io.unobserve(en.target);
            const el = en.target as HTMLElement;
            const to = Number(el.dataset.count);
            const start = performance.now();
            const dur = 900 + to * 60;
            const tick = (now: number) => {
                const p = Math.min(1, (now - start) / dur);
                el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.6 });
    els.forEach((el) => { el.textContent = '0'; io.observe(el); });
}
