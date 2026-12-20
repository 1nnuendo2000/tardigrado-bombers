# TEST.md — verifica dei 16 criteri di accettazione

## Verifica automatica

Comando: `npm test` (Node.js 22, zero dipendenze).

Risultato corrente: **16 test automatici superati**. È stata inoltre eseguita una simulazione di 360 frame su ciascuno dei 100 stage e di 600 frame sulle modalità sopravvivenza/catena, senza errori di runtime.

| # | Criterio | Evidenza automatica / implementazione | Verifica manuale in Chrome |
|---|---|---|---|
| 1 | Apertura da `index.html` senza errori console | `index.html` e autosufficiente, modulo inline, nessun `<script src>`; test dedicato superato | Aprire il file in Chrome e controllare la console |
| 2 | 60 FPS stabili con 10+ nemici e 3 bombe | Loop fixed timestep 60 Hz; simulazione sopravvivenza/catena senza errori | Attivare Survival, arrivare a 10 nemici e 3 bombe, osservare FPS |
| 3 | Input buffer e coyote time | Costanti a 7 frame; test del salto con buffer superato | Premere Salto poco dopo il bordo di una piattaforma |
| 4 | 100 stage completabili e layout unico | 100 stage, 100 layout distinti, test di vittoria su tutti i 100 stage superato | Giocare alcuni stage di ogni area |
| 5 | 10 macro-aree con regola visibile e meccanica | `AREA_THEMES` e meccaniche metal/slippery/breakable/bouncy/pillow/dark/fragile/plants/conveyor/switches | Verificare una regola per area |
| 6 | 21 nemici con assegnazione logica | 7 specie x 3 tier; tutti usati nei stage; test superato | Osservare T1/T2/T3 di ogni specie |
| 7 | Morte solo per cause consentite; contatto = knockback + 0,5 s stun | Test contatto senza danno superato; cause esplosione/ferimento/veleno/caduta/trappola/schiacciamento/soffocamento implementate | Provocare un contatto e un proiettile |
| 8 | 50 item, 8+8+8+8+9+9, regole pittogrammatiche | Test catalogo, conteggi e 50 icone uniche superato; alone power-up, diamante scintilla, cipolla opaca | Controllare item comuni, diamanti e power-up |
| 9 | Effetti item vincolanti | Test durate e quantità: bombe +1, salto +25%/10 s, velocità 50%/7 s, immunità 3 s, rimbalzo +2 | Raccogliere ogni effetto e osservare HUD |
| 10 | Bombe: 2 rimbalzi → slime → miccia → esplosione | Test parametri 2 rimbalzi, 2,5 s + 0,8 s; accelerazione slime implementata | Lanciare bombe contro muro/pavimento |
| 11 | Camera 70%, solo orizzontale, dead-zone, non push-screen | Livello 548 px, viewport 384 px (70,07%); camera con dead-zone e clamp orizzontale | Muovere il giocatore ai margini e verificare che la camera non lo spinga |
| 12 | 3 vite, respawn, game over, continue illimitati | `PHYSICS.startingLives = 3`; respawn e `continueWorld` implementati | Morire tre volte e usare Continua |
| 13 | Time attack, sopravvivenza, punteggio a catena | Modalità e record implementati; test sopravvivenza superato | Completare un time attack e fare ondate |
| 14 | High score e impostazioni persistono dopo aggiornamento | Test localStorage superato; progressi e record salvati | Cambiare opzioni, refresh e riaprire |
| 15 | Nessuna sfida settimanale o evento a tempo | Nessun sistema di eventi stagionali presente | Controllare menu: solo le 4 modalità richieste |
| 16 | Codice modulare, commentato, zero dipendenze | Moduli ES separati, note nei file, `package.json` senza dipendenze | Controllare struttura e assenza di asset esterni |

## Test manuali consigliati in Chrome

1. Aprire `index.html` con doppio clic e verificare assenza di errori in Console.
2. Premere START, entrare in Campagna e giocare il stage 1.
3. Verificare salto, discesa da piattaforma, buffer e coyote time.
4. Lanciare una bomba: due rimbalzi, slime, miccia visiva/sonora ed esplosione.
5. Verificare che il contatto con un nemico produca solo knockback e stordimento.
6. Raccogliere un diamante, una cipolla e un power-up: scintilla, aspetto povero e alone pulsante.
7. Morire tre volte, usare Continua illimitato e verificare il game over.
8. Provare Time Attack, Sopravvivenza e Catena.
9. Cambiare volume, CRT e remapping, poi aggiornare la pagina.
10. Verificare che la camera scorra solo orizzontalmente con dead-zone.

Nota: nell'ambiente di sviluppo non era disponibile un browser Chrome per eseguire i test manuali grafici; i test automatici e le simulazioni logiche sono stati eseguiti con successo.
