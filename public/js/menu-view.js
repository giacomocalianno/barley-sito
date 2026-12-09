/* Disegna il menu (carosello), le schede Food/Drink e le informazioni del pub */

const euro = (value) => '€ ' + value.toFixed(2).replace('.', ',');

/* Crea un elemento HTML; il testo è sempre inserito come testo, mai come HTML */
function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    Object.assign(node, props);
    node.append(...children.filter(Boolean));
    return node;
}

function createDish(dish, category) {
    const add = el('button', { type: 'button', className: 'add', textContent: '+' });
    add.setAttribute('aria-label', 'Aggiungi ' + dish.nome);
    add.dataset.add = dish.n;

    return el('li', { className: 'dish' },
        el('div', { className: 'dish-text' },
            el('span', { className: 'dish-name', textContent: dish.nome + (dish.surgelato ? ' *' : '') }),
            dish.desc && el('span', { className: 'dish-desc', textContent: dish.desc })
        ),
        el('span', { className: 'dish-price', textContent: euro(dish.prezzo) }),
        add
    );
}

function createCard(title, description, photo, listItems, label = 'Vedi i piatti') {
    const toggle = el('button', { type: 'button', className: 'expand', textContent: label });
    toggle.dataset.label = label;
    toggle.setAttribute('aria-expanded', 'false');

    const card = el('article', { className: 'card' },
        el('div', { className: 'card-overlay' },
            el('div', { className: 'card-body' },
                el('h3', { className: 'card-title', textContent: title }),
                el('p', { className: 'card-desc', textContent: description }),
                el('ul', { className: 'dishes' }, ...listItems)
            ),
            toggle
        )
    );
    if (photo) card.style.backgroundImage = `url("${photo}")`;
    return card;
}

/* Carta informativa con le aggiunte: si scelgono dal singolo piatto */
function createExtrasCard() {
    const rows = [...VARIANTI.hamburger, ...AGGIUNTE].map((extra) =>
        el('li', { className: 'dish' },
            el('div', { className: 'dish-text' }, el('span', { className: 'dish-name', textContent: extra.nome })),
            el('span', { className: 'dish-price', textContent: '+ ' + euro(extra.prezzo) })
        )
    );
    return createCard('Aggiunte', 'Si scelgono quando aggiungi un piatto all\'ordine.', '', rows, 'Vedi le aggiunte');
}

function createCarousel(cards) {
    let index = 0;
    const stage = el('div', { className: 'stage' }, ...cards);
    const dots = cards.map((_, i) => {
        const dot = el('button', { type: 'button', className: 'dot' });
        dot.setAttribute('aria-label', 'Categoria ' + (i + 1));
        dot.onclick = () => go(i);
        return dot;
    });
    const prev = el('button', { type: 'button', className: 'arrow', textContent: '‹' });
    const next = el('button', { type: 'button', className: 'arrow', textContent: '›' });
    prev.setAttribute('aria-label', 'Categoria precedente');
    next.setAttribute('aria-label', 'Categoria successiva');

    function setExpanded(card, open) {
        card.classList.toggle('expanded', open);
        const button = card.querySelector('.expand');
        // Aperta, il pulsante diventa una × in alto a destra
        button.textContent = open ? '×' : button.dataset.label;
        if (open) button.setAttribute('aria-label', 'Chiudi');
        else button.removeAttribute('aria-label');
        button.setAttribute('aria-expanded', String(open));
        stage.classList.toggle('open', cards.some((c) => c.classList.contains('expanded')));
    }

    function render() {
        const total = cards.length;
        const spacing = window.innerWidth <= 768 ? 150 : 200;

        cards.forEach((card, i) => {
            let diff = i - index;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;
            const distance = Math.abs(diff);

            if (distance !== 0) setExpanded(card, false);
            card.style.transform = distance === 0
                ? 'none'
                : `translateX(${diff * spacing}px) translateZ(${-distance * 150}px) rotateY(${diff < 0 ? 40 : -40}deg)`;
            card.style.opacity = distance > 2 ? '0' : String(1 - distance * 0.1);
            card.style.filter = distance === 0 ? 'none' : `blur(${distance * 1.5}px) brightness(${1 - distance * 0.1})`;
            card.style.zIndex = String(30 - distance);
            card.style.pointerEvents = distance > 2 ? 'none' : 'auto';
            // Le carte laterali non devono ricevere il focus da tastiera
            card.querySelectorAll('button').forEach((b) => { b.tabIndex = distance === 0 ? 0 : -1; });
        });
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

    function go(i) {
        index = (i + cards.length) % cards.length;
        render();
    }

    prev.onclick = () => go(index - 1);
    next.onclick = () => go(index + 1);

    /* Scorrimento con il dito o con il mouse */
    let startX = null;
    let startY = 0;
    let dragged = false;
    stage.addEventListener('pointerdown', (e) => { startX = e.clientX; startY = e.clientY; dragged = false; });
    stage.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        startX = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            dragged = true;
            go(dx < 0 ? index + 1 : index - 1);
        }
    });
    stage.addEventListener('pointercancel', () => { startX = null; });

    cards.forEach((card, i) => {
        card.addEventListener('click', (e) => {
            if (dragged) { dragged = false; return; }
            if (i !== index) { go(i); return; }
            if (e.target.closest('.dishes')) return;
            setExpanded(card, !card.classList.contains('expanded'));
        });
    });

    window.addEventListener('resize', render);
    render();

    return el('div', { className: 'carousel' },
        stage,
        el('div', { className: 'controls' }, prev, el('div', { className: 'dots' }, ...dots), next)
    );
}

function renderMenu() {
    ['food', 'drink'].forEach((type) => {
        const panel = document.querySelector(`[data-panel="${type}"]`);
        if (!MENU[type].length) {
            panel.append(el('p', { className: 'coming', textContent: 'La lista delle bevande è in arrivo. Intanto chiedi al banco!' }));
            return;
        }
        const cards = MENU[type].map((category) => createCard(
            category.titolo,
            category.nota ? `${category.desc} ${category.nota}` : category.desc,
            category.foto,
            category.piatti.map((dish) => createDish(dish, category))
        ));
        if (type === 'food') cards.push(createExtrasCard());
        panel.append(createCarousel(cards));
    });

    document.getElementById('menuNotes').textContent =
        `* Prodotto surgelato. Per allergie e intolleranze chiedi allo staff prima di ordinare.`;
}

function setupTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach((tab) => {
        tab.onclick = () => {
            tabs.forEach((t) => {
                t.classList.toggle('active', t === tab);
                t.setAttribute('aria-selected', String(t === tab));
            });
            document.querySelectorAll('.panel').forEach((p) =>
                p.classList.toggle('active', p.dataset.panel === tab.dataset.tab));
        };
    });
}

function renderInfo() {
    const days = ['la domenica', 'il lunedì', 'il martedì', 'il mercoledì', 'il giovedì', 'il venerdì', 'il sabato'];
    const { apertura, chiusura, giornoChiusura } = CONFIG.orari;
    document.getElementById('infoOrari').textContent =
        `Tutti i giorni ${apertura} – ${chiusura === '24:00' ? '00:00' : chiusura}\nChiuso ${days[giornoChiusura]}`;
    document.getElementById('infoIndirizzo').textContent =
        [CONFIG.via, CONFIG.citta].filter(Boolean).join('\n');
}

renderMenu();
setupTabs();
renderInfo();
