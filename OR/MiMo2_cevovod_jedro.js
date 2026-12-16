/* MiMo v2 – cevovodni simulator (jedro): zbirnik + cikelsko natančen model v2.0/v2.1/v2.2/v2.3.
   Model je preverjen proti Logisim vezjem mimo_32bit_v2*.circ (MiMo_Student_Release).
   Brez odvisnosti; deluje v brskalniku (window.MiMo2) in v Node (module.exports). */
(function (root) {
  'use strict';

  /* ---------- ISA ---------- */
  const OPC = { nop:0, mov:1, mvn:2, add:3, sub:4, rsb:5, mul:6, div:7, rem:8, and:9, orr:10, eor:11, nand:12, nor:13, bic:14,
    cmp:15, cmn:16, tst:17, teq:18, lsl:19, lsr:20, asr:21, ror:22, rol:23, j:24, b:25, bl:26, rts:27, str:28, ldr:29 };
  const OPNAME = []; Object.keys(OPC).forEach(k => OPNAME[OPC[k]] = k); OPNAME[30] = 'ldr'; OPNAME[31] = 'ldr'; OPNAME[32] = 'str'; OPNAME[33] = 'str';
  const CONDS = { al:1, eq:2, ne:3, cs:4, cc:5, mi:6, pl:7, vs:8, vc:9, hi:10, ls:11, ge:12, lt:13, gt:14, le:15 };
  const CONDNAME = []; Object.keys(CONDS).forEach(k => CONDNAME[CONDS[k]] = k);

  /* Mikrokoda (microcode.txt): polja kontrolne besede */
  const ALU = { add:0, sub:1, mul:2, div:3, rem:4, and:5, or:6, xor:7, nand:8, nor:9, not:10, lsl:11, lsr:12, asr:13, rol:14, ror:15 };
  const MC = {
    0: '',
    1: 'regsrc=op2 dwrite=1',
    2: 'op2sel=op2 rvrsOps=1 aluop=not regsrc=aluout dwrite=1',
    3: 'aluop=add regsrc=aluout dwrite=1', 4: 'aluop=sub regsrc=aluout dwrite=1', 5: 'aluop=sub rvrsOps=1 regsrc=aluout dwrite=1',
    6: 'aluop=mul regsrc=aluout dwrite=1', 7: 'aluop=div regsrc=aluout dwrite=1', 8: 'aluop=rem regsrc=aluout dwrite=1',
    9: 'aluop=and regsrc=aluout dwrite=1', 10: 'aluop=or regsrc=aluout dwrite=1', 11: 'aluop=xor regsrc=aluout dwrite=1',
    12: 'aluop=nand regsrc=aluout dwrite=1', 13: 'aluop=nor regsrc=aluout dwrite=1', 14: 'aluop=and negOp2=1 regsrc=aluout dwrite=1',
    15: 'aluop=sub', 16: 'aluop=add', 17: 'aluop=xor', 18: 'aluop=and',
    19: 'aluop=lsl regsrc=aluout dwrite=1', 20: 'aluop=lsr regsrc=aluout dwrite=1', 21: 'aluop=asr regsrc=aluout dwrite=1',
    22: 'aluop=ror regsrc=aluout dwrite=1', 23: 'aluop=rol regsrc=aluout dwrite=1',
    24: 'pcsel=immed instrUnload=1', 25: 'pcsel=pcimmed instrUnload=1', 26: 'pcsel=immed instrUnload=1 loadlink=1', 27: 'pcsel=immed instrUnload=1 strlink=1',
    28: 'addrsel=immed datasel=sreg datawrite=1', 29: 'addrsel=immed regsrc=operand dwrite=1', 30: 'addrsel=sreg regsrc=operand dwrite=1',
    31: 'aluop=add addrsel=aluout regsrc=operand dwrite=1', 32: 'addrsel=sreg datasel=dreg datawrite=1', 33: 'aluop=add addrsel=aluout datasel=dreg datawrite=1'
  };
  const VAL = { pcsel:{pc:0, immed:1, pcimmed:2}, op2sel:{op2:0, const0:2, const1:3}, datasel:{sreg:0, treg:1, aluout:2, dreg:3},
    addrsel:{immed:0, aluout:1, sreg:2}, regsrc:{op2:0, operand:2, aluout:3}, aluop:ALU };
  const NOPCTRL = { instrUnload:0, pcsel:0, loadlink:0, strlink:0, op2sel:0, aluop:0, negOp2:0, rvrsOps:0, datasel:0, datawrite:0, addrsel:0, regsrc:0, dwrite:0 };
  const CTRL = [];
  for (let o = 0; o < 256; o++) {
    const c = Object.assign({}, NOPCTRL);
    (MC[o] || '').split(/\s+/).filter(Boolean).forEach(p => { const [k, v] = p.split('='); c[k] = VAL[k] ? VAL[k][v] : +v; });
    CTRL.push(Object.freeze(c));
  }
  function ctrlWord(c) { // 32-bitna kontrolna beseda (kot v ROM)
    return (c.instrUnload | c.pcsel << 1 | c.loadlink << 3 | c.strlink << 4 | c.op2sel << 5 | c.aluop << 7 | c.negOp2 << 11 | c.rvrsOps << 12 |
      c.datasel << 13 | c.datawrite << 15 | c.addrsel << 16 | c.regsrc << 18 | c.dwrite << 20) >>> 0;
  }

  function decode(w) {
    w >>>= 0;
    return { word: w, op: w >>> 25, imload: (w >>> 24) & 1, S: (w >>> 23) & 1, cond: (w >>> 19) & 15,
      rt: (w >>> 16) & 7, rs: (w >>> 13) & 7, rd: (w >>> 10) & 7, imm: w & 0x3ff };
  }
  const isJump = op => op === 24 || op === 25 || op === 26;

  /* ---------- zbirnik (vrstica za vrstico enak assembler.py, z jasnimi napakami) ---------- */
  function assemble(src, opt) {
    opt = opt || {};
    const errors = [], warnings = [];
    let text = String(src).replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
    const lines = text.split(/\r?\n/);
    let sec = 'text', data = [];
    const ilines = [];
    lines.forEach((raw, i) => {
      let l = raw; const c = l.indexOf('@'); if (c >= 0) l = l.slice(0, c);
      l = l.trim().toLowerCase(); if (!l) return;
      if (l === '.data') { sec = 'data'; return; }
      if (l === '.text') { sec = 'text'; return; }
      if (sec === 'data') {
        const m = l.match(/^(\.\w+)\s+(.*)$/);
        if (!m) { errors.push({ line: i + 1, msg: 'neznana podatkovna vrstica' }); return; }
        if (m[1] === '.word') m[2].split(/\s*,\s*/).forEach(t => {
          let v = /^0x[0-9a-f]+$/.test(t) ? parseInt(t, 16) : /^-?\d+$/.test(t) ? parseInt(t, 10) : NaN;
          if (isNaN(v)) errors.push({ line: i + 1, msg: 'neveljavno število: ' + t }); else data.push(v >>> 0);
        });
        else if (m[1] === '.space') { const n = parseInt(m[2], 10); for (let k = 0; k < Math.ceil(n / 4); k++) data.push(0); }
        else errors.push({ line: i + 1, msg: 'direktiva ' + m[1] + ' ni podprta v simulatorju (uporabi .word / .space)' });
        return;
      }
      ilines.push({ line: i + 1, text: l, raw: raw.trim() });
    });
    // oznake
    const labels = {}, instrs = [];
    let pending = null;
    ilines.forEach(L => {
      let t = L.text; const ci = t.indexOf(':');
      if (ci >= 0) { const lab = t.slice(0, ci).trim(); t = t.slice(ci + 1).trim();
        if (!/^\w+$/.test(lab)) errors.push({ line: L.line, msg: 'neveljavna oznaka' });
        if (!t) { pending = pending || []; pending.push(lab); return; }
        labels[lab] = instrs.length; }
      if (pending) { pending.forEach(p => labels[p] = instrs.length); pending = null; }
      instrs.push({ line: L.line, text: t, raw: L.raw });
    });
    if (pending) pending.forEach(p => labels[p] = instrs.length);
    const R = '\\s*r([0-7])\\s*', IM = '\\s*#(-?\\d+)\\s*';
    const words = [], listing = [];
    instrs.forEach((I, idx) => {
      const sp = I.text.match(/^(\S+)\s*(.*)$/); let mn = sp[1], args = sp[2] || '';
      let op = null, cond = 'al', S = 0;
      if (OPC.hasOwnProperty(mn)) op = mn;
      else if (OPC.hasOwnProperty(mn.slice(0, -2)) && CONDS[mn.slice(-2)]) { op = mn.slice(0, -2); cond = mn.slice(-2); }
      else if (mn.endsWith('s')) { const m2 = mn.slice(0, -1);
        if (OPC.hasOwnProperty(m2)) { op = m2; S = 1; }
        else if (OPC.hasOwnProperty(m2.slice(0, -2)) && CONDS[m2.slice(-2)]) { op = m2.slice(0, -2); cond = m2.slice(-2); S = 1; } }
      if (op === null) { errors.push({ line: I.line, msg: 'neznan ukaz: ' + mn }); words.push(0); return; }
      if (['cmp', 'cmn', 'tst', 'teq'].includes(op)) S = 1;
      let opc = OPC[op], rd = 0, rs = 0, rt = 0, imm = 0, imload = 0, ok = false, m;
      const A = args.trim();
      const two = ['mov', 'mvn'], three = ['add','sub','rsb','mul','div','rem','and','orr','eor','nand','nor','bic','lsl','lsr','asr','ror','rol'], cmpL = ['cmp','cmn','tst','teq'];
      if (op === 'nop' || op === 'rts') ok = A === '';
      else if (two.includes(op)) {
        if ((m = A.match(new RegExp('^' + R + ',' + R + '$')))) { rd = +m[1]; rs = +m[2]; ok = true;
          if (op === 'mvn') warnings.push({ line: I.line, msg: 'mvn Rd, Rs: strojna oprema izračuna NOT Rt (Rt = r0), ne NOT Rs' }); }
        else if ((m = A.match(new RegExp('^' + R + ',' + IM + '$')))) { rd = +m[1]; imm = +m[2]; imload = 1; ok = true; }
      } else if (three.includes(op)) {
        if ((m = A.match(new RegExp('^' + R + ',' + R + ',' + R + '$')))) { rd = +m[1]; rs = +m[2]; rt = +m[3]; ok = true; }
        else if ((m = A.match(new RegExp('^' + R + ',' + R + ',' + IM + '$')))) { rd = +m[1]; rs = +m[2]; imm = +m[3]; imload = 1; ok = true; }
      } else if (cmpL.includes(op)) {
        if ((m = A.match(new RegExp('^' + R + ',' + R + '$')))) { rs = +m[1]; rt = +m[2]; ok = true; }
        else if ((m = A.match(new RegExp('^' + R + ',' + IM + '$')))) { rs = +m[1]; imm = +m[2]; imload = 1; ok = true; }
      } else if (op === 'j' || op === 'b' || op === 'bl') {
        if ((m = A.match(new RegExp('^' + IM + '$')))) { imm = +m[1]; imload = 1; ok = true; }
        else if ((m = A.match(new RegExp('^' + R + '$')))) { rs = +m[1]; ok = true; warnings.push({ line: I.line, msg: op + ' r' + m[1] + ': skok na register ni podprt v strojni opremi – skoči na naslov 0 (polje imm)' }); }
        else if ((m = A.match(/^(\w+)$/)) && !/^r[0-7]$/.test(A)) {
          if (!labels.hasOwnProperty(m[1])) { errors.push({ line: I.line, msg: 'neznana oznaka: ' + m[1] }); }
          else { imm = labels[m[1]]; imload = 1; ok = true; } }
      } else if (op === 'ldr' || op === 'str') {
        if ((m = A.match(new RegExp('^' + R + ',' + IM + '$')))) { imm = +m[2]; imload = 1; ok = true; if (op === 'ldr' && !opt.compat) rd = +m[1]; else rs = +m[1]; }
        else if ((m = A.match(new RegExp('^' + R + ',\\s*\\[' + R + '\\]\\s*$')))) { rd = +m[1]; rs = +m[2]; opc = op === 'ldr' ? 30 : 32; ok = true; }
        else if ((m = A.match(new RegExp('^' + R + ',\\s*\\[' + R + ',' + R + '\\]\\s*$')))) { rd = +m[1]; rs = +m[2]; rt = +m[3]; opc = op === 'ldr' ? 31 : 33; ok = true; }
        else if ((m = A.match(new RegExp('^' + R + ',\\s*\\[' + R + ',' + IM + '\\]\\s*$')))) { rd = +m[1]; rs = +m[2]; imm = +m[3]; imload = 1; opc = op === 'ldr' ? 31 : 33; ok = true; }
      }
      if (!ok) { if (!errors.some(e => e.line === I.line)) errors.push({ line: I.line, msg: 'napačni argumenti: ' + I.raw }); words.push(0); return; }
      if (imload && (imm < -512 || imm > 511)) { errors.push({ line: I.line, msg: 'takojšnji operand izven obsega −512…511' }); }
      if (imload && imm < 0 && !['j', 'b', 'bl'].includes(op)) warnings.push({ line: I.line, msg: 'negativni takojšnji operand se v strojni opremi razširi z ničlami: #' + imm + ' → ' + (imm & 0x3ff) });
      const w = ((opc << 25) | (imload << 24) | (S << 23) | (CONDS[cond] << 19) | (rt << 16) | (rs << 13) | (rd << 10) | (imm & 0x3ff)) >>> 0;
      words.push(w); listing.push({ addr: idx, word: w, line: I.line, src: I.raw });
    });
    return { words, data, labels, listing, errors, warnings, lineOf: listing.reduce((a, x) => (a[x.addr] = x.line, a), {}) };
  }

  function disasm(w) {
    if (!w) return '—';
    const d = decode(w); if (d.cond === 0) return '(mehurček)';
    const n = OPNAME[d.op]; if (!n) return '.word 0x' + (w >>> 0).toString(16);
    const cc = d.cond === 1 ? '' : CONDNAME[d.cond], s = d.S && ![15, 16, 17, 18].includes(d.op) ? 's' : '';
    const im = '#' + d.imm, o2 = d.imload ? im : 'r' + d.rt, m = n + cc + s + ' ';
    if (d.op === 0 || d.op === 27) return n + cc;
    if (d.op <= 2) return m + 'r' + d.rd + ', ' + (d.imload ? im : 'r' + d.rs);
    if (d.op <= 14 || (d.op >= 19 && d.op <= 23)) return m + 'r' + d.rd + ', r' + d.rs + ', ' + o2;
    if (d.op <= 18) return m + 'r' + d.rs + ', ' + o2;
    if (isJump(d.op)) return m + d.imm;
    if (d.op === 28) return m + 'r' + d.rs + ', #' + d.imm;
    if (d.op === 29) return m + 'r' + d.rd + ', #' + d.imm;
    if (d.op === 30 || d.op === 32) return m + 'r' + d.rd + ', [r' + d.rs + ']';
    return m + 'r' + d.rd + ', [r' + d.rs + ', ' + o2 + ']';
  }

  /* ---------- ALE in pogoji (kot v vezju) ---------- */
  function alu(op, a, b) {
    a >>>= 0; b >>>= 0; let r = 0, C = 0, V = 0; const sh = b & 31;
    switch (op) {
      case 0: r = (a + b) >>> 0; C = a + b > 0xffffffff ? 1 : 0; V = ((~(a ^ b) & (a ^ r)) >>> 31) & 1; break;
      case 1: r = (a - b) >>> 0; C = a < b ? 1 : 0; V = (((a ^ b) & (a ^ r)) >>> 31) & 1; break; // C = izposojilo (borrow)
      case 2: r = Math.imul(a, b) >>> 0; break;
      case 3: r = b === 0 ? a : Math.floor(a / b) >>> 0; break;     // deljenje z 0: Logisim deli z 1
      case 4: r = b === 0 ? 0 : (a % b) >>> 0; break;
      case 5: r = (a & b) >>> 0; break; case 6: r = (a | b) >>> 0; break; case 7: r = (a ^ b) >>> 0; break;
      case 8: r = ~(a & b) >>> 0; break; case 9: r = ~(a | b) >>> 0; break; case 10: r = ~a >>> 0; break;
      case 11: r = (a << sh) >>> 0; break; case 12: r = a >>> sh; break; case 13: r = (a >> sh) >>> 0; break;
      case 14: r = ((a << sh) | (sh ? a >>> (32 - sh) : 0)) >>> 0; break;
      case 15: r = ((a >>> sh) | (sh ? a << (32 - sh) : 0)) >>> 0; break;
    }
    return { r, N: r >>> 31, Z: r === 0 ? 1 : 0, C, V };
  }
  // check_condition – kot v vezju (HI = C·/Z, LS = /C·Z !)
  function condMet(cond, f) {
    switch (cond) {
      case 1: return 1; case 2: return f.Z; case 3: return 1 - f.Z; case 4: return f.C; case 5: return 1 - f.C;
      case 6: return f.N; case 7: return 1 - f.N; case 8: return f.V; case 9: return 1 - f.V;
      case 10: return f.C & (1 - f.Z); case 11: return (1 - f.C) & f.Z;
      case 12: return f.N === f.V ? 1 : 0; case 13: return f.N !== f.V ? 1 : 0;
      case 14: return (1 - f.Z) & (f.N === f.V ? 1 : 0); case 15: return f.Z | (f.N !== f.V ? 1 : 0);
      default: return 0;
    }
  }

  /* ---------- napovedovalniki (v2.3) ---------- */
  const PRED = ['brez', '1-bitni', '2-bitni', 'LHT (korelacijski)', '2×2 korelacijski', 'turnirski'];
  function newPred() {
    return { t1: new Array(8).fill(0), t2: new Array(8).fill(0), lht: new Array(8).fill(0), lpt: new Array(8).fill(0),
      c22: [0, 1, 2, 3].map(() => new Array(8).fill(0)), g2: 0, lhtT: new Array(8).fill(0), lptT: new Array(8).fill(0),
      gpt: new Array(8).fill(0), cpt: new Array(8).fill(0), g3: 0, total: 0, wrong: 0 };
  }
  function predict(P, m, pc) {
    const i = pc & 7;
    switch (m) {
      case 1: return P.t1[i];
      case 2: return P.t2[i] >> 1;
      case 3: return P.lpt[P.lht[i]] >> 1;
      case 4: return P.c22[P.g2][i] >> 1;
      case 5: return (P.cpt[P.g3] >> 1) ? P.gpt[P.g3] >> 1 : P.lptT[P.lhtT[i]] >> 1;
      default: return 0;
    }
  }
  const sat = (v, t) => t ? Math.min(3, v + 1) : Math.max(0, v - 1);
  function predUpdate(P, pc, t, wrong) { // vse tabele se posodobijo hkrati (kot v vezju); 1-bitna le ob napačni napovedi izbrane metode
    const i = pc & 7;
    if (wrong) P.t1[i] = t; P.t2[i] = sat(P.t2[i], t);
    P.lpt[P.lht[i]] = sat(P.lpt[P.lht[i]], t); P.lht[i] = (P.lht[i] >> 1) | (t << 2);
    P.c22[P.g2][i] = sat(P.c22[P.g2][i], t); P.g2 = ((P.g2 << 1) | t) & 3;
    const g = sat(P.gpt[P.g3], t);           // turnirski: LPT in CPT dobita novo vrednost GPT (tako je vezano v v2.3)
    P.lptT[P.lhtT[i]] = g; P.gpt[P.g3] = g; P.cpt[P.g3] = g;
    P.lhtT[i] = (P.lhtT[i] >> 1) | (t << 2); P.g3 = (P.g3 >> 1) | (t << 2);
  }

  /* ---------- cevovod ---------- */
  const VERS = { '2.0': { haz: 0 }, '2.1': { haz: 1, swapNV: 1 }, '2.2': { haz: 2 }, '2.3': { haz: 2, pred: 1 } };

  function Machine(prog, cfg) {
    cfg = cfg || {};
    this.ver = cfg.ver || '2.2'; this.method = cfg.method == null ? 2 : cfg.method;
    this.V = VERS[this.ver];
    this.imem = (prog.words || []).slice(); this.nInstr = this.imem.length;
    this.mem = new Map(); (prog.data || []).forEach((v, i) => this.mem.set(i, v >>> 0));
    this.R = new Array(8).fill(0); this.F = { N: 0, Z: 0, C: 0, V: 0 }; this.LR = 0;
    this.PC = 0; this.IR = null; this.EX = null; this.MA = null; this.WB = null;
    this.P = newPred(); this.prevPred = null; // {pc, p}
    this.cycle = 1; this.seq = 0; this.hist = []; this.stats = { stall: 0, stallLoad: 0, stallRaw: 0, stallFlags: 0, stallStr: 0, flush: 0, jumpPen: 0, retired: 0 };
    this.done = false;
  }
  const P_ = Machine.prototype;
  P_.fetch = function (pc) { return pc < this.imem.length ? this.imem[pc] >>> 0 : 0; };
  P_.mread = function (a) { return this.mem.get(a & 0xffff) || 0; };
  P_.mk = function (w, pc, id) { const d = decode(w); d.pc = pc; d.id = id; d.ctrl = CTRL[d.op] || NOPCTRL; return d; };

  /* en urin cikel; vrne zapis cikla */
  P_.step = function () {
    const V = this.V, rec = { c: this.cycle, PC: this.PC, LR: this.LR, ev: [] }; const ev = rec.ev;
    const ex = this.EX, ma = this.MA, wb = this.WB;
    // --- WB
    let wbVal = null;
    if (wb && wb.cm && wb.ctrl.dwrite) wbVal = wb.wval;
    // --- MA (branje pomnilnika kombinacijsko)
    if (ma && ma.cm) {
      const c = ma.ctrl; ma.addr = (c.addrsel === 0 ? ma.imm : c.addrsel === 1 ? ma.alu : ma.vRs) & 0xffff;
      ma.mout = this.mread(ma.addr);
      ma.wval = c.regsrc === 2 ? ma.mout : c.regsrc === 3 ? ma.alu : (ma.imload ? ma.imm : ma.vRs);
    }
    // --- EX
    let exFlags = null;
    if (ex && ex.cm) {
      const c = ex.ctrl; let A = ex.vRs, B = c.op2sel === 0 ? (ex.imload ? ex.imm : ex.vRt) : c.op2sel === 2 ? 0 : 1;
      if (c.negOp2) B = ~B >>> 0; if (c.rvrsOps) { const t = A; A = B; B = t; }
      const o = alu(c.aluop, A, B); ex.alu = o.r; ex.fl = o; rec.exv = { A, B, r: o.r, op: c.aluop };
      ex.wval = c.regsrc === 3 ? o.r : (ex.imload ? ex.imm : ex.vRs); // regsrc=operand: še ni znano
      if (ex.S) exFlags = V.swapNV ? { N: o.V, Z: o.Z, C: o.C, V: o.N } : { N: o.N, Z: o.Z, C: o.C, V: o.V };
    }
    // --- ID
    const id = this.IR; let stall = false, stallWhy = null, redirect = null, flushIF = false;
    let idOut = null;
    if (id) {
      // zastavice za pogoj
      let fl = this.F;
      if (V.haz >= 2 && exFlags) fl = exFlags;
      if (V.haz === 1 && ex && ex.cm && ex.S) { stall = true; stallWhy = 'flags'; ev.push({ k: 'stall_flags', u: id.id, p: ex.id }); }
      const cm = condMet(id.cond, fl);
      // nevarnosti RAW
      const prevs = [ex, ma, wb];
      const wr = p => p && p.cm && p.ctrl.dwrite;
      const usesRt = !id.imload, isStr = (CTRL[id.op] || NOPCTRL).datawrite === 1, isStrD = isStr && (CTRL[id.op] || NOPCTRL).datasel === 3;
      if (V.haz === 1) {
        const SN = ['EX', 'MA', 'WB'];
        prevs.forEach((p, k) => { if (wr(p) && (p.rd === id.rs || (usesRt && p.rd === id.rt) || (isStr && p.rd === id.rd))) {
          const why = (isStr && p.rd === id.rd && p.rd !== id.rs && !(usesRt && p.rd === id.rt)) ? 'str' : 'raw';
          if (!stall || stallWhy === 'flags') { if (!stall) stallWhy = why; }
          stall = true; ev.push({ k: 'stall_' + why, u: id.id, p: p.id, r: p.rd, s: SN[k] }); } });
      }
      if (V.haz >= 2) {
        if (wr(ex) && ex.ctrl.regsrc === 2 && (ex.rd === id.rs || (usesRt && ex.rd === id.rt))) { stall = true; stallWhy = 'load'; ev.push({ k: 'stall_load', u: id.id, p: ex.id, r: ex.rd, s: 'EX' }); }
      }
      if (!stall) {
        // branje registrov + premoščanje
        const fwd = r => {
          if (V.haz >= 2) {
            if (wr(ex) && ex.rd === r) return { v: ex.wval, src: 'EX' };
            if (wr(ma) && ma.rd === r) return { v: ma.wval, src: 'MA' };
            if (wr(wb) && wb.rd === r) return { v: wb.wval, src: 'WB' };
          }
          return { v: this.R[r], src: null };
        };
        const a = fwd(id.rs), b = fwd(id.rt), d = fwd(id.rd);
        idOut = Object.assign({}, id, { cm, vRs: a.v, vRt: b.v, vRd: d.v, fRs: a.src, fRt: usesRt ? b.src : null, fRd: isStrD ? d.src : null, S: id.S & cm });
        if (!cm) idOut.ctrl = NOPCTRL;
        rec.idv = { rs: id.rs, vRs: a.v, rt: id.rt, vRt: b.v, rd: id.rd, vRd: d.v, usesRt, isStrD };
        const usesRs = id.word && id.op !== 0 && !(id.op === 1 && id.imload) && !(id.op === 2 && id.imload) && !isJump(id.op) && id.op !== 27 && id.op !== 29;
        if (a.src && usesRs) ev.push({ k: 'fwd', u: id.id, op: 'r' + id.rs + ' (Rs)', s: a.src });
        if (b.src && usesRt && id.word && id.op !== 0 && !isJump(id.op)) ev.push({ k: 'fwd', u: id.id, op: 'r' + id.rt + ' (Rt)', s: b.src });
        if (d.src && isStrD) ev.push({ k: 'fwd', u: id.id, op: 'r' + id.rd + ' (podatek str)', s: d.src });
        if (V.haz === 0 && id.word && id.op !== 0) {
          const SN = ['EX', 'MA', 'WB'], chk = (r, use) => { if (!use) return; for (let k = 0; k < 3; k++) { const p = prevs[k]; if (wr(p) && p.rd === r) { ev.push({ k: 'staleRead', u: id.id, r, p: p.id, s: SN[k] }); return; } } };
          chk(id.rs, usesRs); if (id.rt !== id.rs || !usesRs) chk(id.rt, usesRt && !isJump(id.op)); if (isStrD && id.rd !== id.rs) chk(id.rd, true);
        }
        if (!cm && id.word && id.cond !== 0) ev.push({ k: 'nc', u: id.id });
        // skoki v ID
        if (cm && !V.pred) {
          const c = id.ctrl;
          if (c.pcsel) { redirect = c.strlink ? this.LR : id.imm; if (c.instrUnload) flushIF = true; ev.push({ k: 'jump', u: id.id, t: redirect }); }
          if (c.loadlink) this._newLR = this.PC;
        }
        if (V.pred && cm && id.ctrl.loadlink) this._newLR = id.pc + 1;
      }
    }
    // --- v2.3: preverjanje napovedi (veja v ID)
    let predInfo = null;
    if (V.pred && this.prevPred && id && !stall) {
      const pp = this.prevPred, act = idOut.cm;
      this.P.total++; const wrong = act !== pp.p; if (wrong) this.P.wrong++;
      predUpdate(this.P, pp.pc, act, wrong);
      predInfo = { pc: pp.pc, p: pp.p, act, wrong };
      if (wrong) { flushIF = true;
        const wi = decode(this.fetch(this.PC)); // vrata immed v PC dobijo cilj skoka iz IF, če je tam skok (napaka v2.3)
        predInfo.ifJump = act && isJump(wi.op) && wi.cond !== 0;
        redirect = act ? (predInfo.ifJump ? wi.imm : id.imm) : pp.pc + 1; }
      ev.push({ k: wrong ? 'predBad' : 'predOK', u: id.id, a: act, t: redirect, ifJump: predInfo.ifJump });
    }
    // --- IF
    let w = this.fetch(this.PC); let nextPC = (this.PC + 1) & 0xffff, newPrev = null;
    if (!this.ifObj || this.ifObj.pc !== this.PC || this.ifObj.word !== w) this.ifObj = { pc: this.PC, word: w, id: w ? ++this.seq : 0 };
    const ifId = this.ifObj.id;
    if (V.pred && !flushIF) {
      const d = decode(w);
      if (w && d.op === 27 && d.cond === 1) nextPC = this.LR_next();
      else if (w && isJump(d.op) && d.cond !== 0) {
        if (d.cond === 1) { nextPC = d.imm; ev.push({ k: 'ucond23', u: ifId }); }
        else { const p = this.method ? predict(this.P, this.method, this.PC) : 0; newPrev = { pc: this.PC, p }; if (p) nextPC = d.imm; ev.push({ k: 'predIF', u: ifId, pc: this.PC, p }); }
      }
    }
    if (stall && id && !V.pred && id.ctrl.instrUnload && condMet(id.cond, (V.haz >= 2 && exFlags) ? exFlags : this.F)) rec.ifShow0 = 1;
    rec.IF = (flushIF || rec.ifShow0) ? 0 : w; rec.ID = id ? id.word : 0; rec.EX = ex ? ex.word : 0; rec.MA = ma ? ma.word : 0; rec.WB = wb ? wb.word : 0;
    rec.ids = [ifId, id ? id.id : 0, ex ? ex.id : 0, ma ? ma.id : 0, wb ? wb.id : 0]; rec.ifPC = this.PC;
    rec.st = [{ id: ifId, pc: this.PC, word: w }, id && { id: id.id, pc: id.pc, word: id.word, cm: idOut ? idOut.cm : null }, ex && { id: ex.id, pc: ex.pc, word: ex.word, cm: ex.cm }, ma && { id: ma.id, pc: ma.pc, word: ma.word, cm: ma.cm }, wb && { id: wb.id, pc: wb.pc, word: wb.word, cm: wb.cm }];
    rec.stall = stall ? stallWhy : null; rec.flush = flushIF; rec.redirect = redirect; rec.pred = predInfo; rec.newPred = newPrev;
    rec.fwd = idOut ? { rs: idOut.fRs, rt: idOut.fRt, rd: idOut.fRd } : null;
    rec.cm = idOut ? idOut.cm : null;
    // --- urin rob
    if (wbVal !== null && wb.rd !== undefined) { this.R[wb.rd] = wbVal >>> 0; rec.wb = { r: wb.rd, v: wbVal >>> 0 }; ev.push({ k: 'wb', u: wb.id, r: wb.rd, v: wbVal >>> 0 }); }
    if (ma && ma.cm && ma.ctrl.datawrite) {
      const c = ma.ctrl, v = c.datasel === 0 ? ma.vRs : c.datasel === 1 ? ma.vRt : c.datasel === 2 ? ma.alu : ma.vRd;
      this.mem.set(ma.addr, v >>> 0); rec.store = { a: ma.addr, v: v >>> 0 }; ev.push({ k: 'store', u: ma.id, a: ma.addr, v: v >>> 0 });
    }
    if (exFlags) { this.F = exFlags; ev.push(Object.assign({ k: 'flags', u: ex.id }, exFlags)); }
    if (wb && wb.word) this.stats.retired++;
    if (wb && wb.word && !wb.cm) this.stats.nc = (this.stats.nc || 0) + 1;
    this.WB = ma; this.MA = ex;
    if (this._newLR !== undefined) { this.LR = this._newLR & 0xffff; delete this._newLR; }
    if (stall) {
      this.EX = null; this.stats.stall++;
      this.stats[{ load: 'stallLoad', raw: 'stallRaw', flags: 'stallFlags', str: 'stallStr' }[stallWhy]]++;
    } else {
      this.EX = idOut;
      this.IR = flushIF ? null : (w ? this.mk(w, this.PC, ifId) : null); this.ifObj = null;
      if (flushIF) { if (predInfo && predInfo.wrong) this.stats.flush++; else this.stats.jumpPen++; }
      this.PC = (redirect !== null ? redirect : nextPC) & 0xffff;
      this.prevPred = flushIF ? null : newPrev;
    }
    if (this.IR && this.IR.word === 0) this.IR = null;
    rec.R = this.R.slice(); rec.F = Object.assign({}, this.F); rec.LRafter = this.LR; rec.tot = this.P.total; rec.wrong = this.P.wrong;
    this.hist.push(rec); this.cycle++;
    if (!this.IR && !this.EX && !this.MA && !this.WB && this.PC >= this.nInstr) this.done = true;
    return rec;
  };
  P_.LR_next = function () { return this._newLR !== undefined ? this._newLR : this.LR; };
  P_.run = function (max) { max = max || 5000; while (!this.done && this.cycle <= max) this.step(); return this; };

  const api = { assemble, disasm, decode, Machine, CTRL, ctrlWord, OPNAME, CONDNAME, CONDS, PRED, alu, condMet, VERS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MiMo2 = api;
})(typeof window !== 'undefined' ? window : this);
