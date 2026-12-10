/* Contact form: submit to Formspree without leaving the page. */
export function initContact() {
    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    const status = document.getElementById('formStatus');
    const burst = document.getElementById('formBurst');
    if (!form || !status) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
        const label = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Sending…';
        status.className = 'letter__status';
        status.textContent = '';
        try {
            const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
            if (!res.ok) throw new Error(String(res.status));
            status.textContent = "Message sent. I'll reply soon.";
            status.classList.add('is-ok');
            form.reset();
            if (burst) {
                burst.classList.remove('is-on');
                void burst.offsetWidth;
                burst.classList.add('is-on');
            }
        } catch {
            status.textContent = 'Message not sent. Check your connection and try again, or email 04arush@gmail.com.';
            status.classList.add('is-err');
        } finally {
            btn.disabled = false;
            btn.textContent = label;
        }
    });
}
