/* Carrello e invio dell'ordine su WhatsApp */

const STORAGE_KEY = 'barley-ordine';
const MAX_QTY = 30;

/* Tutti i calcoli sono in centesimi, per evitare errori di arrotondamento */
const cents = (value) => Math.round(value * 100);
const money = (value) => euro(value / 100);

const dishes = new Map();
[...MENU.food, ...MENU.drink].forEach((category) =>
    category.piatti.forEach((dish) => dishes.set(dish.n, { ...dish, opzioni: category.opzioni, categoria: category.titolo })));

function extrasFor(dish) {
    if (!dish.opzioni) return [];
    return [...(VARIANTI[dish.opzioni] || []), ...AGGIUNTE];
}

/*
 * Nel browser si salvano solo i codici dei piatti: i prezzi vengono sempre
 * riletti da menu.js, così un aggiornamento del listino vale subito.
 */
let cart = loadCart();

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        return saved.filter((line) => dishes.has(line.n) && line.qty > 0 && Array.isArray(line.extras));
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
        /* navigazione privata: il carrello resta solo in memoria */
    }
}

function lineExtras(line) {
    return extrasFor(dishes.get(line.n)).filter((extra) => line.extras.includes(extra.id));
}

/* Nome del piatto con la categoria, utile per le omonimie (es. "Barley") */
function lineName(line) {
    const dish = dishes.get(line.n);
    return `${dish.nome} (n. ${dish.n}, ${dish.categoria})`;
}

function lineTotal(line) {
    const extras = lineExtras(line).reduce((sum, extra) => sum + cents(extra.prezzo), 0);
    return (cents(dishes.get(line.n).prezzo) + extras) * line.qty;
}

const orderForm = document.getElementById('orderForm');
const cartDialog = document.getElementById('cartDialog');
const itemDialog = document.getElementById('itemDialog');
const itemForm = document.getElementById('itemForm');

const orderType = () => orderForm.elements.tipo.value;
const subtotal = () => cart.reduce((sum, line) => sum + lineTotal(line), 0);
const deliveryCost = () => (orderType() === 'consegna' ? cents(CONFIG.ordini.costoConsegna) : 0);
const minimum = () => cents(orderType() === 'consegna' ? CONFIG.ordini.minimoConsegna : CONFIG.ordini.minimoAsporto);

function addToCart(n, extras = [], nota = '') {
    const same = cart.find((line) =>
        line.n === n && line.nota === nota && line.extras.join() === extras.join());
    if (same) same.qty = Math.min(same.qty + 1, MAX_QTY);
    else cart.push({ n, extras, nota, qty: 1 });
    saveCart();
    renderCart();
    showToast(`${dishes.get(n).nome} aggiunto`);
}

let toastTimer;
function showToast(text) {
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 1800);
}

/* ---------- Finestra con varianti e aggiunte ---------- */

let pendingDish = null;

function openItemDialog(dish) {
    pendingDish = dish;
    itemForm.reset();
    document.getElementById('itemTitle').textContent = dish.nome;

    const box = document.getElementById('itemOptions');
    box.replaceChildren();

    box.append(el('fieldset', { className: 'extras' },
        el('legend', { textContent: 'Aggiunte' }),
        ...extrasFor(dish).map((extra) => el('label', {},
            el('input', { type: 'checkbox', name: 'extra', value: extra.id }),
            el('span', { textContent: extra.nome }),
            el('span', { className: 'dish-price', textContent: '+ ' + euro(extra.prezzo) })
        ))
    ));

    if (dish.opzioni === 'hamburger') {
        const select = el('select', { name: 'carne' },
            el('option', { value: '', textContent: 'Hamburger (come da menu)' }),
            el('option', { value: 'Con petto di pollo', textContent: 'Petto di pollo' }),
            el('option', { value: 'Con würstel', textContent: 'Würstel' })
        );
        box.prepend(el('label', { className: 'field' }, 'Carne', select));
    }

    updateItemPrice();
    itemDialog.showModal();
}

function selectedExtras() {
    return [...itemForm.querySelectorAll('input[name="extra"]:checked')].map((input) => input.value);
}

function updateItemPrice() {
    const total = lineTotal({ n: pendingDish.n, extras: selectedExtras(), qty: 1 });
    document.getElementById('itemSubmit').textContent = `Aggiungi · ${money(total)}`;
}

itemForm.addEventListener('change', updateItemPrice);

itemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const carne = itemForm.elements.carne ? itemForm.elements.carne.value : '';
    const nota = [carne, itemForm.elements.nota.value.trim()].filter(Boolean).join(' · ');
    addToCart(pendingDish.n, selectedExtras(), nota);
    itemDialog.close();
});

document.getElementById('menu').addEventListener('click', (e) => {
    const button = e.target.closest('[data-add]');
    if (!button) return;
    const dish = dishes.get(Number(button.dataset.add));
    if (dish.opzioni) openItemDialog(dish);
    else addToCart(dish.n);
});

/* ---------- Orari (sempre quelli italiani, anche se il telefono è su un altro fuso) ---------- */

const toMinutes = (time) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
};

function nowInItaly() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));

    return {
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday),
        minutes: Number(parts.hour) * 60 + Number(parts.minute)
    };
}

const isClosedToday = () => nowInItaly().day === CONFIG.orari.giornoChiusura;

/* ---------- Carrello ---------- */

function renderCart() {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const counter = document.getElementById('cartCount');
    counter.textContent = count;
    counter.hidden = count === 0;
    document.getElementById('cartLabel').textContent = count > 0 ? 'Il tuo ordine' : 'Ordina ora';
    document.getElementById('cartEmpty').hidden = cart.length > 0;
    orderForm.hidden = cart.length === 0;

    document.getElementById('cartLines').replaceChildren(...cart.map((line, i) => {
        const details = [...lineExtras(line).map((extra) => '+ ' + extra.nome), line.nota].filter(Boolean).join(', ');
        const step = (label, delta, text) => {
            const button = el('button', { type: 'button', className: 'step', textContent: text });
            button.setAttribute('aria-label', label);
            button.onclick = () => {
                line.qty = Math.min(line.qty + delta, MAX_QTY);
                if (line.qty <= 0) cart.splice(i, 1);
                saveCart();
                renderCart();
            };
            return button;
        };
        return el('li', {},
            el('div', { className: 'dish-text' },
                el('span', { className: 'dish-name', textContent: dishes.get(line.n).nome }),
                details && el('span', { className: 'dish-desc', textContent: details })
            ),
            el('div', { className: 'qty' },
                step('Togli uno', -1, '−'),
                el('span', { textContent: line.qty }),
                step('Aggiungi uno', 1, '+')
            ),
            el('span', { className: 'dish-price', textContent: money(lineTotal(line)) })
        );
    }));

    updateTotals();
}

function updateTotals() {
    const delivery = orderType() === 'consegna';
    document.getElementById('addressField').hidden = !delivery;
    document.getElementById('deliveryRow').hidden = !delivery;
    document.getElementById('subtotal').textContent = money(subtotal());
    document.getElementById('delivery').textContent = money(deliveryCost());
    document.getElementById('total').textContent = money(subtotal() + deliveryCost());

    const closed = isClosedToday();
    const missing = minimum() - subtotal();
    let message = '';
    if (closed) message = 'Oggi siamo chiusi: non possiamo ricevere ordini.';
    else if (missing > 0) message = `Ordine minimo ${money(minimum())}: aggiungi ancora ${money(missing)}.`;

    document.getElementById('orderAlert').textContent = message;
    document.getElementById('orderSubmit').disabled = message !== '';
}

/* Restituisce il primo errore del modulo, oppure null */
function validate(data) {
    if (!data.nome) return ['nome', 'Scrivi il tuo nome.'];
    if (data.telefono.replace(/\D/g, '').length < 8) return ['telefono', 'Scrivi un numero di telefono valido.'];
    if (data.tipo === 'consegna' && !data.indirizzo) return ['indirizzo', 'Scrivi l\'indirizzo di consegna.'];

    const now = nowInItaly().minutes;
    const open = toMinutes(CONFIG.orari.apertura);
    const close = toMinutes(CONFIG.orari.chiusura);
    if (data.orario) {
        const wanted = toMinutes(data.orario);
        if (wanted < open || wanted > close) return ['orario', `Scegli un orario tra le ${CONFIG.orari.apertura} e le ${CONFIG.orari.chiusura}.`];
        if (wanted < now) return ['orario', 'L\'orario scelto è già passato.'];
    } else if (now >= close) {
        return ['orario', 'Per oggi la cucina è chiusa.'];
    }
    return null;
}

function buildMessage(data) {
    const delivery = data.tipo === 'consegna';
    const open = nowInItaly().minutes >= toMinutes(CONFIG.orari.apertura);
    const lines = [
        `*Nuovo ordine – ${CONFIG.nome}*`,
        delivery ? 'CONSEGNA A DOMICILIO' : 'ASPORTO',
        `Orario: ${data.orario || (open ? 'il prima possibile' : 'il prima possibile dopo l\'apertura')}`,
        '',
        `Nome: ${data.nome}`,
        `Telefono: ${data.telefono}`
    ];
    if (delivery) lines.push(`Indirizzo: ${data.indirizzo}`);
    lines.push('');

    cart.forEach((line) => {
        lines.push(`${line.qty} x ${lineName(line)} – ${money(lineTotal(line))}`);
        lineExtras(line).forEach((extra) => lines.push(`   + ${extra.nome}`));
        if (line.nota) lines.push(`   Nota: ${line.nota}`);
    });

    lines.push('', `Piatti: ${money(subtotal())}`);
    if (delivery) lines.push(`Consegna: ${money(deliveryCost())}`);
    lines.push(`*Totale: ${money(subtotal() + deliveryCost())}*`);
    lines.push(delivery ? 'Pagamento alla consegna' : 'Pagamento al ritiro');
    if (data.note) lines.push('', `Richieste: ${data.note}`);

    return lines.join('\n');
}

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cart.length) return;
    updateTotals();
    if (document.getElementById('orderSubmit').disabled) return;

    const data = Object.fromEntries(['tipo', 'nome', 'telefono', 'indirizzo', 'orario', 'note']
        .map((name) => [name, orderForm.elements[name].value.trim()]));

    const error = validate(data);
    if (error) {
        document.getElementById('orderAlert').textContent = error[1];
        orderForm.elements[error[0]].focus();
        return;
    }

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(buildMessage(data))}`;
    document.getElementById('waLink').href = url;
    document.getElementById('waFallback').hidden = false;
    window.open(url, '_blank', 'noopener');
});

/* Se l'ordine cambia, il vecchio link WhatsApp non è più valido */
function hideFallback() {
    document.getElementById('waFallback').hidden = true;
}

orderForm.addEventListener('input', hideFallback);
orderForm.addEventListener('change', () => { hideFallback(); updateTotals(); });
document.getElementById('cartLines').addEventListener('click', hideFallback);

document.getElementById('clearCart').onclick = () => {
    cart = [];
    saveCart();
    renderCart();
};

document.getElementById('cartButton').onclick = () => {
    // Carrello vuoto: "Ordina ora" porta al menu
    if (!cart.length) {
        document.getElementById('menu').scrollIntoView();
        return;
    }
    renderCart();
    cartDialog.showModal();
};

document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
        // Chiude con la × o toccando lo sfondo, non il margine interno della finestra
        const box = dialog.getBoundingClientRect();
        const outside = e.target === dialog &&
            (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom);
        if (outside || e.target.closest('[data-close]')) dialog.close();
    });
});

renderCart();
