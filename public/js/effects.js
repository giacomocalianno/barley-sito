/*
 * Effetti allo scorrimento: dissolvenza delle sezioni e movimento delle foto in galleria.
 * Se il visitatore ha ridotto le animazioni sul dispositivo, non si attiva nulla.
 */
(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    /* [elementi, tipo di entrata] */
    const groups = [
        ['.split > div, .massive-menu, .menu .tabs, .panel, .menu-intro, .menu-notes', 'up'],
        ['.photo, .taco, .script-title, .footer-grid > *', 'up'],
        ['.g1', 'zoom'],
        ['.g2, .g4', 'left'],
        ['.g3, .g5', 'right']
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
            const node = entry.target;
            observer.unobserve(node);
            const delay = i * 120; // più elementi insieme entrano uno dopo l'altro
            node.style.transitionDelay = `${delay}ms`;
            node.classList.add('visible');
            // A fine animazione si tolgono le classi, per non interferire con gli altri effetti
            setTimeout(() => {
                node.classList.remove('reveal', 'visible', 'from-up', 'from-zoom', 'from-left', 'from-right');
                node.style.transitionDelay = '';
            }, delay + 1000);
        });
    }, { threshold: 0.12 });

    groups.forEach(([selector, type]) => {
        document.querySelectorAll(selector).forEach((node) => {
            node.classList.add('reveal', `from-${type}`);
            observer.observe(node);
        });
    });

    /* Le foto della galleria scorrono un po' più lentamente della pagina */
    const photos = [...document.querySelectorAll('.gallery figure')];
    let waiting = false;

    function move() {
        waiting = false;
        const height = window.innerHeight;
        photos.forEach((figure) => {
            const box = figure.getBoundingClientRect();
            if (box.bottom < 0 || box.top > height) return;
            // da -1 (la foto entra dal basso) a 1 (esce in alto)
            const progress = ((height - box.top) / (height + box.height)) * 2 - 1;
            figure.style.setProperty('--shift', `${(progress * 7).toFixed(2)}%`);
        });
    }

    function schedule() {
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(move);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    move();
})();
