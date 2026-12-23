// BigBeluga - Smart Money Concepts [1.0.0] -> The Free Chart (JavaScript)
// Faithful port of the Pine Script v5 original: structure.find(), structure(),
// IDMIDX(), fnOB(), mitigated(), overlap(), display()/umt(), dFVG(), dispFVG(),
// overlapFVG(). Diagonal drawing (mapping connector line / projection line, connector
// lines) is REMOVED per port requirements: mapping points are rendered as
// horizontal step segments + dots instead. All lines drawn here are horizontal.
// Editor settings: Overlay ON, Precision as desired for the symbol.
return {
  figures: [],

  calc(dataList, indicator) {
    const inp = (indicator && indicator.extendData && indicator.extendData.inputs) || {};
    const P = {
      windowsis: inp.windowsis !== false,
      mswindow: Math.max(1, Math.floor(inp.mswindow ?? 5000)),
      showSwing: inp.showSwing !== false,
      swingLimit: Math.max(0, Math.floor(inp.swingLimit ?? 100)),
      showInternal: inp.showInternal === true,
      showMapping: inp.showMapping === true,
      mappingStyle: inp.mappingStyle || "----",
      candlecss: inp.candlecss === true,
      mstext: inp.mstext || "Tiny",
      msmode: inp.msmode || "Adjusted Points",
      mslen: Math.max(1, Math.floor(inp.mslen ?? 5)),
      buildsweep: inp.buildsweep !== false,
      msbubble: inp.msbubble !== false,
      obshow: inp.obshow !== false,
      oblast: Math.max(0, Math.floor(inp.oblast ?? 5)),
      obshowactivity: inp.obshowactivity !== false,
      obshowbb: inp.obshowbb === true,
      obmode: inp.obmode || "Length",
      len: Math.max(1, Math.floor(inp.len ?? 5)),
      obmiti: inp.obmiti || "Close",
      obtxt: inp.obtxt || "Normal",
      showmetric: inp.showmetric !== false,
      showline: inp.showline !== false,
      overlap: inp.overlap !== false,
      wichlap: inp.wichlap || "Recent",
      fvg_enable: inp.fvg_enable === true,
      what_fvg: inp.what_fvg || "FVG",
      fvg_num: Math.max(0, Math.floor(inp.fvg_num ?? 5)),
      fvg_src: inp.fvg_src || "Close",
      fvgthresh: Number.isFinite(Number(inp.fvgthresh)) ? Number(inp.fvgthresh) : 0,
      fvgoverlap: inp.fvgoverlap !== false,
      fvgline: inp.fvgline !== false,
      fvgextend: inp.fvgextend === true,
      dispraid: inp.dispraid === true,
      showside: inp.showside === true,
      sidemode: inp.sidemode || "Area",
      showzone: inp.showzone === true,
      zonethresh: Math.max(0, Math.floor(inp.zonethresh ?? 10)),
    };
    // internalDate: Pine input.time(0) is a timestamp threshold. The platform
    // "time" input is a clock (HH:MM), so this is a text date instead.
    // Empty/invalid = from the first bar (Pine epoch-0 behaviour, UTC).
    let internalStartMs = -Infinity;
    if (typeof inp.internalDate === "string" && inp.internalDate.trim()) {
      const m = inp.internalDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
      if (m) internalStartMs = Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
    }

    function parseColor(v, dh, da) {
      if (typeof v !== "string" || !v.trim()) return { c: dh, a: da };
      const s = v.trim();
      let m = s.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
      if (m) return { c: "#" + m[1].toLowerCase(), a: m[2] ? parseInt(m[2], 16) / 255 : da };
      m = s.match(/^#([0-9a-f]{3})$/i);
      if (m) {
        const t = m[1];
        return { c: "#" + t[0] + t[0] + t[1] + t[1] + t[2] + t[2], a: da };
      }
      m = s.match(/rgba?\(([^)]+)\)/i);
      if (m) {
        const p = m[1].split(",").map((x) => parseFloat(x));
        if (p.length >= 3 && p.slice(0, 3).every((x) => Number.isFinite(x))) {
          const hx = (x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0");
          return { c: "#" + hx(p[0]) + hx(p[1]) + hx(p[2]), a: p.length > 3 && Number.isFinite(p[3]) ? p[3] : da };
        }
      }
      if (/^[a-z]+$/i.test(s)) return { c: s.toLowerCase(), a: da };
      return { c: dh, a: da };
    }
    // Pine color.new(hex, transp): transp 90 -> alpha 0.10, 50 -> 0.50, 80 -> 0.20, 100 -> 0
    const PAL = {
      swingUp: parseColor(inp.swingcssup, "#089981", 1),
      swingDn: parseColor(inp.swingcssdn, "#f23645", 1),
      intUp: parseColor(inp.interncssup, "#0000ff", 1),
      intDn: parseColor(inp.interncssdn, "#800080", 1),
      mapCss: parseColor(inp.mappingcss, "#c0c0c0", 1),
      obUp: parseColor(inp.obupcs, "#089981", 0.1),
      obDn: parseColor(inp.obdncs, "#f23645", 0.1),
      actUp: parseColor(inp.obactup, "#089981", 0.5),
      actDn: parseColor(inp.obactdn, "#f23645", 0.5),
      bbUp: parseColor(inp.bbup, "#089981", 0),
      bbDn: parseColor(inp.bbdn, "#f23645", 0),
      fvgUp: parseColor(inp.fvg_upcss, "#089981", 0.2),
      fvgDn: parseColor(inp.fvg_dncss, "#f23645", 0.2),
      fvgBbUp: parseColor(inp.fvgbbup, "#089981", 0),
      fvgBbDn: parseColor(inp.fvgbbdn, "#f23645", 0),
      buySide: parseColor(inp.buysidecss, "#009933", 0.2),
      sellSide: parseColor(inp.sidesidecss, "#cc3300", 0.2),
      upZone: parseColor(inp.upzone, "#089981", 0.2),
      dnZone: parseColor(inp.dnzone, "#f23645", 0.2),
    };
    function darken(col, factor) {
      const m = /^#([0-9a-f]{6})$/i.exec(col.c || "");
      if (!m) return col.c;
      const n = parseInt(m[1], 16);
      const r = Math.round(((n >> 16) & 255) * (1 - factor));
      const g = Math.round(((n >> 8) & 255) * (1 - factor));
      const b = Math.round((n & 255) * (1 - factor));
      return "rgb(" + r + "," + g + "," + b + ")";
    }

    const n = dataList ? dataList.length : 0;
    const res = new Array(n);
    const state = {
      n: n, pal: PAL, swingLinesB: [], swingLinesR: [], intLinesB: [], intLinesR: [],
      obBoxes: [], obLines: [], obLabels: [], fvgBoxes: [], fvgLines: [], fvgLabels: [],
      sideBuy: null, sideSell: null, sweepBoxes: [], sweepLines: [], sweepLabels: [],
      mapPoints: [], mapSegs: [], mapEnd: null, mtfLines: [], mtfLabels: [], bubbles: [],
      mstext: P.mstext, obtxt: P.obtxt, msbubble: P.msbubble, sidemode: P.sidemode,
    };
    if (n === 0) { indicator._bbSMC = state; return res; }

    const O = new Array(n), H = new Array(n), L = new Array(n), C = new Array(n), V = new Array(n), T = new Array(n);
    for (let i = 0; i < n; i++) {
      const b = dataList[i] || {};
      const num = (x) => { const v = Number(x); return Number.isFinite(v) ? v : NaN; };
      O[i] = num(b.open); H[i] = num(b.high); L[i] = num(b.low); C[i] = num(b.close);
      const vol = num(b.volume);
      V[i] = Number.isFinite(vol) ? vol : 0;
      T[i] = num(b.timestamp);
    }

    // ta.atr(200): RMA (Wilder) of true range, Pine seeding (na until bar 199).
    const atr200 = new Array(n).fill(NaN);
    {
      let seed = 0;
      for (let i = 0; i < n; i++) {
        const pc = i > 0 ? C[i - 1] : C[i];
        const tr = i === 0 ? H[i] - L[i] : Math.max(H[i] - L[i], Math.abs(H[i] - pc), Math.abs(L[i] - pc));
        if (i < 199) {
          seed += Number.isFinite(tr) ? tr : 0;
          if (i === 198) { /* next bar completes the seed */ }
        } else if (i === 199) {
          seed += Number.isFinite(tr) ? tr : 0;
          atr200[i] = seed / 200;
        } else {
          atr200[i] = atr200[i - 1] + ((Number.isFinite(tr) ? tr : atr200[i - 1]) - atr200[i - 1]) / 200;
        }
      }
    }
    // Global scaled ATR used for OB coordinates: ta.atr(200) / (5/len)
    const atrS = new Array(n);
    for (let i = 0; i < n; i++) atrS[i] = atr200[i] * (P.len / 5);

    function pivotAt(i, isHigh) {
      const p = i - P.mslen;
      if (p - P.mslen < 0) return -1;
      const target = isHigh ? H[p] : L[p];
      if (!Number.isFinite(target)) return -1;
      for (let k = p - P.mslen; k <= i; k++) {
        if (k === p) continue;
        if (isHigh ? H[k] > target : L[k] < target) return -1;
      }
      return p;
    }

    // structure.find(use_max, sweep, useob) - newest-first scan, Pine-identical
    function findIdx(inst, useMax, sweep, useOb, i) {
      const ms = inst.ms;
      let mn = 99999999, mx = 0, idx = 0;
      const base = sweep ? ms.xloc : ms.loc;
      const diff = i - base;
      const lastOff = diff - 1 > 0 ? diff - 1 : diff;
      for (let off = 0; off <= lastOff && i - off >= 0; off++) {
        const j = i - off;
        if (useMax) {
          if (H[j] > mx) mx = H[j];
          if (mx === H[j]) { mn = L[j]; idx = off; }
        } else {
          if (L[j] < mn) mn = L[j];
          if (mn === L[j]) { mx = H[j]; idx = off; }
        }
      }
      if (useOb && idx + 1 <= i) {
        const j2 = i - (idx + 1), j1 = i - idx;
        if (useMax) {
          if (H[j2] > H[j1]) { mx = H[j2]; mn = L[j2]; idx = idx + 1; }
        } else {
          if (L[j2] < L[j1]) { mx = H[j2]; mn = L[j2]; idx = idx + 1; }
        }
      }
      void mn; void mx;
      return idx;
    }
    // IDMIDX(use_max, locAbs)
    function idmIdx(useMax, locAbs, i) {
      let mn = 99999999, mx = 0, idx = 0;
      const lastOff = i - locAbs;
      for (let off = 0; off <= lastOff && i - off >= 0; off++) {
        const j = i - off;
        if (useMax) {
          if (H[j] > mx) mx = H[j];
          if (mx === H[j]) { mn = L[j]; idx = off; }
        } else {
          if (L[j] < mn) mn = L[j];
          if (mn === L[j]) { mx = H[j]; idx = off; }
        }
      }
      void mn; void mx;
      return idx;
    }

    const lc = { start: false, count: 0 };
    const entered = { blNormal: false, blBreaker: false, brNormal: false, brBreaker: false };

    function makeInst() {
      return {
        ms: { zn: 0, zz: NaN, bos: NaN, choch: NaN, loc: 0, temp: 0, trend: 0, start: 0, main: NaN, xloc: 0, txt: null, upsweep: false, dnsweep: false },
        blob: [], brob: [], bldw: [], brdw: [], sell: [], buy: [],
        up: NaN, dn: NaN, phn: [null], pln: [null], php: [null], plp: [null],
      };
    }
    const newest = (a) => a[a.length - 1];

    // fnOB(block, bull, cords, idxOff): loc/time stored as bar indexes
    function fnOB(inst, bull, cords, idxOff, i) {
      const j = i - idxOff;
      if (j < 0 || j >= n) return;
      if (bull) {
        entered.blNormal = false; entered.blBreaker = false;
        inst.blob.push({
          bull: true, top: cords, btm: L[j], avg: (cords + L[j]) / 2, loc: j,
          vol: Number.isFinite(V[j]) ? V[j] : 0, dir: C[j] > O[j] ? 1 : -1,
          move: 1, blPOS: 1, brPOS: 1, xlocbl: j, xlocbr: j, isbb: false, bloc: -1,
        });
      } else {
        entered.brNormal = false; entered.brBreaker = false;
        inst.brob.push({
          bull: false, top: H[j], btm: cords, avg: (H[j] + cords) / 2, loc: j,
          vol: Number.isFinite(V[j]) ? V[j] : 0, dir: C[j] > O[j] ? 1 : -1,
          move: 1, blPOS: 1, brPOS: 1, xlocbl: j, xlocbr: j, isbb: false, bloc: -1,
        });
      }
    }

    function mitCond(s, i) {
      if (P.obmiti === "Close") return s.bull ? Math.min(C[i], O[i]) < s.btm : Math.max(C[i], O[i]) > s.top;
      if (P.obmiti === "Wick") return s.bull ? L[i] < s.btm : H[i] > s.top;
      return s.bull ? L[i] < s.avg : H[i] > s.avg;
    }
    function mitCondOpp(s, i) {
      if (P.obmiti === "Close") return s.bull ? Math.max(C[i], O[i]) > s.top : Math.min(C[i], O[i]) < s.btm;
      if (P.obmiti === "Wick") return s.bull ? H[i] > s.top : L[i] < s.btm;
      return s.bull ? H[i] > s.avg : L[i] < s.avg;
    }
    // mitigated(block): only on confirmed bars (all but the forming last bar)
    function mitigated(block, i) {
      for (let k = block.length - 1; k >= 0; k--) {
        const s = block[k];
        if (!s.isbb) {
          if (mitCond(s, i)) {
            s.isbb = true; s.bloc = i;
            if (!P.obshowbb) block.splice(k, 1);
          }
        } else if (mitCondOpp(s, i)) {
          block.splice(k, 1);
        }
      }
    }

    function overlapTest(s, c) {
      return (s.btm > c.btm && s.btm < c.top) ||
        (s.top < c.top && s.btm > c.btm) ||
        (s.top > c.top && s.btm < c.btm) ||
        (s.top < c.top && s.top > c.btm);
    }
    function getNew(a, k) { return a[a.length - 1 - k]; }
    // overlap(bull, bear) - Pine arrays are newest-first; translated literally
    function overlapOB(bull, bear) {
      if (bull.length > 1) {
        for (let ii = bull.length - 1; ii >= 1; ii--) {
          if (ii >= bull.length) continue;
          const s = getNew(bull, ii), c = getNew(bull, 0);
          const v = P.wichlap === "Recent" ? ii : 0;
          if (overlapTest(s, c)) bull.splice(bull.length - 1 - v, 1);
        }
      }
      if (bear.length > 1) {
        for (let ii = bear.length - 1; ii >= 1; ii--) {
          if (ii >= bear.length) continue;
          const s = getNew(bear, ii), c = getNew(bear, 0);
          const v = P.wichlap === "Recent" ? ii : 0;
          if (overlapTest(s, c)) bear.splice(bear.length - 1 - v, 1);
        }
      }
      if (bull.length > 0 && bear.length > 0) {
        for (let ii = bull.length - 1; ii >= 0; ii--) {
          if (ii >= bull.length) continue;
          const s = getNew(bull, ii), c = getNew(bear, 0);
          const v = P.wichlap === "Recent" ? 0 : ii;
          if (overlapTest(s, c)) bull.splice(bull.length - 1 - v, 1);
        }
      }
      if (bull.length > 0 && bear.length > 0) {
        for (let ii = bear.length - 1; ii >= 0; ii--) {
          if (ii >= bear.length) continue;
          const s = getNew(bear, ii), c = getNew(bull, 0);
          const v = P.wichlap === "Recent" ? 0 : ii;
          if (overlapTest(s, c)) bear.splice(bear.length - 1 - v, 1);
        }
      }
    }
    function overlapFVG(bl, br) {
      if (bl.length > 1) {
        for (let ii = bl.length - 1; ii >= 1; ii--) {
          if (ii >= bl.length) continue;
          if (overlapTest(getNew(bl, ii), getNew(bl, 0))) bl.splice(bl.length - 1 - ii, 1);
        }
      }
      if (br.length > 1) {
        for (let ii = br.length - 1; ii >= 1; ii--) {
          if (ii >= br.length) continue;
          if (overlapTest(getNew(br, ii), getNew(br, 0))) br.splice(br.length - 1 - ii, 1);
        }
      }
      if (bl.length > 0 && br.length > 0) {
        for (let ii = bl.length - 1; ii >= 0; ii--) {
          if (ii >= bl.length) continue;
          if (overlapTest(getNew(bl, ii), getNew(br, 0))) bl.splice(bl.length - 1 - ii, 1);
        }
      }
      if (bl.length > 0 && br.length > 0) {
        for (let ii = br.length - 1; ii >= 0; ii--) {
          if (ii >= br.length) continue;
          if (overlapTest(getNew(br, ii), getNew(bl, 0))) br.splice(br.length - 1 - ii, 1);
        }
      }
    }

    // umt(metric): buy/sell activity positions
    function umt(m, i) {
      if (m.dir === 1) {
        if (m.move === 1) { m.blPOS++; m.move = 2; }
        else if (m.move === 2) { m.blPOS++; m.move = 3; }
        else if (m.move === 3) { m.brPOS++; m.move = 1; }
      } else if (m.dir === -1) {
        if (m.move === 1) { m.brPOS++; m.move = 2; }
        else if (m.move === 2) { m.brPOS++; m.move = 3; }
        else if (m.move === 3) { m.blPOS++; m.move = 1; }
      }
      if (i >= 2 && Number.isFinite(T[i]) && (T[i] - T[i - 1]) === (T[i - 1] - T[i - 2])) {
        m.xlocbl = m.loc + m.blPOS;
        m.xlocbr = m.loc + m.brPOS;
      }
    }

    function addSellSide(inst, i) {
      const id = findIdx(inst, true, true, true, i);
      const j = i - id;
      if (j < 0) return;
      const btm = H[j] - atr200[j] > L[j] ? H[j] - atr200[j] : L[j];
      inst.sell.push({ top: H[j], btm: btm, loc: j, vol: Number.isFinite(V[j]) ? V[j] : 0 });
    }
    function addBuySide(inst, i) {
      const id = findIdx(inst, false, true, true, i);
      const j = i - id;
      if (j < 0) return;
      const top = L[j] + atr200[j] < H[j] ? L[j] + atr200[j] : H[j];
      inst.buy.push({ top: L[j], btm: top, loc: j, vol: Number.isFinite(V[j]) ? V[j] : 0 });
    }

    // structure(upcss, dncss, draw, internal, limit)
    function stepStructure(inst, cfg, i) {
      let m = inst.ms;
      let crossup = false, crossdn = false;
      const idbull = findIdx(inst, false, false, true, i);
      const idbear = findIdx(inst, true, false, true, i);
      const jb = i - idbear, ju = i - idbull;
      const btmP = cfg.obMode === "Length"
        ? (H[jb] - atrS[jb] < L[jb] ? L[jb] : H[jb] - atrS[jb]) : L[jb];
      const topP = cfg.obMode === "Length"
        ? (L[ju] + atrS[ju] > H[ju] ? H[ju] : L[ju] + atrS[ju]) : H[ju];
      const ph = pivotAt(i, true), pl = pivotAt(i, false);
      if (cfg.internal) { inst.blob.length = 0; inst.brob.length = 0; }
      if (ph >= 0) { inst.phn.push(ph); inst.php.push(H[ph]); }
      if (pl >= 0) { inst.pln.push(pl); inst.plp.push(L[pl]); }
      if (inst.php.length) {
        const v = newest(inst.php);
        if (Number.isFinite(v) && H[i] > v) { inst.php.length = 0; inst.phn.length = 0; }
      }
      if (inst.plp.length) {
        const v = newest(inst.plp);
        if (Number.isFinite(v) && L[i] < v) { inst.plp.length = 0; inst.pln.length = 0; }
      }
      if (!Number.isFinite(inst.up)) inst.up = H[i];
      if (!Number.isFinite(inst.dn)) inst.dn = L[i];
      if (H[i] > inst.up) { inst.up = H[i]; inst.dn = L[i]; crossup = true; }
      if (L[i] < inst.dn) { inst.up = H[i]; inst.dn = L[i]; crossdn = true; }

      if (m.start === 0) {
        inst.ms = { zn: i, zz: NaN, bos: H[i], choch: L[i], loc: i, temp: i, trend: 0, start: 1, main: NaN, xloc: i, txt: null, upsweep: false, dnsweep: false };
        if (cfg.draw) {
          inst.bldw.push({ x1: i, x2: i, y: H[i], txt: "CHoCH", css: cfg.upKey, style: "dashed" });
          inst.brdw.push({ x1: i, x2: i, y: L[i], txt: "CHoCH", css: cfg.dnKey, style: "dashed" });
        }
      }
      m = inst.ms;
      m.upsweep = false; m.dnsweep = false;
      const dwB = () => newest(inst.bldw);
      const dwR = () => newest(inst.brdw);

      if (m.start === 1) {
        if (L[i] <= m.choch && C[i] >= m.choch && P.buildsweep) {
          m.dnsweep = true; m.choch = L[i]; m.xloc = i;
          if (cfg.draw && inst.brdw.length) {
            const dw = dwR(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.brdw.push({ x1: i, x2: i, y: L[i], txt: "CHoCH", css: cfg.dnKey, style: "dashed" });
          }
        } else if (H[i] >= m.bos && C[i] <= m.bos && P.buildsweep) {
          m.upsweep = true; m.bos = H[i]; m.xloc = i;
          if (cfg.draw && inst.bldw.length) {
            const dw = dwB(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.bldw.push({ x1: i, x2: i, y: H[i], txt: "CHoCH", css: cfg.upKey, style: "dashed" });
          }
        } else if (C[i] <= m.choch) {
          m.txt = "choch"; lc.start = true; lc.count = 0;
          fnOB(inst, true, topP, idbull, i);
          m.trend = -1; m.choch = m.bos; m.bos = NaN; m.start = 2; m.loc = i; m.main = L[i]; m.temp = m.loc; m.xloc = i;
          if (cfg.draw && inst.brdw.length) { const dw = dwR(); dw.x2 = i; dw.style = cfg.internal ? "dashed" : "solid"; }
        } else if (C[i] >= m.bos) {
          m.txt = "choch"; lc.start = true; lc.count = 0;
          fnOB(inst, false, btmP, idbear, i);
          m.trend = 1; m.bos = NaN; m.start = 2; m.loc = i; m.main = H[i]; m.temp = m.loc; m.xloc = i;
          if (cfg.draw && inst.bldw.length) { const dw = dwB(); dw.x2 = i; dw.style = cfg.internal ? "dashed" : "solid"; }
        }
      }

      if (m.start === 2 && m.trend === -1) {
        if (L[i] <= m.main) { m.main = L[i]; m.temp = i; }
        if (i % P.mslen === 0) {
          if (Number.isFinite(m.bos) && P.msmode === "Adjusted Points" && inst.php.length) {
            const pv = newest(inst.php);
            if (Number.isFinite(pv) && pv < m.choch) {
              m.choch = pv; const pn = newest(inst.phn);
              m.loc = pn; m.xloc = pn; m.temp = pn;
              if (cfg.draw && inst.bldw.length) { const ch = dwB(); ch.x1 = pn; ch.x2 = i; ch.y = pv; }
            }
          }
        }
        if (!Number.isFinite(m.bos)) {
          if (crossup && C[i] > O[i] && i >= 1 && C[i - 1] > O[i - 1]) {
            m.bos = m.main; m.loc = m.temp; m.xloc = m.loc;
            if (cfg.draw) inst.brdw.push({ x1: m.loc, x2: i, y: L[m.loc], txt: "BOS", css: cfg.dnKey, style: "dashed" });
          }
        }
        if (Number.isFinite(m.bos) && cfg.draw && inst.brdw.length) dwR().x2 = i;
        if (cfg.draw && inst.bldw.length) dwB().x2 = i;

        if (L[i] <= m.bos && C[i] >= m.bos && Number.isFinite(m.bos) && P.buildsweep) {
          m.dnsweep = true; m.bos = L[i];
          if (cfg.draw && inst.brdw.length) {
            const dw = dwR(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.brdw.push({ x1: i, x2: i, y: L[i], txt: "BOS", css: cfg.dnKey, style: "dashed" });
          }
          if (P.showside) addSellSide(inst, i);
          m.xloc = i;
        } else if (C[i] <= m.bos && Number.isFinite(m.bos)) {
          m.txt = "bos"; m.zz = m.bos; m.zn = i; lc.start = true; lc.count = 0;
          fnOB(inst, false, btmP, idbear, i);
          const id2 = findIdx(inst, true, false, false, i);
          m.xloc = i; m.bos = NaN; m.choch = H[i - id2]; m.loc = i - id2;
          if (cfg.draw) {
            if (inst.brdw.length) { const dw = dwR(); dw.x2 = i; dw.style = cfg.internal ? "dashed" : "solid"; }
            if (inst.bldw.length) { const ch = dwB(); ch.x1 = i - id2; ch.x2 = i; ch.y = H[i - id2]; }
          }
        }

        if (H[i] >= m.choch && C[i] <= m.choch && P.buildsweep) {
          m.upsweep = true; m.choch = H[i]; m.xloc = i;
          if (cfg.draw && inst.bldw.length) {
            const dw = dwB(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.bldw.push({ x1: i, x2: i, y: H[i], txt: "CHoCH", css: cfg.upKey, style: "dashed" });
          }
        } else if (C[i] >= m.choch) {
          m.txt = "choch"; m.zz = m.choch; m.zn = i; lc.start = true; lc.count = 0;
          fnOB(inst, true, topP, idbull, i);
          const id2 = findIdx(inst, false, false, false, i);
          if (!Number.isFinite(m.bos)) {
            m.choch = L[i - id2];
            if (cfg.draw) {
              inst.brdw.push({ x1: i, x2: i, y: L[i], txt: "BOS", css: cfg.dnKey, style: "dashed" });
              newest(inst.brdw).x1 = m.temp;
            }
          } else {
            m.choch = m.bos;
          }
          m.bos = NaN; m.main = H[i]; m.trend = 1; m.loc = i; m.xloc = i; m.temp = m.loc;
          if (cfg.draw) {
            if (inst.bldw.length) { const dw = dwB(); dw.x2 = i; dw.txt = "CHoCH"; dw.style = cfg.internal ? "dashed" : "solid"; }
            if (inst.brdw.length) { const ch = dwR(); ch.x2 = i; ch.y = m.choch; ch.txt = "CHoCH"; }
          }
          if (P.showside) addBuySide(inst, i);
          m.xloc = i;
        }
      } else if (m.start === 2 && m.trend === 1) {
        if (H[i] >= m.main) { m.main = H[i]; m.temp = i; }
        if (!Number.isFinite(m.bos)) {
          if (crossdn && C[i] < O[i] && i >= 1 && C[i - 1] < O[i - 1]) {
            m.bos = m.main; m.loc = m.temp; m.xloc = m.loc;
            if (cfg.draw) inst.bldw.push({ x1: m.loc, x2: i, y: H[m.loc], txt: "BOS", css: cfg.upKey, style: "dashed" });
          }
        }
        if (i % P.mslen === 0) {
          if (Number.isFinite(m.bos) && P.msmode === "Adjusted Points" && inst.plp.length) {
            const pv = newest(inst.plp);
            if (Number.isFinite(pv) && pv > m.choch) {
              m.choch = pv; const pn = newest(inst.pln);
              m.loc = pn; m.xloc = pn; m.temp = pn;
              if (cfg.draw && inst.brdw.length) { const ch = dwR(); ch.x1 = pn; ch.x2 = i; ch.y = pv; }
            }
          }
        }
        if (Number.isFinite(m.bos) && cfg.draw && inst.bldw.length) dwB().x2 = i;
        if (cfg.draw && inst.brdw.length) dwR().x2 = i;

        if (H[i] >= m.bos && C[i] <= m.bos && Number.isFinite(m.bos) && P.buildsweep) {
          m.upsweep = true; m.bos = H[i];
          if (cfg.draw && inst.bldw.length) {
            const dw = dwB(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.bldw.push({ x1: i, x2: i, y: H[i], txt: "BOS", css: cfg.upKey, style: "dashed" });
          }
          if (P.showside) addBuySide(inst, i);
          m.xloc = i;
        } else if (C[i] >= m.bos && Number.isFinite(m.bos)) {
          m.txt = "bos"; m.zz = m.bos; m.zn = i; lc.start = true; lc.count = 0;
          fnOB(inst, true, topP, idbull, i);
          const id2 = findIdx(inst, false, false, false, i);
          m.xloc = i; m.bos = NaN; m.choch = L[i - id2]; m.loc = i - id2;
          if (cfg.draw) {
            if (inst.bldw.length) { const dw = dwB(); dw.x2 = i; dw.style = cfg.internal ? "dashed" : "solid"; }
            if (inst.brdw.length) { const ch = dwR(); ch.x1 = i - id2; ch.x2 = i; ch.y = L[i - id2]; }
          }
        }

        if (L[i] <= m.choch && C[i] >= m.choch && P.buildsweep) {
          m.dnsweep = true; m.choch = L[i]; m.xloc = i;
          if (cfg.draw && inst.brdw.length) {
            const dw = dwR(); dw.x2 = i; dw.style = "dotted"; dw.txt = "x";
            inst.brdw.push({ x1: i, x2: i, y: L[i], txt: "CHoCH", css: cfg.dnKey, style: "dashed" });
          }
        } else if (C[i] <= m.choch) {
          m.txt = "choch"; m.zz = m.choch; m.zn = i; lc.start = true; lc.count = 0;
          fnOB(inst, false, btmP, idbear, i);
          const id2 = findIdx(inst, true, false, false, i);
          if (!Number.isFinite(m.bos)) {
            m.choch = H[i - id2];
            if (cfg.draw) {
              inst.bldw.push({ x1: i, x2: i, y: H[i], txt: "BOS", css: cfg.upKey, style: "dashed" });
              newest(inst.bldw).x1 = m.temp;
            }
          } else {
            m.choch = m.bos;
          }
          m.bos = NaN; m.main = L[i]; m.trend = -1; m.loc = i; m.temp = m.loc;
          if (cfg.draw) {
            if (inst.brdw.length) { const dw = dwR(); dw.x2 = i; dw.txt = "CHoCH"; dw.style = cfg.internal ? "dashed" : "solid"; }
            if (inst.bldw.length) { const ch = newest(inst.bldw); ch.y = m.choch; ch.x2 = i; ch.txt = "CHoCH"; }
          }
          if (P.showside) addSellSide(inst, i);
          m.xloc = i;
        }
      }

      if (P.showside) {
        if (inst.buy.length) {
          const s = newest(inst.buy);
          if (L[i] < s.btm) {
            entered.blNormal = true;
            if (C[i] < s.top) inst.buy.pop();
          }
        }
        if (inst.sell.length) {
          const s = newest(inst.sell);
          if (H[i] > s.btm) {
            entered.brNormal = true;
            if (C[i] > s.top) inst.sell.pop();
          }
        }
      }

      if (P.obshow && P.oblast > 0) {
        if (i < n - 1) { mitigated(inst.blob, i); mitigated(inst.brob, i); }
        if (P.overlap) overlapOB(inst.blob, inst.brob);
        for (let k = 0; k < inst.blob.length; k++) umt(inst.blob[k], i);
        for (let k = 0; k < inst.brob.length; k++) umt(inst.brob[k], i);
      }
      return inst.ms;
    }

    const swingInst = makeInst();
    const intInst = makeInst();
    const futureIdx = n - 1 + 20;

    // FVG state (dFVG)
    const blFVG = [], brFVG = [];
    let prevUpDet = false, prevDnDet = false;

    // mapping state (calculation kept; diagonal connector drawing removed)
    const mapSt = { up: NaN, dn: NaN, point: NaN, trend: 0, idx: -1, sum: -1, project: -1, points: [] };

    for (let i = 0; i < n; i++) {
      const windowSwing = !P.windowsis || i > (n - 1) - P.mswindow;
      let swingMs = null;
      if (windowSwing) {
        swingMs = stepStructure(swingInst, { upKey: "swingUp", dnKey: "swingDn", draw: P.showSwing, internal: false, obMode: P.obmode }, i);
      }
      if (P.showInternal && Number.isFinite(T[i]) && T[i] >= internalStartMs) {
        stepStructure(intInst, { upKey: "intUp", dnKey: "intDn", draw: true, internal: true, obMode: P.obmode }, i);
      } else if (P.showInternal && !Number.isFinite(T[i])) {
        stepStructure(intInst, { upKey: "intUp", dnKey: "intDn", draw: true, internal: true, obMode: P.obmode }, i);
      }

      // candle coloring: barcolor(candlecss ? css : na), css darkened unless txt == "bos"
      if (swingMs && P.candlecss) {
        const base = swingMs.trend === 1 ? PAL.swingUp : PAL.swingDn;
        res[i] = { barColor: swingMs.txt === "bos" ? base.c : darken(base, 0.3) };
      } else {
        res[i] = {};
      }

      // Sweep Area (showzone) - driven by the global lc timer set in structure()
      if (lc.start && P.showzone && windowSwing && swingMs) {
        const m = swingMs;
        if (m.trend === -1 && Number.isFinite(m.zz)) {
          if (lc.count <= P.zonethresh) {
            if (H[i] > m.zz && C[i] < m.zz) lc.count = 0;
            if (C[i] > m.zz) {
              lc.start = false; lc.count = 0;
              let mn = Infinity;
              for (let k = Math.max(0, m.zn); k <= i; k++) if (L[k] < mn) mn = L[k];
              if (Number.isFinite(mn)) {
                state.sweepBoxes.push({ from: Math.max(0, m.zn - 1), to: i + 1, top: m.zz, bottom: mn, col: PAL.dnZone });
                state.sweepLines.push({ from: m.zn, to: i, price: m.zz, col: PAL.swingDn, style: "dotted" });
              }
            }
          }
        } else if (m.trend === 1 && Number.isFinite(m.zz)) {
          if (lc.count <= P.zonethresh) {
            if (L[i] < m.zz && C[i] > m.zz) lc.count = 0;
            if (C[i] < m.zz) {
              lc.start = false; lc.count = 0;
              let mx = -Infinity;
              for (let k = Math.max(0, m.zn); k <= i; k++) if (H[k] > mx) mx = H[k];
              if (Number.isFinite(mx)) {
                state.sweepBoxes.push({ from: Math.max(0, m.zn - 1), to: i + 1, top: mx, bottom: m.zz, col: PAL.upZone });
                state.sweepLines.push({ from: m.zn, to: i, price: m.zz, col: PAL.swingUp, style: "dotted" });
              }
            }
          }
        }
        if (lc.count > P.zonethresh) { lc.start = false; lc.count = 0; }
        lc.count++;
      }

      // FVG engine (dFVG): detection at i, creation one bar later (upfvg[1])
      if (P.fvg_enable) {
        const blth = i >= 1 ? L[i - 1] + atr200[i - 1] * P.fvgthresh : NaN;
        const brth = i >= 1 ? H[i - 1] - atr200[i - 1] * P.fvgthresh : NaN;
        const upDet = i >= 2 && L[i] > H[i - 2] && C[i - 1] > blth;
        const dnDet = i >= 2 && L[i - 2] > H[i] && C[i - 1] < brth;

        if (prevUpDet && i >= 3) {
          if (blFVG.length) {
            const f0 = newest(blFVG);
            if (f0.israid && !f0.active) {
              f0.active = true; f0.raidloc = -1; f0.raidx2 = -1; f0.raidy = NaN;
            }
          }
          blFVG.push({ top: L[i - 1], btm: H[i - 3], loc: i - 3, isbb: false, bloc: -1, israid: false, raidy: NaN, raidloc: -1, raidx2: -1, active: false });
        }
        if (prevDnDet && i >= 3) {
          if (brFVG.length) {
            const f0 = newest(brFVG);
            if (f0.israid && !f0.active) {
              f0.active = true; f0.raidloc = -1; f0.raidx2 = -1; f0.raidy = NaN;
            }
          }
          brFVG.push({ top: L[i - 3], btm: H[i - 1], loc: i - 3, isbb: false, bloc: -1, israid: false, raidy: NaN, raidloc: -1, raidx2: -1, active: false });
        }

        for (let k = blFVG.length - 1; k >= 0; k--) {
          const f = blFVG[k];
          if (f.isbb) continue;
          const avg = (f.top + f.btm) / 2;
          const c1 = P.fvg_src === "Close" ? Math.min(C[i], O[i]) < f.btm : P.fvg_src === "Wick" ? L[i] < f.btm : L[i] < avg;
          if (c1) {
            f.isbb = true; f.bloc = i;
            if (P.what_fvg === "FVG") blFVG.splice(k, 1);
          } else {
            const c2 = P.fvg_src === "Close" ? Math.max(C[i], O[i]) > f.top : P.fvg_src === "Wick" ? H[i] > f.top : H[i] > avg;
            if (c2 && P.what_fvg === "Breakers") blFVG.splice(k, 1);
          }
        }
        for (let k = brFVG.length - 1; k >= 0; k--) {
          const f = brFVG[k];
          if (f.isbb) continue;
          const avg = (f.top + f.btm) / 2;
          const c1 = P.fvg_src === "Close" ? Math.max(C[i], O[i]) > f.top : P.fvg_src === "Wick" ? H[i] > f.top : H[i] > avg;
          if (c1) {
            f.isbb = true; f.bloc = i;
            if (P.what_fvg === "FVG") brFVG.splice(k, 1);
          } else {
            const c2 = P.fvg_src === "Close" ? Math.min(C[i], O[i]) < f.btm : P.fvg_src === "Wick" ? L[i] < f.btm : L[i] < avg;
            if (c2 && P.what_fvg === "Breakers") brFVG.splice(k, 1);
          }
        }

        if (P.fvgoverlap) overlapFVG(blFVG, brFVG);

        if (P.dispraid) {
          for (let k = 0; k < blFVG.length; k++) {
            const f = blFVG[k];
            if (!f.israid && !f.isbb && L[i] < f.top && C[i] > f.top) {
              f.israid = true; f.raidloc = i; f.raidx2 = i; f.raidy = L[i];
            } else if (f.israid && !f.active && !f.isbb && Number.isFinite(f.raidy) && L[i] <= f.raidy) {
              f.active = true; f.raidx2 = i;
            } else if (f.israid && !f.active && !f.isbb) {
              f.raidx2 = i;
            }
          }
          for (let k = 0; k < brFVG.length; k++) {
            const f = brFVG[k];
            if (!f.israid && !f.isbb && H[i] > f.btm && C[i] < f.btm) {
              f.israid = true; f.raidloc = i; f.raidx2 = i; f.raidy = H[i];
            } else if (f.israid && !f.active && !f.isbb && Number.isFinite(f.raidy) && H[i] >= f.raidy) {
              f.active = true; f.raidx2 = i;
            } else if (f.israid && !f.active && !f.isbb) {
              f.raidx2 = i;
            }
          }
        }
        prevUpDet = upDet; prevDnDet = dnDet;
      }

      // mapping() calculation (diagonal drawing removed below in draw)
      if (P.showMapping) {
        if (!Number.isFinite(mapSt.up)) { mapSt.up = H[i]; mapSt.idx = i; }
        if (!Number.isFinite(mapSt.dn)) { mapSt.dn = L[i]; mapSt.idx = i; }
        if (H[i] > mapSt.up) {
          if (mapSt.trend === -1) {
            const id = idmIdx(false, mapSt.idx, i);
            mapSt.points.push({ index: i - id, price: L[i - id] });
            mapSt.idx = i; mapSt.point = L[i - id]; mapSt.sum = i - id;
          }
          mapSt.up = H[i]; mapSt.dn = L[i]; mapSt.project = i; mapSt.trend = 1;
        }
        if (L[i] < mapSt.dn) {
          if (mapSt.trend === 1) {
            const id = idmIdx(true, mapSt.idx, i);
            mapSt.points.push({ index: i - id, price: H[i - id] });
            mapSt.idx = i; mapSt.point = H[i - id]; mapSt.sum = i - id;
          }
          mapSt.up = H[i]; mapSt.dn = L[i]; mapSt.project = i; mapSt.trend = -1;
        }
      }
    }

    // ---- final display state (Pine barstate.islast blocks) ----
    function takeLines(arr, limit) {
      const out = [];
      for (let k = arr.length - 1; k >= 0; k--) {
        if (out.length > limit) break;
        out.push(arr[k]);
      }
      return out;
    }
    // Pine draws structure lines only when BOTH arrays are non-empty
    if (P.showSwing && swingInst.bldw.length && swingInst.brdw.length) {
      state.swingLinesB = takeLines(swingInst.bldw, P.swingLimit);
      state.swingLinesR = takeLines(swingInst.brdw, P.swingLimit);
    }
    if (P.showInternal && intInst.bldw.length && intInst.brdw.length) {
      state.intLinesB = takeLines(intInst.bldw, P.swingLimit);
      state.intLinesR = takeLines(intInst.brdw, P.swingLimit);
    }
    if (P.msbubble) {
      const pushBubbles = (lines) => {
        for (const o of lines) state.bubbles.push({ index: o.x1, price: o.y, col: PAL[o.css] || PAL.swingUp });
      };
      pushBubbles(state.swingLinesB); pushBubbles(state.swingLinesR);
      pushBubbles(state.intLinesB); pushBubbles(state.intLinesR);
    }

    function fmtVol(v) {
      const a = Math.abs(v);
      if (a >= 1e12) return (v / 1e12).toFixed(2) + "T";
      if (a >= 1e9) return (v / 1e9).toFixed(2) + "B";
      if (a >= 1e6) return (v / 1e6).toFixed(2) + "M";
      if (a >= 1e3) return (v / 1e3).toFixed(2) + "K";
      return String(Math.round(v * 1000) / 1000);
    }
    // display(ob, full, i)
    function displayOBs(inst) {
      if (!P.obshow || P.oblast <= 0) return;
      const groups = [
        { arr: inst.blob, bull: true },
        { arr: inst.brob, bull: false },
      ];
      for (const g of groups) {
        const count = Math.min(P.oblast, g.arr.length);
        if (count <= 0) continue;
        const disp = [];
        for (let k = g.arr.length - 1, c = 0; k >= 0 && c < count; k--, c++) disp.push(g.arr[k]);
        let tV = 0;
        for (const o of disp) tV += Number.isFinite(o.vol) ? o.vol : 0;
        for (let di = 0; di < disp.length; di++) {
          const ob = disp[di];
          const base = ob.bull ? PAL.obUp : PAL.obDn;
          const bb = ob.bull ? PAL.bbUp : PAL.bbDn;
          if (!Number.isFinite(ob.top) || !Number.isFinite(ob.btm) || !Number.isFinite(ob.avg)) continue;
          if (!ob.isbb) {
            state.obBoxes.push({ from: ob.loc, to: futureIdx, top: ob.top, bottom: ob.btm, col: base, fillA: base.a, borderA: 0, borderCol: base });
          } else {
            state.obBoxes.push({ from: ob.loc, to: ob.bloc, top: ob.top, bottom: ob.btm, col: base, fillA: base.a, borderA: 0, borderCol: base });
            state.obBoxes.push({ from: ob.bloc, to: futureIdx, top: ob.top, bottom: ob.btm, col: base, fillA: bb.a, borderA: base.a, borderCol: base });
          }
          if (P.obshowactivity) {
            if (ob.xlocbl > ob.loc) state.obBoxes.push({ from: ob.loc, to: ob.xlocbl, top: ob.top, bottom: ob.avg, col: PAL.actUp, fillA: PAL.actUp.a, borderA: 0, borderCol: base });
            if (ob.xlocbr > ob.loc) state.obBoxes.push({ from: ob.loc, to: ob.xlocbr, top: ob.avg, bottom: ob.btm, col: PAL.actDn, fillA: PAL.actDn.a, borderA: 0, borderCol: base });
          }
          if (P.showline) {
            state.obLines.push({ from: ob.loc, to: n - 1, price: ob.avg, col: base, style: "dashed" });
          }
          if (P.showmetric && di === disp.length - 1) {
            for (const o2 of disp) {
              if (!Number.isFinite(o2.avg)) continue;
              const pct = tV > 0 ? Math.floor((o2.vol / tV) * 100) : 0;
              state.obLabels.push({ index: Math.max(0, n - 2), price: o2.avg, text: fmtVol(o2.vol) + " (" + pct + "%)", col: ob.bull ? PAL.obUp : PAL.obDn });
            }
          }
        }
      }
    }
    displayOBs(swingInst);

    // dispFVG(fvg, bull)
    function dispFVGs() {
      if (!P.fvg_enable || P.fvg_num <= 0) return;
      const extTo = P.fvgextend ? futureIdx : n - 1;
      const groups = [
        { arr: blFVG, bull: true },
        { arr: brFVG, bull: false },
      ];
      for (const g of groups) {
        const count = Math.min(P.fvg_num, g.arr.length);
        for (let c = 0; c < count; c++) {
          const f = g.arr[g.arr.length - 1 - c];
          const main = g.bull ? PAL.fvgUp : PAL.fvgDn;
          const flip = g.bull ? PAL.fvgDn : PAL.fvgUp;
          const mid = (f.top + f.btm) / 2;
          if (!f.isbb) {
            state.fvgBoxes.push({ from: f.loc, to: extTo, top: f.top, bottom: f.btm, col: main, fillA: main.a, borderA: 0, borderCol: main });
            if (P.fvgline) state.fvgLines.push({ from: f.loc, to: extTo, price: mid, col: main, style: "solid" });
            if (P.dispraid && f.raidloc >= 0 && f.raidx2 >= 0 && Number.isFinite(f.raidy)) {
              state.fvgLines.push({ from: f.raidloc, to: f.raidx2, price: f.raidy, col: { c: "#787b86", a: 1 }, style: "solid" });
              state.fvgLabels.push({ index: Math.floor((f.raidloc + f.raidx2) / 2), price: f.raidy, text: "x", bull: g.bull });
            }
          } else {
            state.fvgBoxes.push({ from: f.loc, to: f.bloc, top: f.top, bottom: f.btm, col: main, fillA: main.a, borderA: 0, borderCol: main });
            state.fvgBoxes.push({ from: f.bloc, to: extTo, top: f.top, bottom: f.btm, col: flip, fillA: flip.a, borderA: flip.a, borderCol: flip });
            if (P.fvgline) {
              state.fvgLines.push({ from: f.loc, to: f.bloc, price: mid, col: main, style: "solid" });
              state.fvgLines.push({ from: f.bloc, to: extTo, price: mid, col: flip, style: "dashed" });
            }
          }
        }
      }
    }
    dispFVGs();

    // Buyside / Sellside (newest only, Pine barstate.islast block)
    if (P.showside) {
      const sumBoth = (swingInst.buy.length && swingInst.sell.length)
        ? newest(swingInst.buy).vol + newest(swingInst.sell).vol : null;
      if (swingInst.buy.length) {
        const s = newest(swingInst.buy);
        const sum = sumBoth !== null ? sumBoth : s.vol;
        state.sideBuy = { from: s.loc, top: s.top, btm: s.btm, col: PAL.buySide, pct: sum > 0 ? Math.floor((s.vol / sum) * 100) : 0 };
      }
      if (swingInst.sell.length) {
        const s = newest(swingInst.sell);
        const sum = sumBoth !== null ? sumBoth : s.vol;
        state.sideSell = { from: s.loc, top: s.top, btm: s.btm, col: PAL.sellSide, pct: sum > 0 ? Math.floor((s.vol / sum) * 100) : 0 };
      }
    }

    // mapping points rendered without diagonals: horizontal steps + dots
    if (P.showMapping) {
      state.mapPoints = mapSt.points;
      const dashStyle = P.mappingStyle === "⎯⎯⎯⎯" ? "solid" : "dashed";
      for (let k = 0; k + 1 < mapSt.points.length; k++) {
        state.mapSegs.push({ from: mapSt.points[k].index, to: mapSt.points[k + 1].index, price: mapSt.points[k].price, col: PAL.mapCss, style: dashStyle });
      }
      if (mapSt.sum >= 0 && Number.isFinite(mapSt.point)) {
        state.mapEnd = { index: mapSt.sum, price: mapSt.point };
      }
    }

    // Prior-period H/L (mtfphl, without bv.security lookahead_on):
    // the current exchange-timezone period high/low and extreme indexes,
    // extended 20 bars, labelled PDH/PDL etc. (full-history placeholders in Pine).
    {
      const tfDefs = [
        { on: inp.lvl_daily === true, tf: "D", col: parseColor(inp.css_d, "#0000ff", 1), style: inp.s_d || "⎯⎯⎯⎯" },
        { on: inp.lvl_weekly === true, tf: "W", col: parseColor(inp.css_w, "#0000ff", 1), style: inp.s_w || "⎯⎯⎯⎯" },
        { on: inp.lvl_monthly === true, tf: "M", col: parseColor(inp.css_m, "#0000ff", 1), style: inp.s_m || "⎯⎯⎯⎯" },
        { on: inp.lvl_quartely === true, tf: "Q", col: parseColor(inp.css_q, "#0000ff", 1), style: inp.s_q || "⎯⎯⎯⎯" },
        { on: inp.lvl_yearly === true, tf: "Y", col: parseColor(inp.css_y, "#0000ff", 1), style: inp.s_y || "⎯⎯⎯⎯" },
      ].filter((d) => d.on);
      if (tfDefs.length) {
        const partsOf = (ts) => {
          const p = bv.tzParts(ts);
          if (p) return p;
          const d = new Date(ts);
          return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, dayofmonth: d.getUTCDate(), dayofweek: d.getUTCDay() + 1 };
        };
        const keyOf = (d, ts) => {
          if (d.tf === "D") return d.tf + p0.year + "-" + p0.month + "-" + p0.dayofmonth;
          return "";
        };
        void keyOf;
        for (const d of tfDefs) {
          const keyFor = (ts) => {
            const p = partsOf(ts);
            if (d.tf === "D") return "D" + p.year + "-" + p.month + "-" + p.dayofmonth;
            if (d.tf === "M") return "M" + p.year + "-" + p.month;
            if (d.tf === "Q") return "Q" + p.year + "-" + Math.ceil(p.month / 3);
            if (d.tf === "Y") return "Y" + p.year;
            const dow = p.dayofweek; // Pine numbering Sunday=1
            const mondayOffset = (dow + 5) % 7; // Mon=0 ... Sun=6
            const base = Date.UTC(p.year, p.month - 1, p.dayofmonth) - mondayOffset * 86400000;
            return "W" + base;
          };
          const lastKey = keyFor(T[n - 1]);
          let start = n - 1;
          while (start > 0 && Number.isFinite(T[start - 1]) && keyFor(T[start - 1]) === lastKey) start--;
          let hi = -Infinity, lo = Infinity, hiIdx = start, loIdx = start;
          for (let k = start; k < n; k++) {
            if (H[k] >= hi) { hi = H[k]; hiIdx = k; }
            if (L[k] <= lo) { lo = L[k]; loIdx = k; }
          }
          const styleN = d.style === "----" ? "dashed" : d.style === "····" ? "dotted" : "solid";
          if (Number.isFinite(hi)) {
            state.mtfLines.push({ from: hiIdx, to: futureIdx, price: hi, col: d.col, style: styleN });
            state.mtfLabels.push({ index: futureIdx, price: hi, text: "P" + d.tf + "H", col: d.col });
          }
          if (Number.isFinite(lo)) {
            state.mtfLines.push({ from: loIdx, to: futureIdx, price: lo, col: d.col, style: styleN });
            state.mtfLabels.push({ index: futureIdx, price: lo, text: "P" + d.tf + "L", col: d.col });
          }
        }
      }
    }

    indicator._bbSMC = state;
    return res;
  },

  draw(args) {
    const indicator = args.indicator;
    const st = indicator ? indicator._bbSMC : null;
    if (!st || !st.n) return false;
    const ctx = args.ctx;
    if (!ctx) return false;
    const vis = bv.visible(args) || { from: 0, to: st.n - 1 };
    const from = Number.isFinite(vis.from) ? vis.from : 0;
    const to = Number.isFinite(vis.to) ? vis.to : st.n - 1;
    const inRange = (f, t2) => !(t2 < from || f > to);
    const dashFor = (style) => style === "dashed" ? [6, 4] : style === "dotted" ? [1, 3] : undefined;
    const sizeMap = { Tiny: 9, Small: 10, Normal: 11, Large: 13, Huge: 15, Auto: 11 };
    const msSize = sizeMap[st.mstext] || 9;
    const obSize = sizeMap[st.obtxt] || 11;

    ctx.save();
    ctx.setLineDash([]);

    // 1) Zones under the candles
    const drawBox = (b) => {
      if (!inRange(b.from, b.to)) return;
      bv.box(args, {
        fromIndex: b.from, toIndex: b.to, top: b.top, bottom: b.bottom,
        color: b.col.c, fillOpacity: b.fillA, borderOpacity: b.borderA, under: true,
      });
    };
    for (const b of st.sweepBoxes) drawBox(b);
    for (const b of st.obBoxes) drawBox(b);
    for (const b of st.fvgBoxes) drawBox(b);
    // 2) Horizontal structure / mid / raid / mapping / MTF lines (never diagonal)
    const drawLine = (ln, col) => {
      if (!inRange(ln.from, ln.to)) return;
      const spec = { fromIndex: ln.from, toIndex: ln.to, price: ln.price, color: col.c, width: 1, opacity: 1 };
      const d = dashFor(ln.style);
      if (d) spec.dash = d;
      bv.line(args, spec);
    };
    const drawStruct = (lines, isBullArr) => {
      for (const o of lines) {
        if (!inRange(o.x1, o.x2)) continue;
        const col = st.pal[o.css] || st.pal.swingUp;
        const spec = { fromIndex: o.x1, toIndex: o.x2, price: o.y, color: col.c, width: 1, opacity: 1 };
        const d = dashFor(o.style);
        if (d) spec.dash = d;
        bv.line(args, spec);
        const midIdx = Math.floor((o.x1 + o.x2) / 2);
        if (inRange(midIdx, midIdx) && o.txt) {
          bv.text(args, {
            index: midIdx, price: o.y, text: o.txt, color: col.c, size: msSize,
            align: "center", baseline: isBullArr ? "top" : "bottom", offsetY: isBullArr ? 2 : -2,
          });
        }
      }
    };
    drawStruct(st.swingLinesB, true);
    drawStruct(st.swingLinesR, false);
    drawStruct(st.intLinesB, true);
    drawStruct(st.intLinesR, false);
    for (const ln of st.obLines) drawLine(ln, ln.col);
    for (const ln of st.fvgLines) drawLine(ln, ln.col);
    for (const ln of st.sweepLines) drawLine(ln, ln.col);
    for (const ln of st.mapSegs) drawLine(ln, ln.col);
    for (const ln of st.mtfLines) drawLine(ln, ln.col);

    const drawSide = (side, label, isBuy) => {
      if (!side || !inRange(side.from, st.n - 1)) return;
      if (st.sidemode !== "Line") {
        bv.box(args, {
          fromIndex: side.from, toIndex: st.n - 1, top: side.top, bottom: side.btm,
          color: side.col.c, fillOpacity: side.col.a, borderOpacity: 0, under: true,
        });
      }
      bv.line(args, { fromIndex: side.from, toIndex: st.n - 1, price: side.top, color: side.col.c, width: 1, opacity: 1 });
      bv.line(args, { fromIndex: st.n - 1, toIndex: st.n - 1 + 10, price: side.top, color: side.col.c, width: 1, opacity: 1, dash: [1, 3] });
      bv.text(args, {
        index: st.n - 1, price: side.top, text: label + " - " + side.pct + "%", color: side.col.c,
        size: msSize, align: "left", baseline: isBuy ? "bottom" : "top", offsetY: isBuy ? -2 : 2,
      });
    };
    drawSide(st.sideBuy, "Buyside", true);
    drawSide(st.sideSell, "Sellside", false);

    for (const lb of st.obLabels) {
      if (!inRange(lb.index, lb.index)) continue;
      bv.text(args, { index: lb.index, price: lb.price, text: lb.text, color: lb.col.c, size: obSize, align: "left", baseline: "middle" });
    }
    for (const lb of st.fvgLabels) {
      if (!inRange(lb.index, lb.index)) continue;
      bv.text(args, { index: lb.index, price: lb.price, text: lb.text, color: "#787b86", size: 10, align: "center", baseline: lb.bull ? "bottom" : "top", offsetY: lb.bull ? -2 : 2 });
    }
    for (const lb of st.mtfLabels) {
      if (!inRange(lb.index, lb.index)) continue;
      bv.text(args, { index: lb.index, price: lb.price, text: lb.text, color: lb.col.c, size: 10, align: "left", baseline: "middle" });
    }

    for (const b of st.bubbles) {
      if (!inRange(b.index, b.index)) continue;
      const x = bv.xOfIndex(args, b.index), y = bv.yOfPrice(args, b.price);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = bv.withAlpha(b.col.c, 0.2);
      ctx.fill();
    }
    for (const p of st.mapPoints) {
      if (!inRange(p.index, p.index)) continue;
      const x = bv.xOfIndex(args, p.index), y = bv.yOfPrice(args, p.price);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = st.pal.mapCss.c;
      ctx.fill();
    }
    if (st.mapEnd && inRange(st.mapEnd.index, st.mapEnd.index)) {
      const x = bv.xOfIndex(args, st.mapEnd.index), y = bv.yOfPrice(args, st.mapEnd.price);
      if (Number.isFinite(x) && Number.isFinite(y)) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = st.pal.mapCss.c;
        ctx.fill();
      }
    }

    ctx.restore();
    return false;
  },
};
