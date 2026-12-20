# Tardigrado Bombers

Arcade 2D single-player in italiano, realizzato con JavaScript ES2022, Canvas 2D e Web Audio API. Non usa framework, librerie, bundler, asset esterni o file audio/immagine esterni.

## Avvio

Apri **`index.html` direttamente in Google Chrome**. La pagina e autosufficiente: non richiede un server, installazioni o build.

I moduli ES restano separati in `engine/`, `game/`, `audio/` e `ui/`. Per aggirare il blocco CORS di Chrome sui moduli caricati da `file://`, `index.html` contiene la stessa applicazione in un modulo inline; non e necessario alcun strumento di build per giocare.

## Comandi

- Frecce o WASD: movimento e menu
- Z o J: salto, conferma, START
- X o K: lancia bomba, annulla
- Discesa da una piattaforma: Giù + Salto
- Discesa rapida in aria: Giù + Salto una volta per salto
- Esc o P: pausa
- Gamepad standard: D-pad/analogico, A salto/conferma, B bomba/annulla, Start pausa/conferma

In Opzioni e possibile regolare SFX, musica, screen shake, filtro CRT e rimappare i tasti base.

## Modalita

- **Campagna**: 100 stage, 10 macro-aree da 10 livelli, progressi salvati.
- **Time attack**: un stage singolo con classifica locale dei migliori 5 tempi.
- **Sopravvivenza**: ondate infinite in un'arena fissa con record di ondata.
- **Punteggio a catena**: moltiplicatore per uccisioni rapide o multiple con una stessa esplosione, con record locale.

## Struttura

```text
index.html              App autosufficiente per apertura diretta in Chrome
main.js                 Macchina a stati, menu, modalita e persistenza
engine/                 Loop, input, canvas, storage, font pixel, utility
audio/audio.js          SFX sintetizzati e due track musicali procedurali
game/config.js          Costanti, fisica e regole delle macro-aree
game/items.js           50 item e distribuzioni 8+8+8+8+9+9
game/item-art.js        Icone pixel e regole pittogrammatiche
game/enemies.js         7 specie x 3 tier = 21 nemici
game/level-schema.js    Schema dei dati dei stage
game/levels-a.js        Stage 1-50 disegnati a mano
game/levels-b.js        Stage 51-100 e arena sopravvivenza
game/entities.js        Factory di player, nemico, bomba, item e particelle
game/world.js           Fisica, AI, bombe, item, camera e meccaniche di zona
game/render.js          Rendering Canvas 2D procedurale
ui/screens.js           Titolo, mappe, HUD, pause, opzioni e classifiche
tests/                  Test automatici Node, senza dipendenze
TEST.md                 Verifica dei 16 criteri di accettazione
```

I 100 layout sono dati espliciti in `game/levels-a.js` e `game/levels-b.js`: non esiste un generatore procedurale di livelli.

## Test

Richiede Node.js 22 o superiore, ma il gioco non ha dipendenze:

```bash
npm test
```

I test verificano catalogo item, 21 nemici, 100 layout distinti, buffer/coyote, bombe, contatto senza danno, esplosioni, persistenza, sopravvivenza e condizione di vittoria di tutti i stage. Vedi `TEST.md` per la checklist dei 16 criteri e per i test manuali in Chrome.
