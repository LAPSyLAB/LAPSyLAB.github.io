/* V7_uart_besedila.js – vsa besedila strani V7_uart.html (slovenščina).
 * {x} v besedilu je mesto za vrednost, ki jo vstavi stran. */
window.BESEDILA = {
  ui: {
    naslovStrani: 'UART: serijski prenos – USART3 na STM32H750',
    naslov: 'UART: kako potuje znak',
    podnaslov: 'USART3 na STM32H750 (PB10 = TX, PB11 = RX), vaja 7',
    predvajaj: '▶ Predvajaj', ustavi: '❚❚ Ustavi', ponovi: '⟲ Od začetka',
    bitNazaj: '◂ Bit', bitNaprej: 'Bit ▸', klikOkvir: 'Klik na diagram premakne čas. Tipke: → bit, preslednica predvajaj.',
    dogNazaj: '◂ Dogodek', dogNaprej: 'Dogodek ▸', ukazNazaj: '◂ Ukaz', ukazNaprej: 'Ukaz ▸',
    pregled: 'Cel prenos (navpična črta = trenutni čas)',
    prikaz: 'Prikaz:',
    lgStart: 'start bit', lgStop: 'stop bit',
    lupa: '0 … {us} µs: povečano ×{f}',
    kratko: '= {v} le {n} {n|periodo|periodi|periode|period}',
    nivoji: [['Osnovno', 'shema, oddaja, TDR, pomikalni register, TX in sprejemnik'], ['Srednje', '+ TC, program in dnevnik dogodkov'], ['Podrobno', '+ povečava na posamezne ukaze CPE, korak po ukazih, vrednosti ISR in r2']],
    detajl: 'Povečava okoli trenutnega časa: {n} {n|perioda|periodi|periode|period} CPE = {us} µs (en bit traja {b} {b|periodo|periodi|periode|period}, zato se TX, TC in pomikalni register tu skoraj nikoli ne spremenijo)',
    cikel: 'cikel {c}',
    evNaslov: 'Dogodek {i} / {n} ({us} µs): ',
    evZac: 'Začetek: CPE začne izvajati glavni program, USART3 miruje (TX = 1, TDR prazen, TXE = 1). Številke nad diagramom so dogodki; ◂ Dogodek / Dogodek ▸ skoči na prejšnjega ali naslednjega.',
    hkrati: 'Zgodi se v isti periodi CPE kot dogodek {p}; ◂ Dogodek / Dogodek ▸ ju pokaže enega za drugim.',
    blizu: 'Ta dogodek je od prejšnjega oddaljen le {d} {d|periodo|periodi|periode|period} CPE ({us} µs), zato se črta v celem prenosu skoraj ne premakne; podrobno ga pokaže Prikaz: Podrobno.',
    hitrost: 'Hitrost',
    ustaviDog: 'ustavi ob dogodku',
    temno: 'Temna tema', svetlo: 'Svetla tema',
    nastavitve: 'Nastavitve vmesnika', scenarij: 'Primer', registri: 'Registri', izracun: 'Izračun', dogodki: 'Dogodki',
    primerVaje: 'Nastavitve iz vaje (115200 8N1, 64 MHz)',
    cas: 't = {us} µs = cikel {c} (f_CPE = 64 MHz)',
    klik: 'Klik na diagram ali dogodek premakne čas. Tipke: → dogodek, Shift+→ ukaz, preslednica predvajaj.'
  },

  nacini: {
    okvir: { ime: '1. Okvir znaka', uporaba: 'start, podatkovni biti, pariteta, stop; vzorčenje' },
    prenos: { ime: '2. Program pošlje niz', uporaba: 'bl SEND_UART: TDR, pomikalni register, TXE, TC, RXNE' },
    registri: { ime: '3. Nastavitve → registri → koda', uporaba: 'od zahteve »115200 8N1« do ukazov str' }
  },

  param: {
    baud: 'Hitrost (baud)', fker: 'Ura usart_ker_ck (MHz)', biti: 'Podatkovni biti', pariteta: 'Pariteta', stop: 'Stop biti',
    over8: 'Vzorčenje (OVER8)', znak: 'Znak (ali 0x41)', niz: 'Niz (do 6 znakov)', nacinPrenosa: 'Program',
    vzorci: 'Pokaži vzorčenje sprejemnika', dejanska: 'Dejanska ura oddajnika (MHz)',
    fkerReset: '64 (HSI po resetu)', parNe: 'brez (N)', parSoda: 'soda (E)', parLiha: 'liha (O)',
    ov16: '×16 (OVER8 = 0)', ov8: '×8 (OVER8 = 1)', enakaBRR: '(enaka kot za BRR)',
    oddaja: 'oddaja niza: zanka z bl SEND_UART', odmev: 'odmev: bl RECV_UART, bl SEND_UART'
  },

  pasovi: { tx: 'TX (PB10)', rx: 'RX (PB11)', txe: 'TXE', tc: 'TC', rxne: 'RXNE', tdr: 'TDR', tsr: 'pomik. reg. TX', rdr: 'RDR', cpe: 'CPE', pcrx: 'sprejemnik RX (PC)', h7rx: 'sprejemnik RX (H7)' },

  /* stanje v povečavi (desno ob pasu) */
  anot: { txe: 'TXE = {v}', tdrPoln: '{z} čaka v TDR', tdrPrazen: 'TDR prazen', tsr: '{z}: bit {b} ({k}/{n}), še {r} {r|perioda|periodi|periode|period}', tsrPrazen: 'prazen', tx: 'TX = {v} ({b} bit znaka {z})', txMir: '1 (mirovanje)', rx: 'RX = {v}', tc0: 'TC = 0: oddaja poteka', tc1: 'TC = 1: vse oddano', rxne: 'RXNE = {v}' },

  okvir: {
    start: 'START', stop: 'STOP', par: 'P', mir: 'mirovanje',
    vzorec: 'vzorci 8, 9, 10 od 16: večina določi bit', vzorec8: 'vzorci 4, 5, 6 od 8: večina določi bit',
    sprejemnik: 'sprejemnik', zaznava: '↓ 1 → 0: zaznan start',
    doslej: 'Sprejeto {k} / {n} bitov; podatki: 0b{v}',
    stMir: 'Mirovanje (1): sprejemnik vzorči linijo ×{ov} in čaka na prehod 1 → 0.',
    stFronta: 'Prehod 1 → 0: sprejemnik zazna start bit in začne šteti vzorce.',
    stStartOk: 'Sredina start bita = 0: start potrjen; naslednji bit prebere čez en bitni čas.',
    stStartNapaka: 'Sredina start bita = 1: lažni start (motnja), sprejemnik spet čaka na prehod.',
    stBit: 'Sredina bita {b}: sprejemnik prebere {v}.',
    stStopOk: 'Stop bit = 1: znak gre v RDR, RXNE = 1.',
    stStopNapaka: 'Stop bit = 0: napaka okvirja (FE).',
    prejeto: 'Sprejemnik prebere: {v}', fe: 'napaka okvirja (FE): stop bit je 0', pe: 'napaka paritete (PE)', ok: 'pravilno', narobe: 'napačen znak'
  },

  /* področja programa v pasu CPE */
  cpe: { glavni: 'glavni program', klic: 'klic', cakaTXE: 'SEND_LP: čaka TXE', pise: 'str TDR', cakaRXNE: 'RECV_LP: čaka RXNE', bere: 'ldr RDR', vrnitev: 'pop', konec: 'konec: b konec' },

  /* blokovna shema */
  shema: {
    cpe: 'CPE (Cortex-M7)', usart: 'USART3', tdr: 'TDR', tsr: 'pomikalni register TX', rsr: 'pomikalni register RX', rdr: 'RDR',
    isr: 'ISR', pc: 'PC (PuTTY)', pcPot: 'STLINK-V3 → USB → COM', pcSprejem: 'sprejemnik RX', vzorcev: 'vzorcev: {k} / {n}', prazen: 'prazen', izhod: 'izhod →', vhod: '← vhod',
    vodilo: 'vodilo', vrstica: 'izvaja:', iteracija: '{l}: iteracija {n}', poslano: 'poslano: {k} / {n} bitov'
  },

  dogodki: {
    str: 'CPE: str {z} → TDR, TXE = 0',
    prenos: '{z}: TDR → pomikalni register, TXE = 1, start bit na TX',
    oddan: '{z} oddan (konec stop bita)',
    tc: 'TC = 1: oddan je tudi zadnji bit',
    rxStart: 'PC pošlje {z}: start bit na RX',
    rxne: '{z} je v RDR, RXNE = 1',
    bere: 'CPE: ldr RDR = {z}, RXNE = 0',
    ore: 'ORE: znak {z} izgubljen (RDR še ni bil prebran)',
    oddajaCaka: '{z} se oddaja, {w} čaka v TDR (TXE = 0)',
    oddajaPrazen: '{z} se oddaja, TDR je prazen (TXE = 1)',
    /* daljši opis pod diagramom: kaj se zgodi in kaj je vidno */
    opis: {
      str: 'CPE z ukazom str zapiše znak {z} v TDR. TXE pade na 0: TDR je poln in program vanj ne sme pisati, dokler TXE spet ne postane 1. Če je pomikalni register prazen, se to zgodi že po nekaj periodah ure; če še oddaja prejšnji znak, ostane TXE = 0 do konca njegovega stop bita.',
      oddajaCaka: 'Pomikalni register oddaja {z} bit za bitom (cel znak, {n} bitov, traja {us} µs). {w} je že v TDR in čaka, zato je TXE = 0: TDR je poln. Program je v zanki SEND_LP in bere ISR, dokler TXE ne postane 1. To se zgodi šele, ko pomikalni register odda stop bit znaka {z} in prevzame {w}.',
      oddajaPrazen: 'Pomikalni register oddaja {z} bit za bitom (cel znak, {n} bitov, traja {us} µs). TDR je prazen, zato je TXE = 1: program bi lahko takoj zapisal naslednji znak, ki bi počakal v TDR. TC = 0, ker oddaja še poteka.',
      prenos: 'USART3 prestavi {z} iz TDR v pomikalni register in začne oddajati start bit (TX: 1 → 0). TXE je spet 1, zato program lahko takoj zapiše naslednji znak, ki nato čaka v TDR.',
      oddan: 'Pomikalni register je oddal stop bit znaka {z}; sprejemnik v PC ga je prebral že na sredini stop bita. Če v TDR čaka naslednji znak, gre ta takoj v pomikalni register.',
      tc: 'TDR in pomikalni register sta prazna, oddan je tudi stop bit zadnjega znaka. Na TX je mirovanje (1).',
      rxStart: 'PC začne pošiljati {z}: na RX se pojavi start bit. Sprejemnik USART3 zazna prehod 1 → 0 in začne vzorčiti.',
      rxne: 'Sprejemnik je prebral stop bit znaka {z}: znak je v RDR in RXNE = 1. Zanka RECV_LP to opazi ob naslednjem branju ISR.',
      bere: 'CPE z ukazom ldr prebere RDR = {z}; branje RDR pobriše RXNE.',
      ore: 'Nov znak {z} je prispel, preden je program prebral RDR: znak se izgubi, nastavi se ORE.'
    }
  },

  razlage: {
    okvir: 'Na liniji je v mirovanju <b>1</b>. Znak se začne s <b>start bitom</b> (0); sledijo podatkovni biti <b>od b0 (LSB) proti b7</b>, nato po potrebi paritetni bit in <b>stop bit</b> (1). En bit traja <b>{tb}</b>, cel okvir ({n} bitov) <b>{tf}</b>. Sprejemnik se sinhronizira na padajočo fronto start bita in vsak bit prebere na sredini. {extra}',
    okvirNapaka: '<b>Oddajnik in sprejemnik se ne ujemata:</b> oddajnik teče s {fa} baud, sprejemnik pričakuje {fb} baud. Vzorci se pomikajo od sredin bitov; sprejeti znak je napačen. To se zgodi, če je BRR izračunan za 64 MHz, ura pa je drugačna (npr. po SystemClock_Config v projektu CubeMX).',
    prenos: 'Glavni program za vsak znak niza pokliče <b>SEND_UART</b>. Ta piše v <b>TDR</b> le, ko je <b>TXE = 1</b>. Prvi znak gre iz TDR takoj v <b>pomikalni register</b> (TXE spet 1), zato program že po nekaj ukazih zapiše drugi znak. Ta čaka v TDR, dokler pomikalni register ne odda zadnjega bita prvega znaka: med tem zanka <b>SEND_LP</b> prebere ISR {it}-krat. <b>TC = 1</b>, ko je oddan zadnji bit zadnjega znaka. En znak traja {tf} = {cyc} {cn|perioda|periodi|periode|period} CPE.',
    prenosOdmev: 'Program v <b>RECV_UART</b> čaka na <b>RXNE = 1</b> (cel znak je v <b>RDR</b>), z ldr RDR zastavico pobriše in znak z <b>SEND_UART</b> pošlje nazaj. Če program ne prebere RDR, preden prispe naslednji znak, se ta izgubi (<b>ORE</b>). Odmev je mogoč brez izgub, ker oddaja znaka traja enako dolgo kot sprejem.',
    registri: 'Vsaka zahteva (hitrost, število bitov, pariteta, stop biti, priključka) se preslika v <b>polje</b> registra. Vrednost registra je vsota polj, pomaknjenih na svoje mesto: <code>vrednost = Σ (polje &lt;&lt; položaj)</code>. V kodi je vsak korak isti vzorec: <b>ldr</b> naslov, (<b>ldr</b> stara vrednost, <b>and</b> maska, <b>orr</b> polje), <b>str</b>. Izberi korak in spremeni nastavitve: koda in biti se sproti posodobijo. <b>Z makroji</b> (or_io.inc) je vsak korak ena vrstica; razširitev pokaže, da zbirnik iz nje naredi iste ukaze ldr, bic, orr, str.'
  },

  izracun: {
    brr0: 'BRR = usart_ker_ck / baud = {f} / {b} = {x} → <span class="r">{brr}</span> (0x{h})',
    brr1: 'USARTDIV = 2 · usart_ker_ck / baud = {x} → {d}; BRR = USARTDIV[15:4] | (USARTDIV[3:0] >> 1) = <span class="r">0x{h}</span>',
    dej: 'dejanska hitrost = <span class="r">{b} baud</span>, napaka {e} %',
    bit: 'bitni čas T_b = 1 / baud = <span class="r">{t}</span>',
    okv: 'okvir = {n} bitov = <span class="r">{t}</span> → največ {z} {z|znak|znaka|znaki|znakov}/s',
    cyc: 'pri f_CPE = 64 MHz: en okvir = <span class="r">{c} {cn|perioda|periodi|periode|period}</span> CPE',
    preNizko: 'BRR mora biti ≥ 16: hitrost je prevelika za to uro',
    napakaVelika: 'napaka hitrosti nad 2 %: prenos ni zanesljiv',
    besedaPrevelika: '9 podatkovnih bitov + pariteta = 10: USART3 tega ne podpira (največ 9 bitov skupaj s pariteto)'
  },

  /* Program v zavihku 2. Vrstice se izvajajo (glej PROG v V7_uart.html); vrstica z NIZ: je le za prikaz. */
  prog: {
    naslovGlavni: 'main (glavni program)',
    glavniOddaja: ['main:   ldr  r4, =NIZ            // naslov niza', 'zanka:  ldrb r0, [r4], #1        // r0 = znak, r4 = r4 + 1', '        cmp  r0, #0              // konec niza (0)?', '        beq  konec', '        bl   SEND_UART           // pošlji znak v r0', '        b    zanka', 'konec:  b    konec', '', 'NIZ:    .asciz "{niz}"'],
    glavniOdmev: ['zanka:  bl   RECV_UART           // r0 = sprejeti znak', '        bl   SEND_UART           // pošlji ga nazaj', '        b    zanka'],
    send: ['SEND_UART:', '        push {r1, r2, lr}', '        ldr  r1, =USART3_BASE', 'SEND_LP: ldr r2, [r1, #USART_ISR]', '        tst  r2, #(1 << 7)       // TXE', '        beq  SEND_LP', '        str  r0, [r1, #USART_TDR]', '        pop  {r1, r2, pc}'],
    recv: ['RECV_UART:', '        push {r1, r2, lr}', '        ldr  r1, =USART3_BASE', 'RECV_LP: ldr r2, [r1, #USART_ISR]', '        tst  r2, #(1 << 5)       // RXNE', '        beq  RECV_LP', '        ldr  r0, [r1, #USART_RDR]', '        pop  {r1, r2, pc}']
  },

  /* Koraki začetne nastavitve (prosojnica 11). {…} vstavi stran iz trenutnih nastavitev.
   * ukazi: [ukaz, kaj naredi (RTL), pomen]   – rešitev brez makrojev (kot na prosojnicah)
   * makro: opis vrstic z makroji iz or_io.inc; razširitev vrstic je v makroRaz */
  koraki: [
    { id: 'k1', naslov: '1. Vklop ure USART3', reg: 'APB1LENR',
      zahteva: 'naprava USART3 mora dobiti uro (sicer se vpisi v njene registre ne izvedejo)',
      ukazi: [
        ['ldr r1, =RCC_BASE', 'r1 ← 0x58024400', 'v r1 je bazni naslov naprave RCC'],
        ['ldr r0, [r1, #RCC_APB1LENR]', 'r0 ← M[r1 + 0xE8]', 'preberi register RCC_APB1LENR (bazni naslov v r1 + odmik 0xE8 = 0x580244E8) v r0'],
        ['orr r0, r0, #(1<<18)', 'r0 ← r0 OR 0x00040000', 'postavi bit 18 (USART3EN); ostali biti ostanejo, kot so bili'],
        ['str r0, [r1, #RCC_APB1LENR]', 'M[r1 + 0xE8] ← r0', 'zapiši novo vrednost nazaj v RCC_APB1LENR: ura za USART3 je vklopljena']],
      makro: [{ m: 'SETBITS', reg: 'RCC_APB1LENR', adr: '0x580244E8', set: 'USART3EN', setv: '0x00040000', pomen: 'vklopi uro za USART3 (bit 18), ostali biti ostanejo' }],
      c: 'REG(RCC_APB1LENR) |= 1u << 18;            // USART3EN',
      sfr: 'RCC → APB1LENR: bit USART3EN = 1' },
    { id: 'k2', naslov: '2a. Vklop ure GPIOB', reg: 'AHB4ENR',
      zahteva: 'priključka PB10 in PB11 sta na vratih B',
      ukazi: [
        ['ldr r1, =RCC_AHB4ENR', 'r1 ← 0x580244E0', 'v r1 je kar polni naslov registra (baza 0x58024400 + odmik 0xE0)'],
        ['ldr r0, [r1]', 'r0 ← M[r1]', 'preberi register RCC_AHB4ENR v r0 (odmik je 0, ker je naslov že poln)'],
        ['orr r0, r0, #0b10', 'r0 ← r0 OR 0x00000002', 'postavi bit 1 (GPIOBEN)'],
        ['str r0, [r1]', 'M[r1] ← r0', 'zapiši nazaj: ura za vrata B je vklopljena']],
      makro: [{ m: 'SETBITS', reg: 'RCC_AHB4ENR', adr: '0x580244E0', set: 'GPIOBEN', setv: '0x00000002', pomen: 'vklopi uro za vrata B (bit 1)' }],
      c: 'REG(RCC_AHB4ENR) |= 1u << 1;              // GPIOBEN',
      sfr: 'RCC → AHB4ENR: bit GPIOBEN = 1' },
    { id: 'k3', naslov: '2b. PB10, PB11: način AF', reg: 'MODER',
      zahteva: 'priključka ne vodi ODR, ampak alternativna funkcija (USART3)',
      ukazi: [
        ['ldr r1, =GPIOB_BASE', 'r1 ← 0x58020400', 'v r1 je bazni naslov vrat GPIOB'],
        ['ldr r0, [r1, #GPIOx_MODER]', 'r0 ← M[r1 + 0x00]', 'preberi GPIOB_MODER v r0'],
        ['ldr r2, =0xFF0FFFFF', 'r2 ← 0xFF0FFFFF', 'maska: 0 na bitih 23:20 (MODER11, MODER10), drugod 1'],
        ['and r0, r0, r2', 'r0 ← r0 AND r2', 'pobriši bite 23:20; ostali ostanejo'],
        ['orr r0, #0x00A00000', 'r0 ← r0 OR 0x00A00000', 'vpiši 10 v MODER11 in 10 v MODER10 (način AF)'],
        ['str r0, [r1, #GPIOx_MODER]', 'M[r1 + 0x00] ← r0', 'zapiši nazaj v GPIOB_MODER']],
      makro: [{ m: 'RMW', reg: 'GPIOB_MODER', adr: '0x58020400', clr: 'MODER_MASK(10) | MODER_MASK(11)', clrv: '0x00F00000', set: 'MODER_AF(10) | MODER_AF(11)', setv: '0x00A00000', pomen: 'polji MODER10 in MODER11 = 10 (AF); maske in vrednosti izračuna predprocesor' }],
      c: 'r0 = REG(GPIOB_BASE + GPIOx_MODER);\nr0 &= ~(0xFu << 20);                     // MODER11, MODER10\nr0 |= 0xAu << 20;                        // 10, 10: AF\nREG(GPIOB_BASE + GPIOx_MODER) = r0;',
      sfr: 'GPIOB → MODER: MODER10 = MODER11 = 0x2' },
    { id: 'k4', naslov: '2c. PB10, PB11: AF7 = USART3', reg: 'AFRH',
      zahteva: 'iz tabele alternativnih funkcij (podatkovni list, tabela 9): USART3_TX/RX na PB10/PB11 = AF7',
      ukazi: [
        ['ldr r0, [r1, #GPIOx_AFRH]', 'r0 ← M[r1 + 0x24]', 'preberi GPIOB_AFRH v r0 (r1 je še vedno bazni naslov GPIOB)'],
        ['ldr r2, =0xFFFF00FF', 'r2 ← 0xFFFF00FF', 'maska: 0 na bitih 15:8 (AFR11, AFR10)'],
        ['and r0, r0, r2', 'r0 ← r0 AND r2', 'pobriši bite 15:8'],
        ['orr r0, r0, #GPIO_AFRH_VALUE', 'r0 ← r0 OR 0x00007700', 'vpiši 0111 (AF7) v AFR11 in AFR10'],
        ['str r0, [r1, #GPIOx_AFRH]', 'M[r1 + 0x24] ← r0', 'zapiši nazaj v GPIOB_AFRH']],
      makro: [{ m: 'RMW', reg: 'GPIOB_AFRH', adr: '0x58020424', clr: 'AFR_MASK(10) | AFR_MASK(11)', clrv: '0x0000FF00', set: 'AFR_AF(10, 7) | AFR_AF(11, 7)', setv: '0x00007700', pomen: 'polji AFR10 in AFR11 = 7 (USART3)' }],
      c: 'r0 = REG(GPIOB_BASE + GPIOx_AFRH);\nr0 &= ~(0xFFu << 8);                     // AFR11, AFR10\nr0 |= 0x7700u;                           // AF7, AF7\nREG(GPIOB_BASE + GPIOx_AFRH) = r0;',
      sfr: 'GPIOB → AFRH: AFR10 = AFR11 = 0x7' },
    { id: 'k5', naslov: '3a. Izklop (UE = 0)', reg: 'CR1off',
      zahteva: 'BRR, M, PCE, STOP se smejo pisati le pri UE = 0',
      ukazi: [
        ['ldr r1, =USART3_BASE', 'r1 ← 0x40004800', 'v r1 je bazni naslov naprave USART3'],
        ['mov r0, #0', 'r0 ← 0', ''],
        ['str r0, [r1, #USART_CR1]', 'M[r1 + 0x00] ← r0', 'CR1 = 0: USART izklopljen (UE = 0); brez branja, ves register dobi novo vrednost']],
      makro: [{ m: 'WRITE', reg: 'USART3_CR1', adr: '0x40004800', val: '0', valv: '0x00000000', pomen: 'USART izklopljen; brez branja' }],
      c: 'REG(USART3_BASE + USART_CR1) = 0u;',
      sfr: 'USART3 → CR1 = 0x0' },
    { id: 'k6', naslov: '3b. Stop biti', reg: 'CR2',
      zahteva: '{stop} stop bit(a)',
      ukazi: [
        ['ldr r0, ={cr2h}', 'r0 ← {cr2h}', '{cr2note}'],
        ['str r0, [r1, #USART_CR2]', 'M[r1 + 0x04] ← r0', 'zapiši v USART3_CR2 (v rešitvi vaje izpuščeno: po resetu je CR2 že 0)']],
      makro: [{ m: 'WRITE', reg: 'USART3_CR2', adr: '0x40004804', val: '{cr2h}', valv: '{cr2h}', pomen: '{cr2note}' }],
      c: 'REG(USART3_BASE + USART_CR2) = {cr2h}u;',
      sfr: 'USART3 → CR2: STOP = {stopbits}' },
    { id: 'k7', naslov: '3c. Hitrost (BRR)', reg: 'BRR',
      zahteva: '{baud} baud pri usart_ker_ck = {f}',
      ukazi: [
        ['ldr r0, =USART_BRR_VAL', 'r0 ← {brr}', '{brrnote}'],
        ['str r0, [r1, #USART_BRR]', 'M[r1 + 0x0C] ← r0', 'zapiši delilnik v USART3_BRR (UE je 0)']],
      makro: [{ m: 'WRITE', reg: 'USART3_BRR', adr: '0x4000480C', val: 'USART_BRR_VAL', valv: '{brr}', pomen: '{brrnote}' }],
      c: 'REG(USART3_BASE + USART_BRR) = {brr}u;           // {brrnote}',
      sfr: 'USART3 → BRR = 0x{brrh}' },
    { id: 'k8', naslov: '4. Format in vklop (CR1)', reg: 'CR1',
      zahteva: '{fmt}: TE, RE, UE = 1',
      ukazi: '{cr1asm}',
      makro: '{cr1makro}',
      c: 'REG(USART3_BASE + USART_CR1) = {cr1h}u;      // {cr1c}',
      sfr: 'USART3 → CR1 = 0x{cr1x}' },
    { id: 'k9', naslov: '5a. Oddaja znaka', reg: 'ISRtx',
      zahteva: 'v TDR piši le, ko je TXE = 1',
      ukazi: [
        ['SEND_LP:', '', ''],
        ['ldr r2, [r1, #USART_ISR]', 'r2 ← M[r1 + 0x1C]', 'preberi stanje USART3_ISR v r2 (r1 = bazni naslov USART3)'],
        ['tst r2, #(1 << 7)', 'Z ← ((r2 AND 0x80) = 0)', 'preveri bit 7 (TXE); tst ne spremeni r2, nastavi le zastavice'],
        ['beq SEND_LP', 'če Z = 1: PC ← SEND_LP', 'TXE = 0 (TDR še poln): beri ISR znova'],
        ['str r0, [r1, #USART_TDR]', 'M[r1 + 0x28] ← r0', 'zapiši znak v TDR; strojna oprema postavi TXE = 0']],
      makro: [{ m: 'WAITSET', reg: 'USART3_ISR', adr: '0x4000481C', bit: 'ISR_TXE', bitv: '0x00000080', pomen: 'čakaj, da je TDR prazen' },
              { m: 'PUT', reg: 'USART3_TDR', adr: '0x40004828', rs: 'r0', pomen: 'zapiši znak v TDR (TXE ← 0)' }],
      c: 'while ((REG(USART3_BASE + USART_ISR) & (1u << 7)) == 0u) { }\nREG(USART3_BASE + USART_TDR) = c;',
      sfr: 'USART3 → ISR: TXE (bit 7); po vklopu (UE, TE, RE) ISR = 0x6000D0' },
    { id: 'k10', naslov: '5b. Sprejem znaka', reg: 'ISRrx',
      zahteva: 'iz RDR beri, ko je RXNE = 1',
      ukazi: [
        ['RECV_LP:', '', ''],
        ['ldr r2, [r1, #USART_ISR]', 'r2 ← M[r1 + 0x1C]', 'preberi stanje USART3_ISR v r2'],
        ['tst r2, #(1 << 5)', 'Z ← ((r2 AND 0x20) = 0)', 'preveri bit 5 (RXNE)'],
        ['beq RECV_LP', 'če Z = 1: PC ← RECV_LP', 'RXNE = 0 (znaka še ni): beri ISR znova'],
        ['ldr r0, [r1, #USART_RDR]', 'r0 ← M[r1 + 0x24]', 'preberi prejeti znak iz RDR v r0; branje postavi RXNE = 0']],
      makro: [{ m: 'WAITSET', reg: 'USART3_ISR', adr: '0x4000481C', bit: 'ISR_RXNE', bitv: '0x00000020', pomen: 'čakaj na prejeti znak' },
              { m: 'GET', reg: 'USART3_RDR', adr: '0x40004824', rd: 'r0', pomen: 'preberi znak iz RDR (RXNE ← 0)' }],
      c: 'while ((REG(USART3_BASE + USART_ISR) & (1u << 5)) == 0u) { }\nc = REG(USART3_BASE + USART_RDR);',
      sfr: 'USART3 → ISR: RXNE (bit 5); RDR' }
  ],

  cr1Tekst: { konst: 'konstanta: {v}', equBit: 'bit {b}: {o}', equVal: 'vrednost CR1 = OR vseh polj (izračuna zbirnik)',
    mov16: 'konstanta ima največ 16 bitov: mov (zbirnik uporabi movw)', ldr32: 'konstanta ima več kot 16 bitov: ldr iz tabele konstant',
    str: 'zapiši v USART3_CR1 brez branja: USART se vklopi s tem formatom' },

  /* Razlage makrojev in konstant iz or_io.inc (gumb v zavihku 3) */
  makroRazlage: {
    gumb: 'Razlage makrojev (or_io.inc)', skrij: 'Skrij razlage makrojev',
    uvod: 'or_io.inc vključiš na začetku Main.s z #include "or_io.inc". Konstante (#define) izračuna predprocesor C, makroje (.macro) razširi zbirnik: vsaka vrstica z makrojem se pred prevajanjem zamenja z ukazi spodaj. Ni klica podprograma (bl), ni sklada. Makroji spremenijo pomožna registra r12 in r3 (v Disassembly je r12 izpisan kot ip).',
    hKonst: 'Konstante (predprocesor C, uporabne tudi v C)',
    hMakro: 'Makroji (zbirnik)',
    hVir: 'Celotna datoteka or_io.inc',
    stolpciK: ['Konstanta', 'Vrednost', 'Primer'],
    stolpciM: ['Makro', 'Kaj naredi', 'Razširitev (ukazi)', 'Kdaj ga uporabimo'],
    konst: [
      ['BIT(n)', '1 << n', 'BIT(18) = 0x00040000 (USART3EN)'],
      ['FIELD(val, pos)', 'val << pos', 'FIELD(0b10, 20) = 0x00200000'],
      ['MODER_MASK(pin)', '0b11 << 2·pin', 'MODER_MASK(10) = 0x00300000'],
      ['MODER_IN / OUT / AF(pin)', '0b00 / 0b01 / 0b10 << 2·pin', 'MODER_AF(10) | MODER_AF(11) = 0x00A00000'],
      ['AFR_MASK(pin)', '0xF << 4·(pin & 7)', 'AFR_MASK(10) = 0x00000F00 (v AFRH)'],
      ['AFR_AF(pin, af)', 'af << 4·(pin & 7)', 'AFR_AF(10, 7) | AFR_AF(11, 7) = 0x00007700'],
      ['PIN_HIGH(pin) / PIN_LOW(pin)', '1 << pin / 1 << (pin + 16)', 'za BSRR: PIN_LOW(13) = 0x20000000']
    ],
    makro: [
      ['RMW naslov, brisi, postavi', 'M[naslov] ← (M[naslov] AND NOT brisi) OR postavi', 'ldr r12, =naslov\nldr r3, [r12]\nbic r3, r3, #brisi\norr r3, r3, #postavi\nstr r3, [r12]', 'spremeni polje registra, ostale bite pusti (MODER, AFRH)'],
      ['SETBITS naslov, biti', 'M[naslov] ← M[naslov] OR biti', 'ldr r12, =naslov\nldr r3, [r12]\norr r3, r3, #biti\nstr r3, [r12]', 'vklop ure v RCC, postavitev posameznih bitov'],
      ['CLRBITS naslov, biti', 'M[naslov] ← M[naslov] AND NOT biti', 'ldr r12, =naslov\nldr r3, [r12]\nbic r3, r3, #biti\nstr r3, [r12]', 'brisanje posameznih bitov'],
      ['TGLBITS naslov, biti', 'M[naslov] ← M[naslov] XOR biti', 'ldr r12, =naslov\nldr r3, [r12]\neor r3, r3, #biti\nstr r3, [r12]', 'preklop izhoda v ODR (utripanje LED)'],
      ['WRITE naslov, vrednost', 'M[naslov] ← vrednost', 'ldr r12, =naslov\nldr r3, =vrednost\nstr r3, [r12]', 'ves register dobi novo vrednost, brez branja (CR1, BRR, BSRR)'],
      ['WAITSET naslov, biti', 'ponavljaj, dokler (M[naslov] AND biti) = 0', 'ldr r12, =naslov\n1: ldr r3, [r12]\ntst r3, #biti\nbeq 1b', 'čakanje na zastavico (TXE, RXNE, COUNTFLAG)'],
      ['WAITCLR naslov, biti', 'ponavljaj, dokler (M[naslov] AND biti) ≠ 0', 'ldr r12, =naslov\n1: ldr r3, [r12]\ntst r3, #biti\nbne 1b', 'čakanje, da se bit pobriše'],
      ['GET rd, naslov', 'rd ← M[naslov]', 'ldr r12, =naslov\nldr rd, [r12]', 'branje registra naprave (RDR, IDR)'],
      ['PUT naslov, rs', 'M[naslov] ← rs', 'ldr r12, =naslov\nstr rs, [r12]', 'pisanje vrednosti iz registra CPE (TDR)']
    ],
    pasti: 'Pozor: (1) vrednost v r3 ali r12 se ob makroju izgubi; (2) maske in vrednosti pri bic, orr, eor, tst morajo biti zapisljive kot takojšnji operand (8 bitov, pomaknjenih), sicer zbirnik javi napako; (3) AFR_AF sodi v AFRL za priključke 0–7 in v AFRH za 8–15; (4) WAITSET in WAITCLR uporabljata oznako 1: – lastna oznaka 1: v isti funkciji lahko zmede skok 1b.',
    vir: "/*\n * or_io.inc – spreminjanje bitov v V/I registrih\n * Vkljuci na zacetku Main.s:   #include \"or_io.inc\"\n * (CubeIDE prevaja .s s predprocesorjem C: -x assembler-with-cpp)\n *\n * Razlicica 2 (vaja 7): dodani AFR_MASK, AFR_AF, WAITSET, WAITCLR, GET, PUT.\n * Prejsnji makroji (vaja 2) so nespremenjeni.\n */\n\n// ---------------------------------------------------------------------------\n// 1. Konstante: maske bitov in polj (predprocesor C, uporabne tudi v C)\n// ---------------------------------------------------------------------------\n#define BIT(n)            (1 << (n))\n#define FIELD(val, pos)   ((val) << (pos))\n\n// GPIO: MODER ima 2 bita na prikljucek (polje na bitu 2*pin)\n#define MODER_MASK(pin)   FIELD(0b11, 2 * (pin))\n#define MODER_IN(pin)     FIELD(0b00, 2 * (pin))\n#define MODER_OUT(pin)    FIELD(0b01, 2 * (pin))\n#define MODER_AF(pin)     FIELD(0b10, 2 * (pin))\n\n// GPIO: AFRL (pin 0..7) in AFRH (pin 8..15) imata 4 bite na prikljucek\n#define AFR_MASK(pin)     FIELD(0xF, 4 * ((pin) & 7))\n#define AFR_AF(pin, af)   FIELD((af), 4 * ((pin) & 7))\n\n// GPIO: BSRR – biti 15..0 postavijo izhod na 1, biti 31..16 na 0\n#define PIN_HIGH(pin)     BIT(pin)\n#define PIN_LOW(pin)      BIT((pin) + 16)\n\n// ---------------------------------------------------------------------------\n// 2. Makroji: ena vrstica = ena sprememba registra\n//    Uporabljajo r12 in r3 (po AAPCS prosta registra; vrednost se izgubi).\n//    Drug par registrov: RMW naslov, brisi, postavi, r10, r11\n//    Maske in vrednosti v RMW, SETBITS, CLRBITS, TGLBITS, WAITSET, WAITCLR morajo\n//    biti zapisljive kot takojsnji operand (8 bitov, pomaknjenih); sicer javi zbirnik napako.\n// ---------------------------------------------------------------------------\n\n// RMW naslov, brisi, postavi:  [naslov] = ([naslov] AND NOT brisi) OR postavi\n\t.macro RMW addr:req, clr:req, set:req, ra=r12, rv=r3\n\tldr  \\ra, =\\addr\n\tldr  \\rv, [\\ra]                 // read\n\t.if (\\clr) != 0\n\tbic  \\rv, \\rv, #(\\clr)          // modify: brisanje\n\t.endif\n\t.if (\\set) != 0\n\torr  \\rv, \\rv, #(\\set)          // modify: postavljanje\n\t.endif\n\tstr  \\rv, [\\ra]                 // write\n\t.endm\n\n\t.macro SETBITS addr:req, bits:req\n\tRMW  \\addr, 0, \\bits\n\t.endm\n\n\t.macro CLRBITS addr:req, bits:req\n\tRMW  \\addr, \\bits, 0\n\t.endm\n\n// TGLBITS naslov, biti:  [naslov] = [naslov] XOR biti\n\t.macro TGLBITS addr:req, bits:req, ra=r12, rv=r3\n\tldr  \\ra, =\\addr\n\tldr  \\rv, [\\ra]\n\teor  \\rv, \\rv, #(\\bits)\n\tstr  \\rv, [\\ra]\n\t.endm\n\n// WRITE naslov, vrednost:  samo zapis, brez branja (BSRR, registri \"write 1 to clear\")\n\t.macro WRITE addr:req, val:req, ra=r12, rv=r3\n\tldr  \\ra, =\\addr\n\tldr  \\rv, =\\val\n\tstr  \\rv, [\\ra]\n\t.endm\n\n// ---------------------------------------------------------------------------\n// 3. Makroji za delo z napravo (vaja 7)\n// ---------------------------------------------------------------------------\n\n// WAITSET naslov, biti:  caka, dokler v [naslov] ni postavljen vsaj eden od bitov\n\t.macro WAITSET addr:req, bits:req, ra=r12, rv=r3\n\tldr  \\ra, =\\addr\n1:\tldr  \\rv, [\\ra]                 // preberi register\n\ttst  \\rv, #(\\bits)              // Z = 1, ce so vsi biti 0\n\tbeq  1b                         // se ni: beri znova\n\t.endm\n\n// WAITCLR naslov, biti:  caka, dokler v [naslov] niso vsi biti 0\n\t.macro WAITCLR addr:req, bits:req, ra=r12, rv=r3\n\tldr  \\ra, =\\addr\n1:\tldr  \\rv, [\\ra]\n\ttst  \\rv, #(\\bits)\n\tbne  1b\n\t.endm\n\n// GET rd, naslov:  rd = [naslov]   (branje registra naprave)\n\t.macro GET rd:req, addr:req, ra=r12\n\tldr  \\ra, =\\addr\n\tldr  \\rd, [\\ra]\n\t.endm\n\n// PUT naslov, rs:  [naslov] = rs   (pisanje registra naprave)\n\t.macro PUT addr:req, rs:req, ra=r12\n\tldr  \\ra, =\\addr\n\tstr  \\rs, [\\ra]\n\t.endm\n"
  },

  /* Makroji iz or_io.inc: kaj naredi cela vrstica in v katere ukaze jo zbirnik razširi.
   * r12 (v Disassembly: ip) in r3 sta pomožna registra makrojev. */
  makroGlava: {
    RMW: 'M[{adr}] ← (M[{adr}] AND NOT {clrv}) OR {setv}',
    SETBITS: 'M[{adr}] ← M[{adr}] OR {setv}',
    WRITE: 'M[{adr}] ← {valv}',
    WAITSET: 'ponavljaj, dokler (M[{adr}] AND {bitv}) = 0',
    PUT: 'M[{adr}] ← {rs}',
    GET: '{rd} ← M[{adr}]',
    EQU: 'konstanta za zbirnik (ni ukaz): {valv}'
  },
  makroRaz: {
    RMW: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['ldr r3, [r12]', 'r3 ← M[r12]', 'preberi register'],
          ['bic r3, r3, #({clr})', 'r3 ← r3 AND NOT {clrv}', 'pobriši bite polja'], ['orr r3, r3, #({set})', 'r3 ← r3 OR {setv}', 'vpiši novo vrednost polja'],
          ['str r3, [r12]', 'M[r12] ← r3', 'zapiši nazaj; ostali biti nespremenjeni']],
    SETBITS: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['ldr r3, [r12]', 'r3 ← M[r12]', 'preberi register'],
          ['orr r3, r3, #({set})', 'r3 ← r3 OR {setv}', 'postavi bit(e)'], ['str r3, [r12]', 'M[r12] ← r3', 'zapiši nazaj']],
    WRITE: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['ldr r3, ={val}', 'r3 ← {valv}', 'nova vrednost (zbirnik lahko uporabi mov)'],
          ['str r3, [r12]', 'M[r12] ← r3', 'zapiši; brez branja']],
    WAITSET: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['1: ldr r3, [r12]', 'r3 ← M[r12]', 'preberi register'],
          ['tst r3, #({bit})', 'Z ← ((r3 AND {bitv}) = 0)', 'preveri bit'], ['beq 1b', 'če Z = 1: skok na 1', 'bit je še 0: ponovi']],
    PUT: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['str {rs}, [r12]', 'M[r12] ← {rs}', 'zapiši']],
    GET: [['ldr r12, ={reg}', 'r12 ← {adr}', 'polni naslov registra v r12'], ['ldr {rd}, [r12]', '{rd} ← M[r12]', 'preberi']]
  },

  /* Registri: naslov in polja, ki jih vaja uporablja. b = najnižji bit, w = širina. */
  registri: {
    APB1LENR: { ime: 'RCC_APB1LENR', naslov: '0x580244E8', polja: [{ i: 'USART3EN', b: 18, w: 1, o: 'ura za USART3' }, { i: 'USART2EN', b: 17, w: 1, o: '' }, { i: 'TIM6EN', b: 4, w: 1, o: '' }, { i: 'TIM3EN', b: 1, w: 1, o: '' }] },
    AHB4ENR: { ime: 'RCC_AHB4ENR', naslov: '0x580244E0', polja: [{ i: 'GPIOJEN', b: 9, w: 1, o: '' }, { i: 'GPIOIEN', b: 8, w: 1, o: '' }, { i: 'GPIOCEN', b: 2, w: 1, o: '' }, { i: 'GPIOBEN', b: 1, w: 1, o: 'ura za vrata B' }, { i: 'GPIOAEN', b: 0, w: 1, o: '' }] },
    MODER: { ime: 'GPIOB_MODER', naslov: '0x58020400', polja: [{ i: 'MODER11', b: 22, w: 2, o: '10 = AF' }, { i: 'MODER10', b: 20, w: 2, o: '10 = AF' }] },
    AFRH: { ime: 'GPIOB_AFRH', naslov: '0x58020424', polja: [{ i: 'AFR11', b: 12, w: 4, o: '0111 = AF7' }, { i: 'AFR10', b: 8, w: 4, o: '0111 = AF7' }] },
    CR1off: { ime: 'USART3_CR1', naslov: '0x40004800', polja: [{ i: 'UE', b: 0, w: 1, o: 'USART izklopljen' }] },
    CR2: { ime: 'USART3_CR2', naslov: '0x40004804', polja: [{ i: 'STOP', b: 12, w: 2, o: '00: 1, 10: 2 stop bita' }] },
    BRR: { ime: 'USART3_BRR', naslov: '0x4000480C', polja: [{ i: 'BRR', b: 0, w: 16, o: 'delilnik' }] },
    CR1: { ime: 'USART3_CR1', naslov: '0x40004800', polja: [{ i: 'M1', b: 28, w: 1, o: 'dolžina besede' }, { i: 'OVER8', b: 15, w: 1, o: 'vzorčenje ×8' }, { i: 'M0', b: 12, w: 1, o: 'dolžina besede' }, { i: 'PCE', b: 10, w: 1, o: 'pariteta vklopljena' }, { i: 'PS', b: 9, w: 1, o: '1: liha' }, { i: 'TE', b: 3, w: 1, o: 'oddajnik' }, { i: 'RE', b: 2, w: 1, o: 'sprejemnik' }, { i: 'UE', b: 0, w: 1, o: 'USART vklopljen' }] },
    ISRtx: { ime: 'USART3_ISR', naslov: '0x4000481C', polja: [{ i: 'REACK', b: 22, w: 1, o: '' }, { i: 'TEACK', b: 21, w: 1, o: '' }, { i: 'TXE', b: 7, w: 1, o: 'TDR prazen' }, { i: 'TC', b: 6, w: 1, o: 'oddaja končana' }, { i: 'RXNE', b: 5, w: 1, o: '' }, { i: 'IDLE', b: 4, w: 1, o: '' }, { i: 'ORE', b: 3, w: 1, o: '' }] },
    ISRrx: { ime: 'USART3_ISR', naslov: '0x4000481C', polja: [{ i: 'REACK', b: 22, w: 1, o: '' }, { i: 'TEACK', b: 21, w: 1, o: '' }, { i: 'TXE', b: 7, w: 1, o: '' }, { i: 'TC', b: 6, w: 1, o: '' }, { i: 'RXNE', b: 5, w: 1, o: 'RDR poln' }, { i: 'IDLE', b: 4, w: 1, o: '' }, { i: 'ORE', b: 3, w: 1, o: 'izgubljen znak' }] }
  },

  stolpci: { zahteva: 'Zahteva', polja: 'Polja', register: 'Register', zbirnik: 'Zbirnik', c: 'C (baremetal)', sfr: 'Preveri v oknu SFR', ostali: 'ostali biti: x (ohranjeni)',
    ukaz: 'Ukaz', rtl: 'Kaj naredi', pomen: 'Pomen', zbBrez: 'brez makrojev', zbMakro: 'z makroji (or_io.inc)', razsiri: 'pokaži razširitev makrojev',
    razLabel: 'zbirnik razširi v:', legenda: 'Zapis: M[a] = vsebina registra (pomnilniške besede) na naslovu a; ← = vpis; r1 + 0xE8 = bazni naslov v r1 + odmik.' },

  primeri: {
    okvir: 'Znak »a« = 0x61 = 0b0110_0001: na liniji 1, 0, 0, 0, 0, 1, 1, 0 (od b0).',
    prenos: 'Niz »OR!«: glavni program za vsak znak pokliče SEND_UART.',
    registri: 'Iz vaje: 115200 8N1, usart_ker_ck = 64 MHz → BRR = 556, CR1 = 0xD.'
  },

  noga: 'Viri: RM0433 (pogl. 48 USART: CR1, CR2, BRR, ISR, slike 568, 572, 574), UM2488 (pogl. 6.14 Virtual COM port), STM32H750 podatkovni list (tabela 9, AF). Poenostavitve v zavihku 2: vsak ukaz traja 1 periodo ure CPE (64 MHz; na plošči branje registra naprave traja več period), prenos TDR → pomikalni register 2 periodi. Vrednost ISR v zavihku 3 je primer.'
};
