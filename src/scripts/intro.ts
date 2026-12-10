/* First-visit intro: the cover swings open on its spine. */
export function initIntro() {
    const root = document.documentElement;
    if (!root.classList.contains('cover-intro')) return;
    const cover = document.querySelector<HTMLElement>('.cover');
    root.classList.remove('cover-intro');
    if (!cover || !cover.animate) return;
    cover.animate([
        { transform: 'perspective(1600px) rotateY(-68deg) translateX(-4%)', opacity: 0, transformOrigin: '0% 50%', boxShadow: '0 0 0 #161412' },
        { opacity: 1, offset: 0.3 },
        { transform: 'perspective(1600px) rotateY(0deg) translateX(0)', opacity: 1, transformOrigin: '0% 50%', boxShadow: '12px 12px 0 #161412' }
    ], { duration: 1100, easing: 'cubic-bezier(.22, 1, .36, 1)' });
}
