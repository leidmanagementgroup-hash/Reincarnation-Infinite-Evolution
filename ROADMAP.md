# ROADMAP.md — Sviluppi futuri

> Aggiornare quando un obiettivo è completato (spostarlo in `CHANGELOG.md`/`PROGRESS.md`), cambia priorità o ne emergono di nuovi. Le voci con ★ derivano dai limiti dichiarati in `LEGGIMI.md`. L’Aggiornamento 5 segue il piano ufficiale indicato sotto.

## Priorità Alta — Fondamenta del lavoro a più agenti
- [x] **Verificare la build integrata** e registrare l’esito in `PROGRESS.md`.
- [x] **Controllo di versione**: Git + GitHub privato configurati (2026-11-21).
- [x] **Controllo automatico dell’integrazione** con `node tests/verifica-integrazione.cjs`.
- [ ] Ampliare la suite condivisa con casi per i minigiochi e l’intera campagna, e configurarne l’esecuzione automatica.

## Esiti della revisione 2026-11-21

- [x] RISK-006: lo stato incoerente del Santuario ora produce un avviso invece del rifiuto del salvataggio (2026-11-21).
- [x] RISK-007: morte permanente dei compagni di gilda confermata e documentata in `GAME_DESIGN.md` §4.9 (2026-11-21).
- [x] UX-001: affollamento serale ridotto dalle routine per quartiere di Codex (unite a `main` il 2026-11-21).
- [x] Integrazione del lavoro di Codex (quartieri orientali, Serra delle Talee, tipi di insediamento) unita a `main` (2026-11-21, `769d231`).
- [x] **Rifinitura di Velaris.** UX-002 (lanterne e atmosfere dei quartieri orientali) e UX-003 (soste e turni distribuiti nei Portici).
- [x] **Economia urbana, Fase 3 (due unità)**: flussi di produzione, consumo, rotte e prezzi, registro delle merci, API per negozi futuri, profili per nuove città. Unita a `main` il 2026-11-21 (`4763426`).
- [ ] Economia, passi successivi (da approvare): lista dinamica dei mercati in `Economy` (ECO-002, **fatta 2026-11-24**, provata nei sei mercati di Confluenza · Sei Quartieri), interfaccia di tendenze e merci in viaggio (ECO-003, **fatta 2026-11-24**), mestieri dei residenti collegati a `MarketFlows.activity`, profondità dei mercati per dimensione (ECO-001), eventi e leggi come modificatori di `traits`/`routes` (Fase 4).
- [x] **PERF-001**: `path()` medio da 5,9 a 0,78 ms e p95 da 21 a 2 ms, percorsi identici (unito a `main` il 2026-11-21, `a1e4c54`).
- [x] **PERF-002**: pianificazione delle soste per celle e preparazione distribuita dalle 22:00. Unito a `main` per fast-forward da `972e31c` ad `a4a7c20`. [Misure e regressioni su `main`](PROGRESS.md#perf-002-su-main).
- [x] **PERF-004 · Primo fotogramma dopo un salto di tempo** (unito a `main` il 2026-11-23, `78345df`): calcolo anticipato ed esatto delle tratte in `urban-life.js`; salto con 500 residenti da 25–26 a 3–4 ms, rientro in città da 14 a 4 ms, percorsi e scene identici (`tests/verifica-perf-004.cjs`). Il caso a freddo del caricamento resta a PERF-003.
- [x] **Banco di prova della popolazione** (`tests/banco-popolazione.cjs`): costo per sistema e per fotogramma con 25–500 residenti, salto di tempo, memoria e salvataggio; da usare prima e dopo ogni intervento sulla popolazione.
- [x] **PERF-003 · Salto di calendario anticipato con popolazione elevata** (unito a `main` il 2026-11-24, `6670691`): vicino più prossimo esatto su griglia e piano preparato in anticipo; piani identici, pianificazione con 500 residenti 3,2 volte più rapida, rientro e risveglio senza pianificazione nel fotogramma, caricamento a freddo 155–158 → 66 ms (`tests/verifica-perf-003.cjs`).
- [ ] **PERF-005 · Simulazione del mondo a cinque livelli** (progetto in `SIMULATION_LOD.md`, branch `claude/perf-005`): fase 0 fatta (sonda di continuità, banco con 95–10 000 residenti); fase 1 orchestratore e orologio unico (nucleo `world-sim.js` pronto in ombra con 15 prove; collegamento al motore previsto dal passo C1 sulla base integrata); fase 2 continuità di borghi e conflitti fatta sul branch (approvata dall'utente; limite RISK-012 fino al collegamento della fase 1); fasi 3–5 città aggregate con caricamento progressivo, regioni, continenti; fase 6 popolazione dinamica. Residenti autonomi in ombra pronti (`world-population.js`, `RESIDENTI_AUTONOMI.md`); prima del collegamento risolvere RISK-014 e RISK-015. Economia viva in ombra pronta (`living-economy.js`, `ECONOMIA_VIVA.md`): da collegare dopo la fase 1, con parametri e convivenza con `MarketFlows` da approvare.
- [ ] Caricamento a freddo con centinaia di residenti (66 ms con 500): eventuale pianificazione a quote mostrando i residenti man mano, da valutare con l'utente perché cambia ciò che si vede nei primi fotogrammi.
- [x] **Generatore Procedurale Urbano 2.0 · Prototipo dei Filoni**: quartiere giocabile da 13 lotti, cinque interni e tre residenti. La build con le famiglie della Fase 4 è unita a `main` con fast-forward `f2febd1` → `24d33eb`. [Collaudo su main](PROGRESS.md#piazzale-degli-argani-su-main).
- [x] **Secondo profilo urbano · Porto di Calis**: integrato su `main` con fast-forward autorizzato da `df21ad7` a `fff2484`. Calis e Filoni sono visitabili nella stessa build. [Collaudo con simulazione attiva](PROGRESS.md#porto-di-calis-e-filoni-su-main).
- [x] **Scala urbana · Confluenza**. Infrastruttura integrata su `main`. Le build sperimentali da 25, 50, 100 e 250 edifici restano opzionali, con salvataggi e copie JSON distinti. [Dati di collaudo](PROGRESS.md#confluenza-su-main)
- [x] **Prova di una città abitata prima di una capitale**. Confluenza · Sei Quartieri è integrata su `main` da `b2d10d5` con 120 edifici, 120 residenti, raccordi irregolari e sei mercati funzionanti. [Dati di collaudo](PROGRESS.md#confluenza--sei-quartieri).
- [x] **Confluenza nella campagna**. Via dell’Ambra, Atlante, servizi, sei mercati, separazione dei residenti e salvataggi compatibili integrati su `main` da `2d2ece8`. [Dati di collaudo](PROGRESS.md#confluenza-nella-campagna).
- [x] **Medieval Fantasy Cities · Confluenza pilota**. Facciate, monumenti, materiali, luce e finiture interne verificate nei due incrementi integrati su `main` da `f789816`. [Collaudo](PROGRESS.md#medieval-fantasy-cities--confluenza).
- [x] **Medieval Fantasy Cities · Filoni e Calis**. Tre ambienti per città e nove varianti interne, collaudati su `codex/medieval-filoni-calis` e integrati su `main` da `77ca2e1`. [Collaudo](PROGRESS.md#medieval-fantasy-cities--filoni-e-calis).
- [ ] Ripetere il collaudo di Confluenza su dispositivi meno potenti prima di aumentare la scala.
- [x] BUG-011: risolto e unito a `main` (2026-11-21).
- [ ] Verificare in partita il bilanciamento dei danni ai compagni (quanto spesso scendono in stato critico).
- [x] Prima prova nel browser con Playwright: `tests/prova-browser.cjs` (menu principali, Atlante, Segna Velaris, salvataggi). Da estendere a combattimento, minigiochi e interni.
- [ ] Estendere il test Node a `panels.js`/`interface.js` con un DOM minimo, e aggiungere casi per evoluzione, boss adattivi e minigiochi. Il mercato di Velaris è già coperto.
- [x] Prova di prestazioni a finestra visibile condivisa: `tests/prova-prestazioni.mjs` (2026-11-21). Resta da integrarla in un'esecuzione automatica.

## Priorità di sviluppo — Aggiornamento 5

- [Piano ufficiale Mega City Overhaul](MEGA_CITY_OVERHAUL.md), con requisiti, fasi, criteri di verifica e passaggio di consegne fra modelli.
- [x] **Fase 0.** Verificare l’integrazione v5/v6 e la base urbana di Velaris.
- [x] Residenti sovrapposti nella piazza di Velaris: soste distribuite (branch `claude/fix-residenti-sovrapposti`). BUG-011 risolto a parte.
- [x] **Passo 2 del piano grafico** (luce e vegetazione): completato e unito a `main` (2026-11-21). I passi 3-5 restano da approvare.
- [x] **Fase 1.** Prima porzione grafica di Velaris fra piazza, ponte e mercato, secondo il [piano artistico e tecnico](PIANO_GRAFICO.md).
- [ ] **Fase 2.** Estendere l’identità dei quartieri, vegetazione, orientamento e varietà degli interni.
- [ ] **Fase 3.** Estendere routine, produzione ed economia urbana. Il primo flusso di merci collega mestieri e commissioni al mercato di Velaris.
- [ ] **Fase 4.** Allacciare eventi al calendario, reputazione, quest e leggi locali.
- [ ] **Fase 5.** Applicare la struttura urbana ad altri insediamenti, con luoghi unici e capitali nei cinque continenti.

## World Art Overhaul

- [Piano artistico e tecnico dei cinque continenti](WORLD_ART_OVERHAUL.md), con standard di scala, composizione, materiali e illuminazione e criteri di verifica per regione.
- [x] Pilota della Selva degli Alambicchi verificato sul branch `codex/world-art-myrathen`, con confronto in Edge.
- [ ] Rivedere il pilota prima del merge.
- [x] Stesse regole estese alle otto regioni continentali, alla luce notturna del mondo aperto (anche Valle di Vela) e alla Cripta: branch `claude/world-art-overhaul` (Claude), unito a `main` il 2026-11-22 (`ad6daa4`).
- [x] ART-001: lavoro non committato di Codex copiato e verificato, confrontato con `main` file per file e recuperato dove aggiunge qualcosa (branch `claude/world-art-cava-fenditura`, Claude, 2026-11-22).
- [x] Cava delle Braci e Fenditura Astrale: profondità, lava, isole sospese, luce notturna (branch `claude/world-art-cava-fenditura`, unito a `main` il 2026-11-22, `8da2400`).
- [x] Santuario della Marea Muta, statue, pilastri, varchi e otto interni di Velaris: integrazione di Claude e Codex sul branch `claude/integrazione-santuario-interni`, unita a `main` il 2026-11-22 (`ae2b5c7`).
- [x] Cripta delle Soglie con materiali per sala, arredi narrativi, bracieri e penombra propria (fase 4 A, branch `claude/world-art-fase4`, unita a `main` il 2026-11-22).
- [x] Sprite dedicati per un campione di stirpi (Scheletro errante, Orso dei larici, Viverna di brina) e metodo riutilizzabile (fase 4 B, stesso branch).
- [x] **World Visual Evolution · 1–2**. Grifone, Fata ed Elementale con cinque forme dedicate e riflessi in tutti i continenti. Integrato su `main` con `13a1b60`. [Verifiche](PROGRESS.md#world-visual-evolution).
- [x] **World Visual Evolution — Fase 2** su `main` da `c6fa4fa`. Diciotto ascensioni delle nove stirpi originali, forme intermedie del Goblin, ritratti e tavole prima/dopo. [Verifiche](PROGRESS.md#world-visual-evolution--fase-2).
- [x] **World Visual Evolution — Fase 3 · Complete Species Identity** integrata su `main` a partire da `e093bbf`. Revisionate le 44 stirpi e le 220 forme. Dal primo gruppo della Fase 3, 134 forme aggiornate e 86 conservate. Ventinove tavole. [Catalogo e verifiche](PIANO_GRAFICO.md#world-visual-evolution--fase-3).
- [ ] Arricchire foreste, montagne, deserti, fiumi, laghi e vegetazione. Mantenere pennelli e cache esistenti per ombre, luce e particelle per bioma.
- [x] Effetti di combattimento per elemento, colpo forte, schivata, impatti, boss e trasformazioni (fase 4 C, `combat-fx.js` ed etichetta visiva `fxTag` in `engine.js`, stesso branch, unita a `main`).
- [ ] Seguiti della fase C: elemento per singola tecnica dove il nome lo chiede più della stirpe; suono per elemento.
- [x] Famiglie architettoniche per continente come catalogo separato per il Generatore Procedurale Urbano 2.0 (fase 4 D, `city-families.js`, già nei borghi continentali, stesso branch, unita a `main`).
- [ ] Seguiti della fase D: ruoli dedicati (locanda, magazzino, tempio), porta sul fianco, componenti caratteristici in partita (colonnato, torre di guardia, serra, passerella, molo) quando il generatore assegna i lotti.
- [ ] Collegare materiali, vegetazione e famiglie architettoniche ai profili del Generatore Procedurale Urbano 2.0.

## Operazione Living World 2.0 (branch `claude/living-world-2`, piano in `LIVING_WORLD.md`)
- [x] Incremento 0: audit, matrice, difetti verificati, architettura, benchmark di riferimento.
- [x] Incremento 1: memoria e conseguenze (Tessa, testimoni, promessa, opportunità, persistenza).
- [x] Incremento 2: economia e professioni (LW-ECO-01/02/03/04, ciclo forgia → mercato, fabbro e mercante).
- [x] Incremento 3: tre eventi contestuali senza doppie ricompense.
- [x] Incremento 4: identità di Slime, Goblin e Viverna di brina senza nuove regole.
- [x] Incremento 5: conseguenze nel tempo e regole regionali dei cinque continenti.
- [x] Incremento 6: revisione, prove complete, sessione lunga, benchmark, rapporto finale.
- [x] Integrazione su `main` (avanzamento rapido a `8a868a1`, autorizzazione dell'utente).
- [x] Confluenza integrata sulla base PERF-005, ECO-002 ed ECO-003. Il collegamento dei moduli WorldSim può ripartire da questa revisione.
- [x] **C0 · Confluenza e simulazione**. [Collaudo sui 158 luoghi della campagna](PROGRESS.md#confluenza-e-worldlod), migrazione dai cinque mercati e archivi separati per tutti i tagli del laboratorio.
- [ ] **C1 · Prove del collegamento a WorldSim**. Seguire il [piano tecnico](PIANO_INTEGRAZIONE_WORLDSIM.md) su un branch dedicato. Prima di attivare i moduli nel gioco verificare la persistenza dello stato del mondo, la continuità del tempo e l’assenza di doppia contabilizzazione con `MarketFlows`.
- Decisioni dell'utente: profilo termico della Viverna di brina (LW-SPC-01); canali a prezzo fisso (banco delle sementi, bottega della fattoria, residenti che comprano minerale); fama a buon mercato (rev-LW6-M4: che cosa conta come carenza).
- Idee: voci che raggiungono gli abitanti di Society e Velaris; fama regionale che incide su prezzi o reputazione.
- [x] Prove Edge per i contratti di Calis, la cambusa e gli attrezzi della squadra (`prova-browser-calis-lw`, `prova-browser-gilda-lw`).

## Operazione RPG Evolution (branch `claude/rpg-evolution`, piano in `RPG_EVOLUTION.md`)
- [x] Incremento 0: rapporto, matrice, rischi, benchmark di riferimento.
- [x] Incremento 1: RISK-011 risolto (difetto della prova) e `verifica-esperienza.cjs`.
- [x] Incremento 2: combattimento (memoria d'ingresso, settore reale del colpo, tacche della combo, avvisi coerenti).
- [x] Incremento 3: evoluzione e abilità (coda dei messaggi, avanzamento, tecnica nuova annunciata).
- [x] Incremento 4: boss (avvisi corretti di Orveth e Nerav, prisma di Nadir, guardia visibile, reazioni spiegate).
- [x] Incremento 5: interfaccia ed esplorazione (bisogni nell'HUD, consigli «prima volta» disattivabili, accessibilità).
- [x] Incremento 6: revisione incrociata, regressioni, benchmark finali.

## Priorità Media — Contenuti ★
- [x] ★ **Primo ampliamento di Velaris** con quattro quartieri, sette interni e servizi integrati.
- [ ] ★ **Altre città, metropoli e relazioni politiche fra regni** su vasta scala.
- [ ] ★ **Banca avanzata**: prestiti, trasferimenti fra conti, fondazione di banche.
- [ ] ★ **Imprese** oltre le botteghe esistenti.
- [ ] ★ **Grimori scrivibili** e gestione di accademie da parte del giocatore.
- [ ] ★ **Dungeon** con nuove planimetrie procedurali e gestione di guardiani. Il Santuario attuale consente la conquista del trono.
- [ ] ★ **Leggi locali** con crimini e taglie. Le reputazioni distinte sono già presenti.
- [ ] Ampliare la Cripta delle Soglie e il numero di aree per continente.

## Priorità Bassa — Qualità e rifinitura
- [ ] Bilanciamento di economia, difficoltà dei boss e velocità di evoluzione (richiede sessioni di gioco e dati).
- [ ] Revisione accessibilità (contrasto, navigazione da tastiera nei pannelli, lettori di schermo).
- [ ] Ottimizzazione prestazioni del rendering su dispositivi mobili.
- [ ] Rifattorizzare i file più grandi (`engine.js`, `panels.js`, `interface.js`) in moduli più piccoli, mantenendo l'ordine in `build.py`.
- [ ] Localizzazione in altre lingue (oggi solo italiano).
- [ ] Continuare ad aggiornare `LEGGIMI.md` a ogni nuova release.

## Strumenti e plugin valutati (2026-11-21, Claude) — nulla installato
Ricerca nel catalogo plugin (Anthropic Directory) per JS/Canvas, pixel art, generazione procedurale, IA degli NPC, pathfinding, prestazioni, test nel browser, Unity e Unreal. **Per generazione procedurale di città, IA degli NPC e pathfinding non esiste alcun plugin pertinente nel catalogo**: restano soluzioni interne (`urban-exterior.js`, `urban-life.js`, sonde in `tests/`). Valutati e scartati per ora: Unity (Unity Technologies) e Unreal Engine Skills (Epic Games) — richiedono il rispettivo editor/engine e non portano vantaggi senza migrare; SpriteCook (invia richieste a un servizio esterno, contrasta con la regola degli asset originali e offline); PlayCanvas (motore 3D WebGL); Agent Protocols, Shipwright, bee (flussi generici con hook privilegiati che duplicano e confliggono con `AGENTS.md`); E2E Test Generator (presuppone rotte e form, assenti qui); Bundle Size Sentinel (pensato per bundle npm). Unico candidato utile e opzionale: **Playwright (Microsoft, server MCP)** per test automatici dell'HTML in Chromium/Firefox/WebKit, utile a RISK-008 e RISK-002; da installare solo su approvazione dell'utente. Gli strumenti già disponibili senza installare nulla: browser integrato, `tests/prova-prestazioni.mjs`, `tests/sonda-residenti.cjs`, skill `code-review`, `simplify`, `security-review`.

## Idee da valutare (non pianificate)
- Modalità di gioco aggiuntive o sfide legate alla rinascita.
- Strumenti di sviluppo (pannello debug per salto di regione/tempo).
- Cloud/sincronizzazione salvataggi — in conflitto con la scelta "solo offline"; richiede decisione dell'utente.
