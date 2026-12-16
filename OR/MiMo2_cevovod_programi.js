/* MiMo v2 – cevovodni simulator: zgledni programi (ločeno od besedil vmesnika). */
window.MIMO2_PROGRAMI = [
 {
  "id": "raw_alu",
  "skupina": "Podatkovne nevarnosti",
  "naslov": "RAW: ALE → ALE",
  "opis": "Zaporedna odvisna ALE ukaza. v2.0 prebere staro vrednost registra, v2.1 zaklene cevovod, v2.2 premosti operand.",
  "naloga": "Poženi na v2.0, v2.1 in v2.2. Primerjaj r2, r3, r4 in število ciklov. Koliko ciklov zaklenitve povzroči odvisnost od ukaza v EX, MA in WB?",
  "koda": "@ RAW nevarnost med ALE ukazi\n.text\nmov r1, #5\nadd r2, r1, #1      @ potrebuje r1 iz ukaza tik pred njim (v EX)\nadd r3, r2, r1      @ r2 iz EX, r1 iz MA\nsub r4, r3, #2      @ r3 iz EX\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.0",
  "pred": 2
 },
 {
  "id": "raw_nop",
  "skupina": "Podatkovne nevarnosti",
  "naslov": "RAW: rešitev z nop (v2.0)",
  "opis": "Programska rešitev nevarnosti: prevajalnik vstavi ukaze nop, dokler rezultat ni zapisan v registrski niz (konec WB).",
  "naloga": "Koliko nop je potrebnih med odvisnima ukazoma v v2.0? Odstrani en nop in preveri rezultat. Kaj pokaže v2.2 za isti program?",
  "koda": "@ RAW nevarnost: 3 nop med odvisnima ukazoma\n.text\nmov r1, #5\nnop\nnop\nnop\nadd r2, r1, #1      @ r1 je že zapisan\nnop\nnop\nnop\nadd r3, r2, r1\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.0",
  "pred": 2
 },
 {
  "id": "load_use",
  "skupina": "Podatkovne nevarnosti",
  "naslov": "Nevarnost load-use",
  "opis": "Podatek iz pomnilnika je znan šele v stopnji MA, zato ga tudi premoščanje ne dostavi pravočasno ukazu tik za ldr.",
  "naloga": "Na v2.2 poišči cikel zaklenitve. Prerazporedi ukaze tako, da zaklenitve ni (namig: neodvisen ukaz med ldr in uporabo).",
  "koda": "@ load-use: en cikel zaklenitve tudi s premoščanjem\n.data\n.word 7, 8\n.text\nmov r2, #0\nldr r1, [r2]        @ podatek bo znan v MA\nadd r3, r1, r1      @ potrebuje r1 takoj -> 1 cikel zaklenitve (v2.2)\nldr r4, [r2, #1]\nadd r5, r5, #1      @ neodvisen ukaz zapolni režo\nadd r6, r4, r4      @ brez zaklenitve\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "zastavice",
  "skupina": "Podatkovne nevarnosti",
  "naslov": "Zastavice in pogojni ukazi",
  "opis": "Pogoj se preveri v ID, zastavice nastanejo v EX. v2.1 zaklene 1 cikel za vsakim ukazom, ki nastavlja zastavice; v2.2 zastavice premosti.",
  "naloga": "Primerjaj v2.0, v2.1 in v2.2: ali se moveq in movne izvedeta pravilno? Zakaj v2.0 brez nop ne deluje?",
  "koda": "@ Zastavice: cmp -> pogojni ukaz\n.text\nmov r1, #3\nmov r2, #3\nnop\nnop\nnop\ncmp r1, r2          @ zastavice nastanejo v EX\nmoveq r3, #1        @ pogoj se preverja v ID\nmovne r3, #2\ncmp r1, #5\nmovlt r4, #1        @ predznačeno: 3 < 5\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.1",
  "pred": 2
 },
 {
  "id": "skoki",
  "skupina": "Kontrolne nevarnosti",
  "naslov": "Kazen skoka",
  "opis": "Skok se razreši v ID. Ukaz, ki je medtem prevzet v IF, se izloči (instrUnload) – 1 cikel kazni. v2.3 brezpogojni skok izvede že v IF.",
  "naloga": "Preštej izločene ukaze na v2.2 in v2.3. Na v2.3 se zanka konča že po prvi ponovitvi: jne je napačno napovedan, v IF pa je j naprej (napaka vezja, glej Posebnosti). Med jne in j vstavi nop in primerjaj.",
  "koda": "@ Kontrolna nevarnost: pogojni in brezpogojni skok\n.text\nmov r1, #0\nmov r2, #4\nzanka:\nadd r1, r1, #1\ncmp r1, r2\njne zanka           @ odločitev v ID\nj naprej            @ brezpogojni skok\nmov r3, #9          @ se ne izvede\nnaprej:\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "xs_A",
  "skupina": "Zanke in razvrščanje",
  "naslov": "x[i] += s: osnovna zanka",
  "opis": "Osnovna zanka: ldr → add → str, load-use in skok v vsaki iteraciji. Pričakovano M[0..7] = 11..18.",
  "naloga": "Za programe A–E zberi cikle za v2.1, v2.2 in v2.3 (gumb Primerjava). Kateri ukrep največ prispeva?",
  "koda": "@ x[i] = x[i] + s, 8 elementov, s = 10 (program A)\n.data\n.word 1, 2, 3, 4, 5, 6, 7, 8\n.text\nmov r2, #0\nmov r3, #8\nmov r5, #10\nloop:\nldr r1, [r2]\nadd r1, r1, r5\nstr r1, [r2]\nadd r2, r2, #1\ncmp r2, r3\njne loop\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "xs_B",
  "skupina": "Zanke in razvrščanje",
  "naslov": "x[i] += s: razvrščena",
  "opis": "Ukaz cmp je premaknjen v režo za ldr (statično razvrščanje). Pričakovano M[0..7] = 11..18.",
  "naloga": "Za programe A–E zberi cikle za v2.1, v2.2 in v2.3 (gumb Primerjava). Kateri ukrep največ prispeva?",
  "koda": "@ x[i] = x[i] + s, 8 elementov, s = 10 (program B)\n.data\n.word 1, 2, 3, 4, 5, 6, 7, 8\n.text\nmov r2, #0\nmov r6, #7\nmov r5, #10\nloop:\nldr r1, [r2]\ncmp r2, r6\nadd r1, r1, r5\nstr r1, [r2]\nadd r2, r2, #1\njne loop\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "xs_C",
  "skupina": "Zanke in razvrščanje",
  "naslov": "x[i] += s: razvita ×4",
  "opis": "Zanka razvita 4×: manj skokov in manj povečevanja kazalca. Pričakovano M[0..7] = 11..18.",
  "naloga": "Za programe A–E zberi cikle za v2.1, v2.2 in v2.3 (gumb Primerjava). Kateri ukrep največ prispeva?",
  "koda": "@ x[i] = x[i] + s, 8 elementov, s = 10 (program C)\n.data\n.word 1, 2, 3, 4, 5, 6, 7, 8\n.text\nmov r2, #0\nmov r3, #8\nmov r5, #10\nloop:\nldr r1, [r2]\nadd r1, r1, r5\nstr r1, [r2]\nldr r4, [r2, #1]\nadd r4, r4, r5\nstr r4, [r2, #1]\nldr r6, [r2, #2]\nadd r6, r6, r5\nstr r6, [r2, #2]\nldr r0, [r2, #3]\nadd r0, r0, r5\nstr r0, [r2, #3]\nadd r2, r2, #4\ncmp r2, r3\njne loop\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "xs_D",
  "skupina": "Zanke in razvrščanje",
  "naslov": "x[i] += s: razvita ×4 + razvrščena",
  "opis": "Razvita zanka, ukazi razvrščeni tako, da ni zaklenitev load-use. Pričakovano M[0..7] = 11..18.",
  "naloga": "Za programe A–E zberi cikle za v2.1, v2.2 in v2.3 (gumb Primerjava). Kateri ukrep največ prispeva?",
  "koda": "@ x[i] = x[i] + s, 8 elementov, s = 10 (program D)\n.data\n.word 1, 2, 3, 4, 5, 6, 7, 8\n.text\nmov r2, #0\nmov r3, #8\nmov r5, #10\nloop:\nldr r1, [r2]\nldr r4, [r2, #1]\nldr r6, [r2, #2]\nldr r0, [r2, #3]\nadd r1, r1, r5\nadd r4, r4, r5\nadd r6, r6, r5\nadd r0, r0, r5\nstr r1, [r2]\nstr r4, [r2, #1]\nstr r6, [r2, #2]\nstr r0, [r2, #3]\nadd r2, r2, #4\ncmp r2, r3\njne loop\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "xs_E",
  "skupina": "Zanke in razvrščanje",
  "naslov": "x[i] += s: razvita, cmp prej",
  "opis": "Kot D, kazalec in cmp izračunana prej; pogojni skok takoj za mov. Pričakovano M[0..7] = 11..18.",
  "naloga": "Za programe A–E zberi cikle za v2.1, v2.2 in v2.3 (gumb Primerjava). Kateri ukrep največ prispeva?",
  "koda": "@ x[i] = x[i] + s, 8 elementov, s = 10 (program E)\n.data\n.word 1, 2, 3, 4, 5, 6, 7, 8\n.text\nmov r2, #0\nmov r3, #8\nmov r5, #10\nloop:\nldr r1, [r2]\nldr r4, [r2, #1]\nldr r6, [r2, #2]\nldr r0, [r2, #3]\nadd r7, r2, #4\nadd r1, r1, r5\nadd r4, r4, r5\nadd r6, r6, r5\nadd r0, r0, r5\ncmp r7, r3\nstr r1, [r2]\nstr r4, [r2, #1]\nstr r6, [r2, #2]\nstr r0, [r2, #3]\nmov r2, r7\njne loop\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "hip",
  "skupina": "Zanke in razvrščanje",
  "naslov": "Zanka s predavanj (HiP)",
  "opis": "Zanka s prosojnic: ena iteracija traja 13 ciklov z zaklenitvijo (v2.1) in 7 s premoščanjem (v2.2).",
  "naloga": "Izmeri trajanje ene iteracije na v2.1 in v2.2 (razlika ciklov, ko jne zaporedoma pride v WB). Kje je edina zaklenitev v v2.2?",
  "koda": "@ Zanka s predavanj: M[0]++ dokler M[0] != 3\n.data\n.word 1\n.text\nmov r3, #3\nzanka:\nldr r1, [r2]\nadd r1, r1, #1      @ load-use\nstr r1, [r2]\nsubs r4, r3, r1\njne zanka\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.1",
  "pred": 2
 },
 {
  "id": "podprogram",
  "skupina": "Kontrolne nevarnosti",
  "naslov": "Podprogram: bl in rts",
  "opis": "bl shrani povratni naslov v povezovalni register LR (ne v r0–r7), rts ga naloži v PC.",
  "naloga": "Sledi LR in PC med klicem. Koliko ciklov kazni povzroči par bl/rts na v2.2 in koliko na v2.3?",
  "koda": "@ Klic podprograma\n.text\nmov r1, #3\nbl kvadrat\nmov r4, r2\nmov r1, #5\nbl kvadrat\nadd r4, r4, r2      @ 9 + 25 = 34\nj konec\nkvadrat:\nmul r2, r1, r1\nrts\nkonec:\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 },
 {
  "id": "nap_1b2b",
  "skupina": "Napovedovanje skokov",
  "naslov": "1-bitni proti 2-bitnemu",
  "opis": "Zanka s skokom, ki se izmenično izvede: 1-bitni napovedovalnik se zmoti ob vsaki spremembi.",
  "naloga": "Primerjaj napačne napovedi za brez / 1-bitni / 2-bitni. Opazuj tabeli T1 in T2 (vrstica = PC mod 8).",
  "koda": "@ 1-bitni proti 2-bitnemu napovedovalniku (neskončna zanka)\n.text\nloop:\nrem r0, r0, #2\ncmp r0, #0\njeq jump1\nadd r0, r0, #1\nj loop\njump1:\nadd r0, r0, #1\nadd r1, r1, #1\nj loop\n",
  "maxCikli": 600,
  "ver": "2.3",
  "pred": 2
 },
 {
  "id": "nap_gnezdena",
  "skupina": "Napovedovanje skokov",
  "naslov": "Gnezdeni zanki",
  "opis": "Notranja zanka z nekaj iteracijami znotraj zunanje: tipičen primer za 2-bitni števec.",
  "naloga": "Kateri napovedovalnik ima najmanj napačnih napovedi in zakaj? Preveri v tabelah.",
  "koda": "@ Gnezdeni zanki\n.text\nmov r0, #8\nloop:\nmov r1, #8\nrepeat:\nsubs r1, r1, #1\nbne repeat\nadd r0, r0, #1\nb  loop\n",
  "maxCikli": 1500,
  "ver": "2.3",
  "pred": 2
 },
 {
  "id": "nap_lht",
  "skupina": "Napovedovanje skokov",
  "naslov": "Korelacijski (LHT)",
  "opis": "Dva skoka z enakimi spodnjimi 3 biti naslova si delita vrstico v T2; lokalna zgodovina (LHT) ju loči.",
  "naloga": "Primerjaj 2-bitni in LHT. Katera vrstica LPT se uporablja za vsak skok?",
  "koda": "@ Korelacijski napovedovalnik z lokalno zgodovino\n.text\nloop:\nrem r0, r0, #2\ncmp r0, #0\njeq jump1\t@2nd instruction\nafterjump1:\nadd r0, r0, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\ncmp r1, #1\njeq jump2\t@10th instruction, last 3 bits are 010 so it'll have the same LPT spot as the 2nd instruction\nadd r4, r4, #1\nj loop\njump1:\nadd r3, r3, #1\nj afterjump1\njump2:\nmov r6, #15\n",
  "maxCikli": 400,
  "ver": "2.3",
  "pred": 3
 },
 {
  "id": "nap_2x2",
  "skupina": "Napovedovanje skokov",
  "naslov": "Korelacijski (2,2)",
  "opis": "Globalna zgodovina zadnjih dveh skokov (GHR) izbere eno od štirih tabel 2-bitnih števcev.",
  "naloga": "Opazuj GHR in izbrano tabelo. Zakaj (2,2) tu zmaga?",
  "koda": "@ Korelacijski napovedovalnik (2,2)\n.text\nloop:\nrem r0, r0, #2\ncmp r0, #0\njeq jump1\t@2nd instruction\nafterjump1:\nadd r0, r0, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\nadd r5, r5, #1\ncmp r1, #1\njeq jump2\t@10th instruction, same last 3 bits as jump1\nadd r4, r4, #1\nrem r2, r2, #2\ncmp r2, #0\njeq jump3 \t@another jump, independant to the last 2\nafterjump3:\nadd r2, r2, #1\nj loop\njump1:\nadd r3, r3, #1\nj afterjump1\njump2:\nmov r7, #15\njump3:\nadd r6, r6, #1\nj afterjump3\n",
  "maxCikli": 500,
  "ver": "2.3",
  "pred": 4
 },
 {
  "id": "nap_turnir",
  "skupina": "Napovedovanje skokov",
  "naslov": "Turnirski",
  "opis": "Izbira med lokalno (LHT/LPT) in globalno (GHR/GPT) napovedjo s tabelo CPT.",
  "naloga": "Primerjaj vse metode (gumb Primerjava). Preberi Posebnosti: v v2.3 tabeli LPT in CPT dobita novo vrednost GPT.",
  "koda": "@ Turnirski napovedovalnik\n.text\nloop:\nadd r0, r0, #1\nrems r2, r0, #8\njne jump1\nafterjump1:\nrem r2, r0, #8\ncmp r2, #2\njne jump2\nafterjump2:\nrem r2, r0, #8\ncmp r2, #4\njne jump3\nafterjump3:\nrem r2, r0, #8\ncmp r2, #6\njne jump4\nj loop\njump1:\nadd r5, r5, #1\nj afterjump1\njump2:\nadd r6, r6, #1\nj afterjump2\njump3:\nadd r7, r7, #1\nj afterjump3\njump4:\nadd r4, r4, #1\nj loop\n",
  "maxCikli": 700,
  "ver": "2.3",
  "pred": 5
 },
 {
  "id": "nap_bubble",
  "skupina": "Napovedovanje skokov",
  "naslov": "Urejanje z mehurčki",
  "opis": "Program z gnezdenimi zankami in podatkovno odvisnim skokom (ble): 109 pogojnih skokov.",
  "naloga": "Zberi napačne napovedi in cikle za vseh 6 metod. Ali manj napačnih napovedi vedno pomeni manj ciklov?",
  "koda": "@ Urejanje z mehurčki (10 elementov)\n\n.data\n.word 10 @ velikost\n.word 42, 17, 88, 23, 54, 75, 12, 67, 31, 99 @ elementi\n.text\nldr r0, #0\t\t@ r0 = velikost, števec zunanje zanke\nsub r0, r0, #1 \t\t@ velikost - 1\nsort_outer:\ncmp r0, #0\t\t@ konec zunanje zanke?\nbeq sort_done\t\t@ izhod, če je 0\t\t\t\nmov r1, r0\t\t@ r1 = števec notranje zanke\nmov r2, #1\t\t@ r2 kaže na tabelo\nsort_inner:\ncmp r1, #0\t\t@ konec notranje zanke?\nbeq sort_outer_dec\t@ izhod iz notranje zanke\nldr r3, [r2]\t\t@ a[j]\nldr r4, [r2, #1]\t@ a[j+1]\ncmp r3, r4\t\t@ primerjaj\nble sort_inner_next\t@ brez zamenjave, če a[j] <= a[j+1] (predznačeno)\nstr r4, [r2]\t\t@ zamenjaj\nstr r3, [r2, #1]\nsort_inner_next:\nadd r2, r2, #1\t\t@ naslednji par\nsub r1, r1, #1\t\t@ števec notranje zanke - 1\nb sort_inner\nsort_outer_dec:\nsub r0, r0, #1\t\t@ števec zunanje zanke - 1\nb sort_outer\nsort_done:\nmov r7, #1\n",
  "maxCikli": 3000,
  "ver": "2.3",
  "pred": 2
 },
 {
  "id": "nap_hip",
  "skupina": "Napovedovanje skokov",
  "naslov": "Zanka HiP in napovedi",
  "opis": "Zanka s predavanj s 14 pogojnimi skoki.",
  "naloga": "Koliko ciklov prihrani 1-bitni napovedovalnik glede na \"brez\"?",
  "koda": "@ Zanka HiP z napovedmi\n.data\n.word 1\n.text\nmov r3,#15\nloop:\nldr r1, [r2]\nadd r1, r1, #1\nstr r1, [r2]\nsubs r4, r3, r1\njne loop\nmov r7, #7\n",
  "maxCikli": 400,
  "ver": "2.3",
  "pred": 1
 },
 {
  "id": "prazen",
  "skupina": "Lastni program",
  "naslov": "Prazen program",
  "opis": "Napiši svoj program.",
  "naloga": "",
  "koda": "@ Lastni program\n.data\n.word 0\n.text\nmov r1, #1\nmov r7, #1\n",
  "maxCikli": 1500,
  "ver": "2.2",
  "pred": 2
 }
];
