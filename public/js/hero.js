/* Prima schermata: menu a icona su telefono e pulsante "Ordina ora" */
(() => {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    function setMenu(open) {
        links.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Chiudi il menu di navigazione' : 'Apri il menu di navigazione');
    }

    toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    // Si chiude scegliendo una voce, toccando altrove o con il tasto Esc
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenu(false);
    });

    /*
     * Carrello vuoto: un solo pulsante, "Ordina ora", che porta al menu.
     * Carrello con piatti: "Completa l'ordine" apre il carrello e accanto c'è "Guarda il menu".
     */
    const order = document.getElementById('heroOrder');
    const counter = document.getElementById('cartCount');
    const items = () => Number(counter.textContent);

    function updateButtons() {
        order.textContent = items() > 0 ? `Completa l'ordine (${items()})` : 'Ordina ora';
        document.getElementById('heroMenu').hidden = items() === 0;
    }

    order.addEventListener('click', () => {
        if (items() > 0) {
            document.getElementById('cartButton').click();
        } else {
            document.getElementById('menu').scrollIntoView();
        }
    });

    // Il contatore cambia ogni volta che cambia il carrello: i pulsanti lo seguono
    new MutationObserver(updateButtons).observe(counter, { childList: true });
    updateButtons();

    /* Il pulsante fisso del carrello compare quando si lascia la prima schermata */
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            document.getElementById('cartButton').classList.toggle('tucked', entry.intersectionRatio > 0.5);
        }, { threshold: [0, 0.5, 0.51, 1] }).observe(document.getElementById('inizio'));
    }
})();
