# Research Dataset — Structure & Integrity Rules

The knowledge base lives in pure ES modules under `js/data/`. It ships **inside the
application** (no network fetch), is validated by `validateDataset()`, and is what the
Settings → *Data integrity* panel reports on.

## Current collection (v1.0)

| Metric | Count |
|---|---|
| Domains | 12 |
| Research dossiers (topics) | 12 |
| Knowledge-graph connections | 33 |
| Timeline events | 53 |
| Tiered references | 78 |
| Original-text entries | 41 |
| Classified claims | 65 |
| Open questions | 36 |

### Topics

| # | Domain | Topic id | Title (AR) |
|---|---|---|---|
| 1 | Ancient Egypt & Ma'at | `maat-cosmic-order` | ماعت: الحقيقة والنظام الكوني في مصر القديمة |
| 2 | Mesopotamia | `gilgamesh-flood-tradition` | ملحمة غلغيش وتقليد الطوفان في بلاد الرافدين |
| 3 | Hermeticism | `hermetic-thoth-corpus` | الهرمسية: تحوّل ثوثر إلى هرمس تريسميجستوس |
| 4 | Hindu philosophy | `upanishads-brahman-atman` | الأبانيشاد: براهمان والآدمان ومَهَمَّة التأريخ |
| 5 | Buddhism/Taoism | `dharmic-mind-anatta-wuwei` | اللاذات وو وي: الذهن في البوذية والطاوية |
| 6 | Kabbalah | `kabbalah-zohar-sefirot` | الكابالا والزهرة: السفيروت ومسألة التأريخ |
| 7 | Gnosticism | `gnosticism-nag-hammadi-library` | الغنوصية ومكتبة ناج حمادي |
| 8 | Greek philosophy | `platonic-forms-plotinus` | المثل الأفلاطونية وتطوّرها النيوبلاطوني |
| 9 | Consciousness | `consciousness-neural-correlates` | الوعي: الأوجه العصبية والنظريات الكبرى |
| 10 | Epigenetics | `epigenetics-inheritance-debate` | الوراثة فوق الجينية: ما الذي أثبته فعلًا؟ |
| 11 | Cosmology | `cosmology-cmb-evidence` | الانفجار العظيم وإشعاع الخلفية الكونية |
| 12 | Comparative mythology | `monomyth-critical-examination` | نظرية «البطل بألف وجه»: فحص نقدي للدليل |

## Evidence classification (every claim carries exactly one)

| Class | Meaning (enforced wording) |
|---|---|
| `ESTABLISHED` | Strong, multi-source evidence |
| `SUPPORTED` | Credible but incomplete support |
| `DEBATED` | Competing interpretations in balance |
| `HYPOTHESIS` | A proposed, testable explanation |
| `SPECULATIVE` | Interpretation without sufficient empirical support |
| `SYMBOLIC` | Mythological, philosophical or metaphorical reading |

Rules honoured throughout the collection:

- Classifications rate **evidential strength, not the truth of a belief** (stated in the UI).
- Historical-belief claims ("Egyptians believed in judgment after death") are classified
  on the *historicity of the belief*, never on the truth of any supernatural claim.
- Spiritual/philosophical equivalences are labelled `SYMBOLIC`, never `ESTABLISHED`.

## Source hierarchy (every source carries exactly one tier)

| Tier | Label |
|---|---|
| `A` | Primary historical sources (texts/editions from the period) |
| `B` | Peer-reviewed scientific research |
| `C` | University & institutional publications |
| `D` | Academic books |
| `E` | Secondary (popular-academic) publications |
| `F` | Unverified claims / speculative interpretations — **listed for critical analysis only** |

`F` entries in this dataset are deliberately labelled *claim records* (e.g. "claim: the
Babylonian flood is a verbatim copy of Genesis") so the interface can show what is being
critiqued without ever presenting it as a source of knowledge.

## Citation integrity rules (tested)

1. Every reference has `authors`, `title`, `publisher`, `year` (or explicit `null` for
   claim records) and a bilingual `relevance` note.
2. `url` is `null` **unless** a stable, verifiable identifier is known (DOI or an
   institutional homepage). The UI then shows *"no verified link available"* — links are
   never invented to satisfy a checklist.
3. Tests reject: non-https URLs, `example.com`-style placeholders, `localhost`, whitespace,
   and suspicious dot patterns.
4. Most references intentionally carry `url: null`; tests assert the majority has no URL,
   guarding against link fabrication.

## Graph connection rules (tested)

Connection types:

| Type | Meaning | Caution required? |
|---|---|---|
| `sharedMotif` | Independent resemblance in function/symbol | **yes** |
| `interpretation` | A declared interpretive reading linking the topics | **yes** |
| `influence` | Documented historical channel (print, correspondence, attested contact) | no |
| `continuity` | Institutional/methodological continuity | no |
| `contrast` | Methodological or doctrinal contrast | no |

- Every edge has a substantive bilingual explanation (> 60 chars) and supporting
  references **that must resolve to the two linked topics** (ownership checked).
- Every topic participates in ≥ 2 edges.
- The UI prints the atlas rule on every cautious edge:
  *«التشابه بين التقاليد لا يُثبت تأثيراً تاريخياً» / "Resemblance does not prove historical influence."*

## Timeline rules (tested)

- `year`: negative = BCE, positive = CE, within −4000 … current year + 1.
- Bilingual display label + `kind ∈ {text, event, publication, discovery, science}`.
- Every topic appears at least once; events link to topic dossiers.

## Adding content (checklist)

1. Append the object (fields bilingual: `{ ar, en }`).
2. Run `npm test` — `validateDataset()` fails on missing fields, unknown ids,
   bad enums, unowned references, uncovered topics.
3. Check Settings → Data integrity in the running app (same validator).
4. No URLs unless verifiable; no quotations unless from a cited edition.

## Content-language note

Dossier narratives are written in Arabic (primary interface language) with full English
parallel text for titles, summaries, concepts, claims, interpretations, contradictions,
questions and connection explanations — matching the AR-first/EN-secondary product rule.
