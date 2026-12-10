/* Clicking empty page space pops a small sound-effect burst. Rate-limited, decorative only. */
const WORDS = ['Pow!', 'Zap!', 'Bam!', 'Wham!', 'Thwip!', 'Krak!', 'Boom!', 'Fwoosh!'];
const TONES = ['', 'burst--red', 'burst--blue'];

export function initSfx() {
    let last = 0;
    let n = 0;
    document.addEventListener('click', (e) => {
        const t = e.target as Element;
        // Only on "empty" areas, never on anything interactive or readable content.
        if (t.closest('a, button, input, textarea, label, select, [role="tab"], .panel, .cover, .masthead, .mobile-nav, .footer, p, h1, h2, h3, h4, li')) return;
        const now = performance.now();
        if (now - last < 450) return;
        last = now;
        const el = document.createElement('span');
        el.className = `burst click-sfx ${TONES[n % TONES.length]}`;
        el.textContent = WORDS[n++ % WORDS.length];
        el.setAttribute('aria-hidden', 'true');
        el.style.left = `${e.pageX}px`;
        el.style.top = `${e.pageY}px`;
        el.style.setProperty('--r', `${Math.round(Math.random() * 24 - 12)}deg`);
        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
    });
}
