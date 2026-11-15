/* V4_gpio_prikljucek_besedila.js: besedila strani »GPIO priključek STM32H750«.
   Urejaj samo vrednosti v narekovajih. HTML oznake (<b>) so dovoljene v razlagah in opombah.
   Korak primera: [ukaz, kratek komentar, razlaga]. Ukaz se izvede, zato mora ostati v isti obliki
   (ldr rX, =SIMBOL | ldr/str rX, [rY, #ODMIK] | orr/bic/and/lsr rX, rY, #izraz | mov rX, #izraz). */
window.BESEDILA = {
  /* ---------- vmesnik ---------- */
  ui: {
    naslovStrani: 'GPIO priključek STM32H750',
    naslov: 'Priključek GPIO na STM32H750',
    podnaslov: 'registri vrat → logika priključka → nivo na nogici · RM0433, pogl. 11',
    legenda1: '1 (3,3 V)', legenda0: '0 (0 V)', legendaZ: 'plava', legendaX: 'kratek stik', legendaM: 'vmesno (prek LED)',
    prikljucek: 'Priključek', vrata: 'vrata', pin: 'pin', inicializacija: 'Inicializacija',
    reset: 'Reset', nazaj: '◀ Nazaj', naprej: 'Naprej ▶',
    drziTipko: 'Drži tipko', tipkaPritisnjena: 'Tipka pritisnjena',
    temno: 'Temni način', svetlo: 'Svetli način'
  },
  /* polja registrov levo; {n}, {a}, {b}, {port}, {v} se zamenjajo z vrednostmi */
  polja: {
    MODER: ['vhod', 'izhod', 'AF', 'analogno'],
    OTYPER: ['push-pull', 'open-drain'],
    PUPDR: ['brez', 'pull-up', 'pull-down', 'rezerv.'],
    OSPEEDR: ['nizka', 'srednja', 'visoka', 'zelo vis.'],
    ODR: ['', ''],
    rcc: ['ura izklop', 'ura vklop'],
    bs: 'BS → ODR = 1', br: 'BR → ODR = 0',
    bit: 'bit {n}', bita: 'bita {a}:{b}', bitaBsrr: 'bita {a} in {b}', rccOpis: 'bit {n} (GPIO{port}EN)',
    samoBranje: 'samo branje', nedoloceno: '? (nedoločeno: {v})', rezervirano: 'rezervirano (bere 0)'
  },
  /* napisi na shemi */
  shema: {
    vdd: 'VDD 3,3 V', gnd: 'GND', krmilnik: 'Izhodni krmilnik', pmos: 'P-MOS', nmos: 'N-MOS',
    upor: '≈ 40 kΩ', vzorcenje: 'vzorčenje ob uri', adc: 'ADC/DAC', cip: 'čip', plosca: 'plošča',
    r: 'R', tipka: 'tipka', rZunaj: 'R zunaj', nepovezan: 'nepovezan', bsrrOpis: 'BS{y} → 1, BR{y} → 0',
    speed: 'OSPEEDR: le hitrost front',
    vklop: 'vklop', izklop: 'izklop',
    gonVkl: 'gonilnik vklopljen', gonAf: 'AF: krmili periferija', gonIzk: 'gonilnik izklopljen',
    puVkl: 'pull-up vklop', puIzk: 'pull-up izklop', pdVkl: 'pull-down vklop', pdIzk: 'pull-down izklop',
    schVkl: 'Schmitt vklopljen', schIzk: 'Schmitt izklopljen (analogno)', niUre: ' (ni ure)',
    nivo: { '1': '1', '0': '0', Z: 'plava', X: 'stik!', M: '≈ 2 V' },
    ledSveti: 'LED sveti', ledKomaj: 'LED komaj opazno', ledNe: 'LED ne sveti'
  },
  /* oznaki pod shemo */
  stanje: {
    nogica: 'nogica: ', nivo: { '1': '1 (3,3 V)', '0': '0 (0 V)', Z: 'plava', X: 'kratek stik', M: 'vmesna napetost (ocena 1,6–2 V)' }, sibko: ', šibko (upor)'
  },
  /* razlaga pod shemo; {P} = ime priključka (npr. PI13), {y} = številka, {port} = vrata */
  razlage: {
    niUre: 'Ura vrat {port} v RCC_AHB4ENR je izklopljena: vpisi v registre GPIO{port} nimajo učinka, IDR bere 0.',
    analog: '{P} je v analognem načinu (reset za vrata C–K): gonilnik, upora in Schmitt so izklopljeni, IDR{y} bere 0 ne glede na nivo.',
    izhod0: 'Izhod, ODR{y} = 0: N-MOS poveže nogico z GND.',
    izhod1: 'Izhod push-pull, ODR{y} = 1: P-MOS poveže nogico s 3,3 V.',
    izhodOd: 'Izhod open-drain, ODR{y} = 1: oba tranzistorja sta izklopljena, nivo določa upor.',
    af: 'Alternativna funkcija: izhod krmili periferija (na sliki ni prikazano). Vhodna pot deluje.',
    vhod: 'Vhod: gonilnik je izklopljen, Schmitt je vklopljen.',
    konflikt: ' <b>Kratek stik:</b> tipka vleče na 3,3 V, N-MOS na GND. Na plošči tok omeji le notranja upornost; tega ne počni.',
    plava: ' Nogice nič ne krmili in nima upora: nivo <b>plava</b>, IDR bere naključno vrednost.',
    sibko: ' Nivo drži šibki upor (≈ 40 kΩ).',
    led: ' Tok teče iz 3,3 V skozi LED v nogico: LED sveti.',
    ledVmes: ' Nogica ne plava: prek upora in LED je povezana s 3,3 V. Teče le tok puščanja (nA), pri katerem ima LED padec ≈ 1,3–1,6 V, zato je nogica na ≈ 1,6–2 V (ocena). To je med pragovoma za 0 in 1, zato IDR ni zanesljiv. LED ne sveti.',
    ledDelilnik: ' Pull-down (≈ 40 kΩ) in LED tvorita delilnik: teče ≈ 40 µA, LED šibko sveti, nogica je na ≈ 1,6–1,8 V (ocena), IDR ni zanesljiv.',
    ledPullUp: ' Pull-up drži nogico na 3,3 V. Na obeh straneh LED je 3,3 V, tok ne teče.',
    tipkaDa: ' Tipka je pritisnjena: nogica je na 3,3 V.',
    tipkaNe: ' Tipka ni pritisnjena: zunanji upor drži nogico na 0.'
  },
  /* sporočila v korakovniku */
  sporocila: {
    rocno: 'Ročna sprememba polja (kot v oknu SFR). Nadaljuj s korakovnikom ali pritisni Reset.',
    rocnoNi: '<b>Vpis ni uspel:</b> ura vrat v RCC_AHB4ENR je izklopljena.',
    vpisNi: '<b>Vpis ni uspel:</b> ura vrat je izklopljena. '
  },
  /* opis ob registru r5 in ciljnem registru */
  operacije: {
    ldi: 'naslov', mov: 'maska ← takojšnja vrednost', orr: 'oranžno: biti, ki jih orr postavi na 1',
    bic: 'oranžno: biti, ki jih bic pobriše', and: 'oranžno: biti, ki jih and pobriše', lsr: 'pomik v desno',
    ldr: 'prebrano iz pomnilnika', str: 'vsebina, ki gre v pomnilnik',
    trenutno: 'trenutna vsebina', branje: 'branje', pisanje: 'pisanje', odr: ' → ODR = '
  },
  /* ---------- korakovnik ---------- */
  korak0: 'Stanje po resetu. Pritisni <b>Naprej</b> (ali tipko →) za prvi ukaz. Polja priključka levo lahko spreminjaš tudi sam, kot v oknu SFR.',
  noga: '<b>Model:</b> logika po RM0433 (pogl. 11.3). Ura vrat izklopljena: vpis se ne izvede, branje vrne 0. Polariteti LED in tipke po opisu plošče v Zephyr (PI13, PJ2 aktivno nizko, PC13 aktivno visoko); na plošči preveri.',
  zunanje: { led_r: 'rdeča LED proti 3,3 V', led_g: 'zelena LED proti 3,3 V', btn: 'modra tipka proti 3,3 V, upor proti GND', none: 'nepovezan priključek' },
  scen: {
    I13: {
      ime: 'PI13: rdeča LED, izhod push-pull',
      koraki: [
        ['ldr r6, =RCC_AHB4ENR', 'naslov registra za uro', 'V <b>r6</b> naložimo naslov 0x580244E0. Psevdoukaz vstavi konstanto v literal pool in jo prebere z ldr [pc, #odmik].'],
        ['ldr r5, [r6]', 'beri', 'Preberemo RCC_AHB4ENR. Po resetu so vse ure vrat izklopljene.'],
        ['orr r5, r5, #(1 << 8)', 'GPIOIEN = bit 8', 'Postavimo bit 8 (vrata I: A = 0, B = 1, …, I = 8). Ostali biti ostanejo, zato beri-spremeni-zapiši.'],
        ['str r5, [r6]', 'zapiši', 'Ura vrat I je vklopljena. Brez tega koraka bi bili vsi naslednji vpisi brez učinka.'],
        ['ldr r5, [r6]', 'povratno branje', 'Povratno branje počaka, da se vpis na vodilu AHB4 izvede, preden začnemo pisati v GPIOI. Enako dela HAL v __HAL_RCC_GPIOI_CLK_ENABLE.'],
        ['ldr r6, =GPIOI_BASE', 'baza vrat I', 'GPIOI_BASE = 0x58020000 + 8 · 0x400 = 0x58022000.'],
        ['ldr r5, [r6, #GPIOx_MODER]', 'beri MODER', 'MODER vrat C–K je po resetu 0xFFFFFFFF: vsi priključki so <b>analogni</b> (11), ne vhodi.'],
        ['bic r5, r5, #(0b11 << 26)', 'pobriši polje MODER13', 'Polje priključka 13 je na bitih 27:26 (2 · 13 = 26). bic pobriše bite, ki so v maski 1. Prevajalnik zapiše masko 0x0C000000 kot modificirano takojšnjo vrednost.'],
        ['orr r5, r5, #(0b01 << 26)', 'MODER13 = 01: izhod', 'Vpišemo 01 = splošni izhod.'],
        ['str r5, [r6, #GPIOx_MODER]', 'zapiši MODER', 'Priključek postane izhod. ODR13 je po resetu 0, zato N-MOS vleče nogico na 0 V. LED je vezana proti 3,3 V, zato <b>zasveti že zdaj</b>.'],
        ['mov r5, #(1 << 13)', 'BS13', 'Bit 13 v spodnji polovici BSRR (BS13) postavi ODR13 na 1.'],
        ['str r5, [r6, #GPIOx_BSRR]', 'ODR13 = 1: LED ugasne', 'En sam zapis brez branja: atomično. P-MOS vleče nogico na 3,3 V, na LED ni napetosti.'],
        ['mov r5, #(1 << (13 + 16))', 'BR13', 'Bit 29 v zgornji polovici BSRR (BR13) pobriše ODR13.'],
        ['str r5, [r6, #GPIOx_BSRR]', 'ODR13 = 0: LED sveti', 'Tok teče iz 3,3 V skozi upor in LED v nogico in prek N-MOS v GND.'],
        ['ldr r5, [r6, #GPIOx_IDR]', 'IDR tudi pri izhodu', 'IDR bere dejanski nivo na nogici tudi, ko je priključek izhod. Bit 13 je 0. Ostali priključki so analogni in berejo 0.']
      ]
    },
    C13: {
      ime: 'PC13: modra tipka, vhod',
      koraki: [
        ['ldr r6, =RCC_AHB4ENR', 'naslov registra za uro', 'Tipka je na vratih C, ura je bit 2 v RCC_AHB4ENR.'],
        ['ldr r5, [r6]', 'beri', ''],
        ['orr r5, r5, #(1 << 2)', 'GPIOCEN = bit 2', ''],
        ['str r5, [r6]', 'zapiši', 'Ura vrat C je vklopljena.'],
        ['ldr r6, =GPIOC_BASE', 'baza vrat C', 'GPIOC_BASE = 0x58020000 + 2 · 0x400 = 0x58020800.'],
        ['ldr r5, [r6, #GPIOx_IDR]', 'beri IDR pred nastavitvijo', 'Pritisni <b>Drži tipko</b> ali <b>Tipka pritisnjena</b> in ponovi korak: IDR13 ostane 0, ker je priključek <b>analogen</b>: Schmitt je izklopljen.'],
        ['ldr r5, [r6, #GPIOx_MODER]', 'beri MODER', 'Po resetu 0xFFFFFFFF.'],
        ['bic r5, r5, #(0b11 << 26)', 'MODER13 = 00: vhod', 'Za vhod zadošča brisanje polja (00). Tega koraka v starih navodilih ni bilo, ker so predpostavljala reset vrednost 00.'],
        ['str r5, [r6, #GPIOx_MODER]', 'zapiši MODER', 'Schmitt je vklopljen, IDR13 zdaj sledi nivoju na nogici.'],
        ['ldr r5, [r6, #GPIOx_IDR]', 'beri IDR', 'Zdaj je bit 13 v IDR enak stanju tipke: 1 = pritisnjena.'],
        ['lsr r5, r5, #13', 'bit 13 na mesto 0', ''],
        ['and r5, r5, #1', 'samo bit 0', 'r5 = 1, če je tipka pritisnjena, sicer 0.']
      ]
    },
    J2: {
      ime: 'PJ2: zelena LED, open-drain s pull-up',
      koraki: [
        ['ldr r6, =RCC_AHB4ENR', 'naslov registra za uro', 'Vrata J: bit 9.'],
        ['ldr r5, [r6]', 'beri', ''],
        ['orr r5, r5, #(1 << 9)', 'GPIOJEN = bit 9', ''],
        ['str r5, [r6]', 'zapiši', ''],
        ['ldr r6, =GPIOJ_BASE', 'baza vrat J', 'GPIOJ_BASE = 0x58020000 + 9 · 0x400 = 0x58022400.'],
        ['ldr r5, [r6, #GPIOx_OTYPER]', 'beri OTYPER', 'Najprej nastavimo vrsto izhoda in upor, šele nato MODER. Tako priključek ob preklopu v izhod ne naredi kratkega impulza.'],
        ['orr r5, r5, #(1 << 2)', 'OT2 = 1: open-drain', 'OTYPER ima en bit na priključek.'],
        ['str r5, [r6, #GPIOx_OTYPER]', 'zapiši OTYPER', 'Open-drain: pri ODR = 1 je P-MOS vedno izklopljen.'],
        ['ldr r5, [r6, #GPIOx_PUPDR]', 'beri PUPDR', ''],
        ['bic r5, r5, #(0b11 << 4)', 'pobriši PUPD2 (bita 5:4)', ''],
        ['orr r5, r5, #(0b01 << 4)', 'PUPD2 = 01: pull-up', ''],
        ['str r5, [r6, #GPIOx_PUPDR]', 'zapiši PUPDR', 'Priključek je še analogen, v tem načinu sta upora izklopljena: nivo se še ne spremeni.'],
        ['ldr r5, [r6, #GPIOx_MODER]', 'beri MODER', ''],
        ['bic r5, r5, #(0b11 << 4)', 'pobriši MODER2', ''],
        ['orr r5, r5, #(0b01 << 4)', 'MODER2 = 01: izhod', ''],
        ['str r5, [r6, #GPIOx_MODER]', 'zapiši MODER', 'ODR2 = 0: N-MOS vleče na 0 V, LED sveti.'],
        ['mov r5, #(1 << 2)', 'BS2', ''],
        ['str r5, [r6, #GPIOx_BSRR]', 'ODR2 = 1: LED ugasne', 'N-MOS je izklopljen, P-MOS pri open-drain ne vklopi. Nivo 1 drži le šibki pull-up, IDR2 bere 1.'],
        ['mov r5, #(1 << 18)', 'BR2 (2 + 16)', ''],
        ['str r5, [r6, #GPIOx_BSRR]', 'ODR2 = 0: LED sveti', '']
      ]
    }
  }
};
