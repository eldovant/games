# ELDOVANT, portale dei giochi

Ogni gioco è un mondo in 3D: si viaggia da uno all'altro lungo l'orizzonte in basso. È un sito statico per GitHub Pages: nessun server, nessuna compilazione. Quello che è in questa cartella è il sito.

    index.html         la pagina
    games.json         l'elenco dei giochi: è l'unico file da modificare per aggiungerne uno
    404.html           la pagina per gli indirizzi sbagliati
    assets/portal.js   testi, navigazione, suono, catalogo
    assets/world.js    lo spazio 3D: emblema, viaggio, eclissi
    divide/            il gioco DIVIDE, cioè games.eldovant.com/divide
    divide/cover/      le sue immagini e il suo mondo 3D
    CNAME              il dominio del portale

## Mettere il portale in rete la prima volta

1. Su GitHub crea un repository **pubblico**, per esempio `eldovant-games`. Con il piano gratuito Pages funziona solo con repository pubblici.
2. Premi *Add file*, poi *Upload files*, trascina **il contenuto** di questa cartella (non la cartella stessa) e conferma con *Commit changes*.
3. *Settings*, *Pages*: in *Source* scegli *Deploy from a branch*, poi `main` e `/ (root)`, e salva.
4. Nella stessa pagina, in *Custom domain*, scrivi `games.eldovant.com` e salva.
5. Dove gestisci i DNS di eldovant.com aggiungi un record: tipo `CNAME`, nome `games`, valore `TUONOME.github.io` (il tuo nome utente GitHub, senza il nome del repository).
6. Quando GitHub conferma il dominio, attiva *Enforce HTTPS*. Possono servire da pochi minuti a un giorno.

## Aggiungere un gioco

**Gioco per il browser.** Crea una cartella con il nome che vuoi nell'indirizzo, in minuscolo e senza spazi, e mettici tutti i file del gioco, con `index.html` al primo livello. La cartella `nuovo-gioco` diventa `games.eldovant.com/nuovo-gioco`.

**Gioco da scaricare o su un'altra piattaforma** (Roblox, Steam, itch.io). Basta una cartella per le immagini: in `link` va l'indirizzo completo della pagina del gioco.

Poi apri `games.json` e aggiungi una voce dentro `games`, separata da una virgola da quella precedente:

    {
      "title": "NUOVO GIOCO",
      "group": "browser",
      "status": "released",
      "link": "nuovo-gioco/",
      "wide": "nuovo-gioco/cover/wide.webp",
      "tall": "nuovo-gioco/cover/tall.webp",
      "sky": ["#3a240c", "#101c3a"],
      "it": { "line": "Una frase.", "about": "Un paragrafo.", "facts": { "Dove": "Computer" } },
      "en": { "line": "One sentence.", "about": "One paragraph.", "facts": { "Where": "Computer" } }
    }

La nuova tappa del viaggio, il punto sull'orizzonte e la copertina nel catalogo compaiono da soli.

- `group`: `browser`, `download` oppure `platform`. I gruppi sono in cima al file e se ne possono aggiungere.
- `status`: `released` (disponibile), `development` (in sviluppo), `announced` (annunciato). Senza `link` il pulsante non compare.
- `wide`: copertina orizzontale, 2400 x 1004. `tall`: verticale, 1280 x 1600, per i telefoni. Senza testo dentro: il titolo lo mette il portale. Soggetto a destra o al centro, lato sinistro calmo.
- `sky` (facoltativo): i due colori della luce nello spazio attorno al gioco, a sinistra e a destra.
- `world` (facoltativo): un mondo 3D fatto apposta, come `divide/cover/world.js`. Senza, la copertina appare su un grande schermo curvo sospeso nello spazio.
- `links` (facoltativo): altri collegamenti, per esempio `[{ "it": "Su itch.io", "en": "On itch.io", "url": "https://..." }]`.
- I primi due `facts` si vedono accanto al mondo, gli altri nella scheda.

Se dopo una modifica il catalogo non si carica, quasi sempre manca o avanza una virgola in `games.json`.

## Aggiornare DIVIDE

Sostituisci i file dentro `divide/` con quelli della nuova versione, lasciando la cartella `cover/`.

## Quando ci sarà un server

L'indirizzo resta `games.eldovant.com/divide`. Cambia solo il record DNS di `games`, che punterà al server invece che a GitHub; il server ospiterà sia questo catalogo sia DIVIDE con le partite online e gli acquisti. Fino ad allora il gioco dice che online e acquisti sul sito non sono attivi.
