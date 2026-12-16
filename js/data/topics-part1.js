/**
 * NINURTA KNOWLEDGE ATLAS — Research dataset, part 1
 * Domains 1–4: Ancient Egypt & Ma'at · Mesopotamia · Hermeticism · Upanishads
 *
 * INTEGRITY RULES (enforced by tests/data.test.js):
 *  - Every reference must carry a real author/publisher/journal; no fabricated citations.
 *  - `url` is populated ONLY where a stable, verifiable identifier is known (DOI or
 *    institutional homepage). `url: null` means "no verified link" — never invented.
 *  - Every claim carries one of: ESTABLISHED | SUPPORTED | DEBATED | HYPOTHESIS |
 *    SPECULATIVE | SYMBOLIC.
 */

export const TOPICS_PART1 = [
  /* ============================================================
   * 1. ANCIENT EGYPT & MA'AT
   * ============================================================ */
  {
    id: 'maat-cosmic-order',
    domainId: 'egypt',
    title: { ar: 'ماعت: الحقيقة والنظام الكوني في مصر القديمة', en: 'Ma\'at: Truth & Cosmic Order in Ancient Egypt' },
    period: { ar: 'من الأسرة الخامسة (نحو 2350 ق.م) حتى العصر البطلمي', en: 'From the Fifth Dynasty (c. 2350 BCE) to the Ptolemaic period' },
    summary: {
      ar: 'ماعت (mꜣꜥt) مصطلح مركزي في الفكر المصري القديم يجمع بين الحقيقة والعدالة والنظام الكوني. يُعرض النص هنا كإطار إيديولوجي وديني موثَّق بالنصوص، لا بوصفه نظرية فلسفية مجرّدة، مع فصل واضح بين ما تثبته الآثار وما تدّعيه التأويلات الهرمسية الحديثة.',
      en: 'Maꜥt (mꜣꜥt) is a central term of ancient Egyptian thought uniting truth, justice and cosmic order. The dossier presents it as a documented ideological and religious framework — not as a free-standing philosophical theory — and separates what the evidence establishes from what later Hermetic readings claim.'
    },
    background: [
      {
        ar: 'تظهر ماعت في النصوص الملكية منذ الأسرة الخامسة بوصفها ما يحفظه الفرعون للعالم: الحقيقة المنطوقة والعدالة المُمارَسة والانسجام الكوني الذي يصدّ الفوضى (إسفت). الشخصية الإلهية ماعت تحمل ريشة النعامة كرمز للحقيقة، وتظهر في مشهد وزن القلب في حياة الآخرية.',
        en: 'Maꜥt appears in royal texts from the Fifth Dynasty as that which the pharaoh maintains for the world: spoken truth, practised justice, and the cosmic harmony that keeps chaos (isfet) at bay. The goddess Maꜥt carries the ostrich feather as the emblem of truth, and appears in the weighing-of-the-heart scene of the afterlife.'
      },
      {
        ar: '«كت الموتى» (كتاب الظهور بالأمانة) وصف الفصل 125 مشهداً لمحاكمة المتوفى أمام أوزير، حيث يُوزَن قلب المتوفى على ميزان ضد ريشة ماعت، ويقرّ المتوفى بـ«إنلاق الكذب» في الاعتراف السلبي. هذا المشهد موثَّق نصوصياً عبر نسخ عديدة من العصر المصري حتى العصر الروماني.',
        en: 'Chapter 125 of the Book of the Dead describes a tribunal before Osiris in which the deceased\'s heart is weighed against the feather of Maꜥt, preceded by the negative confession in which the deceased declares having not committed a list of wrongs. The scene is textually attested across copies spanning the Egyptian to the Roman period.'
      },
      {
        ar: 'خلال عصر العمارنة أظهر الأتن حكمةً شمسية مركزية مختلفة (الآتون و«الحق»)، مما أعاد تعريف الجدل حول ما تعنيه ماعت سياسياً ودينياً. بعد العمارنة استُعيد النهج التقليدي في العصر البطلمي مع تطوّر طقوس المحاكمة.',
        en: 'During the Amarna period Akhenaten promoted a different, solar-centred kingship (the Aten and "truth"), which reframes the debate over what maꜥt meant politically and religiously. After Amarna the traditional framework was restored, while judgment rituals continued to develop through the Ptolemaic period.'
      }
    ],
    concepts: [
      {
        id: 'maat-term',
        term: { ar: 'ماعت (mꜣꜥt)', en: 'Maꜥt (mꜣꜥt)' },
        definition: {
          ar: 'كلمة وشيحة تحمل دلالات متراكبة: الحقيقة، العدالة، النصف، النظام الكوني، والانسجام. تُستخدم لوصف السلوك الفردي والحكم الملكي والترتيب الطبيعي معاً.',
          en: 'A word and goddess whose meanings overlap: truth, justice, measure, cosmic order and harmony. It is applied to individual conduct, royal governance and natural order alike.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'isfet',
        term: { ar: 'إسفت (isfet)', en: 'Isfet (isfet)' },
        definition: {
          ar: 'المفهوم المضاد: الفوضى، الظلم، الكذب، الانحراف عن النظم. لا يعني «الشر» بمعناه الميتافيزيقي الحديث بالضرورة بل غياب النظام الصحيح.',
          en: 'The opposing concept: chaos, injustice, falsehood, deviation from right order — not "evil" in the modern metaphysical sense, but the absence of correct order.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'ib-heart',
        term: { ar: 'القلب (jb)', en: 'The heart (jb)' },
        definition: {
          ar: 'يُعتقد أن القلب هو مقعد الذاكرة والضمير والشخصية، ولذلك فهو ما يُوزَن في المحاكمة الآخرية بدل الدماغ. النصوص تصف القلب كـ«شاهد» على صاحبه.',
          en: 'The heart was regarded as the seat of memory, conscience and personality — which is why, in the judgment scene, it is the heart (not the brain) that is weighed. Texts describe the heart as a "witness" against its owner.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'negative-confession',
        term: { ar: 'الاعتراف السلبي (الفصل 125)', en: 'The negative confession (ch. 125)' },
        definition: {
          ar: 'قائمة يُنكر فيها المتوفى ارتكاب عدد من السيئات (سرقة، قتل، كذب، عبادة آلهة زائفة…) أمام مجلس المحاكمة. تُظهر النصوص أن السلوك الأخلاقي يُقيَّم بعد الموت كما يُقيَّم الإيمان الديني.',
          en: 'A list in which the deceased denies having committed a set of wrongs (theft, murder, falsehood, worshipping false gods…) before the tribunal. The texts present ethical conduct as judged alongside religious devotion after death.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'pharaonic-maat',
        term: { ar: 'ماعت الفرعون', en: 'Pharaonic maꜥt' },
        definition: {
          ar: 'الفرعون يقدّم ماعت إلى الآلهة في نصوص التتويج ويُمثَّل وهو يُقيمها؛ بذلك يُربط الشرعية السياسية بحفظ النظام الكوني، وهو توظيف إيديولوجي موثَّق بالنصوص والصور.',
          en: 'The pharaoh presents maꜥt to the gods in coronation texts and is depicted establishing it; political legitimacy is thereby tied to the preservation of cosmic order — an ideological use documented in texts and iconography.'
        },
        evidence: 'ESTABLISHED'
      }
    ],
    originalTexts: [
      {
        id: 'pt-uni',
        title: { ar: 'نصوص الأهرام (نصوص التوابيت والأهرام)', en: 'Pyramid Texts' },
        originalTitle: 'sḥw n pr ḥḏ',
        lang: 'Egyptian (Middle Egyptian)',
        era: 'الأسرة الخامسة–السادسة، نحو 2400–2100 ق.م',
        preservedIn: 'جدران أهرامات العصر القديم (أوناس، بيبى الأول وغيرهما)',
        tier: 'A',
        note: { ar: 'أقدم مجموعة نصوص دينية مكتوبة بالهيروغليفية؛ تشمل أوامر وتعويذات للملك المتوفى وإشارات صريحة للنظام الكوني.', en: 'The oldest corpus of religious texts written in hieroglyphs; includes royal mortuary spells with explicit references to cosmic order.' }
      },
      {
        id: 'bd-ani',
        title: { ar: 'كت الموتى — بردية آني (المتحف البريطاني)', en: 'Book of the Dead — Papyrus of Ani (British Museum)' },
        originalTitle: 'prt m ḥrw ("coming forth by day")',
        lang: 'Egyptian (Late Egyptian)',
        era: 'الإمبراطورية الحديثة، نحو 1250 ق.م',
        preservedIn: 'المتحف البريطاني، رقم EA 10470',
        tier: 'A',
        note: { ar: 'أكمل النسخ المزينة لكت الموتى؛ يشمل الفصل 125 (الميزان والاعتراف السلبي) بمشاهده الملونة.', en: 'The most complete illuminated copy of the Book of the Dead, including chapter 125 (scale and negative confession) with its vignettes.' }
      },
      {
        id: 'coffin-texts',
        title: { ar: 'نصوص التوابيت', en: 'Coffin Texts' },
        originalTitle: 'sḥw n šwt',
        lang: 'Egyptian (Middle Egyptian)',
        era: 'الأوسط الأول نحو 2100–1650 ق.م',
        preservedIn: 'أقفية وجوائز توابيت بني حسن والدير البحري ومير وغيرها',
        tier: 'A',
        note: { ar: 'انتقال طقوس الآخرية من النخبة الملكية إلى الموتى الأشراف؛ نصوص «الأصل من رأس الأعماق» ونصوص الميزان.', en: 'Transfers afterlife rituals from the royal elite to nobles; includes the "Origin from the Primeval Mound" and judgment texts.' }
      }
    ],
    references: [
      {
        id: 'ref-allen-2005',
        tier: 'A',
        kind: 'edition',
        authors: 'Allen, J. P.',
        year: 2005,
        title: 'The Ancient Egyptian Pyramid Texts',
        publisher: 'Society of Biblical Literature (Writings from the Ancient World)',
        url: null,
        relevance: { ar: 'طبعة إنجليزية معتمدة لنصوص الأهرام مع ترجمة وملاحظات لغوية.', en: 'Standard English edition of the Pyramid Texts with translation and philological notes.' }
      },
      {
        id: 'ref-lichtheim-ael',
        tier: 'A',
        kind: 'collection',
        authors: 'Lichtheim, Miriam',
        year: 1973,
        title: 'Ancient Egyptian Literature, Volume I: The Old and Middle Kingdoms',
        publisher: 'University of California Press',
        url: null,
        relevance: { ar: 'ترجمة إنجليزية موثوقة للنصوص الملكية والدينية من العصور القديمة والوسطى.', en: 'Reliable English translations of Old and Middle Kingdom royal and religious texts.' }
      },
      {
        id: 'ref-assmann-1990',
        tier: 'D',
        kind: 'book',
        authors: 'Assmann, Jan',
        year: 1990,
        title: 'Ma\'at: Gerechtigkeit und Unsterblichkeit im Alten Ägypten',
        publisher: 'C. H. Beck',
        url: null,
        relevance: { ar: 'دراسة أكاديمية مؤثرة لمفهوم ماعت والعدالة والخلود في مصر القديمة.', en: 'Influential academic study of maꜥt, justice and immortality in ancient Egypt.' }
      },
      {
        id: 'ref-hornung-1999',
        tier: 'D',
        kind: 'book',
        authors: 'Hornung, Erik',
        year: 1999,
        title: 'The Ancient Egyptian Books of the Afterlife (translated by David Lorton)',
        publisher: 'Cornell University Press',
        url: null,
        relevance: { ar: 'مقدمة أكاديمية لكتب الآخرية المصرية وتطوّر طقوس المحاكمة.', en: 'Academic introduction to the Egyptian books of the afterlife and the development of judgment rituals.' }
      },
      {
        id: 'ref-wilkinson-2003',
        tier: 'E',
        kind: 'book',
        authors: 'Wilkinson, Richard H.',
        year: 2003,
        title: 'The Complete Gods and Goddesses of Ancient Egypt',
        publisher: 'Thames & Hudson',
        url: null,
        relevance: { ar: 'مرجع شعبي-أكاديمي لتجمّع الآلهة يفيد في التوجيه العام لكنه ليس بحثاً محكّماً.', en: 'Popular-academic reference work on the pantheon; useful for orientation but not peer-reviewed research.' }
      },
      {
        id: 'ref-schwaller-f',
        tier: 'F',
        kind: 'book',
        authors: 'Schwaller de Lubicz, R. A.',
        year: 1957,
        title: 'Le Temple de l\'homme (The Temple of Man)',
        publisher: 'Éditions de Minuit',
        url: null,
        relevance: {
          ar: 'مصدر ترحيبي-تصوّري يقرأ العمارة المصرية كنظام رمزي مُحمَّل؛ يُدرَج هنا كنموذج للفئة F — يُستشهد به كتاريخ للأفكار لا كدليل علمي.',
          en: 'An esoteric-interpretive reading of Egyptian architecture as a symbolic system; listed here as an F-tier example — citable as intellectual history, not as scientific evidence.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-maat-framework',
        text: { ar: 'ماعت شكّل الإطار المعياري للحكم والسلوك في مصر القديمة عبر آلاف السنين.', en: 'Maꜥt formed the normative framework of governance and conduct in ancient Egypt over millennia.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'استشهاد نصوي وصوري متواصل من الأسرة الخامسة حتى العصر الروماني، في مصادر رسمية وطوابع خاصة معاً.', en: 'Continuous textual and iconographic attestation from the Fifth Dynasty to the Roman period, in official and private sources alike.' }
      },
      {
        id: 'claim-judgment-belief',
        text: { ar: 'كان المصريون القدماء يعتقدون بوجود محاكمة أخلاقية بعد الموت يُوزَن فيها القلب.', en: 'Ancient Egyptians believed in a post-mortem moral judgment in which the heart is weighed.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'التصنيف هنا يخص تاريخية الاعتقاد لا صحة الادعاء الخارجي: المشهد موثَّق في مئات النسخ من الفصل 125 ومشاهد الميزان.', en: 'The classification concerns the historicity of the belief, not the truth of any afterlife claim: the scene is documented in hundreds of copies of chapter 125 and scale vignettes.' }
      },
      {
        id: 'claim-maat-isfet-duality',
        text: { ar: 'ثنائية ماعت/إسفت صيغة نظامية لصراع النظام مع الفوضى في الفكر السياسي المصري.', en: 'The maꜥt/isfet duality is a systematic expression of the order-versus-chaos struggle in Egyptian political thought.' },
        classification: 'SUPPORTED',
        basis: { ar: 'الثنائية موثَّقة في نصوص مملوكة، لكن حدود تطبيقها المنهجي (هل هي ثنائيّة فلسفية متماسكة أم مجموعة استعارات؟) موضع نقاش أكاديمي.', en: 'The pair is attested in owned texts, but the extent of its systematic application (a coherent philosophical dualism or a family of metaphors?) remains debated in scholarship.' }
      },
      {
        id: 'claim-maat-global-influence',
        text: { ar: 'ماعت هي مصدر القيم الأخلاقية الغربية «المباشر» (الديمقراطية، القانون الطبيعي).', en: 'Maꜥt is the direct source of Western ethical values (democracy, natural law).' },
        classification: 'SPECULATIVE',
        basis: { ar: 'لا توجد قناة نقل تاريخية موثَّقة بين مصر القديمة والمؤسسات الغربية الحديثة؛ الادعاء يفترض انتقالاً غير مثبت.', en: 'No documented transmission channel links pharaonic Egypt to modern Western institutions; the claim presupposes an unestablished transfer.' }
      },
      {
        id: 'claim-maat-symbolic-parallels',
        text: { ar: 'ماعت تطابق «القانون الطبيعي» اليوناني/المسيحي.', en: 'Maꜥt is equivalent to the Greek/Christian "natural law".' },
        classification: 'SYMBOLIC',
        basis: { ar: 'تشابه وظيفي حقيقي في السياقات، لكن التطابق العقدي إسقاط تأويلي: لا يشارك المفهومان في النشأة أو المضمون الدقيق.', en: 'A real functional resemblance in context, but doctrinal equivalence is an interpretive projection: the two concepts share neither genesis nor exact content.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'المدرسة الوصفية-الأنثروبولوجية', en: 'Descriptive–anthropological school' },
        claim: { ar: 'ماعت وصف لمنظومة نظم اجتماعية-دينية متكاملة، ويجب تحليلها ضمن سياقها المصري دون ترجمتها إلى فئات غربية.', en: 'Maꜥt names an integrated socio-religious order that should be analysed within its Egyptian context rather than translated into Western categories.' },
        assessment: { ar: 'المنهج المهيمن في الدراسات الحديثة (أسمان، هورنونغ).', en: 'The dominant approach in modern scholarship (Assmann, Hornung).' }
      },
      {
        school: { ar: 'القراءات الهرمسية-الغامضة الحديثة', en: 'Modern Hermetic–esoteric readings' },
        claim: { ar: 'ماعت كشف عن «قانون كوني» عالمي يسبق ويربط كل الحكمة الإنسانية.', en: 'Maꜥt reveals a universal "cosmic law" underlying and linking all human wisdom.' },
        assessment: { ar: 'تصنيف F: قراءة تأويلية بلا استشهاد نصوي-تاريخي؛ مفيدة كتاريخ للأفكار لا كدليل.', en: 'Tier F: an interpretive reading without textual-historical warrant; useful as intellectual history, not as evidence.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-amarna',
        question: { ar: 'هل حمل عصر العمارنة ماعت بديلاً (شمسياً مركزياً) أم أعاد تعريفها فقط؟', en: 'Did the Amarna period carry an alternative (solar-centralised) maꜥt, or merely redefine it?' },
        positions: [
          { side: { ar: 'قراءة الانقطاع', en: 'Rupture reading' }, summary: { ar: 'الآتون استبدل النظام الديني التقليدي، و«الحق» عند الأتن مفهوم جديد مركّز على الملك.', en: 'The Aten displaced the traditional religion, and Akhenaten\'s "truth" is a new, king-centred concept.' } },
          { side: { ar: 'قراءة الاستمرارية', en: 'Continuity reading' }, summary: { ar: 'المصطلحات الملكية القديمة استُخدمت بإطار شمسي جديد دون كسر كامل بالماضي.', en: 'Old royal terminology continued within a new solar frame without a complete break with the past.' } }
        ]
      },
      {
        id: 'contradiction-cosmic-moral',
        question: { ar: 'هل كانت ماعت أولاً مفهوماً «طبيعياً» (نظام كوني) ثم انتقلت إلى المعنى الأخلاقي، أم العكس؟', en: 'Was maꜥt first a "natural" (cosmic) concept that acquired ethical meaning, or the reverse?' },
        positions: [
          { side: { ar: 'النثر ثم الأخلاق', en: 'Order first' }, summary: { ar: 'الدلالة الأصلية مرتبطة بالترتيب الكوني والفلكي، والأخلاق تطوّر لاحقاً.', en: 'The earliest sense is tied to cosmic and astral order, with ethics developing later.' } },
          { side: { ar: 'المعنى المترابط', en: 'Irreducible bundle' }, summary: { ar: 'الدلاليات متوازية منذ البداية ولا يصح تسلسل تطوري بسيط بينها.', en: 'The senses were parallel from the start; no simple developmental sequence holds.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'كيف نُوقعت صياغة مشهد الميزان في الفصل 125 على طقوس المخطوطات الخاصة بالأسرة المصرية؟', en: 'How exactly was the chapter 125 judgment scene redacted across New Kingdom private manuscripts?' },
      { ar: 'ما مدى استقلال النخبة الكهنة عن الملكية في إعادة تفسير ماعت في العصر البطلمي؟', en: 'How independent of the crown were priestly elites in reinterpreting maꜥt during the Ptolemaic period?' },
      { ar: 'هل تنطبق ماعت على «الصدق» القانوني-الاجتماعي (jrw «صوت حقيقي») بالتوازي مع الدلالة الكونية؟', en: 'How did legal-social truthfulness ("true of voice") relate to the cosmic dimension of maꜥt?' }
    ],
    related: ['hermetic-thoth-corpus', 'gilgamesh-flood-tradition', 'platonic-forms-plotinus']
  },

  /* ============================================================
   * 2. MESOPOTAMIA — GILGAMESH & FLOOD TRADITIONS
   * ============================================================ */
  {
    id: 'gilgamesh-flood-tradition',
    domainId: 'mesopotamia',
    title: { ar: 'ملحمة غلغيش وتقليد الطوفان في بلاد الرافدين', en: 'The Epic of Gilgamesh & Mesopotamian Flood Traditions' },
    period: { ar: 'من نسخ أوروك السومرية (نحو 2100 ق.م) إلى النسخة البابلية القياسية (نحو 1200 ق.م)', en: 'From Sumerian Uruk tales (c. 2100 BCE) to the Standard Babylonian version (c. 1200 BCE)' },
    summary: {
      ar: 'ملحمة غلغيش أطول ملحمة مكتوبة في تاريخ البشرية، تدمج قصصاً سومرية أقدم عن الملك غلغيش مع أسطورة الطوفان عند أوتنابشتيم. تُعرض هنا كمثال على طبقات التحرير النصية والنقل بين الحضارات، مع فصل تواريخ الشهادة المكتوبة عن الادعاءات الأسطورية.',
      en: 'The Epic of Gilgamesh is the longest surviving epic in written literature, combining older Sumerian tales of Gilgamesh with the flood story of Utnapishtim. It is presented here as a case study in textual layers and cross-cultural transmission, separating the dates of written attestation from mythological claims.'
    },
    background: [
      {
        ar: 'يُذكَر غلغيش كملك لأوروك في القائمة السومرية للملوك وفي نصوص سومرية مستقلة («غلغيش وأغا»، «غلغيش وحوموا»). النسخة البابلية القياسية، منسوبة تقليدياً للناسخ سين-لقي-أنيني، تجمع 12 لوحة تشمل رحلة غلغيش بحثاً عن الخلود ولقائه بأوتنابشتيم وقصة الطوفان في اللوحة الحادية عشرة.',
        en: 'Gilgamesh is listed as king of Uruk in the Sumerian King List and appears in independent Sumerian compositions ("Gilgamesh and Agga", "Gilgamesh and Huwawa"). The Standard Babylonian version, traditionally attributed to the scribe Sin-leqi-unninni, comprises twelve tablets covering Gilgamesh\'s quest for immortality, his encounter with Utnapishtim, and the flood story in Tablet XI.'
      },
      {
        ar: 'تُظهر الطبقيّة النصية اختلافاً في اللغة والأسلوب بين النسخ السومرية والأكدية والبابلية القياسية؛ وثيقة الطوفان البابلية تسبق النسخ المكتوبة لقصة العهد القديم، لكن التسلسل الزمني للشهادة المكتوبة لا يُثبَت وحده تسلسل النشأة الشفوية أو التبادل الثنائي الاتجاه.',
        en: 'Textual stratification shows differences of language and style between Sumerian, Akkadian and Standard Babylonian layers; the Babylonian flood composition is earlier than the written attestation of the Hebrew Bible\'s flood narrative, yet written attestation dates alone do not establish the direction of oral development or two-way borrowing.'
      }
    ],
    concepts: [
      {
        id: 'uruk-heroes',
        term: { ar: 'غلغيش وشمسون غلغيش-إينكيدو', en: 'Gilgamesh & Enkidu' },
        definition: {
          ar: 'ثنائي ملحمي: الملك المثقف (2/3 إله و1/3 إنسان) و«الوحوشي» إينكيدو الذي يُروى أنه «خلق» من الطين والإلهة أروأة؛ صداقتهما ووفاة إينكيدو محور الأخلاق الإنسانية في الملحة.',
          en: 'The epic pair: the cultivated king (two-thirds divine, one-third human) and the wild-man Enkidu, created from clay by the goddess Aruru; their friendship and Enkidu\'s death drive the epic\'s humanistic arc.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'immortality-quest',
        term: { ar: 'البحث عن الخلود', en: 'The quest for immortality' },
        definition: {
          ar: 'بعد موت إينكيدو ينطلق غلغيش إلى أطراف الأرض بحثاً عن السر؛ يحصل على نبات الشباب ثم تسرقه الأفعى — بناء نصي يُقرأ كمعالجة أدبية للموت لا كوصف تاريخي.',
          en: 'After Enkidu\'s death Gilgamesh travels to the ends of earth seeking the secret; he obtains the plant of youth only to have it stolen by a snake — a literary construction read as an artistic treatment of mortality, not a historical report.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'flood-story',
        term: { ar: 'أسطورة الطوفان (اللوحة 11)', en: 'The flood narrative (Tablet XI)' },
        definition: {
          ar: 'إنذار الإله شح إلى أوتنابشتيم، بناء السفينة، الطوفان، طيور الاستطلاع، وثناء الألهة على أوتنابشتيم الخلود مقابل خيانة بقية البشر. النص السومرية الأقدم يظهر الملك زيو-سودرا.',
          en: 'The god Ea warns Utnapishtim, the ark is built, the flood comes, birds are sent, and the gods grant Utnapishtim immortality in exchange for the rest of humanity\'s fate. The older Sumerian tale features King Ziusudra.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'standard-version',
        term: { ar: 'النسخة البابلية القياسية', en: 'Standard Babylonian version' },
        definition: {
          ar: 'الصيغة المتأخرة (نحو 1200 ق.م) بقلم سين-لقي-أنيني تقليدياً؛ هي الصيغة التي اكتملت بها الملحمة كما وصلتنا، وتُفترض وجود مصادر أدبية أقدم.',
          en: 'The late form (c. 1200 BCE), traditionally ascribed to Sin-leqi-unninni; the form in which the epic reaches us, presupposing older literary sources.'
        },
        evidence: 'SUPPORTED'
      }
    ],
    originalTexts: [
      {
        id: 'sb-epic-tablets',
        title: { ar: 'ملحمة غلغيش القياسية (12 لوحة)', en: 'Standard Babylonian Epic of Gilgamesh (12 tablets)' },
        originalTitle: 'ša naqba imuru ("هو الذي رأى الأعماق")',
        lang: 'Akkadian (Standard Babylonian)',
        era: 'نحو 1200 ق.م (الصيغة المكتملة)',
        preservedIn: 'كتالوج أشوربانيبال (نينوا) ونسخ مجزّأة متعددة؛ اللوحة XII بنسخة لاحقة من أور',
        tier: 'A',
        note: { ar: 'الإهداء الافتتاحي «هو الذي رأى الأعماق» نص موثّق؛ اللوحة الحادية عشرة تحمل نص الطوفان.', en: 'The opening incipit "He who saw the Deep" is documented; Tablet XI carries the flood narrative.' }
      },
      {
        id: 'sumerian-king-list',
        title: { ar: 'القائمة السومرية للملوك', en: 'Sumerian King List' },
        lang: 'Sumerian',
        era: 'تأليف نحو 2100 ق.م (نسخ لاحقة)',
        preservedIn: 'نسختان رئيسيتان (نيبور وnipru?) — نسخة بيرشامب من متحف الفنون (فيلادلفيا)',
        tier: 'A',
        note: { ar: 'تدرج غلغيش في أوروك ضمن ملوك «الحقبة قبل الطوفان»؛ قيمة كسجل أيديولوجي ملكي لا كسجل تاريخي حرفي.', en: 'Lists Gilgamesh of Uruk among pre-flood kings; valuable as an ideological royal register, not as a literal chronicle.' }
      },
      {
        id: 'ziusudra-tale',
        title: { ar: 'قصة الطوفان السومرية (زيو-سودرا)', en: 'Sumerian flood tale (Ziusudra)' },
        lang: 'Sumerian',
        era: 'نحو 1600 ق.م (تاريخ النسخة المدوّنة متفاوت)',
        preservedIn: 'لوح طيني مجزّأ (جامعة بنسلفانيا) وترجمات حديثة',
        tier: 'A',
        note: { ar: 'أحدث النسخ المدوّنة للطوفان السومري؛ يتضمن إنذار الإله إنكي وبناء القارب والطوفان.', en: 'The latest attested recension of the Sumerian flood; includes Ea\'s warning, the boat and the deluge.' }
      }
    ],
    references: [
      {
        id: 'ref-george-2003',
        tier: 'A',
        kind: 'translation',
        authors: 'George, Andrew',
        year: 2003,
        title: 'The Epic of Gilgamesh (Penguin Classics)',
        publisher: 'Penguin Books',
        url: null,
        relevance: { ar: 'ترجمة شعرية مبنية على الطين المجزّأ الأكثر اكتمالاً؛ المرجع الأشهر باللغة الإنجليزية.', en: 'Poetic translation based on the most complete tablets; the standard English reference translation.' }
      },
      {
        id: 'ref-kramer-1956',
        tier: 'D',
        kind: 'book',
        authors: 'Kramer, Samuel Noah',
        year: 1956,
        title: 'History Begins at Sumer',
        publisher: 'University of Pennsylvania Press',
        url: null,
        relevance: { ar: 'عرض كلاسيكي لأولوية الحضارة السومرية في الكتابة والقانون والملحمة.', en: 'Classic account of Sumerian priority in writing, law and the epic.' }
      },
      {
        id: 'ref-oppenheim-1964',
        tier: 'D',
        kind: 'book',
        authors: 'Oppenheim, A. Leo',
        year: 1964,
        title: 'Ancient Mesopotamia: Portrait of a Dead Civilization',
        publisher: 'University of Chicago Press',
        url: null,
        relevance: { ar: 'مرجع مؤسسي لحضارة بلاد الرافدين: المجتمع، الدين، العلم والكتاب.', en: 'Foundational reference on Mesopotamian society, religion, science and writing.' }
      },
      {
        id: 'ref-bottéro-1992',
        tier: 'D',
        kind: 'book',
        authors: 'Bottéro, Jean',
        year: 1992,
        title: 'Mesopotamia: Writing, Reasoning, and the Gods (translated by Zainab Bahrani and Jacques Van Dijk)',
        publisher: 'University of Chicago Press',
        url: null,
        relevance: { ar: 'تحليل أكاديمي للكتاب والكتابات الدينية والعقلانية المسمارية.', en: 'Academic analysis of writing, religion and rationality in cuneiform culture.' }
      },
      {
        id: 'ref-george-cds',
        tier: 'C',
        kind: 'institutional',
        authors: 'George, Andrew (ed.)',
        year: 1999,
        title: 'Cuneiform Royal Inscriptions and Related Texts (SBL Series on the Ancient Near East)',
        publisher: 'Society of Biblical Literature',
        url: null,
        relevance: { ar: 'إصدار أكاديمي مؤسسي للنصوص المسمارية ذات الصلة.', en: 'Institutional academic edition of related cuneiform texts.' }
      },
      {
        id: 'ref-flood-diffusion-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متكررة على الويب',
        year: null,
        title: 'ادعاء: «أسطورة الطوفان البابلية نسخة حرفية من سفر التكوين»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'مُدرَج كنموذج للفئة F: الشهادة الأقدم للمخطوط لا يترتب عليه انتقال أحادي الاتجاه؛ المنهج الأكاديمي يناقش التداخل بدل القطع باتجاه واحد.',
          en: 'Listed as an F-tier example: earlier manuscript attestation does not entail one-way borrowing; scholarship treats interdependence rather than asserting a single direction.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-gilgamesh-attestation',
        text: { ar: 'ملحمة غلغيش في صيغتها القياسية كتبت نحو 1200 ق.م، وتضمّ قصصاً سومرية أقدم.', en: 'The Standard Babylonian epic was written c. 1200 BCE and incorporates older Sumerian tales.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'اللوحات المادية وكتالوج أشوربانيبال ورؤى النسخ السومرية السابقة.', en: 'The physical tablets, the Ashurbanipal library catalogue, and the visibility of earlier Sumerian versions.' }
      },
      {
        id: 'claim-flood-early-attestation',
        text: { ar: 'قصة الطوفان المسمارية تُشهَد كتابياً قبل النسخ المكتوبة لقصة الطوفان التوراتية.', en: 'The Mesopotamian flood story is written-attested before the written Hebrew flood narrative.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'اللوحات المسمارية مؤرّخة بأقدم من المخطوطات المكتوبة للعهد القديم؛ (التصنيف يخص الشهادة الكتابية لا اتجاه التأثير في التقاليد الشفوية).', en: 'Cuneiform tablets are dated earlier than the manuscripts of the Hebrew Bible; the classification concerns written attestation, not the direction of oral influence.' }
      },
      {
        id: 'claim-gilgamesh-historical',
        text: { ar: 'غلغيش كان ملكاً تاريخياً حقيقياً حكم أوروك نحو 2700 ق.م.', en: 'Gilgamesh was a historical king who ruled Uruk c. 2700 BCE.' },
        classification: 'DEBATED',
        basis: { ar: 'القائمة السومرية تدرجه كملك؛ الأسماء التاريخية قابلة للتأويل، والطبقات الأسطورية حوله ضخمة، ولا توجد معاينة أثرية تثبّته مباشرة.', en: 'The Sumerian King List registers him as a king, but name-list entries are open to interpretation, the mythological layers are extensive, and no archaeological find directly confirms him.' }
      },
      {
        id: 'claim-epic-meaning',
        text: { ar: 'الملحمة «تثبت» أن معنى الحياة هو قبول الموت والعيش في الأثر.', en: 'The epic "proves" that the meaning of life is accepting death and living on through legacy.' },
        classification: 'SYMBOLIC',
        basis: { ar: 'قراءة تأويلية شائعة ومدعومة بنصوص، لكنها ليست ادعاءً قابلاً للإثبات أو النفي تجريبياً.', en: 'A common and textually grounded interpretation, but not a claim that can be empirically settled.' }
      },
      {
        id: 'claim-flood-single-source',
        text: { ar: 'كل قصص الطوفان (السومرية، البابلية، التوراتية) تعود إلى «حدث جيولوجي واحد موثّق».', en: 'All flood traditions (Sumerian, Babylonian, Hebrew) descend from one "geologically documented event".' },
        classification: 'SPECULATIVE',
        basis: { ar: 'لا يوجد تأكيد جيولوجي لحدث طوفان عالمي واحد؛ تعدد القصص موثَّق لكن أصلها المشترك نظرية غير محسومة.', en: 'No geological confirmation of a single global flood exists; multiple stories are documented, but a common origin remains an open hypothesis.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة الإنسانية الأدبية', en: 'Humanist-literary reading' },
        claim: { ar: 'الملحمة تعالج مفارقة الوعي بالموت، وتحول غلغيش من بطل القوة إلى باحث عن المعنى.', en: 'The epic thematises the paradox of mortal consciousness, transforming Gilgamesh from a strongman hero into a seeker of meaning.' },
        assessment: { ar: 'قراءة مدعومة ببنية النص ومحبوبة في الدراسات الحديثة؛ تبقى قراءة أدبية لا ادعاءً تاريخياً.', en: 'A textually supported reading popular in modern studies; remains a literary interpretation, not a historical claim.' }
      },
      {
        school: { ar: 'القراءة السياسية-الاجتماعية', en: 'Political–social reading' },
        claim: { ar: 'الملحمة تبرّر امتيازات النخبة الملكية وأوزاريها عبر وصل الملك بالعالم الإلهي.', en: 'The epic legitimates royal elite privileges by linking the king to the divine realm.' },
        assessment: { ar: 'مدعومة بسياق النصوص الملكية؛ تُناقش جنبًا إلى جنب مع القراءة الإنسانية دون إقصائها.', en: 'Grounded in the royal context of the texts; discussed alongside the humanist reading rather than excluding it.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-direction',
        question: { ar: 'هل انتقلت قصة الطوفان من بلاد الرافدين إلى العبرية، أم هناك تداخل مبكر بين تقليدين متقاربين؟', en: 'Did the flood story pass from Mesopotamia to Hebrew tradition, or is there earlier interdependence between close traditions?' },
        positions: [
          { side: { ar: 'النقل أحادي الاتجاه', en: 'One-way transmission' }, summary: { ar: 'السياق البابلية أقدم والألفاظ مشتركة في المضامين الرئيسية؛ النقل عبر الاتصال الكاناني-البابلي مرجّح.', en: 'Earlier Babylonian context and shared motifs make Canaanite–Babylonian contact the likely channel.' } },
          { side: { ar: 'التداخل والتعدّد', en: 'Interdependence' }, summary: { ar: 'التقاليد الشفوية المحلية قد تكون شاركت في تشكيل القصتين معاً؛ الفروق الجوهرية (عدد الطيور، وصف الآلهة) مهمة.', en: 'Local oral traditions may have shaped both; the structural differences (bird sequences, divine portraits) matter.' } }
        ]
      },
      {
        id: 'contradiction-flood-geology',
        question: { ar: 'هل يستند الطوفان إلى حدث تاريخي محلي (مثل فيضان الفرات)؟', en: 'Is the flood tradition anchored to a local historical event (e.g., a Euphrates flood)?' },
        positions: [
          { side: { ar: 'نموذج الفيضان المحلي', en: 'Local-flood model' }, summary: { ar: 'الفيضانات الموسمية وانهيار السدود في بلاد الرافدين معقول تاريخياً وجيولوجياً.', en: 'Seasonal flooding and dam failures in Mesopotamia are historically and geologically plausible.' } },
          { side: { ar: 'النقل الأسطوري المتعدد', en: 'Multi-source myth' }, summary: { ar: 'القصة المكتملة ناتج أدبي أسطوري أطول من أي حدث واحد؛ البحث عن «الأصل» قد يتجاهل التركيب الأدبي.', en: 'The finished story is a literary-mythic composition longer than any single event; searching for "the origin" may miss its literary construction.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'ما طبيعة العلاقة بين اللوحة XII (موت غلغيش) والملحمة الرئيسية؟ هل هي إضافة لاحقة؟', en: 'What is the relationship of Tablet XII (Gilgamesh\'s death) to the main epic — a later addition?' },
      { ar: 'هل وُجدت نسخ سومرية مكتوبة من قصة الطوفان تسبق تاريخ النسخة الأكدية المدوّنة؟', en: 'Do written Sumerian flood versions predate the attested Akkadian recension?' },
      { ar: 'كيف انعكس تغيّر سلطة المدينة-الدولة على صياغة «الملك البطل» في الملحمة؟', en: 'How did shifts in city-state politics shape the portrayal of the "hero-king"?' }
    ],
    related: ['maat-cosmic-order', 'cosmology-cmb-evidence', 'monomyth-critical-examination']
  },

  /* ============================================================
   * 3. HERMETICISM — THOTH & ALCHEMY
   * ============================================================ */
  {
    id: 'hermetic-thoth-corpus',
    domainId: 'hermeticism',
    title: { ar: 'الهرمسية: تحوّل ثوثر إلى هرمس تريسميجستوس', en: 'Hermeticism: The Making of Hermes Trismegistus' },
    period: { ar: 'الازدهار: القرنان الثاني والثالث م (نصوص إغريقية-مصرية)؛ الاستقبال الذهبي: 1463 م', en: 'Flourishing: 2nd–3rd c. CE (Greco-Egyptian texts); Golden reception: 1463 CE' },
    summary: {
      ar: 'الهرمسية جسم من النصوص الإغريقية المنحوتة في مصر الرومانية يجمع بين الفلاسفة المصريين (تحوّل ثوثر إلى هرمس تريسميجستوس) والمصطلحات الأفلاطونية والأرسطية. تُدرَج هنا كظاهرة تاريخية-ثقافية موثقة، مع تصنيف صارم لادعاءات «الحكمة القديمة السرية».',
      en: 'The Hermetica are Greek compositions from Roman Egypt merging the Egyptian sage (the deification of Thoth as Hermes Trismegistus) with Platonic and Aristotelian vocabulary. The dossier treats them as a documented historical-cultural phenomenon, with strict classification of claims about a "secret ancient wisdom".'
    },
    background: [
      {
        ar: 'التحوّل الديني-الثقافي يجمع ثوثر (إله الكتابة والحكمة المصري) مع هرمس الإغريقي في شخصية هرمس تريسميجستوس «ثلاثة مرات عظيم»، وهو تطوّر موثّق من العصر البطلمي عبر النقوش والمكتبات. جسم النصوص (الهرمس الإغريقي + الأسقلبيوس اللاتيني) يتألف من نحو 17 رسالة فلسفية تُدرَّس في أوساط مصر الرومانية.',
        en: 'The religious-cultural synthesis merges Thoth (Egyptian god of writing and wisdom) with Greek Hermes into Hermes Trismegistus "thrice-greatest", a development documented from the Ptolemaic period through inscriptions and libraries. The corpus (Greek Corpus Hermeticum plus the Latin Asclepius) consists of some 17 philosophical discourses studied in Roman Egyptian circles.'
      },
      {
        ar: 'الرسالة الأولى (بويماندريس) تقدّم رؤية للعقل الكوني والانحدار المعرفي للمادة؛ رسائل أخرى تعالج الطبيعة، الخلود، والتكهن. في العصور الوسطى تدرّج نص «الجواهر» (الزمرد) ضمن نصوص متأخرة منسوبة إلى هرمس بترجمات عربية ولاتينية، وصار حجر الزاوية في تقليد الخيمياء.',
        en: 'The first discourse (Poimandres) presents a vision of cosmic mind and the soul\'s descent into matter; other letters treat nature, divination and immortality. In the medieval period the Emerald Tablet circulated as a late text attributed to Hermes through Arabic and Latin translations and became a cornerstone of the alchemical tradition.'
      },
      {
        ar: 'سنة 1463 م ترجم مارسيليو فيتشينو أعمال الهرمس الإغريقي إلى اللاتينية بدعم كوزيمو دي ميديتشي؛ توقيت هذا الترجمة بالقرن الرابع عشر-الخامس عشر يُظهر أن «الهرمسية» كظاهرة استعارة متأخرة إلى حد كبير، مع أن المؤلفات نفسها أقدم بقرنين.',
        en: 'In 1463 Marsilio Ficino translated the Greek Hermetica into Latin under the patronage of Cosimo de\' Medici; the dating of this reception (15th century) shows that "Hermeticism" as a movement is largely a late reception, some two centuries after the texts themselves.'
      }
    ],
    concepts: [
      {
        id: 'trismegistus',
        term: { ar: 'هرمس تريسميجستوس', en: 'Hermes Trismegistus' },
        definition: {
          ar: 'توحيد ثوثر مع هرمس؛ «ثلاثة مرات عظيم» لقب مصري-هلنستي يظهر في النقوش منذ القرن الرابع ق.م تقريباً ويشير إلى سلطة مزدوجة في الحكمة والكتابة.',
          en: 'The syncretism of Thoth with Hermes; "thrice-greatest" is a Hellenistic-Egyptian epithet appearing in inscriptions from roughly the 4th century BCE, signalling combined authority over wisdom and writing.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'poimandres',
        term: { ar: 'بويماندريس (العقل الكوني)', en: 'Poimandres (Cosmic Mind)' },
        definition: {
          ar: 'الرسالة الأولى: رؤية العقل الكوني (νοῦς)، ونزول النفس إلى الجسد، وعودتها عبر المعرفة (γνῶσις) — نمط غنوصي داخل نص «هرمي».',
          en: 'Discourse I: a vision of cosmic Mind (nous), the soul\'s descent into the body, and its return through gnosis — a Gnostic pattern inside a "Hermetic" text.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'emerald-tablet',
        term: { ar: 'الزمرد / اللوحة الزمردية', en: 'The Emerald Tablet' },
        definition: {
          ar: 'نص قصير مُنسوب لهرمس، أقدم صيغ عربية له ضمن كتب الخيمياء (منسوبة غالباً إلى «بلينوس/أبولونيوس»)؛ العبارة «ما في الأعلى كمثل ما في الأسفل» صارت مبدأً مركزياً في الخيمياء الأوروبية.',
          en: 'A short text attributed to Hermes, earliest in Arabic alchemical compilations (often attributed to "Balīnūs/Apollonius"); the phrase "as above, so below" became a central axiom of European alchemy.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'alchemy-continuity',
        term: { ar: 'من الخيمياء إلى الكيمياء', en: 'From alchemy to chemistry' },
        definition: {
          ar: 'استمرارية مؤسساتية وتجريبية جزئية: أدوات ومفاهيم (التقطير، المعادن، الأفلاطونية الجديدة) انتقلت إلى الكيمياء المبكرة، لكن الخيمياء لم تكن «علم حديث بأسماء غامضة».',
          en: 'Partial institutional and experimental continuity: apparatus and concepts (distillation, metals, Neoplatonic frameworks) passed into early chemistry, but alchemy was not "modern science under obscure names".'
        },
        evidence: 'SUPPORTED'
      }
    ],
    originalTexts: [
      {
        id: 'corpus-hermeticum',
        title: { ar: 'الهرمس الإغريقي (Corpus Hermeticum)', en: 'Corpus Hermeticum' },
        originalTitle: 'Ἑρμετικά',
        lang: 'Greek (with later Latin)',
        era: 'تأليف القرنان الثاني–الثالث م',
        preservedIn: 'مخطوطات بيزنطية؛ الطبعة الحاسمة: Copenhaver 1992',
        tier: 'A',
        note: { ar: '17 رسالة؛ الرسالة الأولى «بويماندريس» والرسائل عن الخلود والطبيعة.', en: 'Seventeen discourses; Discourse I (Poimandres) and the treatises on immortality and nature.' }
      },
      {
        id: 'asclepius',
        title: { ar: 'أسقلبيوس (Asclepius)', en: 'Asclepius' },
        originalTitle: 'Ἀσκληπιός',
        lang: 'Greek (مفقود) / Latin translation',
        era: 'القرن الثاني–الثالث م',
        preservedIn: 'الترجمة اللاتينية كاملة (مع حوار «أميناس» المفقود جزئياً)',
        tier: 'A',
        note: { ar: 'النص الوحيد الذي نجت ترجمته اللاتينية برمّة؛ يحتوي مشهد «تحية الإله المصري» الشهير.', en: 'The only discourse whose Latin translation survives whole; contains the famous "Hymn to the Egyptian God".' }
      },
      {
        id: 'emerald-arabic',
        title: { ar: 'الزمرد في التراث الخيميائي العربي', en: 'The Emerald Tablet in the Arabic alchemical tradition' },
        originalTitle: 'سِرّ الخلقة / اللوحة الزمردية',
        lang: 'Arabic (ثم لاتينية)',
        era: 'القرن الثامن–العاشر م (الصيغ العربية)',
        preservedIn: 'مجموعات خيميائية عربية مخطوطة؛ ترجمات لاتينية من القرن الثاني عشر فصاعداً',
        tier: 'A',
        note: { ar: 'الوجود العربي أقدم من اللاتيني؛ الاتجاه عربي←لاتيني موثق في تاريخ النصوص.', en: 'The Arabic attestation predates the Latin; the Arabic→Latin direction is documented in the text history.' }
      }
    ],
    references: [
      {
        id: 'ref-copenhaver-1992',
        tier: 'A',
        kind: 'translation',
        authors: 'Copenhaver, Brian P.',
        year: 1992,
        title: 'Hermetica: The Greek Corpus Hermeticum and the Latin Asclepius in a New English Translation',
        publisher: 'Cambridge University Press',
        url: null,
        relevance: { ar: 'الترجمة الإنجليزية القياسية مع المقدمة الأكاديمية ودراسة نقدية.', en: 'The standard English translation with a scholarly introduction and critical study.' }
      },
      {
        id: 'ref-fowden-1986',
        tier: 'D',
        kind: 'book',
        authors: 'Fowden, Garth',
        year: 1986,
        title: 'The Egyptian Hermes: A Historical Approach to the Late Pagan Mind',
        publisher: 'Princeton University Press',
        url: null,
        relevance: { ar: 'دراسة تاريخية لنمو الهرمسية في مصر الرومانية وصلاتها بالغنوصية والنيوبلاطونية.', en: 'Historical study of Hermetic growth in Roman Egypt and its links to Gnosticism and Neoplatonism.' }
      },
      {
        id: 'ref-bull-2018',
        tier: 'D',
        kind: 'book',
        authors: 'Bull, Christian H.',
        year: 2018,
        title: 'The Tradition of Hermes Trismegistus: The Egyptian Hermes as Religious Thinker in a Greek Setting',
        publisher: 'Brill',
        url: null,
        relevance: { ar: 'دراسة أكاديمية حديثة لتكوين التقليد الهيرمسي وسياقه الديني-الاجتماعي.', en: 'Recent academic study of the formation of the Hermetic tradition and its social-religious setting.' }
      },
      {
        id: 'ref-principe-2013',
        tier: 'D',
        kind: 'book',
        authors: 'Principe, Lawrence M.',
        year: 2013,
        title: 'The Secrets of Alchemy',
        publisher: 'University of Chicago Press',
        url: null,
        relevance: { ar: 'تاريخ أكاديمي للخيمياء يبيّن الاستمرارية الحقيقية والانقطاعات مع الكيمياء المبكرة.', en: 'Academic history of alchemy showing the real continuities and ruptures with early chemistry.' }
      },
      {
        id: 'ref-cambridge-hermetica',
        tier: 'C',
        kind: 'institutional',
        authors: 'University of Cambridge / Cambridge Core (مطبوعات)',
        year: 1992,
        title: 'طبعة كامبريدج للنصوص الهرمسية (Cambridge Classical Texts)',
        publisher: 'Cambridge University Press',
        url: 'https://www.cambridge.org/',
        relevance: { ar: 'الناشر الأكاديمي للطبعة المرجعية؛ رابط موثوق إلى الصفحة الرئيسية للمؤسسة (بدون رابط عميق مُتحقَّق منه).', en: 'Academic publisher of the reference edition; verified institutional homepage (no verified deep link).' }
      },
      {
        id: 'ref-hermetic-ficino-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات غامضة متداولة',
        year: null,
        title: 'ادعاء: «الهرمسية حاوية لعلم فيزيائي متقدّم سبق عصره»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: النصوص الهرمسية تعبيرات دينية-فلسفية؛ إسقاط «علم متقدّم» عليها قراءة رومانسية بلا سند تأريخي.',
          en: 'Tier F example: the Hermetic texts are religious-philosophical compositions; projecting "advanced science" onto them is a Romantic reading without historical warrant.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-dating-hermetica',
        text: { ar: 'نصوص الهرمس الإغريقي تألفت في مصر الرومانية في القرنين الثاني والثالث تقريباً.', en: 'The Greek Hermetic discourses were composed in Roman Egypt around the 2nd–3rd centuries CE.' },
        classification: 'SUPPORTED',
        basis: { ar: 'الأسلوب واللغة والسياق الاجتماعي ترجّح هذا النطاق؛ التواريخ الدقيقة للرسائل متفاوتة بين الباحثين.', en: 'Language, style and social context favour this range; precise dating of individual discourses varies among scholars.' }
      },
      {
        id: 'claim-thoth-hermes',
        text: { ar: 'التحوّل ثوثر←هرمس تريسميجستوس تطور ديني-ثقافي حقيقي في البيئة المصرية-الهلنستية.', en: 'The Thoth→Hermes Trismegistus synthesis is a genuine religious-cultural development in the Greco-Egyptian milieu.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'نقوش ونصوص وأدبيات تدريبية تشهده من القرن الرابع ق.م فصاعداً في مصر.', en: 'Inscriptions, texts and didactic literature attest it in Egypt from the 4th century BCE onward.' }
      },
      {
        id: 'claim-renaissance-influence',
        text: { ar: 'أثّرت ترجمة فيتشينو (1463) على الفلسفة والأكاديميات الأوروبية في عصر النهضة.', en: 'Ficino\'s 1463 translation shaped European Renaissance philosophy and academies.' },
        classification: 'SUPPORTED',
        basis: { ar: 'وثيقة الترجمة والرعاية ومراجع أدبيّة معاصرة موثقة؛ قياس «حجم الأثر» المطلق يبقى تقييمياً.', en: 'The translation, patronage and contemporary literary references are documented; measuring the absolute "scale of influence" remains evaluative.' }
      },
      {
        id: 'claim-ancient-science',
        text: { ar: 'الهرمسية تضمّن معرفة علمية متقدّمة (فيزياء/خيمياء) سبقت عصرها.', en: 'The Hermetica contained advanced scientific knowledge (physics/chemistry) ahead of its time.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'النصوص دينية-فلسفية؛ لا تحتوي على استقصاء تجريبي منهجي بمفهوم العلم الحديث.', en: 'The texts are religious-philosophical; they contain no methodical experimental inquiry in the modern sense of science.' }
      },
      {
        id: 'claim-emerald-source',
        text: { ar: '«الزمرد» نص أصلي مصري فرعوني الأصل.', en: 'The Emerald Tablet is an originally pharaonic-Egyptian text.' },
        classification: 'DEBATED',
        basis: { ar: 'الصيغ الموثقة عربية متأخرة؛ الأصل المصري الفرعوني افتراض غير مثبت، والنص يُقارَن بعناصر هلنستية-سورية متأخرة.', en: 'The attested recensions are late Arabic; a pharaonic origin is unestablished, and the text is compared with late Hellenistic-Syrian elements.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'التاريخية-الاجتماعية', en: 'Historical–social reading' },
        claim: { ar: 'الهرمسية فلسفة تطوّرة داخل مجتمعات مصر الرومانية المتنوعة، وليست «كتلة» واحدة ثابتة.', en: 'Hermeticism is a developing philosophy inside diverse Roman Egyptian communities, not a single fixed block.' },
        assessment: { ar: 'الاتجاه الأكاديمي الحديث (فودن، بول).', en: 'The modern academic direction (Fowden, Bull).' }
      },
      {
        school: { ar: 'القراءة الغامضة الحديثة', en: 'Modern esoteric reading' },
        claim: { ar: 'الهرمسية جزء من « Tradition الحكمة القديمة» السرية المستمرة إلى اليوم.', en: 'Hermeticism is part of a continuous secret "Perennial Wisdom" tradition alive to this day.' },
        assessment: { ar: 'تصنيف F كادعاء تاريخي؛ يُحلَّل كظاهرة استعادة (Renaissance/modern esotericism) لا كسلسلة متصلة موثقة.', en: 'Classified F as a historical claim; analysed as a phenomenon of revival rather than a documented unbroken chain.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-hermetic-gnostic',
        question: { ar: 'هل الهرمسية «غنوصية» أم تيار فلسفي مستقل بجانب الغنوصية؟', en: 'Is Hermeticism "Gnostic" or an independent philosophical stream beside Gnosticism?' },
        positions: [
          { side: { ar: 'القرابة', en: 'Kinship' }, summary: { ar: 'بويماندريس يشترك مع الغنوصية في نزول النفس وجسدها وخلاصها بالمعرفة.', en: 'Poimandres shares the descent-of-the-soul and salvation-through-knowledge pattern.' } },
          { side: { ar: 'الاختلاف', en: 'Difference' }, summary: { ar: 'الهرمسية تقبل الخلق كـ«جيد» (كون جيد) بعكس كثير من النصوص الغنوصية المناهضة للخلق.', en: 'Hermeticism affirms creation as "good", unlike much anti-cosmic Gnostic writing.' } }
        ]
      },
      {
        id: 'contradiction-science-alchemy',
        question: { ar: 'هل كانت الخيمياء «كيمياء مبكرة» أم نظام رمزي-تجريبي مختلط؟', en: 'Was alchemy "early chemistry" or a mixed symbolic-experimental system?' },
        positions: [
          { side: { ar: 'الاستمرارية', en: 'Continuity' }, summary: { ar: 'أدوات وعمليات فعلية (تقطير، تحليل، سبائك) انتقلت إلى الكيمياء المبكرة.', en: 'Real apparatus and operations (distillation, assays, alloys) passed into early chemistry.' } },
          { side: { ar: 'القطيعة الجزئية', en: 'Partial rupture' }, summary: { ar: 'الأهداف الرمزية-الروحية للخيمياء انتهت مع تغيّر الإطار المفاهيمي.', en: 'The spiritual-symbolic aims of alchemy ended with the conceptual shift.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'ما نسائج الهرمسية بالضبط مع دوائر الفلسفة والغنوسيس في الإسكندرية الرومانية؟', en: 'How exactly did Hermetic circles intersect with philosophical and Gnostic communities in Roman Alexandria?' },
      { ar: 'هل كانت الطبقة العربية من «الزمرد» انتقالاً من نص أقدم (يوناني/سوري) أم تركيب عربي مستقل؟', en: 'Was the Arabic Emerald layer a transmission from an older Greek/Syrian text or an independent Arabic composition?' },
      { ar: 'كيف تغيّرت صورة هرمس تريسميجستوس بين النقوش المصرية والطباعة الأوروبية؟', en: 'How did the image of Hermes Trismegistus change between Egyptian inscriptions and European print culture?' }
    ],
    related: ['maat-cosmic-order', 'platonic-forms-plotinus', 'gnosticism-nag-hammadi-library', 'kabbalah-zohar-sefirot']
  },

  /* ============================================================
   * 4. UPANISHADS & HINDU PHILOSOPHY
   * ============================================================ */
  {
    id: 'upanishads-brahman-atman',
    domainId: 'hindu',
    title: { ar: 'الأبانيشاد: براهمان والآدمان ومَهَمَّة التأريخ', en: 'The Upanishads: Brahman, Ātman and the Dating Problem' },
    period: { ar: 'التركيب: نحو 800–200 ق.م (تواريخ متنازع عليها بشدة)', en: 'Composition: c. 800–200 BCE (sharply disputed dates)' },
    summary: {
      ar: 'الأبانيشاد ختام الفيدا وتبدأ الحركة الفلسفية الهندية المكتوبة: تطوير مفهوم براهمان (الواقع الأقصى) وآدمان (الجوهر الفردي) وعلاقتهما. يعرض هذا الملف مصداقية النصوص والتواريخ المتنازع عليها، ويفصل بين الاقتباسات الفلسفية الموثقة والادعاءات «الميتافيزيقية المتطابقة مع الفيزياء الحديثة».',
      en: 'The Upanishads close the Vedic corpus and open written Indian philosophy: the development of brahman (ultimate reality) and ātman (individual essence) and their relation. The dossier addresses textual reliability and disputed dating, separating documented philosophical exchange from claims of "metaphysics matching modern physics".'
    },
    background: [
      {
        ar: 'تُصنَّف الأبانيشاد على مراحل: «القديمة» (برهادارانياكا، تشاندوجيا، إيشا، كينا، كاتا…) بلهجة سنسكريتية مبكرة، و«الأحدث» (ماندوكيا، ماندوكيا كاريكا، ميترية) بلغة وأفكار لاحقة. أقدم الطبقات تظهر أولاً كتعليقات طقسية ثم كبحث فلسفي عن «ما هو هذا؟» (kim idam?) و«من هو الآدمان؟».',
        en: 'The Upanishads are layered: the "early" group (Bṛhadāraṇyaka, Chāndogya, Īśā, Kena, Kaṭha…) in older Sanskrit, and later additions (Maitrī/Maṇḍūkya with Gauḍapāda\'s Kārikā, Mauṇḍukya) with later language and ideas. The earliest strata begin as ritual commentary turning into the philosophical inquiry "what is this?" and "who is the ātman?"'
      },
      {
        ar: 'الفصول المشهورة: تشاندوجيا 6.8 (تعليم «أنت هو» لـ«شفاكيتو» عبر مثال الملح) وبرهادارانياكا («نهيتي، نهيتي» — ليس هذا، ليس هذا). التاريخ التقليدي يربط النصوص بحكماء، لكن التواريخ الأكاديمية تتراوح بين القرن الثامن ق.م والقرن الثالث ق.م لطبقات مختلفة، والنقاش مفتوح.',
        en: 'Famous passages include Chāndogya 6.8 (the "thou art that" teaching to Śvetaketu through the salt example) and Bṛhadāraṇyaka ("neti, neti" — not this, not this). Traditional ascriptions attach the texts to sages, while academic dates range across the 8th–3rd centuries BCE for different layers, and the debate remains open.'
      },
      {
        ar: 'مجلد «يوغا سوترا» لبانتجالي و«البغافاد غيتا» (مصنّف لاحق في إطار مهابهاراتا) يطوّران الاتجاه نفسه: اليوغا كمنظومة انضباط ذهني، وال bhakti كطريق. تاريخ كلا النصوص متنازع عليه (الجيتا: بين القرنين الخامس ق.م والأول م تقريباً في التقديرات الأكاديمية).',
        en: 'Patañjali\'s Yoga Sūtras and the Bhagavad Gītā (a later composition embedded in the Mahābhārata) develop the same trajectory: yoga as a discipline of mind, and bhakti as a path. Both are disputed in date (the Gītā roughly between the 5th c. BCE and 1st c. CE in academic estimates).'
      }
    ],
    concepts: [
      {
        id: 'brahman',
        term: { ar: 'براهمان', en: 'Brahman' },
        definition: {
          ar: 'الواقع الأقصى غير المحدد بالصفات؛ في الأبانيشاد المبكرة «الوحدة خلف التنوع» التي يُوصف أحياناً بالوصف الإيجابي وأحياناً بالنفي (نيتشيتس).',
          en: 'Ultimate reality, unconditioned by qualities; in the early Upanishads "the one behind the many", sometimes described positively and sometimes only negatively (neti neti).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'atman',
        term: { ar: 'آدمان', en: 'Ātman' },
        definition: {
          ar: 'الجوهر الفردي (النفس/الذات)؛ علاقته ببراهمان هي محور المدارس اللاحقة: تطابق (advaita)، استمثال (viśiṣṭādvaita)، تضمين (dvaita) — تطور لاحق لا نص واحد.',
          en: 'The individual essence (self); its relation to brahman drives the later schools: identity (advaita), qualified non-difference (viśiṣṭādvaita), dualism (dvaita) — later developments, not a single text.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'tat-tvam-asi',
        term: { ar: '«أنت هو» (tat tvam asi)', en: '"Thou art that" (tat tvam asi)' },
        definition: {
          ar: 'أحد مفردات «الكلمات الست» في تشاندوجيا؛ التعليم يُقدَّم بمثال ذائب الملح: كما يذوب الملح في الماء ولا يُرى، كذلك الآدمان يذوب في الحقيقة دون أن يُعدَّل جوهره.',
          en: 'One of the "great sayings" of the Chāndogya; taught through the salt-in-water example: as dissolved salt is invisible yet present, so the ātman pervades reality without alteration of its essence.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'yoga-discipline',
        term: { ar: 'اليوغا (نظام الانضباط)', en: 'Yoga (the discipline)' },
        definition: {
          ar: '«يوغا تعريف ترويض العقول» (يوغا سوترا 1.2 صياغة شائعة) — ثمانية أركان من الممارسة الجسدية والذهنية؛ نص بانتجالي مؤرَّخ بشكل متنازع عليه (من القرن الرابع ق.م إلى القرن الخامس م في التقديرات).',
          en: '"Yoga is the stilling of the mind" (Yoga Sūtra 1.2, common rendering) — eight limbs of bodily and mental practice; the Sūtra text is variously dated (from the 4th c. BCE to the 5th c. CE in scholarly estimates).'
        },
        evidence: 'DEBATED'
      }
    ],
    originalTexts: [
      {
        id: 'brhadaranyaka',
        title: { ar: 'برهادارانياكا أبانيشاد', en: 'Bṛhadāraṇyaka Upaniṣad' },
        originalTitle: 'बृहदारण्यकोपनिषत्',
        lang: 'Sanskrit (Vedic)',
        era: 'من أقدم الطبقات نحو 800–600 ق.م (تقديرات متفاوتة)',
        preservedIn: 'مخطوطات لاحقة؛ طبعة نقديّة: Van Buitenen / Olivelle 1996',
        tier: 'A',
        note: { ar: 'أكبر الأبانيشاد القديمة؛ حوارات ياجنافالكيا و«نهيتي، نهيتي».', en: 'The largest early Upaniṣad; Yājñavalkya dialogues and the "neti neti" passages.' }
      },
      {
        id: 'chandogya',
        title: { ar: 'تشاندوجيا أبانيشاد', en: 'Chāndogya Upaniṣad' },
        originalTitle: 'छान्दोग्योपनिषत्',
        lang: 'Sanskrit (Vedic)',
        era: 'نحو 800–600 ق.م (تقديرات متفاوتة)',
        preservedIn: 'طبعة نقديّة وترجمة: Olivelle 1996',
        tier: 'A',
        note: { ar: 'الفصل 6 يحمل تعليم «أنت هو» ومثال الملح و«العالم كله مملوء بالحقيقة».', en: 'Chapter 6 carries the "thou art that" teaching, the salt example and the world "full of truth".' }
      },
      {
        id: 'yoga-sutras',
        title: { ar: 'يوغا سوترا لبانتجالي', en: 'Yoga Sūtras of Patañjali' },
        originalTitle: 'योगसूत्र',
        lang: 'Sanskrit (Classical)',
        era: 'التاريخ متنازع: من نحو 400 ق.م إلى 400 م',
        preservedIn: 'مخطوطات وشروح (فوياجا، وباسّا، وجياتا)؛ ترجمات أكاديمية حديثة',
        tier: 'A',
        note: { ar: '195 سوترا في أربعة باب؛ المصدر الأساسي لنظام الأصول الثمانية.', en: '195 aphorisms in four pādas; the primary source of the eight-limbed system.' }
      },
      {
        id: 'bhagavad-gita',
        title: { ar: 'البغافاد غيتا', en: 'Bhagavad Gītā' },
        originalTitle: 'भगवद्गीता',
        lang: 'Sanskrit',
        era: 'تأليف متأخر من الماهابهاراتا (تقديرات: 5 ق.م – 1 م)',
        preservedIn: 'ضمن الماهابهاراتا، الكتاب السادس؛ طبعات وترجمات عديدة',
        tier: 'A',
        note: { ar: 'حوار كريشنا وأرجونا يجمع كارما، جنانا و bhakti؛ نص كنسولوجي مؤسّس للهندوية لاحقاً.', en: 'Kṛṣṇa–Arjuna dialogue uniting karma, jñāna and bhakti; a foundational text for later Hinduism.' }
      }
    ],
    references: [
      {
        id: 'ref-olivelle-1996-early',
        tier: 'A',
        kind: 'translation',
        authors: 'Olivelle, Patrick (trans.)',
        year: 1996,
        title: 'The Early Upanishads: Annotated Text and Translation',
        publisher: 'Oxford University Press',
        url: null,
        relevance: { ar: 'الطبعة المرجعية للأبانيشاد المبكرة مع نص مصحح وترجمة وملاحظات تأريخية.', en: 'The reference edition of the early Upanishads with critically edited text, translation and dating notes.' }
      },
      {
        id: 'ref-olivelle-1996-upanishads',
        tier: 'A',
        kind: 'translation',
        authors: 'Olivelle, Patrick (trans.)',
        year: 1996,
        title: 'Upaniṣads (The World\'s Classics)',
        publisher: 'Oxford University Press',
        url: null,
        relevance: { ar: 'ترجمة إنجليزية حديثة شاملة للأبانيشاد المعنية بالدراسات الأكاديمية.', en: 'Modern comprehensive English translation of the Upanishads used in academic teaching.' }
      },
      {
        id: 'ref-doniger-2009',
        tier: 'D',
        kind: 'book',
        authors: 'Doniger, Wendy',
        year: 2009,
        title: 'The Hindus: An Alternative History',
        publisher: 'Penguin Press',
        url: null,
        relevance: { ar: 'تاريخ نقدي واسع للهندوية يعالج تأريخ النصوص والمدارس والآلهة.', en: 'Wide critical history of Hinduism addressing textual dating, schools and deities.' }
      },
      {
        id: 'ref-flood-1996',
        tier: 'D',
        kind: 'book',
        authors: 'Flood, Gavin',
        year: 1996,
        title: 'An Introduction to Hinduism',
        publisher: 'Cambridge University Press',
        url: null,
        relevance: { ar: 'مقدمة جامعية تجمع الخلفية التاريخية والنصوص والمدارس الفلسفية.', en: 'University introduction combining historical background, texts and philosophical schools.' }
      },
      {
        id: 'ref-bryant-2009',
        tier: 'D',
        kind: 'book',
        authors: 'Bryant, Edwin F. (trans. & commentator)',
        year: 2009,
        title: 'The Yoga Sūtras of Patañjali: A New Edition, Translation, and Commentary',
        publisher: 'North Point Press',
        url: null,
        relevance: { ar: 'ترجمة وشرح ليوغا سوترا مع مناقشة التأريخ والقراءات المتنافسة.', en: 'Translation and commentary on the Yoga Sūtras with discussion of dating and rival readings.' }
      },
      {
        id: 'ref-viveka-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «الأبانيشاد اكتشفت ميكانيكا الكم قبل 2000 عام»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: لا وجود لمنهجية قياس أو نماذج رياضية في النصوص؛ التطابق المزعوم يُبنى على تشبيهات عامة.',
          en: 'Tier F: the texts contain no measurement methodology or mathematical models; the claimed match rests on general analogies.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-core-teaching',
        text: { ar: 'تعاليم التطابق بين آدمان وبراهمان هي محور الأبانيشاد «القديمة».', en: 'The identity teaching of ātman and brahman is the core of the "early" Upanishads.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'تكرار المفردات في الطبقات المبكرة وعرضها كموضوع لحوارات الفصول الافتتاحية.', en: 'Repeated phrases across the early strata, presented as the topic of the opening dialogues.' }
      },
      {
        id: 'claim-dating',
        text: { ar: 'الأبانيشاد القديمة تألفت نحو 800–600 ق.م.', en: 'The early Upanishads were composed c. 800–600 BCE.' },
        classification: 'DEBATED',
        basis: { ar: 'التأريخ قائم على لغويات مقارنة وسلاسل تطور الفيدا؛ التقديرات الأكاديمية تختلف بمئات السنين، والنقاش مستمر.', en: 'Dating rests on comparative linguistics and Vedic evolution chains; scholarly estimates differ by centuries and the debate continues.' }
      },
      {
        id: 'claim-quantum-match',
        text: { ar: 'مبدأ «الوحدة» في الأبانيشاد يتطابق إثباتاً مع ميكانيكا الكم.', en: 'The Upanishadic "oneness" is provably identical with quantum mechanics.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'لا توجد معادلات أو تجارب في النصوص؛ التطابق ادّعاء بلاغي-تأويلي وليس نتيجة بحث.', en: 'The texts contain no equations or experiments; the match is a rhetorical-interpretive claim, not a research result.' }
      },
      {
        id: 'claim-yoga-efficacy',
        text: { ar: 'ممارسة اليوغا تحسّن صحة الجسد والذهن وفق تجارب سريرية.', en: 'Yoga practice improves physical and mental health according to clinical trials.' },
        classification: 'SUPPORTED',
        basis: { ar: 'تجارب سريرية وتحاليل بعدية موجودة لفوائد محدودة (ألم الظهر، القلق، المرونة)؛ حجم التأثير متوسط والدراسات غير متجانسة.', en: 'Clinical trials and meta-analyses exist for limited benefits (back pain, anxiety, flexibility); effect sizes are moderate and studies heterogeneous.' }
      },
      {
        id: 'claim-single-source-hinduism',
        text: { ar: 'الأبانيشاد «الوحيدة» مصدر الديانة الهندوية كلها.', en: 'The Upanishads are the single source of all Hinduism.' },
        classification: 'DEBATED',
        basis: { ar: 'الهندوية كائن متعدد المصادر (الإبيك، البورانا، التانترا، التقاليد الإقليمية)؛ حصر النصوص في الأبانيشاد تصحيح مبسط.', en: 'Hinduism is multi-sourced (epics, purāṇas, tantra, regional traditions); reducing it to the Upanishads is a simplification.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة اللاهوتية المتأخرة (أدفايتا)', en: 'Later theological reading (advaita)' },
        claim: { ar: 'شورانكارا (نحو 800 م) قرأ النصوص كتعليم لاهوتية للوحدة المطلقة، وبنى منظومة نظامية عليها.', en: 'Śaṅkara (c. 800 CE) read the texts as theological teaching of absolute non-duality and built a system on them.' },
        assessment: { ar: 'قراءة تاريخية مؤثرة لكنها تعبّر عن مرحلة لاحقة؛ لا تُختصر بها نصوص القرن الثامن ق.م.', en: 'An influential historical reading, but expressive of a later stage; it should not be projected back onto 8th-c.-BCE texts.' }
      },
      {
        school: { ar: 'القراءة المقارنة-النقدية', en: 'Comparative–critical reading' },
        claim: { ar: 'تشابهات مع الأفلاطونية والغنوصية تُناقش كمقارنات وظيفية أو تأثيرات محتملة، لا كوحدة أصلية.', en: 'Resemblances with Platonism and Gnosticism are treated as functional comparisons or possible influences, not as a single origin.' },
        assessment: { ar: 'المنهج المتبع في هذا الأطلس: التأثير يتطلب قناة تاريخية موثقة.', en: 'The method used in this atlas: influence requires a documented historical channel.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-upanishad-authorship',
        question: { ar: 'هل يمكن نسبة النصوص إلى «حكماء» مؤلفين فرديين أم هي تراكم جماعي؟', en: 'Can the texts be attributed to individual "sage authors" or are they communal accumulations?' },
        positions: [
          { side: { ar: 'التقليد المؤلف', en: 'Attributed authorship' }, summary: { ar: 'التقاليد تذكر أسماء (ياسكا، فايافاكا…) ويعمل الباحثون على استخراج «أنماط» التأليف.', en: 'Traditions name figures (Yāska, Vaiśampāyana…) and scholars extract compositional "profiles".' } },
          { side: { ar: 'التركيب التراكمي', en: 'Cumulative redaction' }, summary: { ar: 'النصوص المكتملة نتاج مراجعات وتحرير على مدى قرون، وأي «مؤلف فردي» غير مؤكد.', en: 'Finished texts are products of centuries of redaction; any single author is unverifiable.' } }
        ]
      },
      {
        id: 'contradiction-gita-date',
        question: { ar: 'متى كُتبت البغافاد غيتا فعلاً؟', en: 'When exactly was the Bhagavad Gītā composed?' },
        positions: [
          { side: { ar: 'تاريخ مبكر', en: 'Early date' }, summary: { ar: 'تقديرات نحو القرن الخامس ق.م مبنية على لغة النص وسياق الماهابهاراتا.', en: 'Estimates around the 5th c. BCE based on the language and Mahābhārata context.' } },
          { side: { ar: 'تاريخ متأخر', en: 'Late date' }, summary: { ar: 'تقديرات نحو القرن الأول ق.م–الم الأول م مبنية على تطور المفاهيم والمصطلحات.', en: 'Estimates around the 1st c. BCE–1st c. CE based on conceptual and terminological development.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل يمكن تأريخ الطبقات اللغوية للأبانيشاد بدقة أكبر عبر تحليل تطور الصيغ الفعلية؟', en: 'Can the linguistic strata of the Upanishads be dated more precisely through verbal-morphology analysis?' },
      { ar: 'كيف انتقلت مفردات «أنت هو» بين التقاليد (السياق المقارن مع اليونانية) دون افتراض نقل مباشر؟', en: 'How did "thou art that" motifs circulate across traditions without presuming direct transmission?' },
      { ar: 'ما حدود صلاحيات تجارب اليوغا السريرية المعاصرة لادعاءات التحول الروحي؟', en: 'How far can contemporary clinical yoga trials speak to claims of spiritual transformation?' }
    ],
    related: ['dharmic-mind-anatta-wuwei', 'platonic-forms-plotinus', 'consciousness-neural-correlates', 'epigenetics-inheritance-debate']
  }
];

export default TOPICS_PART1;
