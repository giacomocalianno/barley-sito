/*
 * IL MENU
 * Per cambiare un prezzo o un piatto basta modificare questo file.
 *
 * Ogni piatto:  { n: 203, nome: 'Cheese Bacon', desc: 'ingredienti', prezzo: 6.10 }
 *   n         numero del menu cartaceo: deve essere UNICO, il carrello lo usa per riconoscere il piatto
 *   desc      facoltativa
 *   surgelato true per mostrare l'asterisco
 *
 * Ogni categoria può avere:  opzioni: 'hamburger' | 'panino' | 'aggiunte'
 * per far scegliere al cliente varianti e aggiunte prima di mettere il piatto nel carrello.
 */
const MENU = {
    food: [
        {
            titolo: 'Antipasti e Stuzzicherie',
            desc: 'Selezione di sfiziosità e taglieri perfetti per iniziare al meglio.',
            foto: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop',
            piatti: [
                { n: 99, nome: 'Carpaccio di bresaola', desc: 'Servito con rucola, grana, olio e limone', prezzo: 7.50 },
                { n: 100, nome: 'Tagliere di salumi', desc: 'Prosciutto crudo di Parma, capocollo martinese D.O.P., pancetta pepata e salame', prezzo: 9.50 },
                { n: 102, nome: 'Nuggets di pollo artigianali', desc: 'Straccetti di pollo fritti', prezzo: 6.00 },
                { n: 103, nome: 'Anelli di cipolla', prezzo: 3.70, surgelato: true },
                { n: 105, nome: 'Patate caserecce', prezzo: 4.00, surgelato: true },
                { n: 106, nome: 'Patatine fritte', prezzo: 4.50, surgelato: true },
                { n: 107, nome: 'Crocchette', prezzo: 4.00, surgelato: true },
                { n: 108, nome: 'Panzerottini', prezzo: 4.00, surgelato: true },
                { n: 109, nome: 'Olive ascolane', prezzo: 4.00, surgelato: true },
                { n: 110, nome: 'Tris di patatine, panzerottini e crocchette', prezzo: 5.00, surgelato: true },
                { n: 111, nome: 'Fonduta di formaggio', desc: 'Ns. produzione, 16 pz', prezzo: 4.20 },
                { n: 112, nome: 'Nachos con crema di formaggio', prezzo: 4.00 },
                { n: 113, nome: 'Nachos alla salsa messicana', prezzo: 4.00 },
                { n: 114, nome: 'Nachos con salsa mex e crema di formaggi', prezzo: 4.50 },
                { n: 115, nome: 'Barley chicken wings artigianali (6 pz)', desc: 'Alette di pollo speziate e fritte, servite con salsa BBQ', prezzo: 6.80 },
                { n: 116, nome: 'Pinsa mortadella e pistacchio', desc: 'Mortadella, stracciatella, granella di pistacchio', prezzo: 8.50 },
                { n: 117, nome: 'Pinsa capocollo', desc: 'Capocollo, stracciatella, pomodori secchi', prezzo: 8.50 },
                { n: 118, nome: 'Pinsa crudo', desc: 'Crudo, pomodorini, rucola, bocconcini', prezzo: 8.50 }
            ]
        },
        {
            titolo: 'Hamburger Artigianali',
            desc: 'Carni selezionate alla griglia e abbinamenti di gusto unici.',
            foto: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            opzioni: 'hamburger',
            nota: 'Tutti i panini sono disponibili anche con petto di pollo o würstel.',
            piatti: [
                { n: 203, nome: 'Cheese Bacon', desc: 'Pane, hamburger, bacon grigliato, cheddar', prezzo: 6.10 },
                { n: 205, nome: 'Strong', desc: 'Pane, hamburger, bacon grigliato, cipolla grigliata, mozzarella', prezzo: 6.50 },
                { n: 2006, nome: 'Queen 2', desc: 'Pane, hamburger, funghi porcini, scaglie di grana, pancetta croccante', prezzo: 7.30 },
                { n: 800, nome: 'Mushroom Burger', desc: 'Pane, hamburger, funghi porcini, speck, crema di formaggi', prezzo: 7.30 },
                { n: 801, nome: 'Crispy Bacon', desc: 'Pane, hamburger, mozzarella, pomodoro, bacon grigliato', prezzo: 7.20 },
                { n: 802, nome: 'Particular', desc: 'Pane, hamburger, scamorza affumicata, speck, funghi cardoncelli', prezzo: 7.20 },
                { n: 803, nome: "Valle d'Itria", desc: 'Pane, hamburger, capocollo di Martina D.O.P., stracciatella e pomodori secchi', prezzo: 7.20 },
                { n: 804, nome: 'Murgese', desc: 'Pane, hamburger, caciocavallo alla piastra, pomodori secchi, pesto di pistacchio', prezzo: 7.20 },
                { n: 805, nome: 'Bolognese', desc: 'Pane, hamburger, emmenthal, mortadella di Bologna grigliata, anelli di cipolla', prezzo: 7.20 },
                { n: 807, nome: 'Romano', desc: 'Pane, hamburger, guanciale croccante, crema di pecorino, cardoncelli trifolati', prezzo: 7.50 }
            ]
        },
        {
            titolo: 'Panini',
            desc: 'Grandi classici e ricette speciali servite in pane fragrante.',
            foto: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop',
            opzioni: 'panino',
            piatti: [
                { n: 208, nome: 'King Chicken', desc: 'Pane, cotoletta di pollo artigianale, mozzarella, speck', prezzo: 6.10 },
                { n: 209, nome: 'William', desc: 'Pane, cotoletta di pollo artigianale, insalata, pomodoro, cheddar, prosciutto crudo di Parma', prezzo: 6.20 },
                { n: 217, nome: 'Valtellina', desc: 'Pane, bresaola, rucola, scaglie di Grana Padano', prezzo: 6.00 },
                { n: 218, nome: 'Pulled Pork', desc: 'Pane, pulled pork ns. produzione, cheddar, cavolo rosso e chips di cipolla croccante', prezzo: 7.50 },
                { n: 231, nome: 'Gambero', desc: 'Pane, gamberi, cavolo cappuccio marinato, avocado, philadelphia', prezzo: 8.00 },
                { n: 232, nome: 'Salmone', desc: 'Pane, salmone scottato, verdure al wok, mandorle a fette, cuor di burrata', prezzo: 8.00 },
                { n: 314, nome: 'Fesa Gourmet', desc: 'Mozzarella, fesa di tacchino di ns. produzione, scaglie di grana, rucola, olio e limone', prezzo: 6.20 },
                { n: 315, nome: 'Roast Beef Gourmet', desc: 'Roast beef di ns. produzione, crema di formaggi artigianale, funghi porcini', prezzo: 6.80 },
                { n: 600, nome: 'Vegetarian Burger', desc: 'Pane, hamburger vegetariano, insalata, pomodoro, cheddar, guacamole', prezzo: 6.20 },
                { n: 602, nome: 'Vegetarian Roll', desc: 'Piadina arrotolata con hamburger vegetariano, insalata, cheddar, salsa guacamole', prezzo: 6.50 }
            ]
        },
        {
            titolo: 'Piadine',
            desc: 'Sottili, calde e farcite con ingredienti freschissimi.',
            foto: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop',
            opzioni: 'aggiunte',
            piatti: [
                { n: 305, nome: 'Pulled Roll', desc: 'Piadina arrotolata, pulled pork, BBQ, mais, cheddar, cavolo, cipolla croccante', prezzo: 7.50 },
                { n: 307, nome: 'Bologna', desc: 'Mortadella Bologna I.G.P., emmenthal, mozzarella', prezzo: 6.00 },
                { n: 308, nome: 'Philadelphia', desc: 'Prosciutto crudo di Parma, formaggio philadelphia, rucola', prezzo: 6.20 },
                { n: 310, nome: 'Barley', desc: 'Cotoletta di pollo artigianale, insalata, pomodoro, patatine fritte, mozzarella (servita su piadina aperta)', prezzo: 7.00 },
                { n: 311, nome: 'Martinese', desc: 'Capocollo di Martina Franca D.O.P., stracciatella, pomodorini secchi', prezzo: 6.20 },
                { n: 313, nome: 'Chicken Roll', desc: 'Piadina arrotolata con petto di pollo grigliato, bacon grigliato, insalata, cheddar, salsa messicana', prezzo: 7.00 }
            ]
        },
        {
            titolo: 'Insalatone',
            desc: 'Fresche, leggere e ricche di elementi nutritivi bilanciati.',
            foto: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
            opzioni: 'aggiunte',
            piatti: [
                { n: 700, nome: 'Leggera', desc: 'Insalata, radicchio, rucola, carote, mais, pomodori, condimento della casa', prezzo: 5.60 },
                { n: 701, nome: 'Sfiziosa', desc: 'Insalata, radicchio, rucola, carote, mais, bacon grigliato, mozzarella, condimento della casa', prezzo: 6.90 },
                { n: 702, nome: 'Delicata', desc: 'Insalata, radicchio, rucola, carote, mais, prosciutto crudo di Parma, mozzarella, condimento della casa', prezzo: 6.90 },
                { n: 703, nome: 'Ruspante', desc: 'Insalata, radicchio, rucola, carote, mais, bacon grigliato, petto di pollo, condimento della casa', prezzo: 7.40 },
                { n: 704, nome: 'Roast Beef', desc: 'Insalata, radicchio, rucola, carote, mais, roast beef di ns. produzione, mozzarella, condimento della casa', prezzo: 7.30 },
                { n: 705, nome: 'Saporita', desc: 'Insalata, radicchio, rucola, carote, mais, pomodori, tonno, olive nere, condimento della casa', prezzo: 7.30 },
                { n: 706, nome: 'Nordica', desc: 'Insalata, radicchio, rucola, carote, mais, pomodori, bresaola, scaglie di Grana Padano, condimento della casa', prezzo: 7.40 },
                { n: 707, nome: 'Fumè', desc: 'Insalata, radicchio, rucola, carote, mais, speck, scamorza affumicata, condimento della casa', prezzo: 7.20 },
                { n: 708, nome: 'Barley', desc: 'Insalata, radicchio, rucola, carote, mais, pomodori, olive nere, fesa di tacchino di ns. produzione, condimento della casa', prezzo: 7.30 },
                { n: 709, nome: 'Ortolana', desc: 'Insalata, radicchio, rucola, carote, mais, melanzane e zucchine grigliate, condimento della casa', prezzo: 7.20 },
                { n: 710, nome: 'Vegetariana', desc: 'Insalata, radicchio, rucola, carote, mais, hamburger vegetariano a strisce, condimento della casa', prezzo: 7.30 }
            ]
        },
        {
            titolo: 'Secondi Piatti',
            desc: 'Tagli di carne prelibati e portate principali gustose.',
            foto: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
            opzioni: 'aggiunte',
            piatti: [
                { n: 402, nome: 'Stinco di maiale artigianale alla birra', desc: 'A cottura lenta, marinato alla birra Weiss, servito con patate caserecce', prezzo: 12.00 },
                { n: 403, nome: 'Angus burger al pepe verde', desc: 'Hamburger artigianale di Black Angus da 300 gr con salsa al pepe verde, servito con patate caserecce', prezzo: 12.00 },
                { n: 404, nome: 'Barbecue ribs', desc: 'Costine di maiale arrosto in salsa BBQ, servite con patate caserecce', prezzo: 11.00 },
                { n: 405, nome: 'Pollo alla mediterranea', desc: 'Grigliato e marinato con birra blanche, servito con patate caserecce', prezzo: 9.00 },
                { n: 406, nome: 'Tagliata di pollo', desc: 'Con rucola, pomodorini, grana, mais, condimento della casa', prezzo: 8.50 },
                { n: 407, nome: 'Angus burger', desc: 'Hamburger artigianale di Black Angus da 300 gr alla griglia, servito con patate caserecce', prezzo: 11.00 },
                { n: 408, nome: 'Entrecote di Angus 300/350 gr', desc: 'Alla griglia, servita con patate caserecce', prezzo: 14.00 },
                { n: 409, nome: 'Entrecote di Angus ai funghi porcini', desc: '300/350 gr, servita con patate caserecce', prezzo: 15.00 },
                { n: 410, nome: 'Entrecote di Angus con salsa al pistacchio', desc: '300/350 gr', prezzo: 15.00 },
                { n: 601, nome: 'Vegetarian dish', desc: 'Hamburger vegetariano accompagnato da crema al formaggio, melanzane e zucchine alla griglia', prezzo: 7.50 },
                { n: 604, nome: 'Scamorza affumicata con melanzane grigliate', prezzo: 7.00 },
                { n: 605, nome: 'Scamorza affumicata con zucchine grigliate', prezzo: 7.00 },
                { n: 606, nome: 'Scamorza affumicata con funghi porcini', prezzo: 7.50 }
            ]
        }
    ],

    /*
     * BEVANDE: lista non ancora disponibile.
     * Quando c'è, aggiungere qui le categorie con la stessa forma del cibo, per esempio:
     * { titolo: 'Birre alla spina', desc: '...', foto: 'assets/images/birra.jpg',
     *   piatti: [ { n: 9001, nome: '...', desc: '...', prezzo: 0 } ] }
     * Finché la lista è vuota il sito mostra "in arrivo".
     */
    drink: []
};

/* Aggiunte a pagamento. L'id deve essere unico. */
const AGGIUNTE = [
    { id: 'salumi', nome: 'Salumi', prezzo: 1.50 },
    { id: 'bresaola', nome: 'Bresaola e roast beef', prezzo: 2.50 },
    { id: 'mozzarella', nome: 'Mozzarella', prezzo: 1.50 },
    { id: 'grana', nome: 'Grana', prezzo: 1.50 },
    { id: 'tonno', nome: 'Tonno', prezzo: 2.00 },
    { id: 'patatine-dentro', nome: 'Patatine (nel panino)', prezzo: 1.00 },
    { id: 'patatine-fuori', nome: 'Patatine (accanto al panino)', prezzo: 1.50 },
    { id: 'pollo', nome: 'Pollo o cotoletta', prezzo: 2.50 },
    { id: 'hamburger', nome: 'Hamburger', prezzo: 2.50 },
    { id: 'veg', nome: 'Hamburger vegetale', prezzo: 2.00 },
    { id: 'stracciatella', nome: 'Stracciatella', prezzo: 1.50 },
    { id: 'philadelphia', nome: 'Philadelphia', prezzo: 1.50 },
    { id: 'porcini', nome: 'Porcini', prezzo: 2.50 },
    { id: 'scamorza', nome: 'Scamorza affumicata', prezzo: 1.50 },
    { id: 'formaggio-fuso', nome: 'Ciotola formaggio fuso', prezzo: 1.00 },
    { id: 'mango-habanero', nome: 'Ciotola mango habanero', prezzo: 1.00 },
    { id: 'guacamole', nome: 'Ciotola guacamole', prezzo: 1.00 }
];

/* Varianti proposte solo per alcune categorie */
const VARIANTI = {
    hamburger: [
        { id: 'puccia', nome: 'In puccia', prezzo: 2.00 },
        { id: 'doppio', nome: 'Doppio hamburger', prezzo: 2.50 },
        { id: 'celiaci', nome: 'Panino per celiaci', prezzo: 2.50 }
    ],
    panino: [
        { id: 'celiaci', nome: 'Panino per celiaci', prezzo: 2.50 }
    ]
};
