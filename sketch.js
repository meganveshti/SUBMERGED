let rotX = 0;
let rotY = 0;
let targetRotX = 0;
let targetRotY = 0;


let statoSito = "INTRO"; 
let faseIntro = 1;       
let currentZoom = -1200;  
let targetZoom = 480;     
let zoomLevel = 480;

let worldData = null;
let particles = [];
let selectedShip = null;
let markerScreenPositions = [];
let myFont = null;
let oceanBackground;
let titleFont;


let currentGaugeDepth = 0;
let targetGaugeDepth = 0;


let searchInput;
const SHIPWRECKS_DB = [
  { name: "RMS TITANIC", location: "Oceano Atlantico Settentrionale", country: "Regno Unito", lat: 41.73, lon: -49.94, year: 1912, depthVal: 3800, depth: "3,800m", type: "TRANSATLANTICO", casualties: "1,500+", cause: "Impatto con iceberg", desc: "Inabissatosi durante il viaggio inaugurale nell'Atlantico del Nord. Uno dei naufragi più celebri della storia navale." },
  { name: "BISMARCK", location: "Oceano Atlantico (Al largo della Francia)", country: "Germania", lat: 48.16, lon: -16.20, year: 1941, depthVal: 4791, depth: "4,791m", type: "CORAZZATA", casualties: "2,100+", cause: "Scontro navale (Royal Navy)", desc: "Ammiraglia della Kriegsmarine affondata dopo un'imponente e drammatica caccia navale della marina britannica." },
  { name: "RMS LUSITANIA", location: "Oceano Atlantico (Al largo dell'Irlanda)", country: "Regno Unito", lat: 51.41, lon: -8.55, year: 1915, depthVal: 93, depth: "93m", type: "TRANSATLANTICO", casualties: "1,198", cause: "Siluro da U-Boat U-20", desc: "L'attacco tedesco al largo dell'Irlanda provocò un'indignazione globale che accelerò l'ingresso degli USA nella WWI." },
  { name: "ANDREA DORIA", location: "Oceano Atlantico (Al largo di Nantucket)", country: "Italia", lat: 40.49, lon: -69.85, year: 1956, depthVal: 73, depth: "73m", type: "TRANSATLANTICO", casualties: "51", cause: "Collisione con la Stockholm", desc: "Transatlantico italiano affondato al largo di Nantucket. La quasi totalità dei passeggeri fu salvata con grande perizia." },
  { name: "SS CENTRAL AMERICA", location: "Oceano Atlantico (Al largo della Carolina del Sud)", country: "Stati Uniti", lat: 31.70, lon: -77.00, year: 1857, depthVal: 2200, depth: "2,200m", type: "NAVE A VAPORE", casualties: "425", cause: "Uragano di Categoria 2", desc: "Nave carica di 14 tonnellate d'oro; il suo naufragio contribuì ad aggravare la crisi finanziaria del 1857 negli Stati Uniti." },
  { name: "USS MONITOR", location: "Oceano Atlantico (Capo Hatteras)", country: "Stati Uniti", lat: 35.00195, lon: -75.40633, year: 1862, depthVal: 70, depth: "70m", type: "CORAZZATA", casualties: "16", cause: "Tempesta marina", desc: "Pionieristica nave corazzata della Guerra di Secessione dotata della prima torretta metallica rotante." },
  { name: "SAN JOSÉ",location: "Mar dei Caraibi (posizione indicativa)", country: "Impero Spagnolo", lat: 10.73, lon: -75.52, year: 1708, depthVal: 600, depth: "600m", type: "GALEONE REALE", casualties: "600+", cause: "Esplosione polveriera", desc: "Affondato dalla flotta britannica a Cartagena con un tesoro stimato in svariati miliardi in monete d'oro e smeraldi." },
  { name: "QUEEN ANNE'S REVENGE", location: "Oceano Atlantico (Nord Carolina)", country: "Pirati / Britannica", lat: 34.70, lon: -76.68, year: 1718, depthVal: 8, depth: "8m", type: "FREGATA PIRATA", casualties: "0", cause: "Incaglio sulle secche", desc: "Ammiraglia del famoso pirata Barbanera, incagliatasi e abbandonata prima dell'arrivo della flotta inglese." },
  { name: "COSTA CONCORDIA", location: "Isola del Giglio (luogo del naufragio)", country: "Italia", lat: 42.36, lon: 10.92, year: 2012, depthVal: 30, depth: "30m", type: "CROCIERA", casualties: "32", cause: "Impatto con scogli", desc: "Naufragata presso l'Isola del Giglio nel 2012. Recuperata nel 2014 e successivamente demolita." },
  { name: "SS THISTLEGORM", location: "Mar Rosso (Egitto)", country: "Regno Unito", lat: 27.8085, lon: 33.9187, year: 1941, depthVal: 32, depth: "32m", type: "NAVE CARGO", casualties: "9", cause: "Bombardamento aereo", desc: "Nave cargo britannica affondata nel Mar Rosso. Conserva ancora moto BSA, camion e munizioni nelle stive." },
  { name: "HMHS BRITANNIC", location: "Mar Egeo (Grecia)", country: "Regno Unito", lat: 37.70, lon: 24.20, year: 1916, depthVal: 122, depth: "122m", type: "NAVE OSPEDALE", casualties: "30", cause: "Mina navale tedesca", desc: "Nave gemella del Titanic, convertita in nave ospedale e affondata nel Mar Egeo durante il primo conflitto mondiale." },
  { name: "GALEONE VASA", location: "Porto di Stoccolma (luogo del naufragio)", country: "Svezia", lat: 59.32, lon: 18.09, year: 1628, depthVal: 32, depth: "32m", type: "GALEONE REALE", casualties: "30", cause: "Errore di stabilità", desc: "Affondato nel porto di Stoccolma durante il viaggio inaugurale per difetto di progettazione. Recuperato quasi integro." },
  { name: "MARY ROSE", location: "Stretto del Solent (luogo del naufragio)", country: "Inghilterra", lat: 50.80, lon: -1.10, year: 1545, depthVal: 12, depth: "12m", type: "NAVE DA GUERRA", casualties: "400+", cause: "Affondamento in battaglia (causa incerta)", desc: "Ammiraglia di Enrico VIII affondata durante la battaglia del Solent contro la flotta francese." },
  { name: "HMS TERROR", location: "Oceano Artico (Isola di King William)", country: "Regno Unito", lat: 68.86, lon: -98.93, year: "1848 circa", depthVal: 24, depth: "24m", type: "ESPLORAZIONE", casualties: "129 (Spedizione)", cause: "Morsa dei ghiacci artici", desc: "Nave della tragica spedizione Franklin dispersa nell'Artico durante la ricerca del Passaggio a Nord-Ovest." },
  { name: "CORAZZATA YAMATO", location: "Mar Cinese Orientale (Giappone)", country: "Giappone", lat: 30.37, lon: 128.07, year: 1945, depthVal: 340, depth: "340m", type: "SUPER-CORAZZATA", casualties: "3,055", cause: "Attacco aereo massiccio", desc: "La più imponente corazzata della storia, affondata dagli aerei USA durante l'operazione Ten-Go." },
  { name: "USS ARIZONA", location: "Oceano Pacifico (Pearl Harbor, Hawaii)", country: "Stati Uniti", lat: 21.36, lon: -157.95, year: 1941, depthVal: 12, depth: "12m", type: "CORAZZATA", casualties: "1,177", cause: "Attacco aereo (Pearl Harbor)", desc: "Affondata durante l'attacco a sorpresa giapponese. Oggi è un memoriale sottomarino commemorativo." },
  { name: "ENDURANCE", location: "Mare di Weddell (Antartide)", country: "Regno Unito", lat: -68.74, lon: -52.33, year: 1915, depthVal: 3008, depth: "3,008m", type: "ESPLORAZIONE", casualties: "0 (Tutti salvi)", cause: "Stritolata dai ghiacci", desc: "Leggendaria nave di Shackleton distrutta dai ghiacci del Mare di Weddell. L'equipaggio sopravvisse interamente." }
];
const MEMORIA_STORICA = {

  "RMS TITANIC": `Costruito nei cantieri Harland & Wolff di Belfast per la compagnia White Star Line, il Titanic rappresentava una delle più ambiziose realizzazioni dell'ingegneria navale dei primi anni del Novecento. I suoi ambienti riflettevano le profonde differenze sociali dell'epoca, accogliendo sia ricchi viaggiatori sia emigranti diretti verso gli Stati Uniti.

Il 10 aprile 1912 partì da Southampton per il suo viaggio inaugurale verso New York. Durante la traversata dell'Atlantico settentrionale entrò in collisione con un iceberg, affondando il 15 aprile. La tragedia evidenziò importanti carenze nelle procedure di sicurezza marittima e contribuì alla revisione delle normative internazionali sulla navigazione.

Il relitto fu individuato il 1° settembre 1985 da una spedizione franco-americana guidata da Robert Ballard e Jean-Louis Michel. Diviso in due grandi sezioni, riposa a circa 3.800 metri di profondità. Il progressivo deterioramento delle strutture metalliche rende la documentazione del sito particolarmente importante per la conservazione della sua memoria storica.`,

  "BISMARCK": `Entrata in servizio nel 1940, la Bismarck rappresentava uno dei principali simboli della potenza navale tedesca durante la Seconda guerra mondiale. Le sue dimensioni e le caratteristiche costruttive riflettevano l'ambizione della Germania di contrastare il predominio britannico nell'Atlantico.

Nel maggio 1941 partecipò all'operazione Rheinübung, finalizzata a ostacolare i collegamenti marittimi degli Alleati. La sua breve attività operativa culminò in uno scontro con la Royal Navy, conclusosi con l'affondamento della nave il 27 maggio 1941. La perdita della corazzata segnò un momento significativo nella storia della guerra navale.

Il relitto fu individuato nel 1989 da una spedizione guidata da Robert Ballard. Adagiato sui fondali dell'Atlantico settentrionale, conserva una parte considerevole della propria struttura. Le successive esplorazioni hanno permesso di documentare le condizioni dello scafo e approfondire lo studio delle circostanze dell'affondamento. Oggi costituisce una testimonianza materiale del conflitto e un luogo della memoria per gli uomini che vi persero la vita.`,

  "RMS LUSITANIA": `Entrato in servizio nel 1907 per la compagnia Cunard Line, il Lusitania era uno dei transatlantici più veloci e prestigiosi della sua epoca. Progettato per collegare l'Europa e il Nord America, rappresentava il progresso tecnologico e commerciale della navigazione britannica.

Il 7 maggio 1915, durante la Prima guerra mondiale, la nave fu colpita da un sommergibile tedesco al largo della costa irlandese. Il rapido affondamento provocò una grave tragedia civile e suscitò una forte indignazione internazionale. L'evento contribuì al deterioramento delle relazioni diplomatiche tra Germania e Stati Uniti, sebbene l'ingresso americano nel conflitto avvenisse soltanto nel 1917.

Il relitto si trova ancora nelle acque irlandesi, dove è stato oggetto di numerose esplorazioni e indagini. Le condizioni della struttura sono progressivamente peggiorate a causa della corrosione e di altri fattori ambientali. La sua storia rimane una testimonianza delle conseguenze della guerra sulla popolazione civile e della vulnerabilità dei collegamenti marittimi durante i conflitti.`,

  "ANDREA DORIA": `Costruita nei cantieri Ansaldo di Genova ed entrata in servizio nel 1953, l'Andrea Doria rappresentava la rinascita della marina mercantile italiana dopo la Seconda guerra mondiale. I suoi interni, arricchiti da opere d'arte e soluzioni progettuali innovative, erano espressione dell'eleganza e della cultura italiana del periodo.

Il 25 luglio 1956, durante una traversata verso New York, entrò in collisione con la nave svedese Stockholm nelle acque al largo di Nantucket. L'incidente avvenne in condizioni di scarsa visibilità. Le operazioni di soccorso coinvolsero diverse imbarcazioni e permisero di salvare la grande maggioranza delle persone a bordo.

Il transatlantico affondò il giorno successivo e divenne uno dei relitti più conosciuti dell'Atlantico occidentale. La profondità, le correnti e il deterioramento dello scafo rendono particolarmente complesse le immersioni. L'Andrea Doria conserva un importante valore simbolico nella storia della navigazione italiana, testimoniando tanto le ambizioni del dopoguerra quanto la fragilità delle grandi opere tecnologiche.`,

  "SS CENTRAL AMERICA": `La SS Central America era una nave a vapore utilizzata per il trasporto di passeggeri e merci lungo le rotte che collegavano l'America centrale alla costa orientale degli Stati Uniti. Durante gli anni della corsa all'oro californiana svolse un ruolo importante nella circolazione delle ricchezze provenienti dall'Ovest americano.

Nel settembre 1857, mentre navigava verso New York, incontrò un violento uragano nell'Atlantico. Le condizioni meteorologiche compromettevano progressivamente la capacità della nave di restare a galla, fino al suo affondamento. La perdita del prezioso carico contribuì ad aggravare la crisi finanziaria americana già in corso.

Il relitto fu localizzato nel 1988 a oltre duemila metri di profondità. Le successive operazioni di recupero portarono alla luce monete, lingotti e numerosi oggetti appartenenti ai passeggeri. Oltre al valore economico dei materiali recuperati, il sito rappresenta una fonte archeologica per comprendere la mobilità, il commercio e la vita quotidiana negli Stati Uniti della metà dell'Ottocento.`,

  "USS MONITOR": `La USS Monitor fu progettata dall'ingegnere John Ericsson ed entrò in servizio nel 1862 durante la Guerra civile americana. La sua struttura corazzata e la torretta rotante rappresentavano una significativa innovazione rispetto alle tradizionali navi da guerra in legno.

Nel marzo 1862 partecipò alla battaglia di Hampton Roads, confrontandosi con la corazzata confederata CSS Virginia. Lo scontro divenne un importante momento di transizione nella storia dell'ingegneria navale. Alla fine dello stesso anno, durante un trasferimento lungo la costa atlantica, la Monitor incontrò una violenta tempesta e affondò al largo di Capo Hatteras.

Il relitto fu individuato nel 1973 e successivamente posto sotto tutela. Diverse campagne archeologiche hanno consentito il recupero di componenti della nave, oggi sottoposti a interventi di conservazione. Il sito costituisce una testimonianza fondamentale della trasformazione tecnologica delle marine militari nell'Ottocento e dell'evoluzione delle tecniche di archeologia subacquea.`,

  "SAN JOSÉ": `Il San José era un galeone della monarchia spagnola impiegato nelle rotte commerciali tra le colonie americane e l'Europa. Trasportava ricchezze provenienti dai territori coloniali, inserendosi in un sistema economico fondato sul controllo delle risorse e dei collegamenti transoceanici.

Nel giugno 1708, durante la guerra di successione spagnola, fu coinvolto in uno scontro navale con una squadra britannica nelle acque prossime a Cartagena. La nave affondò in seguito a una violenta esplosione, portando con sé il proprio carico e gran parte delle persone a bordo.

Nel 2015 il governo colombiano annunciò il ritrovamento del relitto. La scoperta suscitò un vasto interesse internazionale, non soltanto per la presenza di materiali preziosi, ma anche per le questioni legate alla proprietà e alla tutela del patrimonio culturale sommerso. Il San José rappresenta una testimonianza della storia coloniale, delle relazioni commerciali tra continenti e dei conflitti che caratterizzarono l'espansione delle potenze europee.`,

  "QUEEN ANNE'S REVENGE": `Prima di diventare una nave pirata, la Queen Anne's Revenge era conosciuta come La Concorde, un'imbarcazione francese utilizzata anche nella tratta transatlantica delle persone ridotte in schiavitù. Nel 1717 fu catturata dal pirata Edward Teach, noto come Barbanera, che la trasformò nella propria nave principale.

La sua attività si concentrò nelle acque dei Caraibi e lungo la costa orientale del Nord America, durante il periodo comunemente definito età d'oro della pirateria. Nel 1718 la nave si incagliò presso l'attuale Beaufort, nella Carolina del Nord, e venne abbandonata.

Il sito archeologico fu individuato nel 1996. Le successive campagne di ricerca hanno portato al recupero di numerosi reperti, tra cui strumenti di navigazione, oggetti personali e componenti dell'imbarcazione. Il relitto permette di andare oltre la rappresentazione leggendaria della pirateria, offrendo informazioni concrete sulle condizioni di vita a bordo, sulle attività marittime e sulle relazioni economiche dell'Atlantico del primo Settecento.`,

  "COSTA CONCORDIA": `Entrata in servizio nel 2006, la Costa Concordia era una grande nave da crociera progettata per il turismo marittimo contemporaneo. La presenza di numerosi spazi ricreativi, ristoranti e ambienti dedicati all'intrattenimento rifletteva la trasformazione della navigazione in un'esperienza turistica di massa.

Il 13 gennaio 2012, durante una navigazione ravvicinata alla costa dell'Isola del Giglio, la nave entrò in collisione con un gruppo di scogli. I danni allo scafo provocarono un progressivo allagamento e il successivo adagiamento della nave sul fianco. La tragedia causò la morte di 32 persone e sollevò importanti interrogativi sulla gestione delle emergenze e sulla sicurezza delle crociere.

Le operazioni di recupero richiesero un complesso intervento ingegneristico. Nel 2013 la nave fu riportata in posizione verticale e nel luglio 2014 venne trasferita a Genova, dove fu successivamente demolita. Il punto indicato nell'archivio corrisponde quindi al luogo del naufragio, non alla posizione di un relitto ancora sommerso.`,

  "SS THISTLEGORM": `La SS Thistlegorm era una nave mercantile britannica entrata in servizio nel 1940. Durante la Seconda guerra mondiale fu impiegata nel trasporto di materiali e rifornimenti destinati alle forze alleate, contribuendo al mantenimento delle linee logistiche tra Europa, Africa e Medio Oriente.

Nell'ottobre 1941, mentre si trovava nelle acque del Mar Rosso, venne colpita durante un bombardamento aereo e affondò. Una parte considerevole del carico rimase all'interno delle stive, trasformando il relitto in una testimonianza materiale delle attività di rifornimento durante il conflitto.

Negli anni Cinquanta il sito fu esplorato da Jacques-Yves Cousteau e dalla sua squadra. Successivamente divenne una delle destinazioni subacquee più conosciute del Mar Rosso. Veicoli, motociclette e altri materiali sono ancora riconoscibili all'interno della struttura. La crescente frequentazione del sito rende particolarmente importante la sua tutela, affinché il valore documentario del relitto possa essere preservato per le generazioni future.`,

  "HMHS BRITANNIC": `Il Britannic apparteneva alla classe Olympic della White Star Line, insieme all'Olympic e al Titanic. Originariamente progettato come transatlantico, venne destinato al servizio sanitario durante la Prima guerra mondiale e trasformato in una nave ospedale per il trasporto dei feriti.

Il 21 novembre 1916, mentre attraversava il Mar Egeo, la nave fu danneggiata dall'esplosione di una mina navale nei pressi dell'isola greca di Kea. Nonostante le modifiche apportate al progetto in seguito alla tragedia del Titanic, il Britannic affondò. La maggior parte delle persone a bordo riuscì a sopravvivere.

Il relitto fu individuato nel 1975 da una spedizione guidata da Jacques-Yves Cousteau. La nave giace su un fianco a oltre cento metri di profondità e conserva gran parte della propria struttura. Le esplorazioni successive hanno contribuito allo studio delle caratteristiche costruttive dei grandi transatlantici del primo Novecento. Il Britannic testimonia inoltre il ruolo delle navi ospedale nell'assistenza sanitaria durante i conflitti.`,

  "GALEONE VASA": `Il Vasa fu costruito nel XVII secolo per volontà del sovrano svedese Gustavo II Adolfo, in un periodo di espansione militare e politica della Svezia. Le dimensioni imponenti e le elaborate decorazioni scultoree dovevano rappresentare il prestigio della monarchia e la sua crescente potenza navale.

Il 10 agosto 1628, durante il viaggio inaugurale nel porto di Stoccolma, la nave mostrò una grave instabilità. Una raffica di vento provocò un'inclinazione dello scafo, consentendo all'acqua di penetrare attraverso le aperture laterali. Il Vasa affondò dopo aver percorso una breve distanza.

Individuato nuovamente nel 1956, fu riportato in superficie il 24 aprile 1961. Le particolari condizioni delle acque baltiche avevano favorito la conservazione del legno. Oggi la nave è esposta nel Vasa Museum di Stoccolma, insieme a migliaia di reperti recuperati. Il sito indicato sul globo rappresenta il luogo storico dell'affondamento, mentre la nave costituisce uno straordinario esempio di conservazione del patrimonio marittimo.`,

  "MARY ROSE": `La Mary Rose fu una delle principali navi da guerra della flotta inglese durante il regno di Enrico VIII. Entrata in servizio nei primi anni del Cinquecento, partecipò a diverse campagne militari e attraversò un periodo di importanti trasformazioni nella progettazione delle imbarcazioni europee.

Il 19 luglio 1545 affondò nello stretto del Solent durante un confronto con la flotta francese. Le circostanze precise del naufragio sono ancora oggetto di discussione storica. Tra le possibili spiegazioni figurano problemi di stabilità, condizioni di navigazione e l'ingresso dell'acqua nello scafo.

Le ricerche archeologiche del Novecento permisero di localizzare e studiare il relitto. Nel 1982 una parte significativa dello scafo fu recuperata attraverso una complessa operazione. Migliaia di oggetti conservati nei sedimenti hanno restituito informazioni sulla medicina, sull'alimentazione, sul lavoro e sulla vita quotidiana dell'epoca Tudor. Oggi i resti recuperati sono conservati nel Mary Rose Museum di Portsmouth, mentre il punto geografico dell'archivio indica il luogo dell'affondamento.`,

  "HMS TERROR": `La HMS Terror era una nave britannica originariamente destinata al servizio militare e successivamente adattata alle esplorazioni polari. Nel 1845 partì insieme alla HMS Erebus nell'ambito della spedizione guidata da Sir John Franklin, il cui obiettivo era individuare una rotta navigabile attraverso il Passaggio a Nord-Ovest.

Le due imbarcazioni rimasero intrappolate nei ghiacci dell'Artico canadese. Nel 1848 gli equipaggi abbandonarono le navi nel tentativo di raggiungere condizioni più favorevoli. Nessun membro della spedizione sopravvisse. La data esatta dell'affondamento della Terror non è conosciuta con certezza.

Il relitto fu individuato nel settembre 2016 nella Terror Bay, grazie anche al contributo delle conoscenze e delle testimonianze delle comunità Inuit. Le indagini archeologiche hanno rivelato uno stato di conservazione eccezionale, con numerosi ambienti interni ancora riconoscibili. La nave rappresenta una fonte fondamentale per approfondire uno dei più complessi episodi della storia delle esplorazioni polari e comprendere il rapporto tra ricerca geografica e condizioni ambientali estreme.`,

  "CORAZZATA YAMATO": `Entrata in servizio nel 1941, la Yamato rappresentava il risultato di un ambizioso programma di costruzione navale dell'Impero giapponese. Le sue dimensioni eccezionali riflettevano una concezione della guerra marittima fondata sulla superiorità delle grandi corazzate.

Durante la Seconda guerra mondiale operò nel teatro del Pacifico, in un contesto caratterizzato dalla crescente importanza dell'aviazione navale. Il 7 aprile 1945, durante l'operazione Ten-Go, fu affondata in seguito a un attacco aereo statunitense. La sua perdita divenne uno dei simboli del declino della potenza navale giapponese nelle fasi finali del conflitto.

Il relitto si trova nel Mar Cinese Orientale, a diverse centinaia di metri di profondità. Le esplorazioni subacquee hanno documentato le condizioni dei resti e contribuito alla ricostruzione della storia della nave. La Yamato occupa ancora oggi un posto significativo nella memoria collettiva giapponese, come testimonianza delle ambizioni tecnologiche del periodo e delle conseguenze umane della guerra.`,

  "USS ARIZONA": `La USS Arizona entrò in servizio nella marina statunitense nel 1916. Appartenente alla classe Pennsylvania, attraversò diversi decenni di trasformazioni tecnologiche e politiche, rappresentando una parte importante della flotta americana nella prima metà del Novecento.

Il 7 dicembre 1941 si trovava nella base navale di Pearl Harbor, nelle Hawaii, quando venne coinvolta nell'attacco giapponese contro la flotta statunitense. Una devastante esplosione provocò l'affondamento della nave. L'evento segnò una svolta nella storia della Seconda guerra mondiale, determinando l'ingresso degli Stati Uniti nel conflitto.

Gran parte del relitto è rimasta nel luogo dell'affondamento. Nel 1962 venne inaugurato lo USS Arizona Memorial, una struttura commemorativa costruita sopra i resti sommersi senza appoggiarsi direttamente allo scafo. Il sito è oggi un luogo di commemorazione e riflessione storica. La conservazione del relitto richiede un equilibrio tra tutela ambientale, ricerca scientifica e rispetto della memoria delle persone che vi persero la vita.`,

  "ENDURANCE": `L'Endurance era una nave progettata per affrontare le difficili condizioni delle regioni polari. Nel 1914 fu utilizzata dall'esploratore Ernest Shackleton per la spedizione imperiale transantartica, il cui obiettivo era attraversare il continente antartico passando attraverso il Polo Sud.

Nel gennaio 1915 la nave rimase intrappolata nei ghiacci del Mare di Weddell. La pressione esercitata dal ghiaccio danneggiò progressivamente lo scafo, fino a provocarne l'affondamento nel novembre dello stesso anno. L'equipaggio affrontò una lunga e difficile esperienza di sopravvivenza, conclusasi con il salvataggio di tutti i membri imbarcati sull'Endurance.

Il relitto fu individuato nel marzo 2022 dalla spedizione Endurance22, a 3.008 metri di profondità. Le immagini documentarono uno straordinario stato di conservazione della struttura lignea. Protetta nell'ambito del sistema del Trattato Antartico, la nave rimane sul fondale come testimonianza della storia delle esplorazioni polari, della capacità di adattamento umano e delle difficoltà incontrate nella conoscenza delle regioni più remote del pianeta.`

};
let wreckImg;
function preload() {
  wreckImg = loadImage("wreck.png");
  
oceanBackground = loadImage(
  "ocean.png",
  () => console.log("Immagine caricata"),
  (err) => console.error("Errore immagine", err)
);
  titleFont = loadFont("CormorantGaramond-Regular.ttf");
  try {
    myFont = loadFont('Arial.ttf');
  } catch (e) {}

  try {
    worldData = loadJSON('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson');
  } catch (e) {}
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  if (myFont) {
    textFont(myFont);
  }

 
 searchInput = createInput('');
searchInput.attribute('placeholder', 'Cerca un relitto...');
searchInput.style('position', 'absolute');
searchInput.style('top', '80px');
searchInput.style('right', '130px');
searchInput.style('width', '220px');
searchInput.style('height', '34px');
searchInput.style('background', '#071522');
searchInput.style('border', '1px solid rgba(140, 180, 200, 0.4)');
searchInput.style('color', '#d9e5ed');
searchInput.style('padding', '0 12px');
searchInput.style('font-size', '13px');
searchInput.style('font-family', 'Arial, sans-serif');
searchInput.style('border-radius', '4px');
searchInput.style('outline', 'none');
searchInput.style('z-index', '1000');
searchInput.style('box-sizing', 'border-box');

searchInput.hide();

let searchButton = createButton(
  '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#d9e5ed" stroke-width="1.5" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>'
);

searchButton.id('searchButton');
searchButton.attribute('aria-label', 'Cerca un relitto');
searchButton.style('position', 'fixed');
searchButton.style('top', '26px');
searchButton.style('right', '100px');
searchButton.style('background', 'transparent');
searchButton.style('border', 'none');
searchButton.style('padding', '0');
searchButton.style('cursor', 'pointer');
searchButton.style('z-index', '1000');

searchButton.hide();

searchButton.mousePressed(() => {
  if (searchInput.elt.style.display === 'none') {
    searchInput.show();

    setTimeout(() => {
      searchInput.elt.focus();
    }, 50);

  } else {
    searchInput.value('');
    searchInput.hide();
  }
});
   for (let i = 0; i < 50; i++) {
    particles.push({
      x: random(-width / 2, width / 2),
      y: random(-height / 2, height / 2),
      size: random(1.5, 3.5),
      speedY: random(0.1, 0.4),
      alpha: random(80, 200)
    });
  }

  if (new URLSearchParams(window.location.search).get("schermata") === "globo") {
    cinematicEnterArchive();
  
  }
}

let trascinamentoAttivo = false;
let rotazioneConsentita = false;
let inizioMouseX = 0;
let inizioMouseY = 0;
let ultimoMouseX = 0;
let ultimoMouseY = 0;

function mouseDragged(event) {

  if (statoSito === "INTRO") return;

  if (document.getElementById(
    "schedaCompletaRelitto"
  )) return;

  if (!mouseIsPressed) return;
  if (!rotazioneConsentita) return;

  if (event && event.buttons !== undefined &&
      event.buttons !== 1) {
    rotazioneConsentita = false;
    trascinamentoAttivo = false;
    return;
  }

 
  if (!trascinamentoAttivo) {

    let distanza = dist(
      mouseX, mouseY,
      inizioMouseX, inizioMouseY
    );

    if (distanza < 8) return;

    trascinamentoAttivo = true;

    ultimoMouseX = mouseX;
    ultimoMouseY = mouseY;

    return;
  }


  targetRotY += (mouseX - ultimoMouseX) * 0.008;
  targetRotX -= (mouseY - ultimoMouseY) * 0.008;

  targetRotX = constrain(
    targetRotX,
    -HALF_PI + 0.1,
    HALF_PI - 0.1
  );

  rotX = targetRotX;
  rotY = targetRotY;

  ultimoMouseX = mouseX;
  ultimoMouseY = mouseY;
}

function mouseReleased() {
  trascinamentoAttivo = false;
  rotazioneConsentita = false;
}

window.addEventListener("mouseup", () => {
  trascinamentoAttivo = false;
  rotazioneConsentita = false;
});

window.addEventListener("blur", () => {
  trascinamentoAttivo = false;
  rotazioneConsentita = false;
});

function draw() {
  background(2, 6, 18);

  rotX = targetRotX;
  rotY = targetRotY;

  if (selectedShip) {
    targetGaugeDepth = selectedShip.depthVal || 0;
  } else {
    targetGaugeDepth = 0;
  }

let depthSpeed = 1400 * deltaTime / 1000;

if (abs(targetGaugeDepth - currentGaugeDepth) <= depthSpeed) {
  currentGaugeDepth = targetGaugeDepth;
} else {
  currentGaugeDepth += Math.sign(targetGaugeDepth - currentGaugeDepth) * depthSpeed;
}

  
  push();
  resetMatrix();
  noStroke();
  for (let p of particles) {
    fill(0, 220, 255, p.alpha);
    ellipse(p.x, p.y, p.size);
    p.y -= p.speedY;
    if (p.y < -height / 2) p.y = height / 2;
  }
  pop();

 
  if (statoSito === "INTRO") {
    if (faseIntro === 1) {
      drawTitoloIniziale();
    } else if (faseIntro === 2) {
      currentZoom = lerp(currentZoom, targetZoom, 0.035);

      push();
      translate(0, 0, 500 - currentZoom);
      rotateX(rotX);
      rotateY(rotY);

      ambientLight(100);
      directionalLight(0, 240, 255, 0.8, 0.8, -1);
      pointLight(0, 255, 200, 0, 0, 150);

      drawAtmosphereGlow(200);
      drawGrid(200);
      drawContinents(201);
      pop();

      drawPulsanteEsplora();
    }
  } else {
   
    currentZoom = lerp(currentZoom, zoomLevel, 0.08);

    push();
    translate(0, 0, 500 - currentZoom);
    rotateX(rotX);
    rotateY(rotY);

    ambientLight(100);
    directionalLight(0, 240, 255, 0.8, 0.8, -1);
    pointLight(0, 255, 200, 0, 0, 150);

    drawAtmosphereGlow(200);
    drawGrid(200);
    drawContinents(201);
    drawMarkers(203);
    pop();

    drawUI();
  }
}


function drawTitoloIniziale() {
  push();
  resetMatrix();
  translate(-width / 2, -height / 2);

  if (myFont) textFont(myFont);
  textAlign(CENTER, CENTER);

  fill(255);
  textSize(32);
  textStyle(BOLD);
  text("RELITTI DEGLI ABISSI", width / 2, height / 2 - 20);

  fill(0, 240, 255, 180);
  textSize(12);
  textStyle(NORMAL);
  text("Mappa interattiva dell'archeologia marina", width / 2, height / 2 + 15);

  let pulse = (sin(frameCount * 0.08) + 1) * 0.5;
  fill(0, 240, 255, 100 + pulse * 125);
  textSize(10);
  text("[ FAI CLIC OVUNQUE PER INIZIARE ]", width / 2, height / 2 + 70);

  pop();
}


function drawPulsanteEsplora() {
  push();
  resetMatrix();
  translate(-width / 2, -height / 2);

  if (myFont) textFont(myFont);

  let btnW = 220;
  let btnH = 44;
  let btnX = width / 2 - btnW / 2;
  let btnY = height - 84;

  let isHover = mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH;

  stroke(0, 240, 255, isHover ? 255 : 120);
  strokeWeight(1.2);
  fill(isHover ? color(0, 240, 255, 40) : color(0, 15, 35, 220));
  rect(btnX, btnY, btnW, btnH, 6);

  noStroke();
  fill(isHover ? color(255) : color(0, 240, 255));
  textAlign(CENTER, CENTER);
  textSize(11);
  textStyle(BOLD);
  text("ESPLORA GLI ABISSI", width / 2, btnY + btnH / 2);

  pop();
}
function drawAtmosphereGlow(r) {
  push();

  noLights();
  noStroke();

  ambientLight(15, 20, 30);
  directionalLight(12, 30, 48, 0.5, 0.4, -1);

  ambientMaterial(10, 30, 48);

  sphere(r, 64, 48);

  pop();
}

function drawGrid(r) {
  push();

  noFill();
  stroke(30, 180, 220, 65);
  strokeWeight(0.6);

  
  for (let lon = 0; lon < 360; lon += 30) {
    beginShape();

    for (let lat = -90; lat <= 90; lat += 2) {
      let p = getCoords(lon, lat, r + 0.4);
      vertex(p.x, p.y, p.z);
    }

    endShape();
  }

  
  for (let lat = -80; lat <= 80; lat += 20) {
    beginShape();

    for (let lon = 0; lon <= 360; lon += 2) {
      let p = getCoords(lon, lat, r + 0.4);
      vertex(p.x, p.y, p.z);
    }

    endShape();
  }

  pop();
}
function drawContinents(r) {
  stroke(65, 200, 225, 210);
strokeWeight(1.1);
  noFill();

  if (worldData && worldData.features) {
    for (let feature of worldData.features) {
      let coords = feature.geometry.coordinates;
      let polygons = Array.isArray(coords[0][0][0]) ? coords : [coords];
      for (let poly of polygons) {
        for (let ring of poly) {
          beginShape();
          for (let i = 0; i < ring.length; i++) {
            let p = getCoords(ring[i][0], ring[i][1], r + 0.6);
            vertex(p.x, p.y, p.z);
          }
          endShape();
        }
      }
    }
  }
}
function drawMarkers(r) {
  push();

  noLights();

  markerScreenPositions = [];

  let renderer = p5.instance._renderer;

  let globeMatrix = renderer.uMVMatrix.mat4;

  let centerX = globeMatrix[12];
  let centerY = globeMatrix[13];
  let centerZ = globeMatrix[14];

  let pulse = (sin(frameCount * 0.045) + 1) * 0.5;

  for (let s of SHIPWRECKS_DB) {

    let p = getCoords(s.lon, s.lat, r + 1.2);

    push();
    translate(p.x, p.y, p.z);

   

    let mv = renderer.uMVMatrix.mat4;
    let pr = renderer.uPMatrix.mat4;

    let ex = mv[12];
    let ey = mv[13];
    let ez = mv[14];

    let clipX =
      pr[0] * ex +
      pr[4] * ey +
      pr[8] * ez +
      pr[12];

    let clipY =
      pr[1] * ex +
      pr[5] * ey +
      pr[9] * ez +
      pr[13];

    let clipW =
      pr[3] * ex +
      pr[7] * ey +
      pr[11] * ez +
      pr[15];

    if (clipW > 0) {

      let screenX =
        (clipX / clipW + 1) * width / 2;

      let screenY =
        (1 - clipY / clipW) * height / 2;

    

      let lunghezza2 =
        ex * ex + ey * ey + ez * ez;

      let t = constrain(
        (centerX * ex +
         centerY * ey +
         centerZ * ez) /
        max(1, lunghezza2),
        0,
        1
      );

      let dx = ex * t - centerX;
      let dy = ey * t - centerY;
      let dz = ez * t - centerZ;

     let visibile =
  dx * dx + dy * dy + dz * dz >=
  190 * 190;

      let scala =
        abs(pr[5]) * height / (2 * clipW);

      if (visibile) {
        markerScreenPositions.push({
          ship: s,
          x: screenX,
          y: screenY,
          radius: max(18, 14 * scala)
        });
      }
    }

    if (selectedShip && selectedShip.name === s.name) {

     
      noStroke();
      fill(255, 215, 70);
      sphere(4.5);

      
      noFill();
      stroke(255, 210, 60, 200 - pulse * 80);
      strokeWeight(1.2);
      ellipse(0, 0, 15 + pulse * 8);

    } else {

      
     noStroke();
     fill(230, 250, 255);
     sphere(3.8);

      
noFill();
stroke(0, 230, 255, 210);
strokeWeight(1.3);
ellipse(0, 0, 12, 12);
      
stroke(0, 200, 255, 60 - pulse * 25);
strokeWeight(1);
ellipse(0, 0, 16 + pulse * 4);
    }

    pop();
  }

  pop();
}


function posizioneSchedaNave() {
  let p = getCoords(selectedShip.lon, selectedShip.lat, 204.2);

  let x1 = p.x * cos(rotY) + p.z * sin(rotY);
  let z1 = -p.x * sin(rotY) + p.z * cos(rotY);

  let y2 = p.y * cos(rotX) - z1 * sin(rotX);
  let z2 = p.y * sin(rotX) + z1 * cos(rotX);

  let cameraZ = height / 2 / tan(PI / 6);
  let distanzaCamera = cameraZ - (500 - currentZoom);
  let prospettiva = cameraZ / max(1, distanzaCamera - z2);

  let puntoX = width / 2 + x1 * prospettiva;
  let puntoY = height / 2 + y2 * prospettiva;

  let boxW = 285;
  let boxH = 225;
  let distanza = 15;

  let minX = 14;
  let maxX = max(minX, width - boxW - 100);
  let minY = 44;
  let maxY = max(minY, height - boxH - 44);

  
  let centroX = width / 2;

  let sinistra = puntoX - boxW - distanza;
  let destra = puntoX + distanza;

  let posX;

  if (puntoX < centroX) {
    if (sinistra >= minX) {
      posX = sinistra;
    } else if (destra <= maxX) {
      posX = destra;
    } else {
      posX = puntoX - boxW - distanza;
    }
  } else {
    if (destra <= maxX) {
      posX = destra;
    } else if (sinistra >= minX) {
      posX = sinistra;
    } else {
      posX = puntoX + distanza;
    }
  }

  posX = constrain(posX, minX, maxX);

  let posY = constrain(
    puntoY - boxH / 2,
    minY,
    maxY
  );

  
  if (
    puntoX > posX - 12 &&
    puntoX < posX + boxW + 12 &&
    puntoY > posY - 12 &&
    puntoY < posY + boxH + 12
  ) {
    if (puntoY + distanza + boxH <= height - 44) {
      posY = puntoY + distanza;
    } else if (puntoY - distanza - boxH >= minY) {
      posY = puntoY - distanza - boxH;
    }
  }

  
  let dx = -x1;
  let dy = -y2;
  let dz = distanzaCamera - z2;

  let lunghezza2 = dx * dx + dy * dy + dz * dz;

  let t = constrain(
    -(x1 * dx + y2 * dy + z2 * dz) /
      max(1, lunghezza2),
    0,
    1
  );

  let vicinoX = x1 + dx * t;
  let vicinoY = y2 + dy * t;
  let vicinoZ = z2 + dz * t;

  let distanzaMinima2 =
    vicinoX * vicinoX +
    vicinoY * vicinoY +
    vicinoZ * vicinoZ;

  return {
    x: posX,
    y: posY,
    puntoX: puntoX,
    puntoY: puntoY,
    visibile:
      distanzaCamera > z2 &&
      distanzaMinima2 >= 200 * 200 &&
      puntoX >= 0 &&
      puntoX <= width &&
      puntoY >= 0 &&
      puntoY <= height
  };
}

function drawUI() {
  push();
  resetMatrix();
  translate(-width / 2, -height / 2);

  let margin = 30;

  noStroke();
  textFont(titleFont);
  textStyle(NORMAL);
  textSize(28);
  textAlign(LEFT, CENTER);
  fill(225, 234, 240);
  text("SUBMERGED", margin, 38);

  stroke(140, 180, 200, 65);
  strokeWeight(0.7);
  line(margin, 68, width - margin, 68);

  noStroke();
  textFont(myFont);
textSize(12);
textAlign(CENTER, CENTER);
fill(185, 210, 225);

 let camLat = round(degrees(-rotX));
let camLon = degrees(HALF_PI - rotY);
camLon = round(((camLon + 180) % 360 + 360) % 360 - 180);

  text(`LAT ${camLat}°  ·  LON ${camLon}°`, width / 2, 88);

let q = searchInput.value().trim().toLowerCase();

if (q.length > 0 && searchInput.elt.style.display !== 'none') {
  let searchW = 220;
  let searchX = width - searchW - 130;

  let matches = SHIPWRECKS_DB.filter(s =>
    s.name.toLowerCase().includes(q)
  );

  if (matches.length > 0) {
    let listH = min(matches.length * 30 + 6, 156);

    fill(9, 21, 33);
    stroke(56, 83, 97);
    strokeWeight(0.8);
    rect(searchX, 120, searchW, listH, 4);

    noStroke();
    textFont(myFont);
    textSize(13);
    textAlign(LEFT, CENTER);

    for (let i = 0; i < matches.length && i < 5; i++) {
      let hover =
        mouseX > searchX &&
        mouseX < searchX + searchW &&
        mouseY > 123 + i * 30 &&
        mouseY < 153 + i * 30;

      if (hover) {
        fill(25, 45, 60);
        rect(searchX + 3, 123 + i * 30, searchW - 6, 30, 2);
      }

      fill(217, 229, 237);
      text(matches[i].name, searchX + 12, 138 + i * 30);
    }
  } else {
    fill(9, 21, 33);
    stroke(56, 83, 97);
    strokeWeight(0.8);
    rect(searchX, 120, searchW, 36, 4);

    noStroke();
    fill(150, 175, 190);
    textFont(myFont);
    textSize(12);
    textAlign(LEFT, CENTER);
    text("Nessun relitto trovato", searchX + 12, 138);
  }
}

drawDepthGauge();

  
 noStroke();
textFont(myFont);
textStyle(NORMAL);
fill(181, 201, 212);
textSize(12);
textAlign(LEFT, CENTER);
text("Trascina per ruotare · Seleziona un relitto", 30, height - 46);

  
  if (selectedShip && posizioneSchedaNave().visibile) {
  let boxW = 285;
  let boxH = 225;

  let posizione = posizioneSchedaNave();
  let posX = posizione.x;
  let posY = posizione.y;

  let lineaX = constrain(posizione.puntoX, posX, posX + boxW);
  let lineaY = constrain(posizione.puntoY, posY, posY + boxH);

  drawingContext.disable(drawingContext.DEPTH_TEST);

  stroke(255, 215, 90, 150);
  strokeWeight(0.8);

  line(
    posizione.puntoX,
    posizione.puntoY,
    lineaX,
    lineaY
  );

  fill(9, 21, 33);
  stroke(56, 83, 97);
  strokeWeight(0.8);
  rect(posX, posY, boxW, boxH, 5);

  noStroke();
  textFont(titleFont);
  textStyle(NORMAL);
  textAlign(LEFT, CENTER);
  textSize(28);

  while (textWidth(selectedShip.name) > boxW - 48 && textSize() > 12) {
    textSize(textSize() - 1);
  }

  fill(255, 215, 90);
  text(selectedShip.name, posX + 16, posY + 27);

  textFont(myFont);
  textSize(11);
  fill(181, 201, 212);

  text(
    selectedShip.type + " · " + selectedShip.year,
    posX + 16,
    posY + 54
  );

  stroke(181, 201, 212);
  strokeWeight(1);

  let closeX = posX + boxW - 16;
  let closeY = posY + 18;

  line(closeX - 4, closeY - 4, closeX + 4, closeY + 4);
  line(closeX - 4, closeY + 4, closeX + 4, closeY - 4);

  stroke(48, 67, 78);
  strokeWeight(0.7);
  line(posX + 16, posY + 68, posX + boxW - 16, posY + 68);

  noStroke();
  fill(181, 201, 212);
  textSize(10);
  textAlign(LEFT, CENTER);

  text("PROFONDITÀ", posX + 16, posY + 82);
  text("VITTIME", posX + 158, posY + 82);

  fill(230, 244, 250);
  textSize(22);

 let depthText = String(selectedShip.depth).replace(/\s*m$/, " m");

  while (textWidth(depthText) > 110 && textSize() > 10) {
    textSize(textSize() - 1);
  }

  text(depthText, posX + 16, posY + 106);

  textSize(22);

  let victimsText = String(selectedShip.casualties);

  while (textWidth(victimsText) > 111 && textSize() > 10) {
    textSize(textSize() - 1);
  }

  text(victimsText, posX + 158, posY + 106);

  stroke(48, 67, 78);
  strokeWeight(0.7);
  line(posX + 140, posY + 77, posX + 140, posY + 119);

  noStroke();
  fill(181, 201, 212);
  textSize(10);
  textAlign(LEFT, CENTER);

  text("CAUSA DELL'AFFONDAMENTO", posX + 16, posY + 139);

  fill(230, 244, 250);
  textSize(15);
  textAlign(LEFT, TOP);

  text(
    selectedShip.cause,
    posX + 16,
    posY + 151,
    boxW - 32,
    34
  );

  stroke(48, 67, 78);
  strokeWeight(0.7);
  line(posX + 16, posY + 187, posX + boxW - 16, posY + 187);

  let btnX = posX + 12;
  let btnY = posY + boxH - 32;
  let btnW = boxW - 24;
  let btnH = 22;

  let isBtnHover =
    mouseX > btnX &&
    mouseX < btnX + btnW &&
    mouseY > btnY &&
    mouseY < btnY + btnH;

  noStroke();
  fill(isBtnHover ? color(255, 215, 90) : color(230, 244, 250));
  textFont(myFont);
  textStyle(NORMAL);
  textSize(11);
  textAlign(LEFT, CENTER);

  text(
    "Leggi la scheda completa",
    posX + 16,
    btnY + btnH / 2
  );

  stroke(isBtnHover ? color(255, 215, 90) : color(230, 244, 250));
  strokeWeight(1);

  let arrowX = posX + boxW - 17;
  let arrowY = btnY + btnH / 2;

  line(arrowX - 13, arrowY, arrowX, arrowY);
  line(arrowX - 5, arrowY - 4, arrowX, arrowY);
  line(arrowX - 5, arrowY + 4, arrowX, arrowY);

  noStroke();
  drawingContext.enable(drawingContext.DEPTH_TEST);
}


  
  fill(0, 15, 35, 180);
  stroke(0, 240, 255, 120);
  strokeWeight(1);
 let zoomX = width - 106;
let zoomY = height - 62;
let zoomW = 76;
let zoomH = 32;

fill(9, 21, 33);
stroke(56, 83, 97);
strokeWeight(0.8);
rect(zoomX, zoomY, zoomW, zoomH, 4);

line(zoomX + 38, zoomY, zoomX + 38, zoomY + zoomH);

stroke(230, 244, 250);
strokeWeight(1.3);

line(zoomX + 13, zoomY + 16, zoomX + 25, zoomY + 16);

line(zoomX + 51, zoomY + 16, zoomX + 63, zoomY + 16);
line(zoomX + 57, zoomY + 10, zoomX + 57, zoomY + 22);

noStroke();

 
  stroke(0, 200, 255, 3);
  strokeWeight(0.5);
  for (let y = 0; y < height; y += 6) {
    line(0, y, width, y);
  }

  pop();
}
function drawDepthGauge() {
  push();

  let gX = width - 36;
let gH = height * 0.52;
let gY = (height - gH) / 2 + 21;

  noStroke();
  fill(200, 220, 232);
  textSize(13);
  textAlign(RIGHT, CENTER);
  text("Profondità", gX, gY - 42);

  fill(225, 234, 240);
  textSize(18);
  text(round(currentGaugeDepth) + " m", gX, gY - 21);

  stroke(140, 180, 200, 150);
  strokeWeight(0.9);
  line(gX, gY, gX, gY + gH);

  let maxDepth = 5000;
  let steps = 10;

  for (let i = 0; i <= steps; i++) {
    let yPos = map(i, 0, steps, gY, gY + gH);
    let depthVal = i * (maxDepth / steps);

    stroke(140, 180, 200, 150);
    strokeWeight(0.9);
    line(gX - (i % 2 === 0 ? 8 : 4), yPos, gX, yPos);

    if (i % 2 === 0) {
      noStroke();
      fill(185, 210, 225);
      textSize(12);
      textAlign(RIGHT, CENTER);
      text(depthVal + " m", gX - 16, yPos);
    }
  }

  let pointerY = map(
    constrain(currentGaugeDepth, 0, maxDepth),
    0, maxDepth, gY, gY + gH
  );

  noStroke();
  fill(100, 220, 240, 40);
  ellipse(gX, pointerY, 16, 16);

  fill(160, 235, 250);
  ellipse(gX, pointerY, 7, 7);

  pop();
}

function mousePressed() {
  trascinamentoAttivo = false;
  rotazioneConsentita = false;

  inizioMouseX = mouseX;
  inizioMouseY = mouseY;

  ultimoMouseX = mouseX;
  ultimoMouseY = mouseY;

  if (document.getElementById("schedaCompletaRelitto")) return;

  if (mouseX > width - 200 && mouseY < 50) return;

  if (statoSito === "INTRO") {
    if (faseIntro === 1) {
      faseIntro = 2;
      return;
    }

    if (faseIntro === 2) {
      let btnW = 220;
      let btnH = 44;
      let btnX = width / 2 - btnW / 2;
      let btnY = height - 90;

      if (mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
        statoSito = "GLOBO";
        searchInput.show();
      }
    }
    return;
  }

let searchW = 220;
let searchX = width - searchW - 130;
let q = searchInput.value().trim().toLowerCase();

if (searchInput.elt.style.display !== 'none') {

  if (mouseX > searchX && mouseX < searchX + searchW &&
      mouseY > 80 && mouseY < 114) {
    return;
  }

  if (q.length > 0) {
    let matches = SHIPWRECKS_DB.filter(s => s.name.toLowerCase().includes(q));

    for (let i = 0; i < matches.length && i < 5; i++) {
      if (
        mouseX > searchX &&
        mouseX < searchX + searchW &&
        mouseY > 123 + i * 30 &&
        mouseY < 153 + i * 30
      ) {
        selectAndCenterShip(matches[i]);
        searchInput.value('');
        searchInput.hide();
        return;
      }
    }
  }
}

 
 if (
  mouseX > width - 106 &&
  mouseX < width - 30 &&
  mouseY > height - 62 &&
  mouseY < height - 30
) {
 if (mouseX < width - 68) {
  zoomLevel = constrain(zoomLevel + 80, 200, 1200);
} else {
  zoomLevel = constrain(zoomLevel - 80, 200, 1200);
}
  return;
}


  if (selectedShip && posizioneSchedaNave().visibile) {
    let boxW = 285;
    let boxH = 225;

    let posizione = posizioneSchedaNave();
    let posX = posizione.x;
    let posY = posizione.y;

   
    if (mouseX > posX + boxW - 30 && mouseX < posX + boxW && mouseY > posY && mouseY < posY + 32) {
      selectedShip = null;
      targetGaugeDepth = 0;
      pmouseX = mouseX;
      pmouseY = mouseY;
      return;
    }


let btnX = posX + 12;
let btnY = posY + boxH - 32;
let btnW = boxW - 24;
let btnH = 22;

if (mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
  pmouseX = mouseX;
  pmouseY = mouseY;
  apriSchedaCompleta(selectedShip);
  return;
}


    
    if (
      mouseX > posX &&
      mouseX < posX + boxW &&
      mouseY > posY &&
      mouseY < posY + boxH
    ) {
      return;
    }
  }


 
let found = null;
let minD = Infinity;

for (let marker of markerScreenPositions) {

  let d = dist(
    mouseX,
    mouseY,
    marker.x,
    marker.y
  );

  if (d <= marker.radius && d < minD) {
    minD = d;
    found = marker.ship;
  }
}

  if (found) {
    selectedShip = found;
    rotazioneConsentita = false;
    return;
  }

  
  rotazioneConsentita = true;

  if (mouseX > 300 && mouseX < width - 80) {
    selectedShip = null;
    targetGaugeDepth = 0;
  }
}

function selectAndCenterShip(ship) {
  selectedShip = ship;
  targetRotY = -radians(ship.lon) + HALF_PI;
  targetRotX = radians(-ship.lat);
  targetRotX = constrain(targetRotX, -HALF_PI + 0.1, HALF_PI - 0.1);
  rotX = targetRotX;
  rotY = targetRotY;
  pmouseX = mouseX;
  pmouseY = mouseY;
}

function getCoords(lon, lat, r) {
  let theta = radians(lat);
  let phi = -radians(lon) + PI;
  return { x: r * cos(theta) * cos(phi), y: -r * sin(theta), z: r * cos(theta) * sin(phi) };
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}




let cinematicStart = 0;
let cinematicDuration = 9500;
let cinematicParticles = [];
let cinematicFragments = [];

let cinematicOriginalDraw = draw;
let cinematicOriginalMousePressed = mousePressed;

draw = function () {
  if (statoSito !== "INTRO") {
    cinematicOriginalDraw();
    return;
  }

  background(2, 6, 18);

  if (cinematicParticles.length === 0) {
    cinematicInitParticles();
  }

  if (faseIntro === 1) {
    cinematicLanding();
  } else if (faseIntro === 2) {
    cinematicJourney();
  }
};


function cinematicBegin() {
  push();
  resetMatrix();
  translate(-width / 2, -height / 2);

  drawingContext.disable(drawingContext.DEPTH_TEST);

  if (myFont) textFont(myFont);

  rectMode(CORNER);
  ellipseMode(CENTER);
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
}

function cinematicEnd() {
  drawingContext.enable(drawingContext.DEPTH_TEST);
  pop();
}

function cinematicEase(t) {
  t = constrain(t, 0, 1);
  return t * t * (3 - 2 * t);
}

function cinematicFade(t, start, end) {
  return cinematicEase(
    (t - start) / (end - start)
  );
}

function cinematicTrackedText(str, x, y, size, spacing) {
  textSize(size);
  textAlign(CENTER, CENTER);

  let total = 0;

  for (let c of str) {
    total += textWidth(c) + spacing;
  }

  total -= spacing;

  let position = x - total / 2;

  for (let c of str) {
    let cw = textWidth(c);

    text(c, position + cw / 2, y);

    position += cw + spacing;
  }
}


function cinematicCircle(x, y, r) {
  beginShape();

  for (let i = 0; i <= 180; i++) {
    let a = TWO_PI * i / 180;

    vertex(
      x + cos(a) * r,
      y + sin(a) * r
    );
  }

  endShape(CLOSE);
}



function cinematicInitParticles() {
  for (let i = 0; i < 200; i++) {
    cinematicParticles.push({
      x: random(1),
      y: random(1),
      z: random(0.15, 1),
      size: random(0.5, 2.4),
      alpha: random(25, 160),
      drift: random(1000)
    });
  }

  for (let i = 0; i < 650; i++) {
    let x = random(-260, 260);
    let y;

    if (abs(x) < 150 && random() > 0.45) {
      y = random(-75, 5);
    } else {
      y = random(-5, 35);
    }

    cinematicFragments.push({
      x: x,
      y: y,
      angle: random(TWO_PI),
      radius: random(60, 210),
      size: random(0.7, 2.8),
      alpha: random(80, 255),
      delay: random(0, 0.28)
    });
  }
}

function cinematicDrawParticles(speed, darkness) {
  noStroke();

  let dt = min(deltaTime, 50) / 16.67;

  for (let p of cinematicParticles) {
    p.y -= (
      0.00015 + speed * 0.0025
    ) * p.z * dt;

    p.x += sin(
      millis() * 0.0004 + p.drift
    ) * 0.00009 * dt;

    if (p.y < -0.02) {
      p.y = 1.02;
      p.x = random(1);
    }

    if (p.x < 0) p.x = 1;
    if (p.x > 1) p.x = 0;

    let x = p.x * width;
    let y = p.y * height;

    let alpha =
      p.alpha *
      (1 - darkness * 0.35);

    fill(130, 220, 240, alpha);

    if (speed > 0.2) {
      ellipse(
        x,
        y,
        p.size * p.z,
        p.size * p.z + speed * 12 * p.z
      );
    } else {
      ellipse(
        x,
        y,
        p.size * p.z
      );
    }
  }
}



function cinematicOcean(depth) {
  noStroke();

  let light = 1 - depth;

  for (let y = 0; y < height; y += 1) {
    let v = y / height;

    let illumination =
      pow(1 - v, 2.8) * light;

    fill(
      1 + illumination * 5,
      5 + illumination * 49,
      13 + illumination * 68
    );

    rect(0, y, width, 2);
  }


  for (let i = 24; i > 0; i--) {
    let radius = i / 24;

    fill(
      30,
      160,
      195,
      2.2 * light
    );

    ellipse(
      width * 0.46,
      -height * 0.12,
      width * radius * 1.5,
      height * radius * 1.4
    );
  }

 
  if (light > 0.01) {
    for (let i = 0; i < 11; i++) {
      let time = millis() * 0.00035;

      let origin =
        width * (0.08 + i * 0.075);

      let sway =
        sin(time + i * 1.8) * width * 0.025;

      let rayWidth =
        width * (0.025 + (i % 4) * 0.013);

      let rayLength =
        height * (0.55 + (i % 3) * 0.13);

      let direction =
        width * 0.15 + sway;

      for (let j = 0; j < 20; j++) {
        let a = j / 20;
        let b = (j + 1) / 20;

       let opacity =
  pow(1 - a, 3.5) *
  light *
  (2 + i % 4 * 0.8);

        fill(100, 210, 235, opacity);

        beginShape();

        vertex(
          origin + direction * a -
          rayWidth * a,
          rayLength * a
        );

        vertex(
          origin + direction * a +
          rayWidth * (0.4 + a),
          rayLength * a
        );

        vertex(
          origin + direction * b +
          rayWidth * (0.4 + b),
          rayLength * b
        );

        vertex(
          origin + direction * b -
          rayWidth * b,
          rayLength * b
        );

        endShape(CLOSE);
      }
    }
  }

  
  if (depth < 0.65) {
    noFill();

    for (let j = 0; j < 9; j++) {
    stroke(
  130,
  220,
  240,
  (7 - j * 0.6) * light
);

strokeWeight(0.5);

      beginShape();

      for (
        let x = -20;
        x <= width + 20;
        x += 12
      ) {
        let y =
          j * 7 +
          sin(
            x * 0.012 +
            millis() * 0.0007 +
            j * 0.8
          ) * 7 +
          sin(
            x * 0.027 -
            millis() * 0.0005
          ) * 3;

        vertex(x, y);
      }

      endShape();
    }
  }

  noStroke();
}



function cinematicVignette(strength) {
  noStroke();

  let edge = min(width, height) * 0.22;

  for (let i = 0; i < 35; i++) {
    let t = i / 35;
    let size = edge / 35;

    fill(
      0,
      2,
      9,
      pow(1 - t, 2) * strength
    );

    rect(0, i * size, width, size);

    rect(
      0,
      height - (i + 1) * size,
      width,
      size
    );

    rect(
      i * size,
      0,
      size,
      height
    );

    rect(
      width - (i + 1) * size,
      0,
      size,
      height
    );
  }
}


function cinematicShipwreck(
  cx,
  cy,
  s,
  reveal,
  opacity = 1,
  scan = -1000
) {
  push();

  translate(cx, cy);
  scale(s);
  rotate(-0.065);

 
  function shipLight(x) {
    return exp(
      -pow((x - scan) / 75, 2)
    );
  }

function shipStroke(x, a) {
  let l = shipLight(x);

  stroke(
    40 + l * 70,
    95 + l * 100,
    115 + l * 110,
    (a * 0.85 + l * 95) * reveal * opacity
  );
}

 
  noStroke();

  for (let i = 24; i > 0; i--) {
    fill(
      0,
      100,
      135,
      reveal * opacity * 1.4
    );

    ellipse(
      0,
      -10,
      i * 29,
      i * 10
    );
  }

let body = color(
  7 + reveal * 13,
  17 + reveal * 24,
  25 + reveal * 30,
  255 * opacity
);

  fill(body);
  shipStroke(0, 80);
  strokeWeight(0.8);
  
  beginShape();

  vertex(-280, -3);

  bezierVertex(-260, 12, -240, 29, -210, 38);
  bezierVertex(-180, 49, -150, 53, -110, 52);
  bezierVertex(-40, 54, 70, 52, 150, 49);
  bezierVertex(205, 43, 250, 12, 280, -23);

  vertex(242, -12);
  vertex(192, -8);
  vertex(150, -10);
  vertex(115, -5);
  vertex(80, -9);
  vertex(50, -8);
  vertex(15, -12);
  vertex(-40, -5);
  vertex(-85, -9);
  vertex(-140, -8);
  vertex(-190, -12);
  vertex(-230, -10);

  endShape(CLOSE);

  
  noFill();
  strokeWeight(0.7);

  for (let i = 0; i < 9; i++) {
    stroke(45, 110, 135, (24 - i * 2) * reveal * opacity);

    bezier(
      -240 + i * 5, 4 + i * 3,
      -120, 14 + i * 4,
      100, 16 + i * 4,
      235 - i * 5, 2 + i * 3
    );
  }

  strokeWeight(0.8);
  shipStroke(0, 80);


  fill(body);

 rect(-225, -20, 430, 19);

  
  rect(-174, -42, 330, 22);
  rect(-135, -64, 255, 22);
  rect(-90, -83, 170, 19);

  
  push();

  noStroke();
  fill(0, 5, 12, 110 * opacity);

  rect(-174, -25, 330, 5);
  rect(-135, -47, 255, 5);
  rect(-90, -69, 170, 5);

  
  stroke(65, 120, 140, 65 * reveal * opacity);
  strokeWeight(0.8);

  line(-174, -41, 156, -41);
  line(-135, -63, 120, -63);
  line(-90, -82, 80, -82);

  pop();

  
  rect(55, -99, 67, 16);

 
  noStroke();

  for (let i = 0; i < 7; i++) {
    let x = 60 + i * 8;

    let l = shipLight(x);

    fill(
      30 + l * 60,
      120 + l * 90,
      150 + l * 90,
      (65 + l * 100) * reveal * opacity
    );

    rect(x, -95, 5, 5);
  }

  
  for (let i = 0; i < 3; i++) {
    let x = -103 + i * 80;

    push();

    translate(x, -63);
    rotate(i === 1 ? -0.10 : 0.025);

    fill(body);
    shipStroke(x, 90);

beginShape();

vertex(-15, 0);

bezierVertex(-15, -18, -13, -38, -12, -52);
bezierVertex(-8, -56, 9, -56, 13, -52);
bezierVertex(14, -35, 16, -15, 18, 0);

endShape(CLOSE);

    fill(
      3,
      10,
      18,
      255 * opacity
    );

    ellipse(0, -53, 27, 9);


    noFill();
    shipStroke(x, 55);

    line(-10, -36, 12, -36);
    line(-10, -31, 12, -31);

    pop();
  }


  shipStroke(-205, 110);
  strokeWeight(1.5);

  line(-205, -17, -199, -145);
  line(-199, -145, -205, -158);

  shipStroke(190, 100);

  line(193, -13, 176, -128);
  line(176, -128, 165, -140);

 
  strokeWeight(0.65);

  shipStroke(-130, 70);

  line(-199, -145, -80, -70);
  line(-199, -145, -245, -13);

  shipStroke(145, 70);

  line(176, -128, 110, -70);
  line(176, -128, 224, -10);

  noFill();

  beginShape();
  vertex(-199, -145);
  vertex(-165, -130);
  vertex(-140, -110);
  vertex(-130, -90);
  endShape();

  
  strokeWeight(0.6);

  for (let x = -215; x < 205; x += 12) {
    shipStroke(x, 65);

    line(x, -20, x, -27);

    if (x < 25 || x > 65) {
      line(x, -27, x + 12, -27);
    }
  }

  
  for (let j = 0; j < 3; j++) {
    shipStroke(0, 70);

    line(
      -175 + j * 25,
      -31 - j * 20,
      155 - j * 25,
      -31 - j * 20
    );
  }

  
 for (let x = -180; x <= 180; x += 28) {
  shipStroke(x, 12);
  strokeWeight(0.4);

  let lunghezza = 15 + noise(x * 0.08) * 20;

  line(x, 3, x + 1, lunghezza);
}

  
  shipStroke(0, 65);

  line(-242, 12, 225, 12);
  line(-185, 33, 185, 33);

 
  noStroke();

  for (let i = 0; i < 32; i++) {
    let x = -218 + i * 14;

    let l = shipLight(x);

    fill(
      35 + l * 75,
      135 + l * 100,
      160 + l * 90,
      (40 + l * 130) * reveal * opacity
    );

    ellipse(x, 4, 3.4);
  }

  
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 22; i++) {
      let x = -132 + i * 12;

      if ((i + j * 3) % 7 === 0) continue;

      let l = shipLight(x);

      fill(
        40 + l * 65,
        145 + l * 90,
        170 + l * 75,
        (40 + l * 110) * reveal * opacity
      );

      rect(
        x,
        -36 - j * 21,
        5,
        4
      );
    }
  }

  
  push();

  noStroke();

  for (let i = 0; i < 650; i++) {

    let x = -185 + noise(i * 0.73, 10) * 370;
    let y = 9 + noise(i * 0.91, 20) * 30;
    let d = 0.5 + noise(i * 0.47, 30) * 2.5;

    fill(45, 85, 95, 25 * reveal * opacity);
    ellipse(x, y, d, d * 0.6);
  }

  pop();
  

 
  noStroke();

  for (let i = 0; i < 38; i++) {
    let x = sin(i * 23.7) * 295;
    let y = 55 + cos(i * 17.4) * 15;

    fill(
      30,
      105,
      130,
      40 * reveal * opacity
    );

    rect(
      x,
      y,
      1 + i % 4,
      1 + i % 3
    );
  }

  pop();
}



function cinematicSearchlight(cx, cy, alpha) {
  if (alpha <= 0) return;

  let sourceX = width * 0.12;
  let sourceY = -height * 0.12;

  noStroke();

  for (let i = 18; i > 0; i--) {
    let spread = i * 6;

    fill(
      85,
      205,
      235,
      alpha * 1.4
    );

    beginShape();

    vertex(sourceX - 10, sourceY);
    vertex(sourceX + 10, sourceY);
    vertex(cx + spread, cy + 65);
    vertex(cx - spread, cy + 65);

    endShape(CLOSE);
  }


  for (let i = 15; i > 0; i--) {
    fill(
      90,
      220,
      245,
      alpha * 2
    );

    ellipse(
      cx,
      cy,
      i * 15,
      i * 8
    );
  }
}



function cinematicSonar(cx, cy, progress, alpha) {
  let maxRadius = sqrt(
    width * width +
    height * height
  ) * 0.7;

  noFill();

  for (let i = 0; i < 4; i++) {
    let p = progress - i * 0.075;

    if (p <= 0 || p >= 1) continue;

    let r = p * maxRadius;

  let opacity =
  sin(p * PI) *
  (1 - p) *
  alpha *
  (1 - i * 0.16) * 0.35;

    
    for (let j = 4; j > 0; j--) {
      stroke(
        0,
        210,
        255,
        opacity * 0.08
      );

      strokeWeight(j * 2);

      cinematicCircle(cx, cy, r);
    }

   
    stroke(
      75,
      235,
      255,
      opacity
    );

    strokeWeight(
      i === 0 ? 1.6 : 0.8
    );

    cinematicCircle(cx, cy, r);
  }

  noStroke();
}



function cinematicDissolve(cx, cy, s, progress) {
  noStroke();

  let radius = min(width, height) * 0.28;

  for (let p of cinematicFragments) {
    let t = cinematicEase(
      (progress - p.delay) /
      (1 - p.delay)
    );

    let startX =
      cx + p.x * s;

    let startY =
      cy + p.y * s;

    let a =
      p.angle + t * 1.8;

    let targetX =
      width / 2 +
      cos(a) * radius *
      (p.radius / 210);

    let targetY =
      height / 2 +
      sin(a) * radius *
      (p.radius / 210);

    let x = lerp(
      startX,
      targetX,
      t
    );

    let y = lerp(
      startY,
      targetY,
      t
    );

    let opacity =
      p.alpha *
      sin(progress * PI);

    fill(
      0,
      180,
      255,
      opacity * 0.12
    );

    ellipse(
      x,
      y,
      p.size * 4
    );

    fill(
      90,
      235,
      255,
      opacity
    );

    ellipse(
      x,
      y,
      p.size
    );
  }
}



function cinematicInterface(status, alpha) {
  let margin = min(36, width * 0.045);

  noFill();

  stroke(
    80,
    190,
    215,
    65 * alpha
  );

  strokeWeight(0.8);

  for (let x of [margin, width - margin]) {
    for (let y of [margin, height - margin]) {
      let sx = x < width / 2 ? 1 : -1;
      let sy = y < height / 2 ? 1 : -1;

      line(
        x,
        y,
        x + 18 * sx,
        y
      );

      line(
        x,
        y,
        x,
        y + 18 * sy
      );
    }
  }

  noStroke();

  fill(
    155,
    205,
    220,
    160 * alpha
  );

  textSize(9);

  textAlign(LEFT, TOP);

  text(
    "SUBMERGED / INTRO",
    margin + 13,
    margin + 13
  );

  textAlign(RIGHT, TOP);

  text(
    "OCEANIC ARCHIVE",
    width - margin - 13,
    margin + 13
  );

  textAlign(LEFT, BOTTOM);

  text(
    "1545 — 2012",
    margin + 13,
    height - margin - 13
  );

  textAlign(RIGHT, BOTTOM);

  text(
    status,
    width - margin - 13,
    height - margin - 13
  );

  textAlign(CENTER, CENTER);
}



function cinematicButtonBounds() {
  let w = min(150, width * 0.65);

  return {
    x: width / 2 - w / 2,
   y: height * 0.555,
    w: w,
    h: 44
  };
}
function cinematicButtonHover() {
  let b = cinematicButtonBounds();

  return (
    mouseX >= b.x &&
    mouseX <= b.x + b.w &&
    mouseY >= b.y &&
    mouseY <= b.y + b.h
  );
}
function cinematicButton() {
  let b = cinematicButtonBounds();
  let hover = cinematicButtonHover();

  push();

  rectMode(CORNER);
  strokeWeight(0.8);
  stroke(175, 225, 240, hover ? 255 : 170);
  fill(4, 25, 38, hover ? 200 : 100);

  rect(b.x, b.y, b.w, b.h, b.h / 2);

  noStroke();
  textFont(myFont);
fill(225, 240, 248, hover ? 255 : 230);

  cinematicTrackedText(
  "Immergiti",
  b.x + b.w / 2,
  b.y + b.h / 2,
  16,
  1.2
);

  pop();
}

function cinematicSkipBounds() {
  let x = width - (faseIntro === 1 ? 55 : 49);
  let y = height - (faseIntro === 1 ? 82 : 110);

  return {
    x: x - 100,
    y: y - 15,
    w: 100,
    h: 30
  };
}

function cinematicSkipHover() {
  let b = cinematicSkipBounds();

  return (
    mouseX >= b.x &&
    mouseX <= b.x + b.w &&
    mouseY >= b.y &&
    mouseY <= b.y + b.h
  );
}
function cinematicSkip() {
  let hover = cinematicSkipHover();

  push();

  noStroke();
  textFont(myFont);
  textStyle(NORMAL);
  textSize(16);
  textAlign(RIGHT, CENTER);

  fill(190, 220, 235, hover ? 255 : 210);

  text(
  "Salta intro",
  width - (faseIntro === 1 ? 55 : 49),
  height - (faseIntro === 1 ? 82 : 110)
);
  pop();
}


function cinematicLanding() {
  cinematicBegin();

  push();
  noStroke();
  texture(oceanBackground);
  rectMode(CORNER);
  rect(0, 0, width, height);
  pop();

  cinematicDrawParticles(0, 0);

  cinematicVignette(95);

  

  push();

  textFont(titleFont);
  textStyle(NORMAL);
  noStroke();

let titleSize = min(
  105,
  width / 14,
  height * 0.13
);

fill(210, 232, 240);

cinematicTrackedText(
  "SUBMERGED",
  width / 2,
  height * 0.36,
  titleSize,
  titleSize * 0.20
);

  pop();

 textFont(myFont);
textStyle(NORMAL);

let subtitle = "Ogni relitto custodisce una storia.";
let subtitleSize = min(18, width / 60);
let subtitleSpacing = min(1.5, width / 600);
let subtitleY = height * 0.47;

fill(170, 205, 220, 240);

cinematicTrackedText(
  subtitle,
  width / 2,
  subtitleY,
  subtitleSize,
  subtitleSpacing
);


noStroke();

   cinematicButton();

  cinematicSkip();

let projectHover =
  mouseX > 35 &&
  mouseX < 110 &&
  mouseY > height - 100 &&
  mouseY < height - 65;

noStroke();
textFont(myFont);
  textStyle(NORMAL);
textSize(16);
textAlign(LEFT, CENTER);
fill(190, 220, 235, projectHover ? 255 : 210);
text("Info", 55, height - 82);

  cinematicEnd();

}


function cinematicJourney() {
  let elapsed =
    millis() - cinematicStart;

  let t = constrain(
    elapsed / cinematicDuration,
    0,
    1
  );

  

  let descent = cinematicFade(
    elapsed,
    0,
    2500
  );

  let discovery = cinematicFade(
    elapsed,
    2500,
    4000
  );

  let departure = cinematicFade(
    elapsed,
    7500,
    8500
  );

  let globeReveal = cinematicFade(
    elapsed,
    8000,
    9500
  );

  let speed =
    sin(
      constrain(
        elapsed / 3000,
        0,
        1
      ) * PI
    );

  cinematicBegin();

  cinematicOcean(descent);

  cinematicDrawParticles(
    speed * 1.5,
    descent
  );

 

 


  let depthAlpha =
    cinematicFade(
      elapsed,
      350,
      900
    ) *
    (
      1 - cinematicFade(
        elapsed,
        2400,
        3100
      )
    );

  if (depthAlpha > 0.001) {
    let depth = floor(
      descent * 4791
    );

    fill(
      140,
      220,
      240,
      210 * depthAlpha
    );

   cinematicTrackedText(
  "PROFONDITÀ",
  width / 2,
  height * 0.44,
  10,
  3
);

    fill(
      230,
      245,
      255,
      255 * depthAlpha
    );

    textSize(
      min(78, width / 9)
    );

    text(
      depth.toLocaleString("it-IT") + " m",
      width / 2,
      height * 0.51
    );
  }

  

  let shipAlpha =
    discovery * (1 - departure);

  let shipScale = min(
    width / 650,
    height / 380
  );

  let shipY =
    height * 0.64 +
    (1 - discovery) * height * 0.30;

  let scanProgress = cinematicEase(
    (elapsed - 3200) / 4200
  );

  let scanPosition = lerp(
    -320,
    320,
    scanProgress
  );

  let lightAlpha =
    cinematicFade(
      elapsed,
      3000,
      4000
    ) *
    (
      1 - cinematicFade(
        elapsed,
        7000,
        7700
      )
    );

 if (shipAlpha > 0.001) {
  push();

  let zoom = 1 + cinematicEase(
    (elapsed - 2500) / 5000
  ) * 0.06;

  let imgScale = max(
    width / wreckImg.width,
    height / wreckImg.height
  ) * zoom;

  let imgW = wreckImg.width * imgScale;
  let imgH = wreckImg.height * imgScale;

  imageMode(CENTER);
  tint(255, 255 * shipAlpha);

  image(
    wreckImg,
    width / 2,
    height / 2,
    imgW,
    imgH
  );

  noTint();
  pop();

  cinematicDrawParticles(0.15, descent);

  
}

  

  

  cinematicVignette(
    100 + descent * 65
  );

  

  let messageAlpha =
    cinematicFade(
      elapsed,
      3300,
      4000
    ) *
    (
      1 - cinematicFade(
        elapsed,
        7500,
        8000
      )
    );

  if (messageAlpha > 0.001) {
    noStroke();

    fill(
      230,
      245,
      255,
      255 * messageAlpha
    );

    textSize(
      min(42, width / 24)
    );
textFont(titleFont);
    text(
      "Il passato non è scomparso.",
      width / 2,
      height * 0.22
    );

    fill(
      130,
      215,
      235,
      220 * messageAlpha
    );

    textSize(
      min(14, width / 35)
    );
textFont(myFont);
    text(
      "Riposa sotto la superficie.",
      width / 2,
    height * 0.275
    );

    
   

    noStroke();
  }

  

 cinematicInterface(
  "IMMERSIONE",
  1 - globeReveal
);

  

if (elapsed > 7500) {
  noStroke();

  fill(
    2,
    6,
    18,
    255 * cinematicFade(elapsed, 7500, 8000)
  );

  rect(0, 0, width, height);
}

  cinematicEnd();

 

  if (elapsed > 8000) {
    let globeProgress =
      cinematicFade(
        elapsed,
        8000,
        9500
      );

    currentZoom = lerp(
     1500,
      zoomLevel,
      globeProgress
    );

   
    push();

    translate(
      0,
      0,
      500 - currentZoom
    );

    rotateX(rotX);
    rotateY(rotY);

    ambientLight(100);

    directionalLight(
      0,
      240,
      255,
      0.8,
      0.8,
      -1
    );

    pointLight(
      0,
      255,
      200,
      0,
      0,
      150
    );

    drawAtmosphereGlow(200);
    drawGrid(200);
    drawContinents(201);
    drawMarkers(203);

    pop();

    cinematicBegin();

   
    noStroke();

    fill(
      2,
      6,
      18,
      255 * (1 - globeProgress)
    );

    rect(
      0,
      0,
      width,
      height
    );

   
 

noStroke();


    cinematicEnd();
  }

 
  if (elapsed < 7500) {
  cinematicBegin();
  cinematicSkip();
  cinematicEnd();
}

 

  if (t >= 1) {
    cinematicEnterArchive();
  }
}



function cinematicEnterArchive() {
  currentZoom = zoomLevel;
  statoSito = "GLOBO";
  searchInput.hide();
  document.getElementById("searchButton").style.display = "block";
  document.getElementById("relazioneButton").style.display = "block";
}

mousePressed = function () {
  if (statoSito !== "INTRO") {
    cinematicOriginalMousePressed();
    return;
  }

 
  if (cinematicSkipHover()) {
    cinematicEnterArchive();
    return;
  }

   if (faseIntro === 1) {

    if (
  mouseX > 35 &&
  mouseX < 110 &&
  mouseY > height - 100 &&
  mouseY < height - 65
) {
  window.location.href = "relazione.html";
  return;
}

    if (cinematicButtonHover()) {
      cinematicStart = millis();

      faseIntro = 2;
    }

    return;
  }
};











const FOTO_NAVI = {
  "RMS TITANIC": "Titanic",
  "BISMARCK": "German battleship Bismarck",
  "RMS LUSITANIA": "RMS Lusitania",
  "ANDREA DORIA": "SS Andrea Doria",
  "SS CENTRAL AMERICA": "SS Central America",
  "USS MONITOR": "USS Monitor",
  "SAN JOSÉ": "Spanish galleon San José",
  "QUEEN ANNE'S REVENGE": "Queen Anne's Revenge",
  "COSTA CONCORDIA": "Costa Concordia",
  "SS THISTLEGORM": "SS Thistlegorm",
  "HMHS BRITANNIC": "HMHS Britannic",
  "GALEONE VASA": "Vasa (ship)",
  "MARY ROSE": "Mary Rose",
  "HMS TERROR": "HMS Terror (1813)",
  "CORAZZATA YAMATO": "Japanese battleship Yamato",
  "USS ARIZONA": "USS Arizona (BB-39)",
  "ENDURANCE": "Endurance (1912 ship)"
};


async function caricaFotoNave(ship, scheda) {

  const pagina = FOTO_NAVI[ship.name];
  const foto = scheda.querySelector(".sc-foto");
  const fonte = scheda.querySelector(".sc-fonte");
  const stato = scheda.querySelector(".sc-foto-stato");

  if (!pagina) {
    stato.textContent = "IMMAGINE NON DISPONIBILE";
    return;
  }

  try {

    const url =
      "https://en.wikipedia.org/w/api.php" +
      "?action=query" +
      "&format=json" +
      "&origin=*" +
      "&redirects=1" +
      "&prop=pageimages" +
      "&pithumbsize=1200" +
      "&titles=" + encodeURIComponent(pagina);

    const risposta = await fetch(url);

    if (!risposta.ok) {
      throw new Error("Errore caricamento");
    }

    const dati = await risposta.json();

    const risultato = Object.values(
      dati.query.pages
    )[0];

    if (!risultato.thumbnail) {
      throw new Error("Immagine non disponibile");
    }

    foto.onload = () => {
      foto.style.display = "block";
      stato.style.display = "none";
      fonte.textContent = "FONTE IMMAGINE // WIKIPEDIA ↗";
    };

    foto.onerror = () => {
      foto.style.display = "none";
      stato.style.display = "flex";
      stato.textContent = "IMMAGINE NON DISPONIBILE";
    };

    fonte.href =
      "https://en.wikipedia.org/wiki/" +
      encodeURIComponent(
        risultato.title.replace(/ /g, "_")
      );

    foto.src = risultato.thumbnail.source;
    foto.alt = ship.name;

  } catch (errore) {

    foto.style.display = "none";
    stato.textContent = "IMMAGINE NON DISPONIBILE";

  }
}


function apriSchedaCompleta(ship) {

  if (!ship) return;

  if (document.getElementById("schedaCompletaRelitto")) return;

  const stile = document.createElement("style");

  stile.textContent = `

    @font-face {
      font-family: "Cormorant";
      src: url("CormorantGaramond-Regular.ttf") format("truetype");
      font-weight: 400;
      font-style: normal;
    }

    #schedaCompletaRelitto {
      position: fixed;
      inset: 0;
      width: min(760px, calc(100vw - 32px));
      max-height: 90vh;
      margin: auto;
      padding: 0;
      box-sizing: border-box;
      overflow-y: auto;
      background: #091521;
      color: #e6f4fa;
      border: 1px solid #385361;
      border-radius: 6px;
      font-family: Arial, sans-serif;
      box-shadow: 0 0 60px rgba(0,0,0,0.25);
      scrollbar-color: #385361 #091521;
      animation: comparsaScheda 0.35s ease;
    }

    #schedaCompletaRelitto::backdrop {
      background: rgba(0,5,15,0.78);
      backdrop-filter: blur(6px);
    }

    @keyframes comparsaScheda {
      from {
        opacity: 0;
        transform: translateY(20px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    #schedaCompletaRelitto * {
      box-sizing: border-box;
    }

    #schedaCompletaRelitto .sc-header {
      position: sticky;
      top: 0;
      z-index: 10;
      background: #091521;
      padding: 16px 28px;
      border-bottom: 1px solid #30434e;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #schedaCompletaRelitto .sc-label {
      color: #b5c9d4;
      font-size: 10px;
      letter-spacing: 1.8px;
    }

    #schedaCompletaRelitto .sc-close {
      background: transparent;
      color: #b5c9d4;
      border: none;
      width: 30px;
      height: 30px;
      padding: 0;
      cursor: pointer;
      font-size: 24px;
      font-weight: 400;
    }

    #schedaCompletaRelitto .sc-close:hover {
      color: #ffd75a;
    }

    #schedaCompletaRelitto .sc-hero {
      padding: 30px 28px 0;
      background: #091521;
    }

    #schedaCompletaRelitto h1 {
      font-family: "Cormorant", Georgia, serif;
      font-size: clamp(30px, 5vw, 46px);
      font-weight: 400;
      letter-spacing: 0;
      margin: 0 0 10px;
      color: #ffd75a;
      line-height: 1.15;
    }

    #schedaCompletaRelitto .sc-type {
      font-size: 12px;
      letter-spacing: 0.4px;
      color: #b5c9d4;
      line-height: 1.6;
    }

    #schedaCompletaRelitto .sc-location {
      color: #a0b7c5;
      font-size: 13px;
      line-height: 1.6;
      margin-top: 6px;
    }

   #schedaCompletaRelitto .sc-photo-container {
  position: relative;
  width: 100%;
  margin-top: 24px;
  overflow: hidden;
  border-radius: 0;
  border: none;
  background: transparent;
}

    #schedaCompletaRelitto .sc-foto {
      display: none;
      width: 100%;
      height: 280px;
      object-fit: contain;
      filter: saturate(0.8);
    }

    #schedaCompletaRelitto .sc-foto-stato {
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #a0b7c5;
      font-size: 10px;
      letter-spacing: 1px;
    }

    #schedaCompletaRelitto .sc-photo-label {
      display: none;
    }

    #schedaCompletaRelitto .sc-fonte {
      display: block;
      color: #a0b7c5;
      font-size: 10px;
      letter-spacing: 0.5px;
      text-decoration: none;
      margin-top: 10px;
    }

    #schedaCompletaRelitto .sc-fonte:hover {
      color: #e6f4fa;
    }

    #schedaCompletaRelitto .sc-content {
      padding: 28px 28px 30px;
    }

    #schedaCompletaRelitto .sc-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      padding: 22px 0;
      border-top: 1px solid #30434e;
      border-bottom: 1px solid #30434e;
    }

    #schedaCompletaRelitto .sc-stat {
      padding: 0 22px;
      background: transparent;
      border: none;
      border-radius: 0;
      border-right: 1px solid #30434e;
    }

    #schedaCompletaRelitto .sc-stat:first-child {
      padding-left: 0;
    }

    #schedaCompletaRelitto .sc-stat:last-child {
      border-right: none;
      padding-right: 0;
    }

    #schedaCompletaRelitto .sc-stat-label {
      color: #b5c9d4;
      font-size: 10px;
      letter-spacing: 0.8px;
      margin-bottom: 10px;
    }

    #schedaCompletaRelitto .sc-value {
      font-size: clamp(18px, 4vw, 30px);
      font-weight: 400;
      color: #e6f4fa;
      overflow-wrap: anywhere;
    }

    #schedaCompletaRelitto .sc-depth {
      color: #e6f4fa;
    }

    #schedaCompletaRelitto .sc-section {
      margin-top: 32px;
    }

   #schedaCompletaRelitto .sc-section-title {
  color: #9ddce8;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1.5px;
  margin: 0 0 18px;
}

    #schedaCompletaRelitto .sc-info {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      padding: 14px 0;
      border-bottom: 1px solid #263b47;
      font-size: 13px;
      line-height: 1.6;
    }

    #schedaCompletaRelitto .sc-info span:first-child {
      color: #a0b7c5;
    }

    #schedaCompletaRelitto .sc-info span:last-child {
      color: #e6f4fa;
      text-align: right;
    }

    #schedaCompletaRelitto .sc-description {
      font-size: 15px;
      line-height: 1.9;
      color: #b5c9d4;
      margin: 0;
      white-space: pre-line;
    }

    #schedaCompletaRelitto .sc-back {
      display: block;
      width: 100%;
      margin-top: 32px;
      padding: 22px 0 0;
      background: transparent;
      border: none;
      border-top: 1px solid #30434e;
      color: #e6f4fa;
      font-family: Arial, sans-serif;
      font-size: 13px;
      font-weight: 400;
      cursor: pointer;
      transition: color 0.2s;
    }

    #schedaCompletaRelitto .sc-back:hover {
      color: #ffd75a;
    }

    @media (max-width: 480px) {

      #schedaCompletaRelitto .sc-header,
      #schedaCompletaRelitto .sc-content {
        padding: 18px;
      }

      #schedaCompletaRelitto .sc-hero {
        padding: 24px 18px 0;
      }

      #schedaCompletaRelitto .sc-stat {
        padding: 0 10px;
      }

      #schedaCompletaRelitto .sc-stat-label {
        font-size: 9px;
        letter-spacing: 0;
      }

      #schedaCompletaRelitto .sc-value {
        font-size: 19px;
      }

      #schedaCompletaRelitto .sc-foto {
        height: 210px;
      }

      #schedaCompletaRelitto .sc-info {
        font-size: 12px;
      }

      #schedaCompletaRelitto .sc-description {
        font-size: 14px;
      }
    }

  `;

  document.head.appendChild(stile);

  const scheda = document.createElement("dialog");

  scheda.id = "schedaCompletaRelitto";

  scheda.setAttribute("aria-labelledby", "scNomeNave");

  const numero = String(
    SHIPWRECKS_DB.indexOf(ship) + 1
  ).padStart(3, "0");

  const profondita = String(ship.depth).replace(/\s*m$/, " m");

  scheda.innerHTML = `

    <div class="sc-header">

      <div class="sc-label">
        SUBMERGED — ARCHIVIO ${numero}
      </div>

      <button class="sc-close" aria-label="Chiudi scheda">
        ×
      </button>

    </div>

    <div class="sc-hero">

      <h1 id="scNomeNave">
        ${ship.name}
      </h1>

      <div class="sc-type">
        ${ship.type} · ${ship.country} · ${ship.year}
      </div>

      <div class="sc-location">
        ${ship.location}
      </div>

      <div class="sc-photo-container">

        <div class="sc-foto-stato">
          CARICAMENTO IMMAGINE...
        </div>

        <img class="sc-foto" alt="${ship.name}">

        <div class="sc-photo-label">
          ARCHIVIO VISIVO — ${numero}
        </div>

      </div>

      <a class="sc-fonte"
        target="_blank"
        rel="noopener noreferrer">
      </a>

    </div>

    <div class="sc-content">

      <div class="sc-stats">

        <div class="sc-stat">

          <div class="sc-stat-label">
            PROFONDITÀ
          </div>

          <div class="sc-value sc-depth">
            ${profondita}
          </div>

        </div>

        <div class="sc-stat">

          <div class="sc-stat-label">
            ANNO
          </div>

          <div class="sc-value">
            ${ship.year}
          </div>

        </div>

        <div class="sc-stat">

          <div class="sc-stat-label">
            VITTIME
          </div>

          <div class="sc-value">
            ${ship.casualties}
          </div>

        </div>

      </div>

      <div class="sc-section">

        <h2 class="sc-section-title">
          01 — DATI DEL RELITTO
        </h2>

        <div class="sc-info">
          <span>Nazionalità</span>
          <span>${ship.country}</span>
        </div>

        <div class="sc-info">
          <span>Tipologia</span>
          <span>${ship.type}</span>
        </div>

        <div class="sc-info">
          <span>Posizione</span>
          <span>${ship.location}</span>
        </div>

        <div class="sc-info">

          <span>Coordinate GPS</span>

          <span>
            ${Math.abs(ship.lat).toFixed(2)}°
            ${ship.lat >= 0 ? "N" : "S"}
            /
            ${Math.abs(ship.lon).toFixed(2)}°
            ${ship.lon >= 0 ? "E" : "W"}
          </span>

        </div>

        <div class="sc-info">

          <span>Causa dell'affondamento</span>

          <span>${ship.cause}</span>

        </div>

      </div>

      <div class="sc-section">

        <h2 class="sc-section-title">
          02 — MEMORIA STORICA
        </h2>

        <p class="sc-description">${MEMORIA_STORICA[ship.name] || ship.desc}</p>

      </div>

      <button class="sc-back">
        ← Torna al globo
      </button>

    </div>

  `;

  document.body.appendChild(scheda);

  [
    "mousedown",
    "mouseup",
    "mousemove",
    "pointerdown",
    "pointerup",
    "pointermove",
    "touchstart",
    "touchmove",
    "touchend",
    "wheel",
    "click"
  ].forEach(evento => {

    scheda.addEventListener(evento, e => {
      e.stopPropagation();
    });

  });

  function chiudiScheda() {
    scheda.close();
  }

  scheda.querySelector(".sc-close")
    .addEventListener("click", chiudiScheda);

  scheda.querySelector(".sc-back")
    .addEventListener("click", chiudiScheda);

  scheda.addEventListener("close", () => {
    scheda.remove();
    stile.remove();
  });

  scheda.showModal();

  scheda.scrollTop = 0;

  caricaFotoNave(ship, scheda);
}