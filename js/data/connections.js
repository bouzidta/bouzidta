/**
 * NINURTA KNOWLEDGE ATLAS — Knowledge-graph connections
 *
 * Every connection carries:
 *  - type: sharedMotif | influence | continuity | contrast | interpretation
 *  - bilingual explanation
 *  - supporting references (ids of references inside the two linked topics)
 *  - caution text for non-inference types: similarity must never be presented
 *    as proof of historical influence (platform rule).
 */

export const CONNECTIONS = [
  /* ---- Egypt ↔ Mesopotamia ---- */
  {
    id: 'conn-maat-gilgamesh-order',
    from: 'maat-cosmic-order',
    to: 'gilgamesh-flood-tradition',
    type: 'sharedMotif',
    title: { ar: 'النظام الكوني مقابل الفوضى في طرفي النهرين', en: 'Cosmic order vs chaos on the two rivers' },
    explanation: {
      ar: 'كلتا الحضارتين تبني إيديولوجيا سياسية حول «ما يحفظ النظام»: ماعت الفرعون في مصر، ودور الملوك والألهة في بلاد الرافدين. التشابه في الوظيفة السياسية حقيقي، لكن لا توجد قناة نقل موثقة بين النصوص المبكرة فيهما.',
      en: 'Both civilisations build a political ideology around "that which keeps order": pharaonic maꜥt in Egypt, and the roles of kings and gods in Mesopotamia. The functional resemblance is real, but no documented transmission channel exists between their earliest texts.'
    },
    caution: true,
    references: [
      { topicId: 'maat-cosmic-order', refId: 'ref-assmann-1990' },
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-oppenheim-1964' }
    ]
  },
  {
    id: 'conn-maat-flood-conduct',
    from: 'maat-cosmic-order',
    to: 'gilgamesh-flood-tradition',
    type: 'interpretation',
    title: { ar: 'الحكم الأخلاقي بعد الموت مقابل نجاة أوتنابشتيم', en: 'Post-mortem judgment vs Utnapishtim\'s survival' },
    explanation: {
      ar: 'مشهد الميزان المصري يقيّم السلوك الفردي بعد الموت، بينما نجاة أوتنابشتيم مسافة إلهية لا تقدّر أخلاقياً بالطريقة نفسها. المقارنة تُظهر اختلافاً في «من يُقيَّم» و«كيف» أكثر مما تُظهر تطابقاً.',
      en: 'The Egyptian scale judges individual conduct after death, while Utnapishtim\'s survival is a divine privilege not morally graded in the same way. The comparison reveals a difference in who judges and how, more than an identity.'
    },
    caution: true,
    references: [
      { topicId: 'maat-cosmic-order', refId: 'ref-hornung-1999' },
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-george-2003' }
    ]
  },

  /* ---- Egypt ↔ Hermeticism ---- */
  {
    id: 'conn-maat-thoth-hermes',
    from: 'maat-cosmic-order',
    to: 'hermetic-thoth-corpus',
    type: 'continuity',
    title: { ar: 'من ثوثر إلى هرمس تريسميجستوس', en: 'From Thoth to Hermes Trismegistus' },
    explanation: {
      ar: 'إله الكتابة والحكمة المصري ثوثر دمج مع هرمس الإغريقي في الشخصية الهيرمسية خلال العصر البطلمي. هذه استمرارية ثقافية موثقة بالنقاشات الأكاديمية والآثار، لا ادعاء بأن المحتوى الفلسفي الهرمسي «فرعوني» بحت.',
      en: 'The Egyptian god of writing and wisdom, Thoth, merged with Greek Hermes into the Hermetic figure during the Ptolemaic period. A continuity documented by scholarship and artefacts — not a claim that Hermetic philosophy is purely pharaonic.'
    },
    caution: false,
    references: [
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-fowden-1986' },
      { topicId: 'maat-cosmic-order', refId: 'ref-assmann-1990' }
    ]
  },

  /* ---- Egypt ↔ Greek philosophy ---- */
  {
    id: 'conn-maat-plato-contact',
    from: 'maat-cosmic-order',
    to: 'platonic-forms-plotinus',
    type: 'interpretation',
    title: { ar: 'أسطورة «رحلة أفلاطون إلى مصر»', en: 'The legend of Plato\'s journey to Egypt' },
    explanation: {
      ar: 'مصادر كلاسيكية لاحقة (ديوجينس لارتيوس وغيره) تروي زيارة أفلاطون لمصر؛ تُناقش كـ«خبر متداول» لا كحقيقة مؤكدة، وأي تأثير على «المثل» غير مثبت. الملفان يُعلَّمان كتشابه في السؤال عن «ما هو الأرقى» لا كسلسلة نقل.',
      en: 'Later classical sources (Diogenes Laertius and others) report Plato\'s visit to Egypt; treated as a circulating report, not a confirmed fact, and no influence on the Forms is established. The two dossiers are linked as a resemblance in asking "what is higher", not as a transmission chain.'
    },
    caution: true,
    references: [
      { topicId: 'maat-cosmic-order', refId: 'ref-lichtheim-ael' },
      { topicId: 'platonic-forms-plotinus', refId: 'ref-annas-1981' }
    ]
  },

  /* ---- Hermeticism ↔ Neoplatonism ---- */
  {
    id: 'conn-hermes-plotinus',
    from: 'hermetic-thoth-corpus',
    to: 'platonic-forms-plotinus',
    type: 'sharedMotif',
    title: { ar: 'الانبثاق والنفس في النصين', en: 'Emanation and soul in both texts' },
    explanation: {
      ar: 'النصوص الهرمسية والأنّيادات تتشارك لغة انحدار الوجود من العقل الكوني إلى المادة وعودة النفس عبر المعرفة. التشابه يُقرأ في الأدبيات كتجاور ثقافي في مصر-روما (فودن)، لا كنص منسوب للآخر.',
      en: 'Hermetic discourses and the Enneads share a language of descent from cosmic mind into matter and the soul\'s return through knowledge. The literature reads this as cultural adjacency in Roman Egypt (Fowden), not as one text deriving from the other.'
    },
    caution: true,
    references: [
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-fowden-1986' },
      { topicId: 'platonic-forms-plotinus', refId: 'ref-armstrong-loeb' }
    ]
  },

  /* ---- Hermeticism ↔ Gnosticism ---- */
  {
    id: 'conn-hermes-gnosis',
    from: 'hermetic-thoth-corpus',
    to: 'gnosticism-nag-hammadi-library',
    type: 'sharedMotif',
    title: { ar: 'بويماندريس ونصوص الغنوصيين: نزول النفس', en: 'Poimandres and Gnostic texts: the soul\'s descent' },
    explanation: {
      ar: 'الرسالة الأولى و«أسرار يوحنا» تتشاركان نزول النفس وسجنه في العالم والخلاص بالمعرفة؛ لكن الهرمسية ترى الخلق «جيداً» بعكس كثير من النصوص المناهضة للخلق — قرابتان متنازع في حدودهما.',
      en: 'Discourse I and the Apocryphon of John share the soul\'s descent, imprisonment and salvation through knowledge; but Hermeticism affirms creation as "good" unlike much anti-cosmic writing — a kinship whose boundaries are debated.'
    },
    caution: true,
    references: [
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-copenhaver-1992' },
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-layton-1987' }
    ]
  },

  /* ---- Hermeticism ↔ Kabbalah ---- */
  {
    id: 'conn-hermes-kabbalah-renaissance',
    from: 'hermetic-thoth-corpus',
    to: 'kabbalah-zohar-sefirot',
    type: 'influence',
    title: { ar: 'دائرة الفيكينو: الهرمسية والكابالا في عصر النهضة', en: 'Ficino\'s circle: Hermeticism and Kabbalah in the Renaissance' },
    explanation: {
      ar: 'ترجمة فيتشينو للنصوص الهرمسية (1463) واهتمامه المتزامن باليهودية الغامضة (عبر بيكو وروشلين) جعلا الحركتين تُدَرسان معاً في أوروبا النهضية. أثر موثق بالطبعات والمراسلات — هنا يُذكر التأثير لأن القناة موثقة.',
      en: 'Ficino\'s translation of the Hermetica (1463) and his parallel interest in Jewish mysticism (via Pico and Reuchlin) made the two currents study companions in Renaissance Europe. Influence is claimed here because the channel (print and correspondence) is documented.'
    },
    caution: false,
    references: [
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-bull-2018' },
      { topicId: 'kabbalah-zohar-sefirot', refId: 'ref-scholem-1941' }
    ]
  },

  /* ---- Gnosticism ↔ Kabbalah ---- */
  {
    id: 'conn-gnosis-kabbalah',
    from: 'gnosticism-nag-hammadi-library',
    to: 'kabbalah-zohar-sefirot',
    type: 'interpretation',
    title: { ar: 'هل تأثّرت الكابالا القروسطية بالغنوصية؟', en: 'Was medieval Kabbalah influenced by Gnosticism?' },
    explanation: {
      ar: 'تشابهات في الانبثاق و«الأب الأعلى» تُناقش كاحتمال تاريخي منذ شومل؛ الفجوة الزمنية والوثائقية كبيرة، وبعض الباحثين يرون استقلالاً أو تشابهاً مستقلاً. الحالة: تفسير نشط لا حسم.',
      en: 'Resemblances in emanation and a "highest father" have been discussed as a historical possibility since Scholem; the chronological and documentary gap is large, and some scholars see independence or independent resemblance. Status: active interpretation, not settlement.'
    },
    caution: true,
    references: [
      { topicId: 'kabbalah-zohar-sefirot', refId: 'ref-scholem-kabbalah' },
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-king-2003' }
    ]
  },

  /* ---- Gnosticism ↔ Neoplatonism ---- */
  {
    id: 'conn-plotinus-against-gnostics',
    from: 'gnosticism-nag-hammadi-library',
    to: 'platonic-forms-plotinus',
    type: 'contrast',
    title: { ar: 'بلاتينوس «ضد الغنوصيين» (الأنّيادات II.9)', en: 'Plotinus "Against the Gnostics" (Enneads II.9)' },
    explanation: {
      ar: 'بلاتينوس ينتقد في إنّياداته مجموعة يصفها بموقفها المعادي للعالم — دليل مباشر على تجاور المناظرات الفلسفية في القرن الثالث. هنا «التأثير»/التداخل موثق كنقاش معادٍ لا كقبول متبادل.',
      en: 'Plotinus criticises in Enneads II.9 a group he describes as anti-worldly — direct evidence of philosophical debate in the third century. Engagement is documented as adversarial, not as mutual acceptance.'
    },
    caution: false,
    references: [
      { topicId: 'platonic-forms-plotinus', refId: 'ref-mackenna' },
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-robinson-1977' }
    ]
  },

  /* ---- Gnosticism ↔ comparative mythology ---- */
  {
    id: 'conn-gnosis-monomyth',
    from: 'gnosticism-nag-hammadi-library',
    to: 'monomyth-critical-examination',
    type: 'interpretation',
    title: { ar: 'الغنوصية ضمن قراءات «الرحلة» الأسطورية', en: 'Gnosticism inside mythic "journey" readings' },
    explanation: {
      ar: 'قراءات كامبل واللاهوتيين الرمزيين تدمج أنماطاً غنوصية في «الرحلة الواحدة»؛ الملف النقدي يعلّم هذا كقراءة تأويلية لا كتحليل تاريخي للنصوص الغنوصية نفسها.',
      en: 'Campbell-style and symbolic-theological readings fold Gnostic patterns into the monomyth; the critical dossier marks this as an interpretive reading, not historical analysis of the Gnostic texts themselves.'
    },
    caution: true,
    references: [
      { topicId: 'monomyth-critical-examination', refId: 'ref-campbell-1949' },
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-williams-1996' }
    ]
  },

  /* ---- Upanishads ↔ Neoplatonism ---- */
  {
    id: 'conn-upanishads-plotinus',
    from: 'upanishads-brahman-atman',
    to: 'platonic-forms-plotinus',
    type: 'sharedMotif',
    title: { ar: 'براهمان والواحد: تطابق أم تشابه؟', en: 'Brahman and the One: identity or resemblance?' },
    explanation: {
      ar: 'قارن الباحثون بين «الواحد» بلاتينوس وبراهمان الأبانيشي: كلاهما واقع أقصى «ما وراء الوجود» الموصوف بالنفي. لا توجد قناة نقل موثقة بين النصين؛ الأدلة التاريخية على التأثير المباشر ضعيفة إلى حد عدمه.',
      en: 'Scholars compare Plotinus\'s One with the Upanishadic brahman: both an ultimate reality "beyond being" described negatively. No documented transmission channel exists between the texts; direct-influence evidence is weak to absent.'
    },
    caution: true,
    references: [
      { topicId: 'upanishads-brahman-atman', refId: 'ref-olivelle-1996-early' },
      { topicId: 'platonic-forms-plotinus', refId: 'ref-armstrong-loeb' }
    ]
  },

  /* ---- Upanishads ↔ Consciousness ---- */
  {
    id: 'conn-upanishads-consciousness',
    from: 'upanishads-brahman-atman',
    to: 'consciousness-neural-correlates',
    type: 'interpretation',
    title: { ar: 'من الأسئلة الميتافيزيقية إلى قياسات الوعي', en: 'From metaphysical questions to consciousness measurement' },
    explanation: {
      ar: 'أسئلة الأبانيشاد عن طبيعة الذات تُطرح اليوم بأسئلة تجريبية (NCC، التقارير الواعية). الربط هنا منهجي-تأويلي: الأسئلة تتشابه، لكن الأدوات والمعايير مختلفة جذرياً، والتطابق بين «براهمان» ونموذج عصبي ادعاء SPECULATIVE.',
      en: 'Upanishadic questions about the nature of self are today reframed experimentally (NCC, conscious report). The link is methodological-interpretive: questions resemble each other, but tools and standards differ radically, and equating brahman with a neural model is a SPECULATIVE claim.'
    },
    caution: true,
    references: [
      { topicId: 'upanishads-brahman-atman', refId: 'ref-viveka-f' },
      { topicId: 'consciousness-neural-correlates', refId: 'ref-crick-koch-1990' }
    ]
  },

  /* ---- Buddhism/Taoism ↔ Consciousness ---- */
  {
    id: 'conn-meditation-consciousness',
    from: 'dharmic-mind-anatta-wuwei',
    to: 'consciousness-neural-correlates',
    type: 'continuity',
    title: { ar: 'من ساتيباتانا إلى تجارب الانتباه', en: 'From satipaṭṭhāna to attention experiments' },
    explanation: {
      ar: 'الممارسات التأملية التراثية أُعيد تشكيلها كبروتوكولات تجريبية (MBSR) وقُيست تجاربياً. الاستمرارية في «الممارسة» موثقة؛ الأثر الروحي الواسع يبقى خارج ما تقيسه الدراسات الحالية.',
      en: 'Traditional meditation practices were reshaped into experimental protocols (MBSR) and measured in trials. Continuity in "practice" is documented; broad spiritual effects remain outside what current studies measure.'
    },
    caution: false,
    references: [
      { topicId: 'dharmic-mind-anatta-wuwei', refId: 'ref-goyal-2014' },
      { topicId: 'consciousness-neural-correlates', refId: 'ref-dehaene-1998' }
    ]
  },

  /* ---- Kabbalah ↔ Consciousness ---- */
  {
    id: 'conn-sefirot-psychology',
    from: 'kabbalah-zohar-sefirot',
    to: 'consciousness-neural-correlates',
    type: 'interpretation',
    title: { ar: 'السفيروت و«بنية النفس»: إسقاط معاصر', en: 'Sefirot and psychic structure: a modern projection' },
    explanation: {
      ar: 'قارن بعض الباحثين (من منظور يونغي) السفيروت ببنى نفسية؛ التصنيف العلمي لهذا الربط: SPECULATIVE — لا توجد آلية قابلة للقياس ولا استشهاد نصوياً تاريخياً يربط النصين.',
      en: 'Some scholars (Jungian frame) compare sefirot to psychic structures; the scientific classification of this link: SPECULATIVE — no measurable mechanism and no historical textual connection between the texts.'
    },
    caution: true,
    references: [
      { topicId: 'kabbalah-zohar-sefirot', refId: 'ref-idel-1988' },
      { topicId: 'consciousness-neural-correlates', refId: 'ref-chalmers-1995' }
    ]
  },

  /* ---- Upanishads ↔ Epigenetics ---- */
  {
    id: 'conn-karma-epigenetics',
    from: 'upanishads-brahman-atman',
    to: 'epigenetics-inheritance-debate',
    type: 'interpretation',
    title: { ar: '«كارما» والوراثة فوق الجينية: تشبيه غير إثبات', en: 'Karma and epigenetics: analogy, not proof' },
    explanation: {
      ar: 'تشيع مقارنات بين «كارما» و«الوراثة البيئية عبر الجيل»؛ الوراثة فوق الجينية في الإنسان محدودة والمقابلة مع كارما رمزية-تأويلية. التصنيف: SPECULATIVE/SYMBOLIC حسب الصياغة.',
      en: 'Popular comparisons pair karma with "environmental inheritance across generations"; human epigenetic inheritance is limited, and the karma parallel is symbolic-interpretive. Classification: SPECULATIVE/SYMBOLIC depending on phrasing.'
    },
    caution: true,
    references: [
      { topicId: 'epigenetics-inheritance-debate', refId: 'ref-lamarck-revived-f' },
      { topicId: 'upanishads-brahman-atman', refId: 'ref-doniger-2009' }
    ]
  },

  /* ---- Consciousness ↔ Epigenetics ---- */
  {
    id: 'conn-epigenetics-brain',
    from: 'epigenetics-inheritance-debate',
    to: 'consciousness-neural-correlates',
    type: 'continuity',
    title: { ar: 'البيئة المبكرة وبناء الدماغ', en: 'Early environment and brain construction' },
    explanation: {
      ar: 'التعديلات فوق الجينية تؤثر في تطوير الجهاز العصبي ضمن الحياة (الحمل، الطفولة المبكرة) — مجال بحثي موثق يربط المجالين دون ادعاءات «وراثة الوعي».',
      en: 'Epigenetic modifications affect nervous-system development within a lifetime (prenatal, early childhood) — a documented research bridge between the fields, without any "inheritance of consciousness" claims.'
    },
    caution: false,
    references: [
      { topicId: 'epigenetics-inheritance-debate', refId: 'ref-waterland-jirtle-2003' },
      { topicId: 'consciousness-neural-correlates', refId: 'ref-fristoni-2010' }
    ]
  },

  /* ---- Mesopotamia ↔ Cosmology ---- */
  {
    id: 'conn-babylonian-astronomy',
    from: 'gilgamesh-flood-tradition',
    to: 'cosmology-cmb-evidence',
    type: 'continuity',
    title: { ar: 'من التقويمات البابلية إلى الفيزياء الفلكية', en: 'From Babylonian calendars to astrophysical physics' },
    explanation: {
      ar: 'ملاحظات البابليين الفلكية (مرشّحة عبر مصادر لاحقة) ساهمت في تطوير الفلك اليوناني؛ الاستمرارية المؤسساتية للرصد موثقة. لا يعني ذلك أن النماذج الكونية الحديثة «منبثقة» عن المعتقدات الأسطورية للطوفان.',
      en: 'Babylonian astronomical observations (attested through later sources) fed Greek astronomy; the institutional continuity of observation is documented. This does not make modern cosmological models "descended" from flood mythology.'
    },
    caution: true,
    references: [
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-bottéro-1992' },
      { topicId: 'cosmology-cmb-evidence', refId: 'ref-hubble-1929' }
    ]
  },

  /* ---- Mesopotamia ↔ comparative mythology ---- */
  {
    id: 'conn-gilgamesh-monomyth',
    from: 'gilgamesh-flood-tradition',
    to: 'monomyth-critical-examination',
    type: 'interpretation',
    title: { ar: 'غلغيش ضمن «الرحلة الواحدة»', en: 'Gilgamesh inside the monomyth' },
    explanation: {
      ar: 'كامبل والباحثون اللاحقون يدرجون رحلة غلغيش في النمط الثلاثي؛ كمثال على قراءة وصفية مفيدة تاريخياً لكنها لا تُثبّت انتقالاً من/إلى أساطير أخرى.',
      en: 'Campbell and later scholars place Gilgamesh\'s journey in the three-stage pattern; a useful descriptive reading historically, but one that proves no transfer to or from other mythologies.'
    },
    caution: true,
    references: [
      { topicId: 'monomyth-critical-examination', refId: 'ref-campbell-1949' },
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-george-2003' }
    ]
  },

  /* ---- Buddhism ↔ comparative mythology ---- */
  {
    id: 'conn-buddha-monomyth',
    from: 'dharmic-mind-anatta-wuwei',
    to: 'monomyth-critical-examination',
    type: 'interpretation',
    title: { ar: 'سيرة بوذا في قراءات «البطل»', en: 'The Buddha\'s story in "hero" readings' },
    explanation: {
      ar: 'كامبل يقرأ سيرة البوذا كرحلة انفصال-تبديل-عودة؛ قراءة تأويلية أثّرت في الثقافة الشعبية، بينما المصادر البوذية تُحلَّل بمعايير تاريخية-نصوصية مختلفة.',
      en: 'Campbell reads the Buddha\'s life as departure–initiation–return; an interpretive reading that shaped popular culture, while Buddhist sources are analysed by different textual-historical criteria.'
    },
    caution: true,
    references: [
      { topicId: 'monomyth-critical-examination', refId: 'ref-segal-1987' },
      { topicId: 'dharmic-mind-anatta-wuwei', refId: 'ref-gombrich-2005' }
    ]
  },

  /* ---- Cosmology ↔ comparative mythology ---- */
  {
    id: 'conn-flood-creation-modern',
    from: 'cosmology-cmb-evidence',
    to: 'monomyth-critical-examination',
    type: 'sharedMotif',
    title: { ar: 'قصص «البداية» والنموذج الكبير: قراءة رمزية', en: 'Origin stories and the Big Bang: symbolic reading' },
    explanation: {
      ar: 'تشيع مقارنات بين أساطير الخلق و«الانفجار العظيم»؛ الاختلاف الجوهري: النموذج الكبير قابل للاختبار بقياسات (CMB، BBN)، والأساطير نصوص ثقافية. أي «تطابق» هنا SYMBOLIC لا دليلاً علمياً.',
      en: 'Comparisons between creation myths and the "Big Bang" are popular; the essential difference: the Big Bang model is testable through measurements (CMB, BBN), while myths are cultural texts. Any "match" here is SYMBOLIC, not scientific evidence.'
    },
    caution: true,
    references: [
      { topicId: 'cosmology-cmb-evidence', refId: 'ref-planck-2018' },
      { topicId: 'monomyth-critical-examination', refId: 'ref-monmyth-universal-f' }
    ]
  },

  /* ---- Cosmology ↔ Neoplatonism ---- */
  {
    id: 'conn-emanation-cosmology',
    from: 'platonic-forms-plotinus',
    to: 'cosmology-cmb-evidence',
    type: 'contrast',
    title: { ar: 'الانبثاق الفلسفي مقابل الكونيات التجريبية', en: 'Philosophical emanation vs experimental cosmology' },
    explanation: {
      ar: 'الانبثاق نيوبلاطوني «ترتيب وجودي» غير قابل للقياس، بينما كونيات ما بعد بلانك تُبنى على ملاحظات وتنبؤات كمّية. المقارنة هنا للفروق المنهجية أكثر من التشابهات اللفظية.',
      en: 'Neoplatonic emanation is an unmeasurable ontological ordering, while post-Planck cosmology is built on observations and quantitative predictions. The comparison highlights methodological differences over verbal resemblances.'
    },
    caution: true,
    references: [
      { topicId: 'platonic-forms-plotinus', refId: 'ref-sep-plotinus' },
      { topicId: 'cosmology-cmb-evidence', refId: 'ref-carroll-2003' }
    ]
  },

  /* ---- Ma'at ↔ Comparative mythology ---- */
  {
    id: 'conn-maat-monomyth',
    from: 'maat-cosmic-order',
    to: 'monomyth-critical-examination',
    type: 'contrast',
    title: { ar: 'ماعت خارج «الرحلة»: حدود النموذج', en: 'Maꜥt outside the "journey": limits of the model' },
    explanation: {
      ar: 'إيديولوجيا ماعت ليست «حكاية بطل»؛ إدراجها القسري في النماذج الجامعة يكشف أخطاء التعميم المنهجي في القراءات الشعبية للأسطورة المقارنة.',
      en: 'The maꜥt ideology is not a "hero story"; its forced inclusion in universal models exposes the methodological over-generalisation of popular comparative myth readings.'
    },
    caution: true,
    references: [
      { topicId: 'monomyth-critical-examination', refId: 'ref-propp-1928' },
      { topicId: 'maat-cosmic-order', refId: 'ref-schwaller-f' }
    ]
  },

  /* ---- Epigenetics ↔ comparative mythology (history of ideas) ---- */
  {
    id: 'conn-lamarck-monomyth',
    from: 'epigenetics-inheritance-debate',
    to: 'monomyth-critical-examination',
    type: 'contrast',
    title: { ar: 'من الأساطر إلى «الادعاءات البيولوجية»: فصل الدليل', en: 'From myths to "biological claims": separating evidence' },
    explanation: {
      ar: 'الادعاء بأن «أساطير التوريث تعكس معرفة بيولوجية قديمة» (مثل «ميراث الأجداد» في حكايات شعبية) تصنيفه SPECULATIVE: التشابه السردي لا يُثبت معرفة علمية مفقودة.',
      en: 'The claim that "inheritance myths reflect ancient biological knowledge" (e.g., grandparent-legacy folk tales) is classified SPECULATIVE: narrative resemblance does not prove lost scientific knowledge.'
    },
    caution: true,
    references: [
      { topicId: 'epigenetics-inheritance-debate', refId: 'ref-jablonka-lamb-2005' },
      { topicId: 'monomyth-critical-examination', refId: 'ref-eliade-1957' }
    ]
  },

  /* ---- Kabbalah ↔ comparative mythology ---- */
  {
    id: 'conn-kabbalah-comparative',
    from: 'kabbalah-zohar-sefirot',
    to: 'monomyth-critical-examination',
    type: 'interpretation',
    title: { ar: 'قراءات «رمزية عالمية» للكابالا', en: 'Universal-symbolic readings of the Kabbalah' },
    explanation: {
      ar: 'بعض القراءات الحديثة تقرأ السفيروت كـ«أسطورة خلق عالمية»؛ قراءة رمزية مسموحة ضمن SYMBOLIC، لكنها لا تُقدَّم كتفسير تاريخي لليهودية القروسطية.',
      en: 'Some modern readings treat the sefirot as a "universal creation myth"; an admissible SYMBOLIC reading, but not presented as a historical explanation of medieval Judaism.'
    },
    caution: true,
    references: [
      { topicId: 'kabbalah-zohar-sefirot', refId: 'ref-matt-zohar' },
      { topicId: 'monomyth-critical-examination', refId: 'ref-campbell-1949' }
    ]
  },

  /* ---- Consciousness ↔ Neoplatonism ---- */
  {
    id: 'conn-consciousness-one',
    from: 'consciousness-neural-correlates',
    to: 'platonic-forms-plotinus',
    type: 'interpretation',
    title: { ar: '«العقل الكوني» ونظريات الوعي الحديثة', en: '"Cosmic mind" and modern theories of consciousness' },
    explanation: {
      ar: 'مقارنات شائعة بين «عقل بلاتينوس الكوني» وGNW/IIT؛ الفارق: النظريات الحديثة تُبنى على بيانات عصبية قابلة للقياس، والنيوبلاطونية إطار ميتافيزيقي. الربط تصنيفه SYMBOLIC.',
      en: 'Popular comparisons pair Plotinus\'s cosmic mind with GNW/IIT; the difference: modern theories are built on measurable neural data, Neoplatonism is a metaphysical frame. The link is classified SYMBOLIC.'
    },
    caution: true,
    references: [
      { topicId: 'consciousness-neural-correlates', refId: 'ref-tononi-2004' },
      { topicId: 'platonic-forms-plotinus', refId: 'ref-mackenna' }
    ]
  },

  /* ---- Hermeticism ↔ Epigenetics: alchemy → chemistry → molecular biology (contrast) ---- */
  {
    id: 'conn-alchemy-science',
    from: 'hermetic-thoth-corpus',
    to: 'epigenetics-inheritance-debate',
    type: 'contrast',
    title: { ar: 'من الرموز الخيميائية إلى الكيمياء الجزيئية: قطيعة ومنهج', en: 'From alchemical symbols to molecular chemistry: rupture of method' },
    explanation: {
      ar: 'الخيمياء الهرمسية تستخدم رموزاً ومقاصد روحية؛ البيولوجيا الجزيئية المعاصرة تُعرف ببروتوكولات قابلة للتكرار. الجسر التاريخي (الأدوات) موجود، لكن المنهج المعرفي مختلف جوهرياً.',
      en: 'Hermetic alchemy uses symbols and spiritual aims; contemporary molecular biology is defined by reproducible protocols. A historical bridge (apparatus) exists, but the epistemic method differs in kind.'
    },
    caution: true,
    references: [
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-principe-2013' },
      { topicId: 'epigenetics-inheritance-debate', refId: 'ref-darwin-1859' }
    ]
  },

  /* ---- Upanishads ↔ Buddhism/Taoism ---- */
  {
    id: 'conn-upanishads-dharmic',
    from: 'upanishads-brahman-atman',
    to: 'dharmic-mind-anatta-wuwei',
    type: 'contrast',
    title: { ar: 'الآدمان مقابل اللاذات: حوار هندي داخلي', en: 'Ātman vs anattā: an internal Indian dialogue' },
    explanation: {
      ar: 'البوذية نشأت في بيئة أبانيشادية وعكست مفهوم الآدمان بنقد اللاذات؛ هنا تداخل تاريخي-فكري موثق داخل الهند، بخلاف المقارنات بين الثقافات البعيدة.',
      en: 'Buddhism arose in an Upanishadic environment and answered the ātman concept with the critique of non-self; a documented intellectual interaction inside India, unlike far-cross-cultural comparisons.'
    },
    caution: false,
    references: [
      { topicId: 'upanishads-brahman-atman', refId: 'ref-flood-1996' },
      { topicId: 'dharmic-mind-anatta-wuwei', refId: 'ref-keown-1997' }
    ]
  },

  /* ---- Gnosticism ↔ Upanishads (old diffusion claim, F-tier) ---- */
  {
    id: 'conn-gnosis-upanishads-f',
    from: 'gnosticism-nag-hammadi-library',
    to: 'upanishads-brahman-atman',
    type: 'sharedMotif',
    title: { ar: 'فرضية «الغنوصية من الهند» — ادعاء ضعيف', en: '"Gnosticism from India" — a weak claim' },
    explanation: {
      ar: 'فرضية قديمة ترى تأثيراً هندياً في الغنوصية عبر الإسكندرية-البخارية؛ لا قنوات نصية موثقة، والاختلافات المنهجية العميقة أقوى من التشابهات. التصنيف: SPECULATIVE (F).',
      en: 'An old hypothesis posits Indian influence on Gnosticism via Alexandria–Bactria; no textual channels are documented, and deep methodological differences outweigh the resemblances. Classification: SPECULATIVE (F).'
    },
    caution: true,
    references: [
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-buddhism-gnosticism-f' },
      { topicId: 'upanishads-brahman-atman', refId: 'ref-olivelle-1996-upanishads' }
    ]
  },

  /* ---- Mesopotamia ↔ Hermeticism (transmission of texts) ---- */
  {
    id: 'conn-mesopotamia-hermes',
    from: 'gilgamesh-flood-tradition',
    to: 'hermetic-thoth-corpus',
    type: 'continuity',
    title: { ar: 'سياق الترجمة الشرقي-الغربي في القرون الوسطى', en: 'The medieval eastern–western translation context' },
    explanation: {
      ar: 'النصوص المسمارية نقلت جزئياً إلى التراث اليوناني-الهلنستي (قصص الطوفان، التنجيم)، والهرمسية نشأت في بيئة متعددة اللغات؛ الاستمرارية هنا في «ثقافة الترجمة» لا في محتوى واحد.',
      en: 'Cuneiform texts passed partly into the Greco-Hellenistic heritage (flood tales, divination), and Hermeticism arose in a multilingual milieu; the continuity is in "translation culture", not in a single content.'
    },
    caution: true,
    references: [
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-kramer-1956' },
      { topicId: 'hermetic-thoth-corpus', refId: 'ref-copenhaver-1992' }
    ]
  },

  /* ---- Ma'at ↔ Kabbalah (weak motif, cautious) ---- */
  {
    id: 'conn-maat-kabbalah-motif',
    from: 'maat-cosmic-order',
    to: 'kabbalah-zohar-sefirot',
    type: 'sharedMotif',
    title: { ar: '«الميزان» في التقليدين: رمز مشترك لا سلسلة نقل', en: 'The "balance" in both traditions: shared symbol, no chain' },
    explanation: {
      ar: 'مشهد الميزان المصري و«ميزان» الباهير رمزان للحكم الكوني؛ التشابه الرمزي واسع الانتشار ثقافياً ولا يُثبت انتقالاً مباشراً بين النصين.',
      en: 'The Egyptian scale and the Bahir\'s "balance" are symbols of cosmic judgment; such symbolic resemblance is widespread culturally and proves no direct transmission between the texts.'
    },
    caution: true,
    references: [
      { topicId: 'maat-cosmic-order', refId: 'ref-hornung-1999' },
      { topicId: 'kabbalah-zohar-sefirot', refId: 'ref-scholem-1941' }
    ]
  },

  /* ---- Epigenetics ↔ Cosmology (methodological contrast) ---- */
  {
    id: 'conn-method-contrast',
    from: 'epigenetics-inheritance-debate',
    to: 'cosmology-cmb-evidence',
    type: 'contrast',
    title: { ar: 'مستويات الدليل: مراقبة إنسانية مقابل قياس كوني', en: 'Levels of evidence: human observation vs cosmic measurement' },
    explanation: {
      ar: 'مقارنة منهجية: كونيات CMB تملك قنوات قياس مستقلة متعددة، بينما الوراثة فوق الجينية في البشرية تعتمد دراسات ارتباطية. الفارق يوضح لماذا التصنيفات تختلف بين المجالين.',
      en: 'A methodological comparison: CMB cosmology has multiple independent measurement channels, while human epigenetics leans on observational studies. The gap explains why classifications differ between the fields.'
    },
    caution: false,
    references: [
      { topicId: 'cosmology-cmb-evidence', refId: 'ref-penzias-wilson-1965' },
      { topicId: 'epigenetics-inheritance-debate', refId: 'ref-heijmans-2008' }
    ]
  },

  /* ---- Consciousness ↔ comparative mythology ---- */
  {
    id: 'conn-jung-monomyth',
    from: 'consciousness-neural-correlates',
    to: 'monomyth-critical-examination',
    type: 'interpretation',
    title: { ar: '«العقل الجمعي»: بين علم النفس والأساطرة', en: 'The collective unconscious: psychology vs myth' },
    explanation: {
      ar: 'إطار يونغ-كامبل يربط الأنماط الأسطورية ببنى نفسية عامة؛ الملف العصبي يصنّفه SYMBOLIC: لا توجد فرضية قابلة للاختبار تربط «الأنماط» بآليات عصبية محددة.',
      en: 'The Jung–Campbell frame links mythic patterns to general psychic structures; the neuroscience dossier classifies it SYMBOLIC: no testable hypothesis ties "patterns" to specific neural mechanisms.'
    },
    caution: true,
    references: [
      { topicId: 'monomyth-critical-examination', refId: 'ref-segal-1987' },
      { topicId: 'consciousness-neural-correlates', refId: 'ref-chalmers-1995' }
    ]
  },

  /* ---- Mesopotamia ↔ Gnosticism (divine council motif) ---- */
  {
    id: 'conn-divine-council',
    from: 'gilgamesh-flood-tradition',
    to: 'gnosticism-nag-hammadi-library',
    type: 'sharedMotif',
    title: { ar: 'المجلس الإلهي والآرشونات: تشابه وظيفي', en: 'Divine council and archons: functional resemblance' },
    explanation: {
      ar: 'المجالس الإلهية في النصوص المسمارية و«الآرشونات» الحاكمة في نصوص الغنوصيين كلاهما «سلطة عليا فوق العالم»؛ التشابه الوظيفي موثق، والنقل المباشر غير مثبت.',
      en: 'Divine councils in Mesopotamian texts and the ruling "archons" in Gnostic texts are both "higher authority over the world"; the functional resemblance is documented, direct transmission is not.'
    },
    caution: true,
    references: [
      { topicId: 'gilgamesh-flood-tradition', refId: 'ref-bottéro-1992' },
      { topicId: 'gnosticism-nag-hammadi-library', refId: 'ref-layton-1987' }
    ]
  }
];

export default CONNECTIONS;
