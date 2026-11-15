// V3_sklad_rekurzija_besedila.js – besedila za stran »Sklad in rekurzija«
// Urejaj tu (ali na strani: »Uredi besedila« in nato »Izvozi V3_sklad_rekurzija_besedila.js«).
// Opombe: kljuc "program/parameter/korak", npr. "fakt/4/21" = Fakulteta, N = 4, korak 21.
// Razlage: {ukaz} {d} {sp} {n} {cilj} {lr} se nadomestijo z vrednostmi.
window.BESEDILA = {
  "naslov": "Sklad in rekurzija",
  "podnaslov": "LAB 03 · STM32H750 (Thumb-2). Vsak korak je en ukaz, izveden v emulatorju jedra Cortex-M7. Sklad je FD: raste proti nižjim naslovom, SP kaže na zadnjo shranjeno besedo. S = SP v main = 0x2408 0000. V main so r1–r7 nastavljeni na 0x11 … 0x77, da se registri klicatelja na skladu prepoznajo.",
  "oznake": {
    "koda": "Koda",
    "koda_opomba": "Označena vrstica je naslednji ukaz (nanj kaže PC).",
    "registri": "Registri",
    "registri_opomba": "Obarvano: spremenjeno v zadnjem koraku.",
    "klici": "Aktivni klici",
    "podatki": "Podatki (.data)",
    "palice": "Palice",
    "sklad": "Sklad (pomnilnik)",
    "sklad_opomba": "Višji naslovi zgoraj. Črtasto: pod SP (prosto). pop vsebine ne pobriše, zato stare vrednosti ostanejo vidne. »?« = beseda še ni bila zapisana.",
    "drevo": "Drevo klicev",
    "drevo_legenda": "črtkano: še ni klican · barvno: aktiven · sivo polje: končan (z vrnjeno vrednostjo) · debel rob: trenutni",
    "poraba": "poraba",
    "najvec": "največ doslej",
    "korak": "korak",
    "staro": "staro",
    "predvajaj": "▶ Predvajaj",
    "ustavi": "⏸ Ustavi",
    "klic_nazaj": "◀ klic",
    "klic_naprej": "klic ▶",
    "hitrost": "Hitrost",
    "uredi": "Uredi besedila",
    "koncaj_urejanje": "Končaj urejanje",
    "izvozi": "Izvozi V3_sklad_rekurzija_besedila.js",
    "zavrzi": "Zavrzi spremembe",
    "opomba": "Opomba",
    "opomba_prazna": "(ni opombe za ta korak)"
  },
  "razlage": {
    "zacetek": "Začetek: PC kaže na prvi ukaz v main. Korak naprej izvede označeni ukaz.",
    "izveden": "Izveden {ukaz}.",
    "push": "SP − {d} → {sp}. {n} besed(e) na sklad; register z nižjo številko je na nižjem naslovu.",
    "pop_pc": "Besede s sklada v registre, SP + {d} → {sp}. Zadnja beseda gre v PC: vrnitev na {cilj}.",
    "pop": "Besede s sklada v registre, SP + {d} → {sp}.",
    "bl": "lr ← {lr} (naslov ukaza za bl; bit 0 = 1 pomeni Thumb), PC ← {cilj}. Sklad se ne spremeni.",
    "bx": "PC ← lr: vrnitev na {cilj}. Sklad se ne spremeni.",
    "skok": "Skok na {cilj}.",
    "ni_skoka": "Pogoj ni izpolnjen, brez skoka."
  },
  "programi": {
    "gnezdeni": {
      "ime": "Gnezdeni klici",
      "opis": "main kliče VSOTA_KV, ta pa v zanki KVADRAT. VSOTA_KV mora shraniti lr, ker ga bl KVADRAT prepiše. KVADRAT je listni podprogram (ne kliče ničesar) in sklada ne potrebuje."
    },
    "fakt": {
      "ime": "Fakulteta",
      "opis": "Rekurzija: FAKT kliče sam sebe za n − 1. Delovni register r1 (n) in povratni naslov se shranita ob vstopu, zato vsak nivo po vrnitvi še pozna svoj n. Množenja r0 = n · (n − 1)! se izvedejo pri vračanju, v obratnem vrstnem redu klicev."
    },
    "fib": {
      "ime": "Fibonacci",
      "opis": "Dva rekurzivna klica. Število klicev hitro raste (2·F(n+1) − 1), sklad pa le z globino (12 B na nivo): sklad meri globino, ne števila klicev."
    },
    "utoa": {
      "ime": "Število v niz",
      "opis": "Sklad kot podatkovna struktura LIFO. UTOA_SKLAD števke potisne na sklad in jih pobere v obratnem vrstnem redu; UTOA_REK isti obrat doseže z rekurzijo."
    },
    "hanoi": {
      "ime": "Hanojski stolpi",
      "opis": "Dva rekurzivna klica in 4 parametri v r0–r3. Število premikov 2^N − 1, sklad 20·N + 12 B."
    }
  },
  "opombe": {
    "gnezdeni/3/3": "VSOTA_KV je na sklad shranila r1–r3 in lr. Brez shranjenega lr bi bl KVADRAT prepisal povratni naslov v main.",
    "fakt/4/21": "Najgloblji nivo FAKT(1): 4 okvirji po 8 B. Vsak okvir hrani r1 klicatelja in povratni naslov (po_rek, pri prvem pa main)."
  }
};
