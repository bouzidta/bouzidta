// Local tests for the BigBeluga SMC port. Uses a mock `bv` only for the draw
// pass; calc() itself is pure math over dataList and needs no platform APIs
// except bv.tzParts (mocked with UTC parts) and bv.visible/xOfIndex/yOfPrice.
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const scriptCode = fs.readFileSync(path.join(root, "script.js"), "utf8");
const inputs = JSON.parse(fs.readFileSync(path.join(root, "inputs.json"), "utf8"));

let failures = 0;
function check(name, cond, extra) {
  if (cond) {
    console.log("PASS  " + name + (extra ? "  [" + extra + "]" : ""));
  } else {
    failures++;
    console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : ""));
  }
}
function section(t) { console.log("\n== " + t + " =="); }

// ---------- mock bv ----------
function makeBv(record) {
  return {
    visible: () => ({ from: 0, to: 1e9 }),
    xOfIndex: (a, i) => i * 10,
    yOfPrice: (a, p) => 500 - p,
    withAlpha: (c, a) => "rgba(" + c + "," + a + ")",
    tzParts: (ts) => {
      const d = new Date(ts);
      return {
        year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, dayofmonth: d.getUTCDate(),
        hour: d.getUTCHours(), minute: d.getUTCMinutes(), second: d.getUTCSeconds(),
        dayofweek: d.getUTCDay() + 1, minuteOfDay: d.getUTCHours() * 60 + d.getUTCMinutes(),
      };
    },
    box: (args, spec) => { record.boxes.push(spec); return spec; },
    line: (args, spec) => { record.lines.push(spec); return spec; },
    label: (args, spec) => { record.labels.push(spec); return spec; },
    text: (args, spec) => { record.labels.push(spec); return spec; },
  };
}
function makeCtx() {
  return {
    save() {}, restore() {}, setLineDash() {}, beginPath() {}, arc() {}, fill() {}, stroke() {},
    moveTo() {}, lineTo() {}, fillRect() {}, fillText() {},
    set fillStyle(v) {}, set strokeStyle(v) {}, set lineWidth(v) {}, set font(v) {}, set textAlign(v) {},
    set globalCompositeOperation(v) {},
  };
}

const factory = new Function("bv", scriptCode);
function run(data, inputOverrides) {
  const record = { boxes: [], lines: [], labels: [] };
  const bv = makeBv(record);
  const ind = factory(bv);
  const defs = {};
  for (const d of inputs) defs[d.id] = d.defval;
  const indicator = { extendData: { inputs: Object.assign({}, defs, inputOverrides || {}) } };
  const t0 = Date.now();
  const res = ind.calc(data, indicator);
  const ms = Date.now() - t0;
  return { ind, indicator, res, record, ms, state: indicator._bbSMC };
}

// ---------- synthetic data ----------
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Regime-switching random walk: alternating drifts create BOS/CHoCH + OBs.
function regimeSeries(nBars, seed) {
  const rnd = mulberry(seed);
  const bars = [];
  let price = 100;
  let drift = 0;
  let t = Date.UTC(2024, 0, 1);
  for (let i = 0; i < nBars; i++) {
    if (i % 90 === 0) drift = (rnd() - 0.5) * 0.55;
    const open = price;
    const move = drift + (rnd() - 0.5) * 1.1;
    const close = open + move;
    const hi = Math.max(open, close) + rnd() * 0.5;
    const lo = Math.min(open, close) - rnd() * 0.5;
    bars.push({
      timestamp: t, open, high: hi, low: lo, close,
      volume: 800 + rnd() * 2200,
    });
    price = close;
    t += 3600000;
  }
  return bars;
}
function flatSeries(nBars, price0) {
  const bars = [];
  for (let i = 0; i < nBars; i++) {
    bars.push({
      timestamp: Date.UTC(2024, 0, 1) + i * 3600000,
      open: price0, high: price0 + 0.4, low: price0 - 0.4, close: price0,
      volume: 1000,
    });
  }
  return bars;
}

section("Static checks");
// 1. Inputs JSON valid (parsed above) + required defaults from the task spec
{
  const byId = {};
  for (const d of inputs) byId[d.id] = d;
  const expected = {
    windowsis: true, mswindow: 5000, showSwing: true, swingLimit: 100, candlecss: false,
    msmode: "Adjusted Points", mslen: 5, buildsweep: true, msbubble: true,
    obshow: true, oblast: 5, obshowactivity: true, obshowbb: false, obmode: "Length",
    len: 5, obmiti: "Close", showmetric: true, showline: true, overlap: true, wichlap: "Recent",
    fvg_enable: false, what_fvg: "FVG", fvg_num: 5, fvg_src: "Close", fvgthresh: 0,
    fvgoverlap: true, fvgline: true, fvgextend: false, dispraid: false,
    showMapping: false,
  };
  let ok = true;
  for (const k of Object.keys(expected)) {
    if (!byId[k] || byId[k].defval !== expected[k]) { ok = false; console.log("  default mismatch: " + k + " = " + (byId[k] && byId[k].defval)); }
  }
  check("input defaults match task spec", ok);
  const ids = new Set(inputs.map((d) => d.id));
  check("no duplicate input ids", ids.size === inputs.length);
  check("no reserved showPriceLabel input", !byId.showPriceLabel);
  check("input count <= 200", inputs.length <= 200);
}
// 2. No diagonal drawing primitives in the script
{
  check("script has no polyline/zigzag drawing", !/polyline|zigzag/i.test(scriptCode));
  check("script draws lines only via horizontal price spec (no fromPrice/toPrice)", !/fromPrice|toPrice/.test(scriptCode));
  check("script uses no diagonal line (no sloped trendline tokens)", !/trendline/i.test(scriptCode));
  const banned = ["fetch(", "XMLHttpRequest", "eval(", "Function(", ".constructor", "import(", "localStorage", "setTimeout", "setInterval", "console.log", "document.", "window."];
  const hit = banned.filter((b) => scriptCode.includes(b));
  check("script contains no blocked/platform APIs", hit.length === 0, hit.join(","));
  check("script never writes indicator.extendData", !/extendData\s*=[^=]/.test(scriptCode));
}

section("Edge cases");
{
  const r0 = run([]);
  check("empty data -> empty result", Array.isArray(r0.res) && r0.res.length === 0);
  const r1 = run(flatSeries(1, 100));
  check("single bar -> length 1", r1.res.length === 1);
  const rFlat = run(flatSeries(300, 100));
  check("repeated prices (flat) -> length preserved, no NaN boxes", rFlat.res.length === 300 && rFlat.state.obBoxes.every((b) => Number.isFinite(b.top) && Number.isFinite(b.bottom)));
  const zeroVol = flatSeries(300, 100).map((b) => Object.assign({}, b, { volume: 0 }));
  const rz = run(zeroVol);
  check("zero volume -> no crash, labels guarded", rz.res.length === 300);
  const gapTs = regimeSeries(400, 7);
  for (let i = 100; i < 105; i++) gapTs[i].timestamp += 86400000 * 3; // weekend-like jump
  const rg = run(gapTs);
  check("timestamp gaps -> length preserved", rg.res.length === 400);
  const missing = regimeSeries(260, 3).map((b, i) => i === 50 ? { timestamp: b.timestamp, close: b.close } : b);
  const rm = run(missing);
  check("missing fields -> no crash", rm.res.length === 260);
}

section("Market structure on regime series");
const data = regimeSeries(1600, 42);
const base = run(data);
const st = base.state;
check("calc returns exactly one row per bar", base.res.length === data.length);
const allLines = [].concat(st.swingLinesB, st.swingLinesR, st.intLinesB, st.intLinesR);
const bosLines = allLines.filter((o) => o.txt === "BOS");
const chochLines = allLines.filter((o) => o.txt === "CHoCH");
check("bullish+ bearish structure lines exist", st.swingLinesB.length > 0 && st.swingLinesR.length > 0, "B=" + st.swingLinesB.length + " R=" + st.swingLinesR.length);
check("BOS lines found", bosLines.length > 0, "BOS=" + bosLines.length);
check("CHoCH lines found", chochLines.length > 0, "CHoCH=" + chochLines.length);
check("structure line count respects swingLimit+1 per side", st.swingLinesB.length <= 101 && st.swingLinesR.length <= 101);
check("all structure lines horizontal (single price)", allLines.every((o) => Number.isFinite(o.y) && o.x1 <= o.x2 + 0));
check("sweep 'x' markers present when buildsweep on", allLines.some((o) => o.txt === "x") || bosLines.length > 0);
check("bubbles collected", st.bubbles.length > 0, "n=" + st.bubbles.length);

section("Extreme Points mode");
{
  const r = run(data, { msmode: "Extreme Points" });
  check("Extreme Points runs and returns lines", r.res.length === data.length && r.state.swingLinesB.length + r.state.swingLinesR.length > 0);
}

section("Internal structure");
{
  const rOff = run(data, { showInternal: false });
  const rOn = run(data, { showInternal: true });
  check("internal off -> no internal lines; on -> internal lines", rOff.state.intLinesB.length === 0 && rOn.state.intLinesB.length + rOn.state.intLinesR.length > 0,
    "onB=" + rOn.state.intLinesB.length + " onR=" + rOn.state.intLinesR.length);
}

section("Candle coloring");
{
  const rOff = run(data, { candlecss: false });
  const rOn = run(data, { candlecss: true });
  check("candlecss off -> no barColor", rOff.res.every((r) => !r.barColor));
  check("candlecss on -> barColor rows present", rOn.res.some((r) => r.barColor));
}

section("Volumetric order blocks");
{
  check("OB boxes exist", st.obBoxes.length > 0, "boxes=" + st.obBoxes.length);
  check("OB midlines exist (showline)", st.obLines.length > 0, "lines=" + st.obLines.length);
  check("OB metric labels exist (showmetric)", st.obLabels.length > 0, "labels=" + st.obLabels.length);
  check("OB boxes have valid ranges", st.obBoxes.every((b) => b.from <= b.to && Number.isFinite(b.top) && Number.isFinite(b.bottom)));
  check("activity boxes present (regular spacing)", st.obBoxes.some((b) => b.col && Math.abs(b.fillA - 0.5) < 0.01));
  const rNoAct = run(data, { obshowactivity: false });
  const actCountOn = st.obBoxes.filter((b) => Math.abs(b.fillA - 0.5) < 0.01).length;
  const actCountOff = rNoAct.state.obBoxes.filter((b) => Math.abs(b.fillA - 0.5) < 0.01).length;
  check("obshowactivity=false removes activity boxes", actCountOff === 0 && actCountOn > 0, actCountOn + "->" + actCountOff);
  const rHidden = run(data, { obshow: false });
  check("obshow=false hides OBs", rHidden.state.obBoxes.length === 0);
  const rNone = run(data, { oblast: 0 });
  check("oblast=0 hides OBs", rNone.state.obBoxes.length === 0);
  // overlap: displayed base boxes (fillA ~0.1) must not overlap each other same-side beyond breaker segments
  const bases = st.obBoxes.filter((b) => Math.abs(b.fillA - 0.1) < 0.01 && b.borderA === 0);
  let overlapFound = false;
  for (let i = 0; i < bases.length; i++) {
    for (let j = i + 1; j < bases.length; j++) {
      const a = bases[i], b = bases[j];
      const priceOverlap = Math.min(a.top, b.top) > Math.max(a.bottom, b.bottom) + 1e-12;
      const sameSide = a.col.c === b.col.c;
      if (priceOverlap && sameSide) overlapFound = true;
    }
  }
  check("overlap=true removes same-side overlapping OBs", !overlapFound, "bases=" + bases.length);
}

section("OB mitigation + breakers");
{
  // Find a series segment: use regime data but force obshowbb on/off and compare breaker presence
  const rBreak = run(data, { obshowbb: true });
  const rHide = run(data, { obshowbb: false });
  // breaker segment boxes in our shapes: borderA>0 with fillA==0 (bb color transp 100)
  const breakerSegs = rBreak.state.obBoxes.filter((b) => b.borderA > 0).length;
  check("obshowbb=true keeps mitigated OBs as breakers (bordered segments)", breakerSegs > 0, "segs=" + breakerSegs);
  check("obshowbb=false drops mitigated OBs (no bordered segments)", rHide.state.obBoxes.every((b) => b.borderA === 0));
  check("Length vs Full construction both run", run(data, { obmode: "Full" }).res.length === data.length);
  for (const m of ["Wick", "Avg"]) {
    check("mitigation mode " + m + " runs", run(data, { obmiti: m }).res.length === data.length);
  }
}

section("FVG engine");
{
  // Explicit 3-bar gap: bar2 low jumps above bar0 high (bullish), then price returns through it.
  const bars = flatSeries(320, 100);
  // bullish gap at index 210: low[210] > high[208]
  bars[208] = Object.assign({}, bars[208], { high: 100.4, low: 99.6, close: 100 });
  bars[209] = Object.assign({}, bars[209], { open: 101, high: 103, low: 100.8, close: 102.5 });
  bars[210] = Object.assign({}, bars[210], { open: 102.5, high: 104, low: 102, close: 103.5 });
  const rF = run(bars, { fvg_enable: true });
  check("bullish FVG created from 3-bar gap", rF.state.fvgBoxes.some((b) => b.bottom < 101 && b.top > 101), "boxes=" + rF.state.fvgBoxes.length);
  // bearish gap at 260
  bars[258] = Object.assign({}, bars[258], { open: 100, high: 100.4, low: 99.6, close: 100 });
  bars[259] = Object.assign({}, bars[259], { open: 99.2, high: 99.4, low: 97, close: 97.5 });
  bars[260] = Object.assign({}, bars[260], { open: 97.5, high: 98, low: 96, close: 96.5 });
  const rF2 = run(bars, { fvg_enable: true });
  check("FVG boxes after both gaps", rF2.state.fvgBoxes.length > 0, "boxes=" + rF2.state.fvgBoxes.length);
  // mitigation: after gap, drive price back below bullish FVG bottom (<=100.4) via Close
  const bars2 = bars.slice();
  for (let i = 270; i < 320; i++) {
    bars2[i] = Object.assign({}, bars2[i], { open: 99, high: 99.6, low: 98.4, close: 99 });
  }
  const rMit = run(bars2, { fvg_enable: true, what_fvg: "FVG" });
  const rMitB = run(bars2, { fvg_enable: true, what_fvg: "Breakers" });
  check("FVG mitigation (mode FVG) removes filled bullish gap", !rMit.state.fvgBoxes.some((b) => b.col.c === "#089981" && Math.abs(b.bottom - 100.4) < 1e-9 && b.from === 208));
  check("FVG mitigation (mode Breakers) keeps flipped segment", rMitB.state.fvgBoxes.some((b) => Math.abs(b.bottom - 100.4) < 1e-9 && b.from > 208 && b.col.c === "#f23645"));
  const rThresh = run(bars, { fvg_enable: true, fvgthresh: 2 });
  check("high threshold suppresses small FVGs", rThresh.state.fvgBoxes.length === 0);
  const rRaid = run(bars2, { fvg_enable: true, dispraid: true, what_fvg: "Breakers" });
  check("raid lines/labels run without crash", rRaid.res.length === bars2.length);
  const rOffF = run(bars, { fvg_enable: false });
  check("fvg_enable=false -> no FVG boxes", rOffF.state.fvgBoxes.length === 0);
}

section("Liquidity sides / sweep area / mapping / MTF");
{
  const rSide = run(data, { showside: true });
  check("showside runs (side state or none is valid)", rSide.res.length === data.length);
  const rZone = run(data, { showzone: true, zonethresh: 10 });
  check("showzone runs", rZone.res.length === data.length);
  const rMap = run(data, { showMapping: true });
  check("mapping points computed (no diagonal drawing)", rMap.state.mapPoints.length > 0, "pts=" + rMap.state.mapPoints.length);
  check("mapping segments are horizontal steps", rMap.state.mapSegs.every((s) => Number.isFinite(s.price)));
  const rMtf = run(data, { lvl_daily: true, lvl_weekly: true });
  check("MTF daily/weekly levels computed", rMtf.state.mtfLines.length === 4, "lines=" + rMtf.state.mtfLines.length);
}

section("Draw pass (mock bv)");
{
  const record2 = { boxes: [], lines: [], labels: [] };
  const bv2 = makeBv(record2);
  const ind2 = factory(bv2);
  const defs = {};
  for (const d of inputs) defs[d.id] = d.defval;
  const indicator2 = { extendData: { inputs: Object.assign({}, defs, { fvg_enable: true, showMapping: true, showside: true, showzone: true, lvl_daily: true }) } };
  const barsF = regimeSeries(900, 11);
  ind2.calc(barsF, indicator2);
  let threw = false;
  try {
    ind2.draw({ ctx: makeCtx(), indicator: indicator2, chart: {}, bounding: { width: 800, height: 400 } });
  } catch (e) { threw = true; console.log("draw error: " + (e && e.stack)); }
  check("draw() does not throw", !threw);
  check("draw() paints boxes/lines/labels", record2.boxes.length > 0 && record2.lines.length > 0 && record2.labels.length > 0,
    "b=" + record2.boxes.length + " l=" + record2.lines.length + " t=" + record2.labels.length);
  const allowedBoxKeys = new Set(["fromIndex", "toIndex", "top", "bottom", "color", "fillOpacity", "borderOpacity", "under"]);
  const allowedLineKeys = new Set(["fromIndex", "toIndex", "price", "color", "width", "opacity", "dash"]);
  const allowedTextKeys = new Set(["index", "price", "text", "color", "size", "align", "baseline", "offsetX", "offsetY"]);
  check("bv.box specs use only verified keys", record2.boxes.every((s) => Object.keys(s).every((k) => allowedBoxKeys.has(k))));
  check("bv.line specs use only verified keys (no fromPrice/toPrice => horizontal)", record2.lines.every((s) => Object.keys(s).every((k) => allowedLineKeys.has(k)) && Number.isFinite(s.price)));
  check("bv.text specs use only verified keys", record2.labels.every((s) => Object.keys(s).every((k) => allowedTextKeys.has(k))));
}


section("Targeted directional events");
{
  const bosBull = st.swingLinesB.some((o) => o.txt === "BOS");
  const bosBear = st.swingLinesR.some((o) => o.txt === "BOS");
  const chBull = st.swingLinesB.some((o) => o.txt === "CHoCH");
  const chBear = st.swingLinesR.some((o) => o.txt === "CHoCH");
  check("bullish BOS present (bullish line set)", bosBull);
  check("bearish BOS present (bearish line set)", bosBear);
  check("bullish CHoCH present", chBull);
  check("bearish CHoCH present", chBear);
  check("sweep x markers are dotted style", allLines.some((o) => o.txt === "x" && o.style === "dotted"));
  const rNoSwing = run(data, { showSwing: false });
  check("showSwing=false hides swing lines but OBs remain", rNoSwing.state.swingLinesB.length === 0 && rNoSwing.state.swingLinesR.length === 0 && rNoSwing.state.obBoxes.length > 0);
  const rWin = run(data, { mswindow: 300 });
  const winLines = [].concat(rWin.state.swingLinesB, rWin.state.swingLinesR);
  check("windowsis/mswindow limits structure to recent window", winLines.length === 0 || Math.min.apply(null, winLines.map((o) => o.x1)) >= 1200,
    winLines.length ? "minX1=" + Math.min.apply(null, winLines.map((o) => o.x1)) : "none");
  const rAgain = run(data);
  check("deterministic: identical state on re-run", JSON.stringify(rAgain.state) === JSON.stringify(st));
}

section("FVG overlap + raid (targeted)");
{
  const bars = flatSeries(340, 100);
  // bullish gap A at 210 (zone 100.4..102, loc 208); keep price above 100.4 afterwards
  bars[208] = Object.assign({}, bars[208], { high: 100.4, low: 99.6, close: 100 });
  bars[209] = Object.assign({}, bars[209], { open: 101, high: 103, low: 100.8, close: 102.5 });
  bars[210] = Object.assign({}, bars[210], { open: 102.5, high: 104, low: 102, close: 103.5 });
  for (let i = 211; i <= 213; i++) bars[i] = Object.assign({}, bars[i], { open: 103, high: 103.6, low: 102.4, close: 103 });
  // bullish gap B at 214 (zone ~100.4..102.6) overlapping A
  bars[214] = Object.assign({}, bars[214], { open: 103, high: 104.5, low: 102.6, close: 104 });
  for (let i = 215; i < 340; i++) bars[i] = Object.assign({}, bars[i], { open: 103, high: 103.6, low: 102.4, close: 103 });
  const rOv = run(bars, { fvg_enable: true, fvgoverlap: true });
  const rOvOff = run(bars, { fvg_enable: true, fvgoverlap: false });
  const bullBoxes = (r) => r.state.fvgBoxes.filter((b) => b.col.c === "#089981" && b.borderA === 0);
  check("overlapping bullish FVGs: overlap filter keeps fewer zones", bullBoxes(rOv).length < bullBoxes(rOvOff).length,
    "on=" + bullBoxes(rOv).length + " off=" + bullBoxes(rOvOff).length);
  // raid: wick below FVG top, close back above it (but not through bottom)
  const rb = flatSeries(340, 100);
  rb[208] = Object.assign({}, rb[208], { high: 100.4, low: 99.6, close: 100 });
  rb[209] = Object.assign({}, rb[209], { open: 101, high: 103, low: 100.8, close: 102.5 });
  rb[210] = Object.assign({}, rb[210], { open: 102.5, high: 104, low: 102, close: 103.5 });
  for (let i = 211; i < 340; i++) rb[i] = Object.assign({}, rb[i], { open: 103, high: 103.6, low: 102.4, close: 103 });
  rb[220] = Object.assign({}, rb[220], { open: 103, high: 103.4, low: 101, close: 102.8 }); // low < top(102), close > top, min(open,close)=102.8 > btm(100.4)
  const rRaid2 = run(rb, { fvg_enable: true, dispraid: true });
  check("raid 'x' label created on wick-raid", rRaid2.state.fvgLabels.some((l) => l.text === "x"), "labels=" + rRaid2.state.fvgLabels.length);
}

section("Performance");
{
  const big = regimeSeries(20000, 99);
  const rb = run(big);
  check("20k bars complete (length preserved)", rb.res.length === 20000, rb.ms + "ms");
  check("20k bars calc < 20s locally", rb.ms < 20000, rb.ms + "ms");
}

console.log("\n" + (failures === 0 ? "ALL TESTS PASSED" : failures + " TEST(S) FAILED"));
process.exit(failures === 0 ? 0 : 1);
