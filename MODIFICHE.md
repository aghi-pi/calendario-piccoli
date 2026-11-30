# Calendario dell’Avvento 2026: cosa è cambiato e come si usa

## Come usarlo
1. Ottimizza i media: metti gli originali in `originali/` chiamandoli `1`, `2`… `24` e lancia `python3 ottimizza.py` (serve `pip install pillow pillow-heif` e ffmpeg). Ottieni `images/N.jpg` o `images/N.mp4`, anche da .heic e .mov dell’iPhone.
2. Modifica `data.json`: per ogni giorno basta `text` (e `title` se vuoi). Se manca `src`, il sito usa `images/N.jpg`; per un video scrivi `"src": "images/3.mp4"`.
   - Più foto nello stesso giorno: `"gallery": ["images/12.jpg", "images/12b.jpg"]`
   - Audio: `"audio": "images/7.m4a"`. Copertina video: `"poster": "images/3.jpg"`
3. In `config` imposta titolo, sottotitolo, `year`, `shuffle` (finestre in ordine sparso o 1→24).
4. Testa senza cambiare la data: `index.html?preview=15` (o `?preview=all`). **Prima di mandarle il link metti `"preview": false`.**
5. Pubblica con GitHub Pages. Su iPhone: Safari → Condividi → “Aggiungi alla schermata Home” (si apre a schermo intero).

## Novità
- Grafica nuova: finestre di notte che si accendono quando le apri; quella di oggi pulsa piano.
- Le finestre già aperte restano accese (salvato sul telefono). Toccando un giorno futuro compare il messaggio “Ancora N giorni”.
- Si scorre tra i giorni sbloccati con swipe o frecce; il 24 ha una pioggia di cuori.
- Giorni con titolo, testo lungo, più foto o audio.
- Calendario sparso ma sempre uguale ogni volta che lo si apre (`shuffle`).

## Correzioni e ottimizzazioni
- Nessuna risorsa esterna: rimossi Google Fonts e texture esterna, quindi non dipende da altri siti. Il gradiente di sfondo ora si vede (prima era sovrascritto).
- Messaggio chiaro se `data.json` non si carica.
- Pensato per iPhone: aree sicure del notch, `playsinline`, precaricamento leggero, video fermati alla chiusura.
- Tastiera, Esc e `alt` sulle immagini; animazioni disattivate se il sistema lo chiede.
- `ottimizza.py` riduce foto (max 1600 px) e video (max 1080 px, H.264).

## Limiti noti
Lo sblocco usa la data del telefono, e con repo pubblico i file restano raggiungibili a chi conosce l’indirizzo: è una scelta accettata, ma è giusto saperlo. Le immagini attuali sono segnaposto da sostituire.
