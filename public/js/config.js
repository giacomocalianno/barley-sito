/*
 * DATI DEL PUB
 * Orari, contatti e regole per gli ordini. I prezzi in euro usano il punto: 1.50
 */
const CONFIG = {
    nome: 'Barley Pub',

    // Numero WhatsApp che riceve gli ordini: prefisso 39, senza spazi né "+"
    whatsapp: '393314537273',

    // Via e numero civico. Se è vuoto, il sito mostra solo la città e la mappa.
    via: 'Via Leonardantonio Fullone, 58/c',
    citta: '74015 Martina Franca TA',

    orari: {
        apertura: '20:00',
        chiusura: '24:00',      // 24:00 = mezzanotte
        giornoChiusura: 3       // 0 = domenica, 1 = lunedì ... 3 = mercoledì
    },

    ordini: {
        costoConsegna: 1.50,
        minimoConsegna: 15.00,  // calcolato sui piatti, senza il costo di consegna
        minimoAsporto: 0
    }
};
