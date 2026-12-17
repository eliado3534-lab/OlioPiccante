# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primario (confermato):** il ristoratore / titolare di un locale, a cui il sito viene presentato come proposta. Valuta il lavoro dal proprio smartphone durante una demo o una condivisione di link, e deve riconoscere nel sito il proprio locale e i propri contatti.
- **Secondario (inferito):** i clienti finali del ristorante, simulati dal sito dimostrativo — cercano dove mangiare a Roma e vogliono prenotare o chiamare in pochi tap.

## Product Purpose

Sito dimostrativo per un ristorante (attualmente "Olio Piccante", Roma). Serve a mostrare a un ristoratore come potrebbe apparire e funzionare il sito del suo locale: una vetrina credibile con menu digitale e prenotazione immediata. Il successo non è traffico o prenotazioni reali, ma l'approvazione della proposta da parte del ristoratore.

## Positioning

Demo pronta e personalizzabile che sembra il sito reale di un ristorante, con i canali di contatto già funzionanti (WhatsApp e chiamata diretta): il ristoratore può provarla dalla propria mano, non solo guardarla.

## Operating Context

- Presentazione dal vivo o via link, spesso su smartphone (verificare fino a iPhone SE).
- Personalizzazione per cliente: nome, indirizzo, orari, contatti, immagini e voci di menu sono concentrati in un unico file dati, così la demo si adatta a un nuovo locale senza riscrivere i componenti.
- Tutti i contenuti sono in italiano.

## Capabilities and Constraints

- Stack: React 18 + TypeScript + Vite + Tailwind CSS; due route: home e menu (`/menu`), con scroll a sezioni (#menu, #prenota, ...).
- Sezioni home: hero, storia (dal 1956), anteprima menu, ristorante, prenotazione/contatti.
- Menu digitale con categorie Primi, Secondi, Pizze e schede piatto con immagine, descrizione e prezzo.
- CTA di contatto: prenotazione WhatsApp con messaggio preimpostato, chiamata diretta, apertura su Maps.
- Immagini caricate localmente da `./public/images` (vincolo di progetto), con segnaposto in caso di file mancante.
- Testi, contatti e immagini sono centralizzati in `src/data/restaurant.ts` e `src/data/menu.ts`.
- **Dati fittizi (confermato):** nome, indirizzo ("Via del Gusto 56"), anno di fondazione 1956 ed email sono segnaposto. L'indirizzo è esplicitamente etichettato "Indirizzo fittizio" e il sito mostra il badge "Sito dimostrativo".
- La demo evita qualunque affermazione non verificabile su servizi, premi o recensioni.

## Brand Commitments

- Nome in uso: "Ristorante Olio Piccante" (dimostrativo, sostituibile per cliente).
- Voce: caldo, tradizionale, italiano autentico ("dal 1956", "la tradizione ha un sapore"), senza toni aggressivi o da startup.
- Identità dichiarata nel badge "Sito dimostrativo", da mantenere finché la demo non viene adottata.
- Asset esistenti: fotografie del locale e dei piatti in `public/images/`; wordmark/logo del ristorante.

## Evidence on Hand

- Fotografie reali in `public/images/`: tavoli all'aperto e in sala, cliente che mangia, amatriciana, carbonara, pizze, carne.
- Contatti operativi: numero WhatsApp/chiamata +39 3423716606 e link condiviso di Google Maps.
- Nessuna recensione, testimonianza, dato di affluenza o prova sociale: non inventarne.

## Product Principles

1. **Il ristoratore deve riconoscersi.** Prima che bello, il sito deve risultare credibile e concreto per il titolare: il suo nome, i suoi piatti, i suoi contatti.
2. **Prenotare in pochi tap.** WhatsApp e chiamata sono le azioni principali e devono essere sempre raggiungibili, anche su schermi piccoli.
3. **Sostituibile a costo zero.** Tutto ciò che è specifico del locale vive nei dati, non nei componenti: cambiare cliente non deve richiedere un redesign.
4. **Dimostrazione onesta.** Niente fatti inventati su servizi o reputazione; ciò che è fittizio resta etichettato come tale.

## Accessibility & Inclusion

- Verifica mobile fino a iPhone SE (375 px): nessun testo fuori dal contenitore, tab e pulsanti raggiungibili.
- Uso di etichette ARIA per navigazione, tab di categoria e pulsanti, focus visibile, e rispetto di `prefers-reduced-motion` per le animazioni.
