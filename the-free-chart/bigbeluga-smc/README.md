# BigBeluga Smart Money Concepts → The Free Chart

Faithful JavaScript port of the original BigBeluga SMC Pine Script v5
(`structure.find()`, `structure()`, `IDMIDX`, `fnOB()`, `mitigated()`,
`overlap()`, `display()`/`umt()`, `dFVG()`, `dispFVG()`, `overlapFVG()`),
with **no diagonal drawing** (mapping connector/polyline removed; mapping
points render as horizontal steps + dots).

## Deliverables (paste-ready)

- `inputs.json` — paste into the **Inputs** tab (valid JSON array, 73 inputs).
- `script.js` — paste into the **Script** tab (factory `return { figures, calc, draw }`).
- Editor settings: **Overlay ON**; Precision per symbol (as desired, e.g. 2–5).

No CISD, no NATS, no external indicator code.

## Source recovery note

The attached backup file was not present in the workspace (its link was
malformed), so the original Pine was recovered from two public Scribd copies
of BigBeluga's own script text: the complete
`BigBeluga - Smart Money Concepts [1.0.0]` backup and the fuller
`Price Action Smart Money Concepts [BigBeluga]` variant. The port merges
both: the `[1.0.0]` logic is complete end-to-end (structure, volumetric OB,
FVG), and the fuller variant's live-only features (internal structure,
buyside/sellside, sweep area, prior-period H/L) were added where their code
was fully recoverable. Scribd text extraction loses indentation in a few
places; every such judgment call is listed under "Known differences".

## Compatibility table

| Pine | JS / Platform | Notes |
|---|---|---|
| `input.*` | JSON Inputs schema, read via `indicator.extendData.inputs` | IDs/defaults preserved 1:1 (see audit test). Colors carry Pine `color.new` alpha as `#RRGGBBAA`. |
| `bar_index`, `time[idx]` offsets | array indexes `i - offset` | Pine offset semantics preserved in `findIdx`/`idmIdx`. |
| `ta.atr(200)` (RMA, na warmup) | local Pine-seeded RMA of TR | `bv.ma` seeds differently, so ATR is hand-rolled to match Pine warmup/seed. Global OB ATR = `atr200 * len/5` (`ta.atr(200)/(5/len)`); the unscaled `atr200` is used inside `structure()` after the local declaration, exactly as in Pine. |
| `ta.pivothigh/low(high, mslen, mslen)` | local pivot scan | Ties allowed (strict-greater test), per platform reference recipe. |
| `structure()` state machine (start 0→1→2, trend ±1, bos/choch/main/temp/loc/xloc/txt, Adjusted vs Extreme, sweeps "x") | `stepStructure()` | Ported branch-for-branch, including the asymmetric Adjusted-Points placement between trend cases and the drawms object mutations (x1/x2/y/txt/style). |
| `fnOB()` + `umt()` + `display()` | `fnOB`/`umt`/`displayOBs` | OB top/bottom/avg from scaled ATR ("Length") or full body ("Full"); vol/dir/move/blPOS/brPOS/xlocbl/xlocbr identical; metric = `vol (floor %)` over displayed set. |
| `mitigated()` (Close/Wick/Avg + breaker-opposite removal) | `mitigated()` | Runs on all bars except the forming last bar (Pine `barstate.isconfirmed`). |
| `overlap()` / `overlapFVG()` (Recent/Old) | newest-first index translation | Literal 4-condition test; Pine `unshift` arrays mapped to push+reverse indexing. |
| `dFVG()` detection (creation delayed 1 bar, `time[3]` loc, `atr[1]*fvgthresh`) | FVG engine in `calc` | Kernel identical; `timeframe.change()` treated as true (chart-TF bars start a new period each bar). |
| `dispFVG()` boxes/midlines/breaker flip/extend/raid | final-state shapes | Raid window logic ported (see differences). |
| `barcolor()` | `barColor` row field | Darkened ×0.7 unless last event txt is "bos", as in Pine (`darkcss`). |
| `line.new/box.new/label.new` | `bv.line` (horizontal `price` only), `bv.box`, `bv.text`, canvas circles | Only documented spec keys used; draw culls with `bv.visible`. |
| `request.security` prior D/W/M/Q/Y H/L (`mtfphl`) | current exchange-tz period aggregation via `bv.tzParts` | Approximation, defaults off (see differences). |
| `alert()` / ANY ALERT inputs | **stripped** (platform contract) | No alert calls exist in this runtime. Internal `entered` flags retained for state parity; they have no visual output in the original either. |
| mapping `polyline.new` + diagonal projection line | **removed (diagonal)** | Calculation kept; points drawn as dots + horizontal step segments. |

## Engineering log

| Component | Analysis | Implementation | Tests | Status |
|---|---|---|---|---|
| Market structure (swing) | `structure()` start/trend machine, `find()` bounds, Adjusted pivot logic | `stepStructure`, `findIdx`, `pivotAt` | BOS/CHoCH both directions, sweeps "x", window limit, determinism | Done |
| Internal structure | second `structure()` instance, `inZone` gate | `intInst` branch, dashed lines | on/off lines test | Done |
| Liquidity sweeps / IDM | sweep branches set `dnsweep/upsweep`, `xloc`; `IDMIDX` used by mapping | included in `stepStructure`; `idmIdx` | dotted "x" markers present | Done |
| SFP | `SFPData`/`SFPcords` + types exist but no caller in recovered backup; dev* inputs in fuller variant have no recovered logic | omitted (would require inventing logic) | documented | **Not ported — see differences** |
| Order blocks | `fnOB` scaled-ATR cords, `umt` activity cycle | `fnOB`, `umt`, `displayOBs` | boxes/midlines/metrics/activity, Length/Full, Close/Wick/Avg | Done |
| OB mitigation + breakers | `mitigated()` both branches | `mitigated` | mode FVG removal vs breaker segments | Done |
| Overlap (OB) | Recent/Old index semantics | `overlapOB` | same-side overlap check | Done |
| FVG | `dFVG` delayed creation, threshold via `atr[1]`, `ghl()` tuple | FVG engine | 3-bar gap creation, threshold suppression | Done |
| FVG mitigation/breakers/extend | `fvg_src` Close/Wick/Avg, opposite-cross removal only in Breakers mode | mitigation loops, `dispFVGs` | mitigation modes targeted | Done |
| FVG raids | raid trigger + extension branches (indentation lost in recovery) | raid state machine | wick-raid "x" label test | Done (interpretation noted) |
| Mapping | `mapping()` + `IDMIDX` flips | calc kept, diagonal drawing removed | points + horizontal segments | Done (no diagonals) |
| Buyside/Sellside + Sweep Area | `showside` creation/removal, `lc` timer sweep area | included | runs under defaults-off toggles | Done |
| Prior H/L MTF | `request.security` lookahead_on + `ta.valuewhen` | period aggregation approx. | 4 lines D/W | Approx. (defaults off) |
| Candle coloring | `ms.txt`/trend + `darkcss(0.3)` | `barColor` rows | on/off test | Done |
| Drawing engine | `bv.box/line/text`, `bv.visible`, `bv.xOfIndex/yOfPrice/withAlpha`, canvas circles | `draw()` | mock-bv spec-key validation | Done (mock-verified) |
| Inputs | every live input from both recovered copies | 73-input JSON | defaults assertion vs task spec | Done |

## Known differences / limitations (explicit)

1. **Live platform validation was NOT performed.** This sandbox has no
   The Free Chart account/browser access. The script was verified against
   the official docs/reference (factory shape, `calc` length invariant,
   `indicator.extendData.inputs`, `bv.box/line/text` spec keys,
   `bv.visible`, `barColor`) and by local tests with a mock `bv`. Mock
   compatibility is not claimed as live-platform proof — paste into the
   editor and check the Log tab on first run.
2. **Alerts stripped.** Pine `alert()` and the ANY ALERT input group cannot
   run on The Free Chart (platform contract). No signal figures are emitted.
3. **SFP deviation module omitted.** In the recovered `[1.0.0]` backup,
   `SFPData()`/`SFPcords()` and the SFP types are defined but never called;
   in the fuller variant the `dev*` inputs exist but the SFP execution code
   is not present in the recovered pages. Porting it would require inventing
   logic, so it is documented here instead of fabricated.
4. **Dead inputs in the original omitted:** `showpdzone`/`zonelen`/`fibcss`
   and `showhl` (their functions are commented out in the Pine source).
   `posLIQ()` liquidity prints are alert-only (no drawing) in the source, so
   they have no visual counterpart and are omitted.
5. **Mapping:** diagonal connector/projection drawing removed per
   requirements; calculation retained, rendered as dots + horizontal steps.
6. **MTF prior H/L** is approximated by aggregating chart bars of the current
   exchange-timezone period instead of `request.security(..., lookahead_on)`
   developing HTF values. All five toggles default to `false`.
7. **Forming-bar mitigation:** `mitigated()` is skipped on the last (forming)
   bar, matching Pine `barstate.isconfirmed`. On a fully-closed history this
   can delay a final-bar mitigation/breaker conversion by one bar vs
   TradingView.
8. **`internalDate`** is a text `YYYY-MM-DD` input (UTC) because the platform
   `time` input is a clock, not a timestamp. Empty = epoch 0 (Pine default).
9. **Raid branch nesting** and the buyside/sellside `sidemode` drawing scope
   had to be interpreted where Scribd extraction flattening lost indentation
   (documented in code). Raid extension follows the only reachable reading.
10. **Internal-instance OBs / side zones** are computed but only swing-instance
    OB boxes and side zones are rendered (Pine's shared-bin last-bar drawing
    would double-draw; internal *lines/labels* are rendered).
11. **`bv.box` has a single color** for fill+border; breaker segments reuse
    the OB hue with the Pine breaker alpha for fill and OB alpha for border
    (hues are identical by default).
12. Pivot ties: equal highs/lows inside the window can both register (same
    strict-greater rule as the platform reference recipe).

## Tests

```bash
node the-free-chart/bigbeluga-smc/tests/run-tests.js
```

Covers: input defaults, no-diagonal static checks, empty/insufficient/
repeated-price/zero-volume/gap-timestamp/missing-field data, bullish and
bearish BOS + CHoCH, sweeps, swing/internal structure, window limiting,
candle coloring, OB creation/activity/metrics/mitigation/breakers/overlap,
Length/Full and Close/Wick/Avg modes, bullish/bearish FVG creation,
mitigation (FVG and Breakers modes), threshold, overlap, raids, mapping,
buyside/sweep-area runnability, MTF levels, mock-`bv` draw spec validation,
determinism, `calc` length invariant, and a 20k-bar performance run
(~50–90 ms locally). `tests/preview.svg` is a one-off rendering of calc
state on synthetic data from the same harness (not part of the deliverable).
