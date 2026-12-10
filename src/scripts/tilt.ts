/* 3D tilt toward the pointer with a moving glare. Fine pointers only. */
export function initTilt() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const MAX = 7;
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        let frame = 0;
        el.addEventListener('pointermove', (e) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width;
                const y = (e.clientY - r.top) / r.height;
                el.style.setProperty('--ry', `${(x - 0.5) * 2 * MAX}deg`);
                el.style.setProperty('--rx', `${(0.5 - y) * 2 * MAX}deg`);
                el.style.setProperty('--gx', `${x * 100}%`);
                el.style.setProperty('--gy', `${y * 100}%`);
                el.classList.add('is-tilting');
            });
        });
        el.addEventListener('pointerleave', () => {
            cancelAnimationFrame(frame);
            el.classList.remove('is-tilting');
            el.style.setProperty('--rx', '0deg');
            el.style.setProperty('--ry', '0deg');
        });
    });
}
