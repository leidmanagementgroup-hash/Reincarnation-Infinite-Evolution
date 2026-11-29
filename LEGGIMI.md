# Reincarnation — Infinite Evolution
## Aggiornamento 5 · Velaris

La campagna Dal Borgo al Varco fa parte di Vaelthoria, al centro del mondo. Dalla Via degli Antichi si raggiungono Nordharyn a nord, Myrathen a est, Voryndhal a sud e Azheryon a ovest. Il gioco carica la regione attiva al passaggio. Una nuova partita estrae una delle 44 stirpi, genera le predisposizioni individuali e assegna una delle sei abilità innate.

### Avviare il gioco

Apri `Reincarnation.html` in un browser moderno. Grafica, musica sintetizzata e logica di gioco sono incorporate nel file HTML. Il browser conserva la partita in memoria locale. Dal menu Opzioni e comandi puoi esportare una copia JSON e importarla su un altro dispositivo. Il caricamento migra i salvataggi dalla v1 alla v6, compresa la v5 di GitHub. La vecchia attivazione di Vaelthoria vale per la Custode delle Origini nella Valle degli Antichi. Usa la copia JSON se sposti il file o cambi browser.

### Visitare Confluenza nella campagna

Dalla **Valle di Lùmora** segui la **Via degli Antichi**. Nella **Valle degli Antichi**, vicino all’Arco di Serralba, imbocca la **Via dell’Ambra** e premi **E** al bivio. Puoi anche aprire **M**, scegliere **Atlante → Vaelthoria** e segnare **Confluenza · Sei Quartieri**. Dalla carta della città puoi segnare mercati, locande, fucine e altri servizi. I mercati aprono dalle 07:00 alle 20:00. Il varco d’ingresso riporta alla Valle degli Antichi. Nella carta urbana trovi anche la Rocca del Patto, il Tempio dei Cinque Sentieri, l’Accademia delle Vetrate, la Torre della Bilancia e la Casa della Gilda dei Tessitori. Le porte si aprono con **E**.

### Visitare Confluenza nel laboratorio

Apri la build di prova e scegli **Nuova incarnazione**. **WASD** muove il personaggio, **M** apre la mappa ed **E** apre le porte utilizzabili. Le strade collegano direttamente i rioni. Importa ogni copia JSON di Confluenza nella build con lo stesso numero di edifici. Per aggiornare una vecchia partita locale del laboratorio, aprila nella build del suo taglio ed esporta di nuovo.

Puoi ricreare la build con `python build.py Confluenza.html --urban-lab 100`. Le altre dimensioni storiche sono 25, 50 e 250 edifici.

Per visitare **Confluenza · Sei Quartieri**, genera `python build.py Confluenza-120.html --urban-lab 120` e apri l’HTML offline. La carta (**M**) distingue i sei quartieri e mette in risalto botteghe e servizi. Avvicinati a una porta e premi **E**; nei mercati usa lo stesso comando al banco per acquistare e vendere tra le 07:00 e le 20:00. Il laboratorio da 120 edifici ha partite ed export dedicati. La visita dalla campagna usa il normale salvataggio della campagna.

### Visitare il Porto di Calis

In **Azheryon**, raggiungi la **Costa delle Sette Vele**. Dal mercato esistente, segui la strada verso est fino al cartello della **Baia del Carico** e premi **E**. La mappa **M** mostra le Terrazze delle Carte, il Mercato delle Sette Vele e la Banchina dei Carichi. Puoi usare i due pontili e visitare la veranda della Locanda della Vela di Zafferano, l'emporio, il Deposito delle Cime, la Casa delle Carte e la Loggia della Capitaneria. Nella Loggia trovi le carte del porto e i registri di approdo.

Alla banchina leggi il **Registro dei Carichi** con **E** e accetta **Cime per la prossima marea**. Vendi almeno tre **Travi di legno** in un’unica operazione all’Emporio delle Sette Vele, aperto dalle 07:00 alle 20:00, e torna al Registro per riscuotere **16 Scintille** oltre al ricavo della vendita. L’emporio condivide le scorte dello scalo di Calis. Alla locanda puoi riposare e bere alla fonte.

### Visitare il Borgo dei Filoni

Raggiungi il **Passo dei Larici** nella regione settentrionale di Nordharyn. Dal mercato del Borgo dei Filoni segui la strada verso est fino al cartello e premi **E** per entrare nel **Piazzale degli Argani**. Apri **M** per orientarti fra la piazza, la Corte dei Larici e il Cortile delle Botteghe. Con **E** puoi entrare nella locanda, nelle due botteghe, nella forgia e nella Casa della Cresta. La Biblioteca dei Due Comignoli raccoglie carte e cronache dei passi. Nella Cooperativa della Vena Chiara puoi leggere i turni dei minatori.

Alla locanda puoi riposare fino al mattino. Le botteghe condividono il mercato dei Filoni e i suoi orari. Alla forgia trovi il banco di lavoro e la prova di forgiatura. Uscendo da un interno torni alla porta che hai usato per entrare.

### Esplorare Velaris

- Apri **M**, entra nell’Atlante e scegli **Segna Velaris**. La strada passa dalla Valle degli Antichi alla Selva degli Alambicchi e da lì raggiunge la porta della città. Con **E** attraversi la porta ed entri negli edifici segnalati.
- Le Terrazze delle Lenti, la Corte delle Fornaci, il Mercato dei Venti e i Giardini delle Lanterne si collegano tramite la Piazza delle Quattro Lenti e i ponti sul canale. Il numero e la forma delle abitazioni dipendono dal seme del mondo.
- Cerca il mosaico delle Quattro Lenti e segui le lanterne sul ponte centrale per raggiungere il Mercato dei Venti e la Locanda della Lanterna Salmastra.
- A est, oltre il vecchio confine, si estendono i **Portici del Vetro** (logge dei soffiatori e Corte dei Soffiatori con la guglia delle lenti) e gli **Orti dell’Alambicco** (frutteti, essiccatoi e Piazzetta delle Radici). La carta della città (**M**) indica il tipo di insediamento: Velaris è una cittadina.
- Nella **Serra delle Talee**, negli Orti, puoi coltivare l’aiuola comune: semina una semente (si compra al mercato), apri la chiusa per irrigarla e dopo 80 minuti di gioco raccogli due erbe di rugiada. Il raccolto resta nel salvataggio.
- Di notte segui le lanterne negli Orti per trovare l’ingresso della serra. Ai Portici trovi residenti al lavoro anche alla Loggia delle Vetrerie, al Passaggio delle Vetrate e al Crocevia dei Carrettieri.
- Gli abitanti vivono nel quartiere in cui lavorano e la sera passeggiano nella piazza del proprio quartiere.
- Puoi entrare in otto edifici. La locanda offre un letto, acqua e colazione. La bottega usa le scorte e il deposito già disponibili a Velaris. Alla fucina puoi forgiarti una lama e riparare l’equipaggiamento. La Gilda del Compasso usa l’iscrizione e la progressione esistenti. Archivio, accademia e casa del custode si visitano a piedi.
- Premi **O** in città per vedere abitanti, orari e commissioni. Il salvataggio conserva le interazioni, le consegne e il restauro della fonte della piazza.
- Legno, minerale, erbe e grano dei mestieri locali riforniscono all’alba le scorte condivise dalla bottega e dal banco nella Selva. Anche le commissioni consegnate in città possono rifornire questi banchi. I prezzi seguono la disponibilità.

### Paesaggi, notte e luce

- Ogni continente ha un paesaggio proprio: querce, travertino e colonne a Vaelthoria; larici, baite e rocche innevate a Nordharyn; cristalli, cupole e alberi velati a Myrathen; acacie, capanne di paglia e palafitte fra le radici a Voryndhal; palme, case bianche, pinnacoli d’arenaria e adobe ad Azheryon.
- Di sera i borghi accendono finestre e lampioni; nel cuore della notte restano accese poche finestre. La Cripta delle Soglie è sempre in penombra, rischiarata dalle sue lanterne.
- Ogni continente ha il proprio custode della rinascita e i propri varchi: dall’arco degli Ardel al portale minerario, dall’arco di cristallo al pilone d’arenaria. Il passaggio scuro dentro l’arco indica che lì si cambia regione.
- Gli otto interni di Velaris si riconoscono a colpo d’occhio: assi della locanda, lastre della forgia, tessuti, vetrate e luci diverse per ogni servizio.
- Il Santuario della Marea Muta, se il tuo mondo lo nasconde, è un bacino d’acqua immobile con sale di pietra, rune e colonne che brillano nella penombra.
- Nella Cava delle Braci la lava resta incandescente anche di notte e scalda la roccia vicina; nella Fenditura Astrale le isole sospese mostrano la roccia che pende nel vuoto. Le terrazze hanno l’orlo illuminato verso di te: i bordi praticabili si riconoscono a colpo d’occhio.
- Neve leggera, lucciole, spore, scintille e polvere cambiano da un bioma all’altro; di giorno le ombre delle nuvole scorrono sul terreno. Con **effetti ridotti** (Opzioni) o con la riduzione del movimento del sistema le particelle e le nuvole si fermano e le luci non pulsano.
- In combattimento ogni stirpe e ogni creatura ha un elemento che si riconosce dagli effetti: fiamme e braci, spruzzi d'acqua, schegge di ghiaccio, saette, ombre risucchiate, raggi di luce o colpi fisici. Il terzo colpo della combo ha un'onda d'urto e un numero più grande; la schivata riuscita lascia una scia azzurra; i boss cambiano aura a ogni fase. Avvisi di pericolo e numeri restano sempre sopra agli effetti. Gli avvisi mostrano esattamente l'area che colpisce (le cariche hanno una corsia lunga quanto la corsa), un comando premuto a fine ricarica parte appena possibile, e tre tacche ai piedi del personaggio indicano a che punto è la combo.
- Nell'albero delle evoluzioni (V) vedi quanto manca per ogni via della condizione; se l'evoluzione è pronta durante uno scontro con un boss avverrà alla fine. I messaggi importanti si mettono in fila invece di coprirsi, e l'evoluzione annuncia la tecnica nuova con il suo tasto.
- Accanto al ritratto compaiono fame, sete, stanchezza, caldo o freddo solo quando ti penalizzano (in rosso se gravi). Con la Guida attiva, alcuni consigli brevi compaiono una sola volta la prima volta che servono. Con gli effetti ridotti o il movimento ridotto del sistema, i marcatori delle missioni restano fermi.
- Contro i boss, raffiche e ventagli mostrano in anticipo la corsia di ogni proiettile; un'ellisse azzurra indica quando il nemico è in guardia contro i colpi ravvicinati, e un messaggio spiega perché reagisce alle tue abitudini e come cambiare strategia. Con **effetti ridotti** o con la riduzione del movimento del sistema restano solo simboli fermi.
- I borghi dei continenti hanno un'architettura propria: case di travertino e graticcio con coppi in Vaelthoria, frontoni ripidi d'ardesia, casaforte e imbocco di miniera in Nordharyn, legno scuro, vetrate e cupole di rame verderame in Myrathen, case fra le radici e loggia sotto la grande radice in Voryndhal, terrazze, portici, cupole e tende carovaniere in Azheryon. Le collisioni sono quelle di sempre.

### Vita quotidiana

- **Inventario con I.** Cerca per nome, filtra per categoria e ordina le pile. Oggetti, ingredienti e materiali si accumulano senza limite di slot o di peso. Dal pannello puoi usare le provviste e cambiare equipaggiamento.
- **Mestieri con U.** Apri le prove di pesca, forgia, agricoltura e allevamento e consulta i luoghi di lavoro. Dal pannello Mappa puoi segnare punti come la riva, la locanda e il mercato. I pulsanti delle prove distinguono i tocchi dai comandi da tenere premuti. Una prova conclusa fa crescere la competenza, e la qualità influenza il risultato.
- **Locanda e cucina.** Il Focolare si trova davanti alla casa blu a sud del Borgo di Vela. Puoi bere alla fonte, usare due ingredienti anche uguali e scegliere fra stufato, piastra e vapore. Il ricettario registra le combinazioni riuscite. Alcuni piatti offrono un beneficio temporaneo.
- **Calendario e bisogni con N.** Una giornata dura 30 minuti reali di esplorazione. Il sonno porta il mondo alle 06:00 e fa avanzare colture, animali, scorte e routine; anche pattuglie e scontri degli abitanti continuano, come se le ore fossero vissute. Chi resta in stato critico vicino a te mentre dormi ti aspetta al risveglio per il soccorso. Anche i vicini possono soccorrere un ferito grave, ma non sempre; i compagni di gilda dipendono da te. Puoi dormire alla locanda, presso una casa di proprietà o in accampamento, in assenza di pericolo. Ogni stagione dura 12 giorni. La tolleranza al freddo, al caldo, alla fame e alla sete dipende dalla specie.
- **Diario con L.** Gli incarichi di mestiere, sociali ed esplorativi sono facoltativi. Gli abitanti propongono una richiesta del giorno e il diario raccoglie obiettivi verificati e ricompense da riscattare.
- **Mercato e banca.** Ogni continente ha un mercato, aperto dalle 07:00 alle 20:00. Le quattro denominazioni sono Scintille, Lunari, Solari e Astrali, con rapporto 100 a 1. Prezzi e scorte cambiano fra regioni e in base agli scambi. Il deposito di oggetti e denaro è consultabile ai cinque sportelli.
- **Voci dai continenti.** Le tue imprese più importanti viaggiano con le carovane lungo le rotte commerciali: Vaelthoria sa subito ciò che fai a Vela, ma Nordharyn lo saprà due giorni dopo e Azheryon tre. Ogni continente stima cose diverse (la comunità, il lavoro del metallo, i commerci, la parola data). Quando una notizia da lontano arriva al Borgo di Vela, Tessa, Ivo o Nerea ne sentono parlare e se ne ricordano. Nel diario (L) trovi la fama in ogni continente e le notizie ancora in viaggio.
- **La tua stirpe.** Nel pannello del personaggio (C), «Identità della stirpe» mostra con i numeri del gioco che cosa ti rende diverso: il dono, la portata del tuo attacco naturale (e se aggira la guardia dei boss), quanto pesano fame, sete, stanchezza, freddo e caldo, verso quale evoluzione ti spinge la predisposizione. Slime, Goblin e Viverna di brina hanno anche opportunità e difficoltà legate alle attività del mondo. Se il corteggiamento non è ancora possibile, il gioco ora ti dice perché.
- **Richieste del mondo.** Nel diario (L), la sezione «Richieste del mondo» elenca ciò che il mondo ti chiede oggi: Ivo cerca lana quando arriva il freddo o al mercato manca; la gilda cerca un fabbro che sistemi gli attrezzi della squadra; a Calis la cambusa ha bisogno di erbe quando al porto scarseggiano (portale al Registro dei Carichi). Si accettano e si riscuotono presso chi le propone, hanno una scadenza e, una volta completate, tornano solo dopo qualche giorno.
- **Mestieri con un futuro.** Al mercato dei Filoni l'Armeria del Passo ordina una lama al giorno quando sul banco ne mancano, se sei almeno Praticante della forgia; dopo tre ordini diventi fornitore di fiducia e l'armeria chiede lame migliori pagandole di più. Il taccuino del mercante ricorda i prezzi dei mercati dove hai commerciato di persona e ti mostra dove una merce si vendeva meglio. A Calis il Registro dei Carichi affida ai mercanti Praticanti un carico al giorno della merce che manca al porto. I lotti si pagano unità per unità, la qualità della lama conta nel prezzo e ogni mercato accoglie merce solo finché c'è posto.
- **Il borgo ricorda.** Quando l'emporio di Vela è a corto di erbe di rugiada, Tessa te lo dice: puoi portargliene fino a tre (te le paga al prezzo del mercato) o prometterle per il giorno dopo. Tessa ricorda chi l'ha aiutata e chi ha mancato la parola; Nerea e Ivo lo sanno solo se erano lì a vederlo. Quando ti stima, a emporio chiuso tiene da parte per te una pozione al giorno. Una promessa mancata si fa perdonare solo con altri aiuti, in giorni diversi.
- **Combinazioni magiche con K.** Il pannello Abilità permette di sperimentare coppie di tecniche apprese. Le fusioni riuscite si possono assegnare a un tasto. Le nuove fusioni cambiano forma alla maestria 4.

### Dal risveglio al Varco

1. Avvia una nuova incarnazione ed esamina biologia e predisposizioni con C. Parla con Nerea per la missione principale, oppure apri con U la scheda dei mestieri e cerca un luogo di lavoro.
2. Oltre il ponte trovi le creature della valle. Concatena gli attacchi naturali con J e prova l’innata con R. Le tecniche assegnabili usano i tasti 1, 2 e 3.
3. Nell’orto puoi seminare e raccogliere mentre le colture maturano durante il viaggio. Il recinto, il banco delle sementi, il banco di Ivo e la pesiera offrono altre attività. Puoi praticare più mestieri nella stessa vita.
4. Apri l’albero con V per seguire le condizioni e il ramo verso cui tendi. Le trasformazioni avvengono automaticamente. Per il secondo stadio puoi progredire con la campagna oppure con una pratica di mestiere sufficiente.
5. Apri l’Atlante da M e segna una delle cinque statue. Attivala sul posto con E. Dopo una sconfitta torni all’ultima statua attivata e puoi recuperare dal borsello fino a tre Scintille nel luogo della caduta. Prima della prima attivazione Nerea ti risveglia al borgo.
6. Sconfiggi Orveth e torna da Nerea per aprire il passo alla Cava delle Braci. Dopo i tre guardiani successivi puoi tornare al Borgo di Vela per l’epilogo.

### Comandi

| Azione | Tasto |
|---|---|
| Movimento | WASD o frecce |
| Attacco base | J o clic sinistro, anche tenuti premuti |
| Schivata | Spazio |
| Abilità | 1, 2, 3 |
| Abilità innata | R |
| Interazione | E |
| Pozione | Q |
| Personaggio, inventario, abilità | C, I, K |
| Evoluzioni, bestiario | V, B |
| Mappa, diario | M, L |
| Attività e mestieri | U |
| Calendario, bisogni e sonno | N |
| Abitanti e famiglia | O |
| Proprietà e costruzioni | T |
| Gilda degli avventurieri | G |
| Guida di viaggio | H |
| Pausa, chiudi pannello | Esc |

### Ricostruire l’HTML

Dalla cartella dei sorgenti esegui `python build.py Reincarnation.html`. Lo script usa soltanto la libreria standard di Python 3.

| File | Contenuto |
|---|---|
| `world-light.js` | Luce del mondo aperto: tinte di crepuscolo e notte per continente, finestre accese, aloni di lanterne e cristalli, particelle e ombre di nuvole per bioma |
| `world.js` | Geografia della regione, percorsi, elementi procedurali, collisioni e mappa |
| `expansion-world.js` | Cava delle Braci, Fenditura Astrale e passaggi regionali |
| `city-families.js` | Famiglie architettoniche per continente: case, botteghe, sale, banchi, pozzi e lampioni dei borghi |
| `continents.js` | Geografia delle nove nuove regioni e della Cripta delle Soglie, rotte, caricamento e monumenti |
| `urban-exterior.js`, `urban-interiors.js`, `urban-world.js` | Quartieri e interni di Velaris, collisioni, mappa, percorsi e collegamenti con la Selva degli Alambicchi |
| `filoni-sprites.js` | Terreno e flora locali del Piazzale degli Argani |
| `urban-sector-layout.js` | Generazione multisettore a richiesta, geometria in cache e percorsi fra rioni |
| `urban-lab.js`, `urban-lab-start.js` | Profili storici di Confluenza e avvio delle build `--urban-lab` |
| `urban-confluenza.js` | Profilo di Confluenza · Sei Quartieri nella campagna e in `--urban-lab 120` |
| `urban-profiles.js`, `urban-districts.js` | Profili dei Filoni e di Calis, lotti, grafo, collisioni, settori, interni, orari e uso delle famiglie di `city-families.js` |
| `urban-life.js`, `urban-services.js` | Residenti, orari, commissioni, scorte urbane, fonte della piazza e servizi interattivi |
| `sprites.js` | Sprite animati, forme evolute, icone e ritratti |
| `expansion-species.js` | Stirpi aggiunte e forme evolutive avanzate |
| `expansion-art.js` | Arte animata delle nuove stirpi, creature e guardiani |
| `continental-species.js` | Otto stirpi aggiuntive e loro profili biologici |
| `creature-art.js` | Sprite dedicati di Scheletro errante, Orso dei larici, Viverna di brina, Grifone di sabbia, Fata del polline ed Elementale di scoria, con cinque forme per stirpe |
| `ascension-art.js` | Ascensioni delle nove stirpi originali, ritratti, animazioni di scatto e passaggio fra forme |
| `species-art.js` | Anatomie, pose e ritratti dei primi tre gruppi della Fase 3 |
| `catalogue-art.js` | Piani corporei e progressione visiva delle stirpi rimanenti della Fase 3 |
| `lantern.js` | Evento serale della valle, animazione e ricompensa |
| `growth.js` | Biologia fantasy, predisposizioni, innata evolutiva, allenamento e metamorfosi |
| `world-life.js` | Mestieri, luoghi di lavoro, routine degli NPC, eventi, continenti e rinascita |
| `society.js` | Abitanti, memorie, commercio, accordi, crescita e famiglia |
| `construction.js` | Lotti, costruzioni, collisioni, materiali e proprietà |
| `guild.js` | Registri pubblici, incarichi, rango, compagni e gilda personale |
| `inventory.js`, `calendar.js` | Pile a quantità esatte, deposito e calendario persistente |
| `tradecraft.js`, `trades-practice.js` | Attività di mestiere, minigiochi, raccolti, allevamento e ricette |
| `daily-life.js`, `market-flows.js`, `trade-economy.js` | Bisogni, incarichi facoltativi, mercati, economia dinamica (produzione, consumo, rotte, prezzi), valute e deposito |
| `life-panels.js`, `practice-panel.js`, `economy-panel.js` | Interfacce di inventario, mestieri, minigiochi e commercio |
| `legendary-land.js`, `legendary.js` | Santuario della Marea Muta (dungeon raro), Nadir, successione di Nerav, Arma Divina ed Eco della Rinascita |
| `adaptive-combat.js` | Boss che riconoscono lo stile ripetuto del giocatore e rispondono |
| `reputation.js` | Reputazione con insediamenti, regni, gilde e fazioni, titoli |
| `world-memory.js` | Memoria del mondo: ciò che gli abitanti ricordano di te, promesse e opportunità che ne derivano |
| `careers.js` | Mestieri con un futuro: ordini dell’armeria per il fabbro, taccuino dei prezzi e contratti di carico per il mercante |
| `world-requests.js` | Richieste del mondo: eventi contestuali (lana per Ivo, attrezzi della squadra, erbe per la cambusa di Calis) |
| `lineage.js` | Identità della stirpe: vantaggi, limiti e opportunità della tua stirpe nel pannello del personaggio |
| `world-renown.js` | Voci e fama regionale: le tue imprese viaggiano con le carovane e ogni continente le giudica a modo suo |
| `gear.js`, `gear-panel.js` | Equipaggiamento per rarità, durabilità, riparazioni, maestria, tempra, ascensione e incantamento |
| `npc-conflicts.js`, `npc-conflict-panel.js` | Pattuglie, ferite, soccorsi, morte permanente degli abitanti, memoriali e rito della rinascita |
| `engine.js` | Tabelle di stirpi e tecniche, simulazione, incontri, missioni, progressione e persistenza |
| `combat-fx.js` | Effetti di combattimento per elemento: impatti, proiettili, anelli, colpo forte, schivata, aure e trasformazioni dei boss |
| `audio.js` | Composizione originale, arrangiamento dinamico e suoni di gioco tramite Web Audio |
| `interface.js` | Input, ciclo di gioco, telecamera, HUD e gestione dei pannelli |
| `panels.js` | Diario, inventario, mappe, interazioni con gli abitanti e grimorio |
| `template.html`, `style.css` | Struttura dell’interfaccia e stili |
| `cover.webp` | Illustrazione originale della schermata del titolo |
| `build.py` | Assemblaggio dei moduli e incorporamento delle risorse per uso offline |

### Confini di questa fase

I cinque continenti includono la Cripta delle Soglie e una statua attivabile per continente. Velaris è la prima città ampliata. Gli insediamenti sviluppano scorte, maestri e accordi commerciali. Il giocatore può assemblare villaggi e città ai limiti dei lotti, con abitanti ed entrate dagli scambi. Restano da sviluppare le grandi metropoli e le relazioni politiche su vasta scala.

La gilda pubblica offre caccia, raccolta, ricognizione, lettura delle iscrizioni, scorta ed esplorazione della Cripta delle Soglie. Le squadre della gilda personale avanzano durante il gioco insieme al personaggio, secondo gli incarichi assegnati.

Prestiti, trasferimenti fra conti, fondazione di banche, imprese oltre le botteghe esistenti e grimori scrivibili richiedono ulteriori sistemi. La Cripta delle Soglie è una regione permanente. Nel Santuario leggendario si può rivendicare il trono. Restano da sviluppare altri dungeon, la gestione dei guardiani e le leggi locali con taglie.

### Illustrazione del titolo

La copertina è stata creata con ImageGen integrato. Le immagini di riferimento fornite per il progetto hanno orientato prospettiva, atmosfera e leggibilità della pixel art. I personaggi, i nomi delle località, le illustrazioni e la composizione musicale di Lùmora sono originali.

Prompt di generazione

> Use case: illustration-story. Original pixel-art title screen key art for a top-down fantasy reincarnation RPG, 16:9 wide landscape canvas. Render a deliberate hand-placed 16-bit pixel illustration, with chunky stepped edges, clustered pixels, beautiful controlled color ramps, nostalgic premium game box cover. Cinematic side view of a lush forest valley at twilight, jade and deep blue mountains, distant gold-lit medieval hamlet and bridge and winding silver river. In the RIGHT half prominently feature a magnificent spectral forest stag with towering antlers strewn with glowing warm golden leaves, ivory-turquoise luminous fur, in profile looking left, on an elevated mossy crag beneath an enormous gnarled tree. At lower right/center a tiny blue slime looks up at it, emphasizing scale. Floating fireflies, distant pale sun, painterly atmosphere built only from pixel clusters. Left third deep dark teal forest, atmospheric quieter open negative space for future UI, right two-thirds visually rich, foreground curling foliage framing corners. Warm amber, patinated jade, petrol, sapphire, dusk indigo. Edge-to-edge artwork only. No letters, numbers, text, logos, borders, panels or typography. Entirely original character and world.

