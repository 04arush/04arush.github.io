/* Certification flip cards. The hidden face is made inert so keyboard focus never lands on it. */
export function initFlip() {
    document.querySelectorAll<HTMLElement>('[data-flip]').forEach((card) => {
        const front = card.querySelector<HTMLElement>('.flip__front')!;
        const back = card.querySelector<HTMLElement>('.flip__back')!;
        const set = (flipped: boolean, focus: boolean) => {
            card.classList.toggle('is-flipped', flipped);
            front.inert = flipped;
            back.inert = !flipped;
            if (focus) (flipped ? back : front).querySelector<HTMLElement>('a, .flip__btn')?.focus({ preventScroll: true });
        };
        set(false, false);
        card.addEventListener('click', (e) => {
            const t = e.target as Element;
            if (t.closest('a')) return; // let the Verify link work
            set(!card.classList.contains('is-flipped'), Boolean(t.closest('.flip__btn')));
        });
    });
}
