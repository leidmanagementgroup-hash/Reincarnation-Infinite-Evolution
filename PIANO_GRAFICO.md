# Piano grafico di Reincarnation — Infinite Evolution

Direzione artistica e tecnica per [l’Aggiornamento 5](MEGA_CITY_OVERHAUL.md). La prima prova riguarda la Piazza delle Quattro Lenti a Velaris, il ponte sul canale e l’accesso al Mercato dei Venti. La build integrata `875ac74` serve da riferimento per il confronto.

Per terreni, vegetazione e architettura fuori da Velaris, consulta il [World Art Overhaul](WORLD_ART_OVERHAUL.md). Il riferimento principale è la scena della Valle di Vela indicata dall’utente. La luce del mondo aperto (`world-light.js`) segue le stesse condizioni del passo 2: aloni precalcolati, al massimo otto attivi, `prefers-reduced-motion` ed effetti ridotti rispettati; Velaris e gli interni mantengono la propria luce. Dal branch `claude/world-art-cava-fenditura` l'atmosfera si applica prima degli avvisi di combattimento (`Game.drawFX`), come previsto dalle condizioni del passo 2.

## Medieval Fantasy Cities · Pilota di Confluenza

Il riferimento è `main` `98907a8`. Le scene si confrontano a pari seme, ora e camera. Il pilota è stato sviluppato su `codex/medieval-fantasy-cities` e integrato su `main` da `f789816`.

| Incremento | Cambio visibile | Banca di prova |
|---|---|---|
| 1 · Silhouette e facciate | I volumi indicano la funzione. Merli per la rocca, vetrate e lanterne per studio e culto, camini e balconi per locande, tende per i mercati, quadrante per la torre. I materiali delle cinque tradizioni caratterizzano sei quartieri. | Facciate prima e dopo in Edge, verifica delle soglie e degli ingombri. |
| 2 · Materiali, luce e interni | Pavimenti di quartiere, aiuole, riflessi e ombre con i pennelli Canvas e le cache già disponibili. Finiture di funzione negli interni, con motivi riconoscibili e piante preesistenti. | Confronto diurno e notturno, configurazione a effetti ridotti, salvataggi e benchmark in movimento. |
| 3 · Filoni | Ardesia nel piazzale, pietra e giardini alla Corte dei Larici, mattoni e intelaiature al Cortile delle Botteghe. | Confronto diurno e notturno e geometria storica verificata. |
| 4 · Calis | Cupole di calce, terrazze a mosaico, stoffe al mercato, ardesia e riflessi ai moli. | Confronto in Edge, percorribilità dei pontili e prestazioni in movimento. |
| 5 · Piante interne | Nove varianti, dalle ali delle botteghe alla biblioteca e alla Capitaneria. | Ripresa delle partite v7, verifica delle soglie e accesso ai servizi. |

I primi due incrementi sono disponibili su `main`. Gli incrementi 3–5 sono collaudati e integrati su `main` da `77ca2e1`. Resta la prova su un dispositivo meno potente. [Pilota di Confluenza](PROGRESS.md#medieval-fantasy-cities--confluenza) · [Filoni e Calis](PROGRESS.md#medieval-fantasy-cities--filoni-e-calis)

## World Visual Evolution

Il riferimento è `main` `661a97a`. Si confrontano seme, ora, camera e forma. Lo stile mantiene griglia intera, contorno, scala e illuminazione del World Art Overhaul. I materiali e la gamma di colori dichiarano anatomia e habitat.

| Incremento | Direzione e verifica |
|---|---|
| 1 · Creature | Grifone quadrupede piumato, Fata sospesa dalle ali a petalo, Elementale di scoria con nucleo visibile. Cinque forme per stirpe e pose legate ai segnali già esposti dal motore. Verifiche a 1:1, tavole e prova in gioco. |
| 2 · Rive | Riflessi ambrati sulle acque di Vaelthoria e Azheryon, freddi a Nordharyn, arcani a Myrathen e verdi a Voryndhal. Nessuna nuova sorgente di luce. Verificati movimento ridotto, geometria e costo in cammino. |
| Fase 2 | Forme avanzate delle nove stirpi originali. [Catalogo e confronto](#world-visual-evolution--fase-2). |

[Stato e collaudo](PROGRESS.md#world-visual-evolution)

## World Visual Evolution — Fase 2

La Fase 2 è integrata su `main` da `c6fa4fa`. Le tavole usano come riferimento grafico `5ba4b3e`. Il catalogo deriva da `engine.js` e `expansion-species.js`. Ogni tavola mostra le cinque forme, tre viste, passo, scatto, attesa, attacco e metamorfosi alla stessa scala. L'assegnazione ai rami segue l'ordine del gioco.

| Stirpe | Ramo d’assalto | Ramo di custodia | Tavola |
|---|---|---|---|
| Slime di rugiada | Slime delle maree → Sovrano degli Slime, cresta a onda e corpo largo | Slime di quarzo → Slime del prisma, tre masse sfaccettate | [Prima e dopo](tavole/world-visual-evolution-fase-2/slime-prima-dopo.png) |
| Goblin dei rovi | Hobgoblin → Condottiero Hobgoblin, falce, stendardo e corazza a lamelle | Goblin Sciamano → Guardiano dei roveti, corna di ramo, spine e mantello di radici | [Prima e dopo](tavole/world-visual-evolution-fase-2/goblin-prima-dopo.png) |
| Lupo runico | Lupo della tramontana → Alfa della tramontana, muso basso e collare di pelo a ciocche | Lupo polare → Lupo dell’aurora, gorgiera alta e riflessi verdi | [Prima e dopo](tavole/world-visual-evolution-fase-2/wolf-prima-dopo.png) |
| Elfo del salice | Arciere del plenilunio → Occhio del plenilunio, arco lunare e faretra | Custode di linfa → Voce del salice antico, bastone ramificato e vesti di foglie | [Prima e dopo](tavole/world-visual-evolution-fase-2/elf-prima-dopo.png) |
| Spirito di lume | Fuoco delle comete → Cometa vivente, coda diagonale e nucleo arancio | Lanterna ancestrale → Lanterna del firmamento, gabbia d’ottone e stelle sospese | [Prima e dopo](tavole/world-visual-evolution-fase-2/spirit-prima-dopo.png) |
| Vampiro del vespro | Ala di granato → Araldo di granato, membrane rubino e artigli | Principe del crepuscolo → Sire del vespro eterno, collo rialzato e mantello lungo | [Prima e dopo](tavole/world-visual-evolution-fase-2/vampire-prima-dopo.png) |
| Demone di brace | Araldo di cenere → Arcidemone di cinerite, corna alte e crepe ardenti | Sentinella cremisi → Guardiano del magma, spalle massicce e corazza vulcanica | [Prima e dopo](tavole/world-visual-evolution-fase-2/demon-prima-dopo.png) |
| Draconide d’ambra | Drago della fornace → Drago solare adulto, ali alte, collo lungo e soffio dorato | Drago di geode → Drago della geode antica, corpo basso e scaglie minerali | [Prima e dopo](tavole/world-visual-evolution-fase-2/drake-prima-dopo.png) |
| Eclisse nascente | Astrale del vuoto → Eclisse compiuta, mezzaluna scura e nocciolo schermato | Seme dell’eternità → Entità primordiale, nucleo affusolato e orbite sovrapposte | [Prima e dopo](tavole/world-visual-evolution-fase-2/secret-prima-dopo.png) |

## World Visual Evolution — Fase 3

Censimento da `Game.races` nella build `cf2d551`, alimentata da `engine.js`, `expansion-species.js` e `continental-species.js`. Il gioco espone 44 stirpi × 5 forme distinte per nome all'interno di ogni stirpe, per **220 forme**. Il totale comprende una forma di base, due intermedie e due finali per ogni stirpe. Il lavoro procede per gruppi e conserva le forme con trattamento proprio.

| Gruppo | Stirpi | Riscontro e stato |
|---|---|---|
| Originali | Slime, Goblin, Lupo, Elfo, Spirito, Vampiro, Demone, Draconide, Eclisse | 45 forme protette. Dettagli di ramo nelle prime forme e ascensioni della Fase 2. |
| Piani dedicati | Scheletro, Orso, Viverna, Grifone, Fata, Elementale | 30 forme protette. Analisi della Fase 2 e confronto Canvas. |
| Volatili | Corvide, Arpia, Fenice | 15 forme aggiornate. Il vecchio disegno condivideva ala, tronco e cresta. Corvide con penne di bronzo, Arpia con spalle e artigli prensili, Fenice con coda di brace e ventagli solari. |
| Acquatici | Naga, Leviatano | 10 forme aggiornate. Il Naga conserva la spira e sviluppa pinne, scuti e una stele. Il Leviatano nuota e cresce lungo i rami della cresta abissale e del dorso a cupola. |
| Bestie | Leporide, Volpe, Salamandra, Chimera | 18 forme aggiornate. Il balzo del Leporide usa le zampe posteriori. La Volpe ha muso e coda riconoscibili in profilo. La Salamandra sviluppa una serpe di basalto o gorgiere da sorgente. La Chimera innesta una terza fauce o sviluppa un dorso di germogli. Conservate le basi di Leporide e Salamandra. |
| Gusci | Testuggine, Scarabide | Dieci forme aggiornate. Carapaci fluviali con scuti e cunei di roccia, elitre articolate con mandibili, resina e tavolette. |
| Artropodi | Aracnide, Mantide | Otto evoluzioni aggiornate. Aracnide con articolazioni e addomi diversi per ramo. Mantide con falci segmentate e ali fogliari. Conservate entrambe le basi. |
| Micelio e scrigni | Micòide, Mimico | Otto evoluzioni aggiornate. Lamelle e ripiani di micelio, cerniere mobili e rami da cassaforte o reliquiario. Conservati cappello e scrigno delle basi. |
| Aerei | Silfide, Genio | Dieci forme aggiornate. La Silfide si sviluppa in nastri e correnti, il Genio in fumo, bracieri, coppe e sigilli. |
| Bipedi dell'espansione | Coboldo, Orco, Gnomo, Fauno, Driade, Tritone, Troll, Golem, Yeti, Minotauro | 45 forme aggiornate. Articolazioni e posture leggibili, due rami per biologia. Conservate le basi di Gnomo, Fauno, Driade, Tritone e Minotauro. |
| Residenti | Umano, Nano | Dieci forme giocabili aggiornate per ultime. Viandante con guardie e pergamene, Nano compatto con lampada, martello e incisioni. Conservati sprite e ritratti degli abitanti. |

[Tavola del Corvide](tavole/world-visual-evolution-fase-3/raven-prima-dopo.png) · [Tavola dell’Arpia](tavole/world-visual-evolution-fase-3/harpy-prima-dopo.png) · [Tavola della Fenice](tavole/world-visual-evolution-fase-3/phoenix-prima-dopo.png) · [Tavola del Naga](tavole/world-visual-evolution-fase-3/naga-prima-dopo.png) · [Tavola del Leviatano](tavole/world-visual-evolution-fase-3/leviathan-prima-dopo.png)

Il gruppo delle bestie è confrontato con `c08eb3a`. [Tavola del Leporide](tavole/world-visual-evolution-fase-3/hare-prima-dopo.png) · [Tavola della Volpe](tavole/world-visual-evolution-fase-3/fox-prima-dopo.png) · [Tavola della Salamandra](tavole/world-visual-evolution-fase-3/salamander-prima-dopo.png) · [Tavola della Chimera](tavole/world-visual-evolution-fase-3/chimera-prima-dopo.png)

Gusci · [Testuggine](tavole/world-visual-evolution-fase-3/terrapin-prima-dopo.png) · [Scarabide](tavole/world-visual-evolution-fase-3/scarabkin-prima-dopo.png)

Artropodi · [Aracnide](tavole/world-visual-evolution-fase-3/spider-prima-dopo.png) · [Mantide](tavole/world-visual-evolution-fase-3/mantis-prima-dopo.png)

Micelio e scrigni · [Micòide](tavole/world-visual-evolution-fase-3/fungus-prima-dopo.png) · [Mimico](tavole/world-visual-evolution-fase-3/mimic-prima-dopo.png)

Aerei · [Silfide](tavole/world-visual-evolution-fase-3/sylph-prima-dopo.png) · [Genio](tavole/world-visual-evolution-fase-3/djinn-prima-dopo.png)

Bipedi dell'espansione · [Coboldo](tavole/world-visual-evolution-fase-3/kobold-prima-dopo.png) · [Orco](tavole/world-visual-evolution-fase-3/orc-prima-dopo.png) · [Gnomo](tavole/world-visual-evolution-fase-3/gnome-prima-dopo.png) · [Fauno](tavole/world-visual-evolution-fase-3/satyr-prima-dopo.png) · [Driade](tavole/world-visual-evolution-fase-3/dryad-prima-dopo.png) · [Tritone](tavole/world-visual-evolution-fase-3/triton-prima-dopo.png) · [Troll](tavole/world-visual-evolution-fase-3/troll-prima-dopo.png) · [Golem](tavole/world-visual-evolution-fase-3/golem-prima-dopo.png) · [Yeti](tavole/world-visual-evolution-fase-3/frostkin-prima-dopo.png) · [Minotauro](tavole/world-visual-evolution-fase-3/minotaur-prima-dopo.png)

Residenti · [Umano](tavole/world-visual-evolution-fase-3/human-prima-dopo.png) · [Nano](tavole/world-visual-evolution-fase-3/dwarf-prima-dopo.png)

La revisione è integrata su `main` a partire da `e093bbf`. I sei gruppi finali coprono le 100 forme residue da `82c2587`. Sono state ridisegnate 91 forme e conservate le basi di Aracnide, Mantide, Micòide, Mimico, Gnomo, Fauno, Driade, Tritone e Minotauro. Dall'inizio della Fase 3 risultano 134 forme aggiornate e 86 mantenute sul totale runtime di 220. Le 29 tavole confrontano sagome, passo, scatto, attesa, attacco, metamorfosi e ritratto. Rava, Heda e Darun mantengono il disegno precedente nei tre stadi verificati.

Il raster prepara le pose su richiesta in un buffer condiviso, evitando letture Canvas. Misure, comandi di riproduzione e limiti del benchmark sono nel [collaudo](PROGRESS.md#world-visual-evolution--fase-3).

## Stato di approvazione (registrato 2026-11-21)

- **Approvati dall'utente:** passo 1 (piazza, ponte, mercato: già realizzato nel commit `84c1ff4`, giudicato riuscito dalla revisione di Claude con confronto giorno/notte) e **passo 2 (luce e vegetazione)**.
- **Condizioni del passo 2** (proposte della revisione, accettate con l'approvazione): luci come sprite precalcolati o maschera a bassa risoluzione, non un gradiente per luce a ogni fotogramma; massimo otto luci attive; luce propria per gli interni; rispetto di `prefers-reduced-motion` oltre all'opzione effetti; avvisi di combattimento distinguibili anche per forma e non solo per colore; misura delle prestazioni ripetuta con lo stesso metodo del passo 1.
- **Da approvare ancora:** passi 3 (personaggi e creature), 4 (magia e combattimento) e 5 (interfaccia). Prima di ciascuno serve una nuova conferma dell'utente.
- Osservazione aperta dal passo 1: nella piazza più residenti si sovrappongono (visibile anche di notte); da risolvere in `urban-life.js` prima di ampliare la popolazione.

## Direzione artistica

Velaris deve riconoscersi dai tetti di rame ossidato, dalle lenti di vetro e dalle luci calde visibili attraverso portici e passerelle. A distanza si leggono il canale, il ponte e la piazza. Avvicinandosi emergono insegne dei mestieri, casse di pigmenti e strumenti lungo i banchi. La densità di dettagli segue ciò che il giocatore può osservare o raggiungere.

- **Sea of Stars.** Studiare come il passaggio fra giorno e notte e le fonti di luce cambiano la lettura dei volumi. A Velaris l’ambiente serale tende al blu, le lanterne scaldano le superfici vicine e le lenti restituiscono accenti turchesi. [Scheda ufficiale di Sabotage Studio](https://sabotagestudio.com/presskits/sea-of-stars/)
- **Eastward.** Studiare come oggetti d’uso, materiali e insegne raccontano la funzione dei luoghi. Nel mercato di Velaris useremmo tende rattoppate e vetreria, alle Fornaci pietra ferrigna e strumenti riposti vicino alle porte. [Galleria ufficiale di Eastward](https://eastwardgame.com/media/)
- **Chained Echoes.** Usare le immagini ufficiali come riferimento per la composizione 16-bit e per la leggibilità dei personaggi nelle scene affollate. Nel nostro gioco il profilo, la postura e il ritmo del movimento distinguono specie e maturità evolutiva. [Galleria ufficiale di Chained Echoes](https://store.steampowered.com/app/1229240/Chained_Echoes/)

Ogni asset sarà originale. Per separare i quartieri anche a colpo d’occhio, le Terrazze delle Lenti avranno archi alti e vetro, la Corte delle Fornaci tetti bassi e camini, il Mercato dei Venti tende e portici, i Giardini delle Lanterne pergolati e abbondanza di verde.

## Sequenza di lavoro proposta

| Passaggio | Contenuto | Verifica |
|---|---|---|
| 1. Piazza, ponte e ingresso al mercato | Tre famiglie architettoniche, materiale del suolo, primi piani e ombre di contatto. I nuovi volumi poggiano sulle impronte degli edifici esistenti. Soglie e interazioni restano nelle stesse posizioni logiche. | Inquadrature prima e dopo a mezzogiorno e di notte, con pari seme, ora, meteo e camera. Ponte e ingresso devono leggersi a distanza di gioco. |
| 2. Luce e vegetazione | Maschera ambientale alimentata dal calendario e zone di luce per lanterne, finestre e fornaci. Riflessi interrotti sul canale, foglie e chiome con piccoli cicli sfasati. | Controllare luce sul suolo, ombre ai piedi degli attori e leggibilità delle interazioni. Le animazioni ridotte devono conservare il contrasto. |
| 3. Personaggi, creature ed evoluzioni | Prova su un abitante, una creatura e due stadi della stessa linea evolutiva. Differenziare centro di massa, profilo e camminata. Estendere alle altre famiglie dopo la verifica alla scala reale. | Confrontare le sagome in movimento e in ombra. Coordinate ai piedi, ingombri, portata e tempi di gioco restano identici. |
| 4. Magia e combattimento | Migliorare per primi un fendente, un’abilità magica d’area e un attacco di boss. Separare visivamente preparazione, impatto e dissipazione. | In un combattimento notturno l’area di pericolo resta leggibile sopra particelle e bagliori. Durata degli avvisi, hitbox e danni coincidono con la build di riferimento. |
| 5. Interfaccia | Cornici leggere in rame e vetro, icone coerenti e gerarchia più chiara fra salute, abilità, mappa e interazioni. Riprendere la lingua visiva di Velaris mantenendo il DOM esistente. | Verificare contrasto, scorrimento, stati di focus e uso reale di tastiera, mouse e touch. Controllare a 1366×768 e 390×844. |

## Integrazione tecnica

- **Scena.** Aggiungere strati visivi al disegno attuale. `urban-exterior.js` e `urban-interiors.js` mantengono i dati di percorso, le porte, le collisioni e i semi. La base resta in `World.drawGround`, il disegno di oggetti e attori in `World.drawFront` con ordinamento in profondità. Gli edifici dei borghi continentali e quelli futuri del Generatore 2.0 si chiedono a `city-families.js` (fase 4 D), che restituisce sprite con appoggio, soglia e vetri. Il Canvas continua a usare pixel logici senza interpolazione.
- **Atmosfera ed effetti.** In `interface.js` la luce ambientale oggi tinge la scena dopo gli attori. Preparare una maschera Canvas riutilizzabile e applicarla prima degli avvisi di combattimento. Usare maschere di luce e ombre brevi precalcolate. `Game.drawFX` conserva la visibilità degli avvisi e la simulazione continua a decidere quando questi appaiono. Gli effetti di combattimento per elemento stanno in `combat-fx.js` (fase 4 C): decorazioni sotto gli avvisi e i numeri, attenuate sulla figura del personaggio, ferme con effetti ridotti; il motore fornisce solo un'etichetta visiva e i segnali degli eventi.
- **Sprite e HUD.** Estendere `ActorArt` in `sprites.js`, `expansion-art.js`, `continental-species.js` e `creature-art.js` (sprite dedicati, metodo in `GAME_DESIGN.md` §4.2) conservando le chiavi dei personaggi e delle forme. Le animazioni aggiungono pose di disegno mantenendo i tempi di attacco. Per l’interfaccia intervenire in `template.html`, `style.css` e nei pannelli, mantenendo scorciatoie ed etichette ARIA.
- **Prestazioni e compatibilità.** Riutilizzare le superfici Canvas, disegnare solo gli elementi visibili e limitare le fonti di luce dinamica a quelle vicine alla camera. La prova usa al massimo otto fonti attive e collega il movimento di acqua e luci all’opzione effetti esistente. Gli interventi grafici conservano la distribuzione offline in un unico HTML e il formato dei salvataggi di gioco.

## Condizioni di accettazione proposte

1. Registrare 30 secondi lungo lo stesso tragitto prima e dopo, su Edge con la stessa macchina e finestra. Confrontare mediana e 95º percentile dei tempi per fotogramma. La prova mira a contenere il 95º percentile entro il 10% del riferimento nella scena più densa.
2. Confrontare quattro acquisizioni fisse, una coppia diurna e una notturna. Controllare l’orientamento senza mappa fra piazza, ponte e mercato, la separazione fra personaggi e sfondo e la leggibilità degli avvisi di combattimento.
3. Ripetere ingresso e uscita da Velaris, interni e servizi, combattimento e riapertura di una partita precedente. Confrontare posizione, inventario, missioni e stato urbano dopo il salvataggio.

La prima prova rimane circoscritta a Velaris. Per la verifica effettiva e per riprendere il lavoro consulta [PROGRESS.md](PROGRESS.md).
