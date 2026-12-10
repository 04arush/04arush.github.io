/* Header: resume bubble, mobile menu, scrolled state and scroll-spy. */
export function initNav() {
    const header = document.getElementById('masthead');
    const resumeBtn = document.getElementById('resumeBtn');
    const resumeMenu = document.getElementById('resumeMenu');
    const menuBtn = document.getElementById('menuBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (!header || !resumeBtn || !resumeMenu || !menuBtn || !mobileNav) return;

    const setResume = (open: boolean) => {
        resumeMenu.hidden = !open;
        resumeBtn.setAttribute('aria-expanded', String(open));
    };
    const setMenu = (open: boolean) => {
        mobileNav.hidden = !open;
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.style.overflow = open ? 'hidden' : '';
    };

    resumeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenu(false);
        setResume(resumeMenu.hasAttribute("hidden"));
    });
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setResume(false);
        setMenu(mobileNav.hasAttribute("hidden"));
    });
    mobileNav.addEventListener('click', (e) => {
        if ((e.target as Element).closest('a')) setMenu(false);
    });
    document.addEventListener('click', (e) => {
        const t = e.target as Node;
        if (!resumeMenu.contains(t)) setResume(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (!resumeMenu.hidden) { setResume(false); resumeBtn.focus(); }
        if (!mobileNav.hidden) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) setMenu(false); });

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Scroll-spy: mark the nav link of the section in the middle of the viewport.
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav a[data-spy]')];
    const sections = links.map((a) => document.getElementById(a.dataset.spy!)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (!en.isIntersecting) return;
            links.forEach((a) => {
                const on = a.dataset.spy === en.target.id;
                a.classList.toggle('is-active', on);
                if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
}
