/* Project filters: Flagships (default), by field (domain), and by clicking a tech chip on any card. */
export function initFilter() {
    const bar = document.getElementById('projectFilters');
    const grid = document.getElementById('projectGrid');
    if (!bar || !grid) return;
    const cards = [...grid.querySelectorAll<HTMLElement>('.project')];
    const more = document.getElementById('projectMore');
    const all = document.getElementById('projectAll');
    const count = document.getElementById('projectCount')!;
    const clear = document.getElementById('techClear') as HTMLButtonElement;
    const empty = document.getElementById('projectEmpty')!;
    const reset = document.getElementById('projectReset');
    // Start on whichever tab the server rendered as pressed (Flagships when any project is flagged).
    const start = bar.querySelector<HTMLElement>('[data-domain][aria-pressed="true"]')?.dataset.domain ?? '';
    const state = { domain: start, tech: '' };
    const total = cards.length;

    const draw = () => {
        let shown = 0;
        cards.forEach((c) => {
            const inView = !state.domain
                || (state.domain === 'flagship' ? 'flagship' in c.dataset : c.dataset.domains!.split('|').includes(state.domain));
            const ok = inView
                && (!state.tech || c.dataset.stack!.split('|').includes(state.tech));
            c.hidden = !ok;
            if (ok) shown++;
            c.querySelectorAll<HTMLElement>('[data-tech]').forEach((b) =>
                b.setAttribute('aria-pressed', String(b.dataset.tech === state.tech)));
        });
        bar.querySelectorAll<HTMLElement>('[data-domain]').forEach((b) =>
            b.setAttribute('aria-pressed', String(b.dataset.domain === state.domain)));
        if (more) more.hidden = Boolean(state.domain || state.tech);
        if (all) all.hidden = !(state.domain === 'flagship' && !state.tech);
        count.textContent = shown === total ? `Showing all ${total} projects`
            : state.domain === 'flagship' && !state.tech ? `Showing ${shown} flagship projects`
            : `Showing ${shown} of ${total} projects`;
        clear.hidden = !state.tech;
        clear.textContent = state.tech ? `Using ${state.tech} ✕` : '';
        clear.setAttribute('aria-label', `Clear the ${state.tech} filter`);
        empty.hidden = shown > 0;
    };

    bar.addEventListener('click', (e) => {
        const b = (e.target as Element).closest<HTMLElement>('button');
        if (!b) return;
        if (b.hasAttribute('data-domain')) state.domain = b.dataset.domain!;
        if (b === clear) state.tech = '';
        draw();
    });
    grid.addEventListener('click', (e) => {
        const b = (e.target as Element).closest<HTMLElement>('[data-tech]');
        if (!b) return;
        state.tech = state.tech === b.dataset.tech ? '' : b.dataset.tech!;
        // A tech chip means "every project using this", so widen out of Flagships.
        if (state.tech && state.domain === 'flagship') state.domain = '';
        draw();
        // Keep the user oriented: bring the filter bar into view.
        if (bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ block: 'start' });
    });
    reset?.addEventListener('click', () => { state.domain = ''; state.tech = ''; draw(); });
    all?.addEventListener('click', () => { state.domain = ''; state.tech = ''; draw(); });
    draw();
}
