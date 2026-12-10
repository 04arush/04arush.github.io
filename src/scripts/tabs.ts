/* Accessible tabs: [data-tabs] containing [role=tab] and [role=tabpanel]. Arrow keys, Home, End. */
export function initTabs() {
    document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((box) => {
        const tabs = [...box.querySelectorAll<HTMLElement>('[role="tab"]')];
        const panels = [...box.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
        const select = (i: number, focus = false) => {
            tabs.forEach((t, j) => {
                t.setAttribute('aria-selected', String(i === j));
                t.tabIndex = i === j ? 0 : -1;
            });
            panels.forEach((p, j) => { p.hidden = i !== j; });
            if (focus) tabs[i].focus();
        };
        tabs.forEach((t, i) => {
            t.addEventListener('click', () => select(i));
            t.addEventListener('keydown', (e) => {
                const n = tabs.length;
                const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
                if (next === undefined) return;
                e.preventDefault();
                select(next, true);
            });
        });
    });
}
