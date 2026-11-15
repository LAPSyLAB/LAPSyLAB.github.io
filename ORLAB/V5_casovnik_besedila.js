/* V5_casovnik_besedila.js: besedila strani »Časovnik STM32H750«.
   Urejaj samo vrednosti v narekovajih. Oznaka <b> je dovoljena v razlagah.
   {ime} se ob prikazu zamenja z vrednostjo (npr. {f} = izračunana frekvenca). */
window.BESEDILA = {
  ui: {
    naslovStrani: 'Časovnik STM32H750',
    naslov: 'Časovnik / števec na STM32H750',
    podnaslov: 'SysTick in TIMx: od ure do dogodka · f_TIM = f_CPE = 64 MHz (po resetu)',
    temno: 'Temni način', svetlo: 'Svetli način',
    predvajaj: '▶ Predvajaj', ustavi: '❚❚ Ustavi', korak: 'Korak ▸', ponovi: '↺ Od začetka',
    hitrost: 'Hitrost', parametri: 'Nastavitve', registri: 'Registri', izracun: 'Izračun',
    primerVaje: 'Vrednosti iz vaje', upocasnjeno: '1 s na zaslonu = {t} realnega časa'
  },
  /* zavihki: ključ = način; ime na zavihku, kratka uporaba */
  nacini: {
    systick: { ime: 'SysTick', uporaba: 'časovna osnova jedra Cortex-M7' },
    tim:     { ime: 'TIMx: osnove', uporaba: 'delilnik PSC, števec CNT, meja ARR' },
    delay:   { ime: 'Zakasnitev', uporaba: 'DELAYTC: čakanje na COUNTFLAG' },
    frek:    { ime: 'Frekvenca', uporaba: 'izhod se preklopi ob vsakem UEV' },
    pwm:     { ime: 'PWM', uporaba: 'izhod 1, dokler je CNT < CCR' },
    capture: { ime: 'Merjenje intervala', uporaba: 'zajem CNT ob fronti vhoda' },
    irq:     { ime: 'Ciklične prekinitve', uporaba: 'UEV sproži prekinitveni podprogram' }
  },
  /* imena pasov na časovnem diagramu */
  pasovi: {
    ura: 'ura števca', cvr: 'SYST_CVR', cnt: 'TIMx_CNT', flag: 'COUNTFLAG', uif: 'UIF / UEV',
    branje: 'branje CSR', r0: 'r0 (DELAYTC)', izhod: 'izhod OCxREF', vhod: 'vhod TIx',
    zajem: 'CCR1 ← CNT', cpe: 'CPE', ccr: 'CCR1'
  },
  /* parametri */
  param: {
    rvr: 'SYST_RVR', clk: 'Ura SysTick', clkCpe: 'CPE (CLKSOURCE = 1)', clkCpe8: 'CPE / 8 (CLKSOURCE = 0)',
    psc: 'TIMx_PSC', arr: 'TIMx_ARR', ccr: 'TIMx_CCR1', r0: 'r0 (ms)', staro: 'COUNTFLAG že postavljen ob klicu',
    tin: 'perioda vhoda', isr: 'trajanje prekinitve', zacni: 'Pokliči DELAYTC'
  },
  /* razlage pod diagramom; {..} = izračunane vrednosti */
  razlage: {
    systick: 'SysTick šteje <b>navzdol</b> od RVR do 0. Ob prehodu 1 → 0 postavi COUNTFLAG, ob naslednji periodi ure naloži RVR. Perioda je <b>RVR + 1</b> period ure: {T}. <b>Branje SYST_CSR zbriše COUNTFLAG</b> – tudi branje v oknu SFR razhroščevalnika.',
    tim: 'Delilnik PSC iz ure f_TIM naredi uro števca f_CNT = f_TIM / (PSC + 1) = {fcnt}. CNT šteje <b>navzgor</b> od 0 do ARR; prehod ARR → 0 je dogodek posodobitve <b>UEV</b>, ki postavi UIF. Perioda UEV = (PSC + 1)(ARR + 1) / f_TIM = {T}.',
    delay: 'DELAYTC čaka na r0 postavitev COUNTFLAG. Klic pride kadarkoli znotraj milisekunde, zato prva »milisekunda« traja manj. Dejanska zakasnitev je med r0 − 1 in r0 ms: tokrat {d}. Če je COUNTFLAG ob klicu že postavljen (ga ni nihče prebral), je zakasnitev še za 1 ms krajša.',
    frek: 'Izhod se preklopi ob vsakem UEV (način »toggle« ali programski preklop). Ena perioda izhoda sta dva UEV: f_izhod = f_CNT / (2 · (ARR + 1)) = {f}. Primer: ton A4 = 440 Hz pri PSC = 63, ARR = 1135.',
    pwm: 'V načinu PWM 1 je OCxREF = 1, dokler je CNT < CCR1, nato 0. Frekvenca je določena z ARR, delež s CCR1: f_PWM = {f}, delež = CCR1 / (ARR + 1) = {d}. CCR1 = 0 da 0 %, CCR1 > ARR da 100 %.',
    capture: 'Ob vsaki naraščajoči fronti vhoda časovnik sam prepiše CNT v CCR1 (zajem). Razlika dveh zajemov je perioda v korakih števca: Δ = (CCR1_nov − CCR1_star) mod (ARR + 1). Perioda = Δ / f_CNT = {T}. Ločljivost je 1 / f_CNT = {res}.',
    irq: 'Ob vsakem UEV jedro prekine glavni program in izvede prekinitveni podprogram (siva: glavni program, barvno: prekinitev). Perioda prekinitev = {T}. Delež časa v prekinitvi = {d}. Tu UIF pobriše podprogram; o prekinitvah več na naslednji vaji.'
  },
  /* opombe za »vrednosti iz vaje« */
  primeri: {
    systick: 'RVR = 63999: 1 ms pri 64 MHz (V5_SysTick_hkrati.s)',
    tim: 'PSC = 63999, ARR = 499: 500 ms (V5_TIM6.s)',
    delay: 'RVR = 63999, r0 = 5 (DELAYTC s prosojnic)',
    frek: 'PSC = 63, ARR = 1135: 440 Hz',
    pwm: 'PSC = 63, ARR = 999, CCR1 = 250: 1 kHz, 25 % (V5_TIM3_PWM.s)',
    capture: 'PSC = 63 (1 µs), ARR = 1999: CNT se preliva vsaki 2 ms, razlika mod (ARR + 1) je vseeno pravilna; vhod 1 ms',
    irq: 'PSC = 63, ARR = 999: prekinitev vsako 1 ms'
  },
  noga: '<b>Model:</b> idealen časovnik brez zakasnitev vodila. f_TIM = 64 MHz velja po resetu (HSI, delilniki APB = 1). Ločljivost diagrama je omejena s širino zaslona: pri zelo veliki ARR so koraki števca narisani kot rampa.'
};
