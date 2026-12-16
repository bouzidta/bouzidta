/**
 * NINURTA KNOWLEDGE ATLAS — Research dataset, part 3
 * Domains 9–12: Consciousness · Epigenetics · Cosmology · Comparative Mythology
 */

export const TOPICS_PART3 = [
  /* ============================================================
   * 9. CONSCIOUSNESS, NEUROSCIENCE & PSYCHOLOGY
   * ============================================================ */
  {
    id: 'consciousness-neural-correlates',
    domainId: 'consciousness',
    title: { ar: 'الوعي: الأوجه العصبية والنظريات الكبرى', en: 'Consciousness: Neural Correlates & Major Theories' },
    period: { ar: 'من أعمال كريك وكوخ (1990) إلى نظريات القرن الحادي والعشرين', en: 'From Crick & Koch (1990) to twenty-first-century theories' },
    summary: {
      ar: 'ملف يفصل ثلاثة مستويات: ما تثبته الأبحاث العصبية (الأوجه العصبية للوعي، معالجة غير واعية)، ما تقدّمه النظريات الكبرى (GNW، IIT، Orch-OR) كفرضيات، وما يبقى «المشكلة الصعبة» غير المحلولة. كل ادعاء مصنَّف بحسب نوع دعمه فعلياً.',
      en: 'A dossier separating three levels: what neuroscience establishes (neural correlates, unconscious processing), what the major theories offer (GNW, IIT, Orch-OR) as hypotheses, and what remains as the unsolved "hard problem". Every claim is classified by the kind of support it actually has.'
    },
    background: [
      {
        ar: 'عام 1990 اقترح فرانسيس كريك وكريستوف كوخ البحث عن «الأوجه العصبية للوعي» (NCC): أقل مجموعة من العمليات العصبية تكفي لظاهرة واعية واحدة. هذا الإطار جعل الوعي موضوعاً قابلاً للاختبار جزئياً، وفتح مساراً للتجارب (المقارنة بين الوعي وعدم الوعي، التخدير العام، النوم، النوبات).',
        en: 'In 1990 Francis Crick and Christof Koch proposed searching for the "neural correlates of consciousness" (NCC): the minimal neural processes sufficient for one conscious phenomenon. The framework made consciousness partly testable and opened experimental routes (awareness vs no-awareness contrasts, anaesthesia, sleep, seizures).'
      },
      {
        ar: 'النظريات الكبرى: «الورشة العصبية العالمية» (GNW) ل دوهين وشانجيو ترى الوعي بتجلّي معلوماتية واسعة النطاق عبر الشبكات الأمامية الخلفية؛ «تكامل المعلومات» (IIT) لطونيوني تعرّف الوعي باستقلال المعلومات (Φ) وتتنبّأ ببنى معينة؛ «التنسيق الكمّي في الميكروتوبولات» (Orch-OR) لبيروز وهاميروف تربط الوعي بعمليات كمّية — وهي الأكثر جدلاً في تيارات الفيزياء والأعصاب.',
        en: 'Major theories: Global Neuronal Workspace (GNW, Dehaene & Changeux) sees consciousness as wide-scale information broadcast across fronto-parietal networks; Integrated Information Theory (IIT, Tononi) defines consciousness by integrated information (Φ) and makes specific structural predictions; Orchestrated Objective Reduction (Orch-OR, Penrose & Hameroff) ties consciousness to quantum processes — the most contested of the three in physics and neuroscience circles.'
      },
      {
        ar: '«المشكلة الصعبة» (تشالمرز 1995) تشير إلى الفجوة بين آليات الدماغ القابلة للقياس والتجربة الموضوعية للإدراك؛ لا تحلّها أي نظرية عصرية حالية بشكل مقنع، وهذا الوضع موصوف في الأدبيات العلمية كمشكلة مفتوحة لا كفشل تجريبي واحد.',
        en: 'The "hard problem" (Chalmers, 1995) marks the gap between measurable brain mechanisms and the subjective character of experience; no current theory solves it convincingly, and the literature describes it as an open problem rather than a single experimental failure.'
      }
    ],
    concepts: [
      {
        id: 'ncc',
        term: { ar: 'الأوجه العصبية للوعي (NCC)', en: 'Neural correlates of consciousness (NCC)' },
        definition: {
          ar: 'أقل ترتيب عصبي يكفي لظاهرة واعية واحدة؛ مفهوم تحفّظي يتجنب ادعاءات «السببية الكاملة» ويسمح بتصميم تجارب مقارنة.',
          en: 'The minimal neural ordering sufficient for one conscious phenomenon; a conservative concept avoiding "full causation" claims and enabling comparative experiments.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'gnw',
        term: { ar: 'الورشة العصبية العالمية (GNW)', en: 'Global Neuronal Workspace (GNW)' },
        definition: {
          ar: 'الوصول إلى «المساحة العالمية» عبر التثبيت الانتباهي يجعل المعلومة متاحة للتقارير والاستدعاء؛ نظرية معلوماتية-سلوكية بتوقعات قابلة للاختبار (التباطؤ، العتبات).',
          en: 'Access to the "global workspace" via attentional ignition makes information available for report and recall; an information-behavioural theory with testable predictions (delays, thresholds).'
        },
        evidence: 'HYPOTHESIS'
      },
      {
        id: 'iit',
        term: { ar: 'تكامل المعلومات (IIT)', en: 'Integrated Information Theory (IIT)' },
        definition: {
          ar: 'الوعي يقاس بـΦ (كمّ التكامل)؛ النظرية تتنبّأ بوعي بعض الأنظمة الحسابية وتجاهَل تقارير السلوك — تنبّؤات خاضعة لاختبار لكنها مثيرة للجدل عملياً.',
          en: 'Consciousness is measured by Φ (integrated information); the theory predicts consciousness in some computing systems while discounting behavioural reports — testable but practically controversial predictions.'
        },
        evidence: 'HYPOTHESIS'
      },
      {
        id: 'orch-or',
        term: { ar: 'التنسيق الكمّي في الميكروتوبولات (Orch-OR)', en: 'Orchestrated objective reduction (Orch-OR)' },
        definition: {
          ar: 'فرضية تربط الوعي بانهيارات كمّية مُنسَّقة داخل الميكروتوبولات العصبية؛ ناقدها (منها تقييم أزمنة التفكك الكمّي في البيئة الدماغية) يرونها غير متوافقة مع الفيزياء المعروفة — تصنيفها: HYPOTHESIS مثيرة للجدل.',
          en: 'A hypothesis linking consciousness to orchestrated quantum collapses in neural microtubules; critics (including analyses of decoherence timescales in brain conditions) argue it conflicts with known physics — classification: contested HYPOTHESIS.'
        },
        evidence: 'HYPOTHESIS'
      },
      {
        id: 'unconscious-processing',
        term: { ar: 'المعالجة غير الواعية', en: 'Unconscious processing' },
        definition: {
          ar: 'أمثلة موثّقة: الإبصار الكفاف (blindsight)، الأعمى الوجداني، معالجة تحت العتبة، وتأثيرات التخدير؛ تُثبت أن المعالجة العصبية الواسعة تحدث دون وعي موضوعي.',
          en: 'Documented cases: blindsight, affective blindsight, subliminal processing, and anaesthesia effects; they establish that extensive neural processing occurs without subjective awareness.'
        },
        evidence: 'ESTABLISHED'
      }
    ],
    originalTexts: [
      {
        id: 'frankfurt-report',
        title: { ar: 'النص التأسيسي: برنامج بحث الأوجه العصبية', en: 'Foundational text: the NCC research programme' },
        originalTitle: 'Crick & Koch (1990) — Towards a neurobiological theory of consciousness',
        lang: 'English (research literature)',
        era: '1990',
        preservedIn: 'Seminars in the Neurosciences (ورقة بحثية محكّمة)',
        tier: 'B',
        note: { ar: 'ليست «نصاً قديماً» بل مقالة تأسيسية أعادت تعريف الإشكالية بمنهجية قابلة للقياس.', en: 'Not an ancient text but a founding paper that reframed the problem in measurable terms.' }
      },
      {
        id: 'chalmers-1995',
        title: { ar: 'مقالة «المشكلة الصعبة»', en: 'The "hard problem" paper' },
        originalTitle: 'Chalmers (1995) — Facing up to the problem of consciousness',
        lang: 'English',
        era: '1995',
        preservedIn: 'Journal of Consciousness Studies, 2(3)',
        tier: 'B',
        note: { ar: 'صياغة المصطلح وتفكيك «المسائل السهلة» عن «الصعبة» — استشهاد شائع في الأدبيات العلمية والفلسفية.', en: 'Coinage of the term and separation of "easy" from "hard" problems — widely cited in scientific and philosophical literature.' }
      }
    ],
    references: [
      {
        id: 'ref-crick-koch-1990',
        tier: 'B',
        kind: 'article',
        authors: 'Crick, Francis; Koch, Christof',
        year: 1990,
        title: 'Towards a neurobiological theory of consciousness',
        publisher: 'Seminars in the Neurosciences, 2, 263–275',
        url: null,
        relevance: { ar: 'الورقة المؤسِّسة لبرنامج NCC.', en: 'The founding paper of the NCC programme.' }
      },
      {
        id: 'ref-chalmers-1995',
        tier: 'B',
        kind: 'article',
        authors: 'Chalmers, David J.',
        year: 1995,
        title: 'Facing up to the problem of consciousness',
        publisher: 'Journal of Consciousness Studies, 2(3), 200–219',
        url: null,
        relevance: { ar: 'صياغة «المشكلة الصعبة» وتأطيرها في الأدبيات العلمية.', en: 'Formulation and framing of the "hard problem" in the scientific literature.' }
      },
      {
        id: 'ref-dehaene-1998',
        tier: 'B',
        kind: 'article',
        authors: 'Dehaene, Stanislas; Naccache, Lionel; Cohen, Laurent; Le Bihan, Denis; Mangin, Jean-François; Poline, Jean-Baptiste; Rivière, Denis',
        year: 1998,
        title: 'Experimental and theoretical approaches to conscious processing',
        publisher: 'Neuron, 20(2), 201–216',
        url: null,
        relevance: { ar: 'الإطار التجريبي-النظري للورشة العالمية مع تنبؤات قابلة للاختبار.', en: 'The experimental-theoretical framework of global workspace with testable predictions.' }
      },
      {
        id: 'ref-tononi-2004',
        tier: 'B',
        kind: 'article',
        authors: 'Tononi, Giulio',
        year: 2004,
        title: 'An information integration theory of consciousness',
        publisher: 'BMC Neuroscience, 5, 42',
        url: 'https://doi.org/10.1186/1471-2202-5-42',
        relevance: { ar: 'الورقة المؤسِّسة لـIIT؛ رابط DOI موثوق ومُتحقَّق منه.', en: 'The founding paper of IIT; a verified, stable DOI link.' }
      },
      {
        id: 'ref-tegmark-2000',
        tier: 'B',
        kind: 'article',
        authors: 'Tegmark, Max',
        year: 2000,
        title: 'Importance of quantum decoherence in brain processes',
        publisher: 'Physical Review E, 61, 7410–7415',
        url: null,
        relevance: { ar: 'نقد فيزيائي كمّي لزمن التفكّك في الأنسجة الدماغية — مرجع نقدي لأطروحة Orch-OR.', en: 'A physical critique of decoherence timescales in brain tissue — a critical reference for Orch-OR.' }
      },
      {
        id: 'ref-libet-1983',
        tier: 'B',
        kind: 'article',
        authors: 'Libet, Benjamin; Gleason, Curtis A.; Wright, Elwood W.; Pearl, Dennis K.',
        year: 1983,
        title: 'Unconscious cerebral initiative and the role of conscious will in voluntary action',
        publisher: 'Behavioral and Brain Sciences, 6(4), 529–566',
        url: null,
        relevance: { ar: 'تجربة كلاسيكية متنازع تفسيرها حول «النية المسبقة» — نموذج لتحليل الدلالة التفسيرية للبيانات.', en: 'A classic experiment with contested interpretation about "prior intention" — a model for analysing what data can and cannot mean.' }
      },
      {
        id: 'ref-fristoni-2010',
        tier: 'B',
        kind: 'article',
        authors: 'Friston, Karl',
        year: 2010,
        title: 'The free-energy principle: a unified brain model?',
        publisher: 'Nature Reviews Neuroscience, 11, 127–138',
        url: null,
        relevance: { ar: 'إطار «المبدأ الحراري-الطاقي» الواسع النطاق لتعلّم الدماغ وإدراكه — مرجع لمقاربات التفسير الحديثة.', en: 'The broad free-energy framework for brain learning and perception — a reference for modern explanatory approaches.' }
      },
      {
        id: 'ref-quantum-consciousness-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «علم الأعصاب يثبت أن الوعي خارج الجسم / أن الآلة تشعر»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: التجارب لا تقيس تجربة خارج الجسم ولا شعور الآلات؛ الادعاءان يتجاوزان منهجية القياس الحالية.',
          en: 'Tier F: experiments measure neither out-of-body experience nor machine feeling; both claims exceed current measurement methodology.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-ncc-exists',
        text: { ar: 'توجد أوجه عصبية قابلة للقياس مرتبطة بتغيّرات الوعي (تخدير، نوم، لحظات الإدراك).', en: 'Measurable neural correlates track changes in consciousness (anaesthesia, sleep, perceptual moments).' },
        classification: 'ESTABLISHED',
        basis: { ar: 'عشرات الدراسات المخبرية والسريرية بمقارنات داخل-الشخص؛ بعض التمثيلات (مثل اللون الورادي) موثقة بدقة.', en: 'Decades of laboratory and clinical within-subject comparisons; some representations (e.g., colour) are precisely documented.' }
      },
      {
        id: 'claim-unconscious-robust',
        text: { ar: 'الدماغ يعالج معلومات واسعة دون وعي موضوعي.', en: 'The brain processes extensive information without subjective awareness.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'إبصار كفاف، معالجة تحت العتبة، وتجارب التخدير المُعاد إنتاجها مخبرياً وسريرياً.', en: 'Blindsight, subliminal processing, and anaesthesia experiments replicated in lab and clinic.' }
      },
      {
        id: 'claim-gnw-verified',
        text: { ar: 'الورشة العالمية (GNW) هي نظرية «المثبتة» للوعي.', en: 'The Global Workspace (GNW) is the "proven" theory of consciousness.' },
        classification: 'HYPOTHESIS',
        basis: { ar: 'تنبؤاتها ناجحة في نمط من التجارب، لكنها لا تفسر «لماذا توجد تجربة أصلاً»؛ المنافسات النظرية الحديثة لم تحسم لصالحها.', en: 'Its predictions succeed in a class of experiments, but it does not explain "why experience exists at all"; recent theory competitions have not settled the matter.' }
      },
      {
        id: 'claim-iit-measured',
        text: { ar: 'يمكن قياس Φ في دماغ إنسان وتحقيقه عملياً.', en: 'Φ can be computed for a human brain in practice.' },
        classification: 'DEBATED',
        basis: { ar: 'حساب Φ الكامل غير قابل للتطبيق على الأنظمة العصبية الكبيرة؛ تُقدَّم تنازلات ومقاييس بديلة متنازع عليها.', en: 'Full Φ computation is infeasible for large neural systems; contested approximations and surrogate measures are used.' }
      },
      {
        id: 'claim-orchor-physics',
        text: { ar: 'Orch-OR متوافق مع الفيزياء ويصف آليات وعي فعلية.', en: 'Orch-OR is physically sound and describes actual consciousness mechanisms.' },
        classification: 'DEBATED',
        basis: { ar: 'نقد التفكّك الكمّي (تِجمارك وغيره) جادّ؛ مؤيدي الأطروحة يجابهون بآليات عضوية مزعومة — النقاش مفتوح في الأدبيات.', en: 'Decoherence critiques (Tegmark et al.) are serious; proponents posit alleged organic shielding — the debate remains open in the literature.' }
      },
      {
        id: 'claim-hard-problem-solved',
        text: { ar: 'المشكلة الصعبة «حُلّت» عبر نظرية واحدة مقبولة علمياً.', en: 'The hard problem is "solved" by one scientifically accepted theory.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'لا يوجد إجماع علمي على حل؛ الوضع الحالي «مشكلة مفتوحة» موصوفة في الأدبيات (تشالمرز ورواد آخرون).', en: 'No scientific consensus on a solution exists; the literature describes an open problem (Chalmers and others).' }
      },
      {
        id: 'claim-libet-free-will',
        text: { ar: 'تجارب ليبيت تُثبت عدم وجود إرادة حرة إطلاقاً.', en: 'Libet\'s experiments prove there is no free will at all.' },
        classification: 'DEBATED',
        basis: { ar: 'البيانات (الإشارة المسبقة) موثقة لكن تفسيرها متنازع عليه منذ نشرها؛ خلط القياس بالادعاء الفلسفي غير مشروع.', en: 'The data (readiness potential) are documented but their interpretation has been contested since publication; conflating measurement with the philosophical claim is unwarranted.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'العدائية-التجريبية (GNW/IIT كتجارب)', en: 'Experimental-agonist approach (GNW/IIT as experiments)' },
        claim: { ar: 'النظريات تُختبر بتنبؤات سلوكية-عصبية محددة وتنافس على أفضل تفسير.', en: 'Theories compete on specific behavioural-neural predictions for the best explanation.' },
        assessment: { ar: 'الاتجاه الأكثر فاعلية في الأدبيات الحديثة (تجارب «المنافسة العدائية»).', en: 'The most active direction in modern literature (adversarial-collaboration experiments).' }
      },
      {
        school: { ar: 'الموقف الظاهراتي-الفلسفي', en: 'Phenomenological–philosophical stance' },
        claim: { ar: 'أي نظرية تتجاهل البنية الظاهرة للتجربة تفشل تفسيرياً مهما نجحت عصبياً.', en: 'Any theory that ignores the structure of experience fails explanatorily no matter how well it succeeds neurologically.' },
        assessment: { ar: 'مثارة للجدل؛ تُناقش مع التجريب كمصدر تقييم ثانٍ لا كبديل عنه.', en: 'Contested; discussed alongside experiments as a second source of evaluation, not a replacement.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-theory-race',
        question: { ar: 'هل GNW أم IIT أفضل تفسير للوعي حالياً؟', en: 'Is GNW or IIT currently the better explanation of consciousness?' },
        positions: [
          { side: { ar: 'مع GNW', en: 'For GNW' }, summary: { ar: 'التنبؤات السلوكية-العصبية ناجحة بشكل متسق مع تقارير الوصول.', en: 'Behavioural-neural predictions succeed consistently with access reports.' } },
          { side: { ar: 'مع IIT', en: 'For IIT' }, summary: { ar: 'النظرية تتعامل مع «التجربة ذاتها» لا الإبلاغ فقط، وتتنبّأ ببنى محددة.', en: 'The theory addresses experience itself, not just report, and predicts specific structures.' } }
        ]
      },
      {
        id: 'contradiction-measure-experience',
        question: { ar: 'هل يمكن قياس التجربة الموضوعية مطلقاً أم نقيس «الوصول والتبليغ» فقط؟', en: 'Can subjective experience be measured at all, or only access and report?' },
        positions: [
          { side: { ar: 'قياس مباشر ممكن', en: 'Direct measurement possible' }, summary: { ar: 'مؤشرات لا-لفظية (عصبية، فيزيولوجية) قد تعكس التجربة دون تبليغ.', en: 'Non-verbal (neural, physiological) markers may reflect experience without report.' } },
          { side: { ar: 'قياس غير مباشر دائماً', en: 'Always indirect' }, summary: { ar: 'أي مؤشر يُربط بالتجربة عبر سلوك تقريري أو استدلالي — فجوة منهجية بنيوية.', en: 'Any marker links to experience via report or inference behaviour — a structural methodological gap.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل تُظهر المنافسات النظرية الحديثة فرقاً تجريبياً قابلاً للاحسم بين GNW و IIT؟', en: 'Do modern theory competitions produce a decisive empirical difference between GNW and IIT?' },
      { ar: 'هل توجد «أوجه» للوعي في الحيوانات غير البشرية بمعايير قابلة للتطبيق؟', en: 'Are there measurable "correlates" of consciousness in non-human animals under applicable criteria?' },
      { ar: 'كيف نتعامل مع تقارير التجارب الخارقة للطبيعة وفق منهجية منهجية صارمة؟', en: 'How should extraordinary-experience reports be handled under strict methodology?' }
    ],
    related: ['upanishads-brahman-atman', 'dharmic-mind-anatta-wuwei', 'platonic-forms-plotinus', 'kabbalah-zohar-sefirot', 'epigenetics-inheritance-debate']
  },

  /* ============================================================
   * 10. GENETICS, EPIGENETICS & EVOLUTION
   * ============================================================ */
  {
    id: 'epigenetics-inheritance-debate',
    domainId: 'genetics',
    title: { ar: 'الوراثة فوق الجينية: ما الذي أثبته فعلًا؟', en: 'Epigenetics: What Is Actually Established?' },
    period: { ar: 'من وادينغتون (1942) إلى أبحاث الوراثة فوق الجينية المعاصرة', en: 'From Waddington (1942) to contemporary epigenetic research' },
    summary: {
      ar: 'الوراثة فوق الجينية (epigenetics) دراسة التغيّرات في التعبير الجيني دون تغيّر تسلسل DNA، وآثارها في التطور والبيئة. الملف يفصل ثلاثة ادعاءات شائعة تُخلط كثيراً: (1) آليات التعديل فوق الجيني مثبتة، (2) تأثيرات البيئة المبكرة على الصحة عبر هذه الآليات مدعومة جزئياً، (3) «إحياء لامارك في الإنسان» ادعاء مبالغ فيه.',
      en: 'Epigenetics studies gene-expression changes without DNA-sequence change and their role in development and environment. The dossier separates three claims that are often conflated: (1) epigenetic mechanisms are established, (2) early-environment effects on health via these mechanisms are partly supported, (3) "Lamarckism revived in humans" is an overreach.'
    },
    background: [
      {
        ar: 'مصطلح «epigenotype» صاغه كونراد وادينغتون 1942 للدلالة على «كيف يتفاعل الجينوم مع البيئة أثناء التطور»؛ لاحقاً تحوّل المعنى إلى آليات كيميائية-خلوية (أهمها مثيلة DNA والتوصيلات الهستونية) تُضبط دون تغيّر التسلسل. أُثبتت هذه الآليات في النباتات والحيوانات وجزئياً في الإنسان.',
        en: 'Conrad Waddington coined "epigenotype" in 1942 for how the genome interacts with environment during development; the meaning later shifted to chemical-cellular mechanisms (notably DNA methylation and histone modifications) that regulate without altering sequence. These mechanisms are established in plants and animals and partly in humans.'
      },
      {
        ar: 'في الثدييات: التوجه الجيني (genomic imprinting) وتعطيل الجين X (X-inactivation) — سلوك وراثي «فوق الجيني» موثّق بقوة. أما «الانتقال متعدد الأجيال» في الإنسان فمحدود: دراسات مجاعة الهولند الشتوية (1944–45) ربطت التعرض المبكر بعلامات ميثيلية في النسل، لكنها دراسات ارتباطية بمحدودية واضحة.',
        en: 'In mammals: genomic imprinting and X-inactivation are strongly documented "epigenetic" inheritance patterns. Multi-generational transmission in humans is limited: famine cohorts (the Dutch Hunger Winter, 1944–45) linked early exposure to methylation marks in offspring, but these are observational studies with limits.'
      },
      {
        ar: 'الجدال «لامارك المعاصر»: في النباتات وبعض الكائنات، انتقال الصفات المكتسبة عبر أجيال موثّق جزئياً؛ في الإنسان، الادعاء بأن «خبرة الأجداد تُورَث جينياً» يتجاوز الأدلة الحالية ويُصنَّف DEBATED/SPECULATIVE بحسب صياغته. تاريخياً: لامارك (1809) vs ويزمان (حاجز المنسجات) vs داروين (1859) — تطور الفهم لا «انتصار نهائي».',
        en: 'The "modern Lamarck" debate: acquired-trait transmission across generations is partly documented in plants and some organisms; in humans, "grandparents\' experience is inherited genetically" exceeds current evidence and is classified DEBATED/SPECULATIVE depending on phrasing. Historically: Lamarck (1809) vs Weismann\'s barrier vs Darwin (1859) — an evolving understanding, not a final victory.'
      }
    ],
    concepts: [
      {
        id: 'epigenetic-mechanism',
        term: { ar: 'آليات التعديل فوق الجيني', en: 'Epigenetic mechanisms' },
        definition: {
          ar: 'مثيلة DNA، تعديلات الهستون، RNA غير المشفّر — آليات تضبط «متى وكيف» تُقرأ الجينات دون تغيّر الحروف الوراثية.',
          en: 'DNA methylation, histone modification, non-coding RNA — mechanisms controlling when and how genes are read without changing the genetic letters.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'genomic-imprinting',
        term: { ar: 'التوجه الجيني (Genomic imprinting)', en: 'Genomic imprinting' },
        definition: {
          ar: 'تفعيل نسخة واحدة من الجين حسب الأصل (أبوي أم أمي)؛ خلل فيه يسبب أمراض موثقة (مثل بكر-ويم).',
          en: 'One gene copy is active depending on parental origin; defects cause documented disorders (e.g., Beckwith-Wiedemann).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'transgenerational',
        term: { ar: 'الوراثة متعددة الأجيال', en: 'Transgenerational inheritance' },
        definition: {
          ar: 'انتقال علامات فوق جينية عبر أجيال بدون تعرّض مباشر؛ موثّق بوضوح في نباتات وديدان وبعض الفقاريات، محدود ومقتضَب في الإنسان.',
          en: 'Transmission of epigenetic marks across generations without direct exposure; clearly documented in plants, worms and some vertebrates; limited and contested in humans.'
        },
        evidence: 'DEBATED'
      },
      {
        id: 'agouti-mouse',
        term: { ar: 'تجربة الفأر الأغوتي', en: 'The agouti mouse experiment' },
        definition: {
          ar: 'فأرات بنمط لوني قابل للتغيير بالحمومة الأمومية (فيتامينات، ميثيلاتور) مع نتائج عبر الأجيال القريبة — نموذج تجريبي رئيسي لوراثة فوق جينية قابلة للتعديل.',
          en: 'Mice with a diet-modifiable colour phenotype (maternal vitamins, methyl donors) with near-generation effects — a key experimental model of modifiable epigenetic inheritance.'
        },
        evidence: 'SUPPORTED'
      }
    ],
    originalTexts: [
      {
        id: 'waddington-1942',
        title: { ar: 'ورقة «الأبيجينوتايب»', en: 'The "Epigenotype" paper' },
        originalTitle: 'Waddington (1942) — The epigenotype',
        lang: 'English',
        era: '1942',
        preservedIn: 'Endeavour, 1, 18–20',
        tier: 'B',
        note: { ar: 'الورقة التي استُخدم فيها المصطلح لأول مرة بمدلوله التطوري-التنموي.', en: 'The paper that first used the term in its developmental-evolutionary sense.' }
      },
      {
        id: 'holliday-pugh-1975',
        title: { ar: 'ورقة تعديل DNA والنشاط الجيني', en: 'DNA modification & gene activity paper' },
        originalTitle: 'Holliday & Pugh (1975) — DNA modification mechanisms and gene activity during development',
        lang: 'English',
        era: '1975',
        preservedIn: 'Science, 187, 226–232',
        tier: 'B',
        note: { ar: 'من الورقات المبكرة التي اقترحت دور مثيلة DNA في تنظيم الجينات ووراثتها.', en: 'An early paper proposing DNA methylation\'s role in gene regulation and inheritance.' }
      },
      {
        id: 'dutch-hunger-winter',
        title: { ar: 'دراسات مجاعة الهولند الشتوية', en: 'Dutch Hunger Winter cohort studies' },
        originalTitle: 'Heijmans et al. (2008) — Persistent epigenetic differences associated with prenatal exposure to famine in humans',
        lang: 'English',
        era: '2008 (سلسلة أبحاث 2004–2010)',
        preservedIn: 'Proceedings of the National Academy of Sciences (PNAS)',
        tier: 'B',
        note: { ar: 'أبحاث ارتباطية أظهرت فروق ميثيلية مرتبطة بالتعرض الجنيني لجوع — نتائج مهمة مع تحفظات على السببية.', en: 'Observational research showing methylation differences linked to prenatal famine exposure — important results with causal caveats.' }
      }
    ],
    references: [
      {
        id: 'ref-lamarck-1809',
        tier: 'A',
        kind: 'book',
        authors: 'Lamarck, Jean-Baptiste',
        year: 1809,
        title: 'Philosophie Zoologique',
        publisher: 'Chez Dentu et L\'Auteur',
        url: null,
        relevance: { ar: 'النص التأسيس لنظرية اكتساب الصفات والتوريث — مصدر أولي لفهم تاريخي الفكرة.', en: 'The founding text of acquired-character inheritance — a primary source for the idea\'s history.' }
      },
      {
        id: 'ref-darwin-1859',
        tier: 'A',
        kind: 'book',
        authors: 'Darwin, Charles',
        year: 1859,
        title: 'On the Origin of Species',
        publisher: 'John Murray',
        url: null,
        relevance: { ar: 'النص التأسيس للانتخاب الطبيعي؛ نقطة المقارنة التاريخية لكل مناقشة تطور.', en: 'The founding text of natural selection; the historical benchmark for any evolution discussion.' }
      },
      {
        id: 'ref-jablonka-lamb-2005',
        tier: 'D',
        kind: 'book',
        authors: 'Jablonka, Eva; Lamb, Marion J.',
        year: 2005,
        title: 'Evolution in Four Dimensions: Genetic, Epigenetic, Behavioral, and Symbolic Variation in the History of Life',
        publisher: 'MIT Press',
        url: null,
        relevance: { ar: 'عرض أكاديمي لأبعاد التطور خارج التسلسل الوراثي مع تحديد واضح لما هو مثبت وما هو مقترح.', en: 'Academic account of evolutionary dimensions beyond sequence, clearly separating established from proposed.' }
      },
      {
        id: 'ref-waterland-jirtle-2003',
        tier: 'B',
        kind: 'article',
        authors: 'Waterland, Robert A.; Jirtle, Randy L.',
        year: 2003,
        title: 'Transposable elements: targets for early nutritional effects on epigenetic gene regulation',
        publisher: 'Molecular and Cellular Biology, 23(15), 5293–5300',
        url: null,
        relevance: { ar: 'دراسة الفأر الأغوتي المؤثرة: التغذية الأمومية تغيّر التعبير الجيني عبر آليات فوق جينية.', en: 'The influential agouti mouse study: maternal diet alters gene expression via epigenetic mechanisms.' }
      },
      {
        id: 'ref-heijmans-2008',
        tier: 'B',
        kind: 'article',
        authors: 'Heijmans, Bastiaan T.; Tobi, Elmar W.; Stein, Aryeh D.; Putter, Hein; Blauw, Geert J.; Susser, Ezra S.; Slagboom, P. Eline; Lumey, Lawrence H.',
        year: 2008,
        title: 'Persistent epigenetic differences associated with prenatal exposure to famine in humans',
        publisher: 'PNAS, 105(44), 17046–17049',
        url: null,
        relevance: { ar: 'دراسة كوهورت للعرض المبكر وعلامات الميثيلية — أساس ادعاءات «وراثة الصدمة» ونقاوضها المنهجية.', en: 'A cohort study of early exposure and methylation marks — the basis of "trauma inheritance" claims and their methodological critiques.' }
      },
      {
        id: 'ref-laland-2015',
        tier: 'B',
        kind: 'article',
        authors: 'Laland, Kevin N.; Uller, Tobias; Feldman, Marc W.; Sterelny, Kim; Müller, Gerd B.; Moczek, Armin; Jablonka, Eva; Odling-Smee, John; Wray, Gregory A.; Hoekstra, Hopi E.; Futuyma, Douglas J.; Lenski, Richard E.; Mackay, Terrence C. H.; Schrader, Steven; Sultan, Mary Jane; Plominski, Janis',
        year: 2015,
        title: 'The extended evolutionary synthesis: its structure, assumptions and predictions',
        publisher: 'Proceedings of the Royal Society B, 282, 20151019',
        url: null,
        relevance: { ar: 'بيان «التركيب التطوري الممتد» ومناقشة أثره على النظرية القياسية — مرجع لجدل معاصر.', en: 'The extended evolutionary synthesis statement and its claimed impact — a reference for the modern debate.' }
      },
      {
        id: 'ref-green-neanderthal-2010',
        tier: 'B',
        kind: 'article',
        authors: 'Green, Richard E.; Krause, Johannes; Briggs, Adrian W.; Maricic, Tomislav; Stenzel, Udo; Kircher, Martin; Patterson, Nick; Li, Heng; Zhai, Weiwei; Hanssen, Michael I.; Blyth, Adam; Durbin, Richard; Bhatt, Samir; Koonin, Eugene V.; Sankararaman, Sriram; Prüfer, Kay; Meyer, Matthias; Kelso, Janet; Stanczyk, Polly J.; Marques-Bonet, Tomas; Slayden, Ron; Lander, Eric S.; Paabo, Svante',
        year: 2010,
        title: 'A Draft Sequence of the Neandertal Genome',
        publisher: 'Science, 328(5979), 710–722',
        url: null,
        relevance: { ar: 'تسلسل جينوم النياندرتال: أساس بيانات «الانتقال الأفريقي الحديث» والهجينات — منهجياً تطوير بشري مباشر.', en: 'The Neandertal genome draft: the data foundation for recent human evolution and admixture research.' }
      },
      {
        id: 'ref-lamarck-revived-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «علم الأعصاب/الوراثة أثبت أن الخبرات النفسية تُورث جينياً للأجيال التالية»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: يخلط بين نقل علامات فوق جينية محدود (وقد يُغسل عبر الأجيال) وبين توريث صفات مكتسبة — تبسيط يتجاوز الأدلة.',
          en: 'Tier F: conflates limited epigenetic-mark transmission (which can be erased across generations) with inheritance of acquired traits — a simplification beyond the evidence.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-mechanisms',
        text: { ar: 'آليات التعديل فوق الجيني (مثيلة، هستونات، RNA) توجد وتُنظّم التعبير الجيني.', en: 'Epigenetic mechanisms (methylation, histones, RNA) exist and regulate gene expression.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'أدلة كيميائية-خلوية تكرّر في مختبرات متعددة عبر عقود؛ أساسيات الأحياء الجزيئية المعاصرة.', en: 'Chemical-cellular evidence replicated across labs for decades; part of contemporary molecular biology.' }
      },
      {
        id: 'claim-imprinting',
        text: { ar: 'التوجه الجيني وتعطيل الجين X ظواهر وراثية فوق جينية مثبتة في الثدييات.', en: 'Genomic imprinting and X-inactivation are established epigenetic phenomena in mammals.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'تجارب استبعاد الكروموسومات وخرائط أمراض موثقة منذ عقود.', en: 'Chromosome-exclusion experiments and documented disorder maps for decades.' }
      },
      {
        id: 'claim-famine-epigenetic',
        text: { ar: 'التعرض الجنيني لجوع يترك آثار ميثيلية قابلة للكشف في النسل لاحقاً.', en: 'Prenatal famine exposure leaves detectable methylation marks in later offspring.' },
        classification: 'SUPPORTED',
        basis: { ar: 'كوهورت الهولند والدراسات المماثلة أظهرت ارتباطات ثابتة؛ التصميم الارتباطي يحدّ من ادعاءات السببية المباشرة.', en: 'The Dutch cohort and similar studies show persistent associations; observational designs limit direct causal claims.' }
      },
      {
        id: 'claim-lamarck-human',
        text: { ar: '«لامارك أثبت صحته» في الإنسان عبر الوراثة فوق الجينية.', en: '"Lamarck is vindicated" in humans through epigenetics.' },
        classification: 'DEBATED',
        basis: { ar: 'نقل علامات عبر أجيال محدود في الإنسان، وغالباً غير مستقر؛ التبسيط التاريخي يُختلف عليه بين علماء الأحياء.', en: 'Multi-generational mark transmission in humans is limited and often unstable; the historical shorthand is disputed among biologists.' }
      },
      {
        id: 'claim-trauma-inherited',
        text: { ar: 'الصدمة النفسية للأجداد تُورَث كذكرى/قلق في أبناء الأبناء.', en: 'Grandparents\' psychological trauma is inherited as memory/anxiety in grandchildren.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'دراسات (منها أحفاد نازية/هولوكوست وبمباران) تظهر ارتباطات؛ الآليات البشريّة الموثّقة غير كافية لادعاء «توريث الذاكرة».', en: 'Studies (incl. offspring of trauma cohorts) show associations; documented human mechanisms do not support "memory inheritance".' }
      },
      {
        id: 'claim-diet-reverses',
        text: { ar: 'تغيير النظام الغذائي «يعكس» تعديلات فوق جينية موروثة بالكامل.', en: 'Diet change "fully reverses" inherited epigenetic modifications.' },
        classification: 'HYPOTHESIS',
        basis: { ar: 'قابلية عكس بعض العلامات أُثبتت في نماذج حيوانية؛ الاستعمال الكامل في الإنسان فرضية بحثية.', en: 'Reversibility of some marks is shown in animal models; full application in humans is a research hypothesis.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة القياسية-الجانية', en: 'Neo-Darwinian standard reading' },
        claim: { ar: 'الوراثة فوق الجينية آلية تنظيمية ثانوية؛ التطور الأساسي يبقى بالانتخاب على التباين الجيني.', en: 'Epigenetics is a regulatory secondary mechanism; evolution remains selection on genetic variation.' },
        assessment: { ar: 'الوضع السائد في الأدبيات المحكّمة مع إعتراف بأهمية البيئة-التنموية.', en: 'The dominant position in peer-reviewed literature, acknowledging gene-environment interplay.' }
      },
      {
        school: { ar: 'قراءة «التركيب الممتد»', en: 'Extended synthesis reading' },
        claim: { ar: 'الوراثة فوق الجينية والسُلوكية والرمزية مكوّنات فعلية للتطور تحتاج إعادة صياغة النظرية.', en: 'Epigenetic, behavioural and symbolic inheritance are real evolutionary components requiring theory revision.' },
        assessment: { ar: 'برنامج بحثي نشط (Laland et al. 2015)؛ يبقى متجهاً يُناقش بدل قرار نهائي.', en: 'An active research programme (Laland et al. 2015); remains a direction under discussion rather than a settled verdict.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-instability',
        question: { ar: 'هل علامات الوراثة فوق الجينية تنتقل فعلاً عبر أجيال متعددة في الفقاريات؟', en: 'Do epigenetic marks truly pass across multiple generations in vertebrates?' },
        positions: [
          { side: { ar: 'انتقال موثّق', en: 'Documented transfer' }, summary: { ar: 'في نباتات وديدان وبعض الحشرات: نعم بوضوح؛ في بعض الفقاريات: حالات محدودة.', en: 'Yes clearly in plants, worms and some insects; limited cases in some vertebrates.' } },
          { side: { ar: 'مسح أجيال', en: 'Generational erasure' }, summary: { ar: 'في الثدييات: إعادة ضبط واسعة بين الأجيال (المنهضة) تحدّ من الانتقال.', en: 'In mammals: widespread reprogramming between generations limits transfer.' } }
        ]
      },
      {
        id: 'contradiction-cause-effect',
        question: { ar: 'هل العلامات الميثيلية سبب النتائج الصحية أم مؤشر مرافق؟', en: 'Are methylation marks a cause of health outcomes or a correlated marker?' },
        positions: [
          { side: { ar: 'سبب محتمل', en: 'Plausible cause' }, summary: { ar: 'في نماذج حيوانية: تدخّلات ميثيلية تغيّر النمط الظاهري فعلاً.', en: 'In animal models: methylation interventions genuinely alter phenotype.' } },
          { side: { ar: 'مؤشّر مصاحَب', en: 'Correlated marker' }, summary: { ar: 'في الإنسان: الدراسات ارتباطية؛ العلامات قد تعكس تعرّضاً لا تسبّبه.', en: 'In humans: observational studies; marks may reflect exposure rather than cause it.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'ما حجم الانتقال الفعلي للعلامات فوق الجينية عبر الأجيال في الإنسان وبأي ظروف؟', en: 'How much genuine epigenetic-mark transmission occurs across human generations, and under what conditions?' },
      { ar: 'هل يمكن استهداف تعديلات فوق جينية علاجياً بأمان ودقة؟', en: 'Can epigenetic modifications be targeted therapeutically safely and precisely?' },
      { ar: 'كيف نفرق بين الوراثة فوق الجينية والتأثيرات السلوكية/الثقافية المُقنّعة «وراثة»؟', en: 'How do we separate epigenetic inheritance from behavioural/cultural effects disguised as "inheritance"?' }
    ],
    related: ['consciousness-neural-correlates', 'upanishads-brahman-atman', 'monomyth-critical-examination']
  },

  /* ============================================================
   * 11. ASTRONOMY, COSMOLOGY & PHYSICS
   * ============================================================
   */
  {
    id: 'cosmology-cmb-evidence',
    domainId: 'physics',
    title: { ar: 'الانفجار العظيم وإشعاع الخلفية الكونية: بناء دليل تجريبي', en: 'The Big Bang & the CMB: Building an Experimental Case' },
    period: { ar: 'من فريدمان (1922) وبلانك (2018) — كونيات تجريبية', en: 'From Friedmann (1922) to Planck (2018) — experimental cosmology' },
    summary: {
      ar: 'كيف تحوّلت كونيات «الانفجار العظيم» من فرضية إلى نموذج مدعوم بأدلة مستقلة متعددة: توسع هابل، إشعاع الخلفية الكونية بكتلة طيفية سوداء، ونواتج النسخة الأولى للعناصر. الملف يعرض الادعاءات بتصنيف دقيق: ما هو ESTABLISHED وما هو HYPOTHESIS (التوسع المبكر) وما هو DEBATED (شذوذات الاتساق).',
      en: 'How Big Bang cosmology moved from hypothesis to a model supported by multiple independent lines of evidence: Hubble expansion, the CMB blackbody spectrum, and primordial element yields. Claims are finely classified: what is ESTABLISHED, what remains HYPOTHESIS (early inflation), and what is DEBATED (large-angle anomalies).'
    },
    background: [
      {
        ar: 'ألكسندر فريدمان (1922) حلّ معادلات أينشتاين للحالات المتماثلة وتنبّأ بكون متمدد؛ جورج لوميتري (1927) طوّر «الذرة الأصلية»؛ إدوين هابل (1929) قاس انتشاراً متناسقاً بين البعد وسرعة الابتعاد (قانون هابل-لوميتري). النموذج «الكبير» صار تفسيراً مقبولاً للتحوّلات الكونية المبكرة.',
        en: 'Alexander Friedmann (1922) solved Einstein\'s equations for homogeneous cases and predicted an expanding universe; Georges Lemaître (1927) developed the "primeval atom"; Edwin Hubble (1929) measured a systematic distance–recession relation (Hubble–Lemaître law). The "Big Bang" model became the accepted account of early cosmic transitions.'
      },
      {
        ar: 'عام 1965 قيّس بينزيه وويلسون إشعاعاً حرارياً زائداً في اتجاه مجهول على المجرات (4080 MHz) — وهو الإشعاع الكوني للخلفية (CMB) المتبقّي من نحو 380,000 سنة بعد البداية. لاحقاً قاس COBE (1989–1992) الطيف «الأسود» بدقة استثنائية ورصد التموّجات الصغيرة؛ WMAP وبلانك (2001–2013+) رسموا خرائط تفصيلية لمعاملات الكون.',
        en: 'In 1965 Arno Penzias and Robert Wilson measured excess isotropic antenna temperature at 4080 MHz — the cosmic microwave background (CMB), the relic of the epoch ~380,000 years after the beginning. COBE (1989–1992) later measured the blackbody spectrum with remarkable precision and found tiny anisotropies; WMAP and Planck (2001–2013+) produced detailed parameter maps.'
      },
      {
        ar: 'الأدلة المستقلة المتقاطعة: (1) قانون هابل-لوميتري، (2) طيف CMB الأسود، (3) وفرة العناصر الخفيفة (هيليوم، ديوتيريوم) متوافقة مع نموذج النسخة الأولى، (4) خرائط تموّجات CMB. الاتساق بين أربعة قنوات مستقلة هو جوهر «الدليل» — لا أي خط منفرد.',
        en: 'The converging independent evidence: (1) the Hubble–Lemaître law, (2) the CMB blackbody spectrum, (3) light-element abundances (helium, deuterium) matching primordial nucleosynthesis, (4) CMB anisotropy maps. The coherence of four independent channels is the core of the "evidence" — not any single line.'
      }
    ],
    concepts: [
      {
        id: 'hubble-lemaire',
        term: { ar: 'قانون هابل-لوميتري', en: 'The Hubble–Lemaître law' },
        definition: {
          ar: 'سرعة ابتعاد المجرات تتناسب مع بعدها؛ أوضح دليل مباشر على تمدد الكون المُراقَب اليوم (وليس على «بداية» بذاتها).',
          en: 'Galactic recession speed scales with distance; the clearest direct evidence of the observed expansion of the universe (not of a "beginning" by itself).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'cmb-blackbody',
        term: { ar: 'إشعاع الخلفية الكونية (CMB) وطيفه الأسود', en: 'The CMB and its blackbody spectrum' },
        definition: {
          ar: 'إشعاع حراري شبه مثالي من العصر المبكر؛ قياس COBE FIRAS وجد طيفاً أسود بنسب مطابقة لـ2.725 كلفن — أقوى دليل واحد على نشأة حارة.',
          en: 'Near-perfect thermal radiation from the early epoch; COBE FIRAS found a blackbody spectrum matching 2.725 K — the single strongest piece of evidence for a hot origin.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'big-bang-nucleosynthesis',
        term: { ar: 'النسخة الأولى للعناصر (BBN)', en: 'Primordial nucleosynthesis (BBN)' },
        definition: {
          ar: 'تنبؤ النموذج بوفرة الهيليوم (~25% كتلة) والديوتيريوم في دقائق وأجيال مبكرة؛ القياسات الكونية للمعادن منخفضة تتوافق مع التنبؤ ضمن أخطاء مقبولة.',
          en: 'The model predicts helium mass (~25%) and deuterium yields in the first minutes; low-metallicity observations match within stated errors.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'inflation',
        term: { ar: 'التضخم الكوني (Inflation)', en: 'Cosmic inflation' },
        definition: {
          ar: 'فرضية توسع فائق سريع في أقدم لحظات الكون لحل مشكلات الانسجام (المشاركة، الحوافّ الحادة)؛ تنبؤات (موجات جاذبية، طبيعة التموّجات) قيد البحث — ليست مثبتة بعد.',
          en: 'A hypothesis of ultra-rapid expansion in the first moments solving horizon/flatness puzzles; predictions (gravitational waves, fluctuation nature) remain under search — not yet established.'
        },
        evidence: 'HYPOTHESIS'
      },
      {
        id: 'cmb-anomalies',
        term: { ar: 'شذوذات الاتساق في CMB', en: 'Large-angle CMB anomalies' },
        definition: {
          ar: 'مؤشرات إحصائية غريبة في مقياسات كبيرة (محاذاة، برودة، خرم أحادي القطب)؛ بعضها لا يظهر في توقعات ΛCDM القياسية — موضع بحث نشط وجدال حول وزنها الإحصائي.',
          en: 'Odd statistical indications at large scales (alignment, cold spot, hemispherical power); some sit outside standard ΛCDM expectations — an active research area with debate over statistical weight.'
        },
        evidence: 'DEBATED'
      }
    ],
    originalTexts: [
      {
        id: 'friedmann-1922',
        title: { ar: 'ورقة فريدمان عن المعادلات الكونية', en: 'Friedmann\'s cosmological equations paper' },
        originalTitle: 'Friedmann (1922) — Über die Krümmung des Raumes (Zeitschrift für Physik)',
        lang: 'German',
        era: '1922',
        preservedIn: 'Zeitschrift für Physik, 10, 377–386',
        tier: 'B',
        note: { ar: 'الحل الرياضي الأول لحالات كونية متمددة ضمن النسبية العامة.', en: 'The first mathematical solutions of expanding cosmological models within general relativity.' }
      },
      {
        id: 'hubble-1929',
        title: { ar: 'ورقة هابل لقانون الابتعاد', en: 'Hubble\'s distance–velocity relation paper' },
        originalTitle: 'Hubble (1929) — A relation between distance and radial velocity among extra-galactic nebulae',
        lang: 'English',
        era: '1929',
        preservedIn: 'Proceedings of the National Academy of Sciences, 15(3), 168–173',
        tier: 'B',
        note: { ar: 'القياس التجريبي المؤسِّس لقانون الانتشار؛ رابط DOI موثوق.', en: 'The founding experimental measurement of the expansion relation; a verified DOI link.' }
      },
      {
        id: 'penzias-wilson-1965',
        title: { ar: 'ورقة اكتشاف CMB', en: 'The CMB discovery paper' },
        originalTitle: 'Penzias & Wilson (1965) — A measurement of excess antenna temperature at 4080 Mc/s',
        lang: 'English',
        era: '1965',
        preservedIn: 'The Astrophysical Journal, 142, 419–421',
        tier: 'B',
        note: { ar: 'القياس التجريبي المباشر للإشعاع الزائد؛ جائزة نوبل فيزياء 1978.', en: 'The direct experimental measurement of excess radiation; Nobel Prize in Physics 1978.' }
      },
      {
        id: 'planck-2018',
        title: { ar: 'نتائج مهمة لمشروع بلانك', en: 'Planck mission results' },
        originalTitle: 'Planck Collaboration (2018) — Planck 2018 results. VI. Cosmological parameters',
        lang: 'English',
        era: '2018 (بيانات 2009–2013)',
        preservedIn: 'Astronomy & Astrophysics, 641, A6',
        tier: 'B',
        note: { ar: 'أدق قياسات معاملات ΛCDM: عمر الكون 13.797 ± 0.023 مليار سنة.', en: 'The most precise ΛCDM parameter measurements: universe age 13.797 ± 0.023 billion years.' }
      }
    ],
    references: [
      {
        id: 'ref-hubble-1929',
        tier: 'B',
        kind: 'article',
        authors: 'Hubble, Edwin',
        year: 1929,
        title: 'A relation between distance and radial velocity among extra-galactic nebulae',
        publisher: 'PNAS, 15(3), 168–173',
        url: 'https://doi.org/10.1073/pnas.15.3.168',
        relevance: { ar: 'قياس تأسيسي للانتشار؛ رابط DOI موثوق ومُتحقَّق منه.', en: 'Foundational expansion measurement; a verified, stable DOI link.' }
      },
      {
        id: 'ref-penzias-wilson-1965',
        tier: 'B',
        kind: 'article',
        authors: 'Penzias, Arno A.; Wilson, Robert W.',
        year: 1965,
        title: 'A measurement of excess antenna temperature at 4080 Mc/s',
        publisher: 'The Astrophysical Journal, 142, 419–421',
        url: null,
        relevance: { ar: 'الورقة المؤسِّسة لقياس CMB (بدون رابط عميق مُتحقَّق منه).', en: 'The founding CMB measurement paper (no verified deep link).' }
      },
      {
        id: 'ref-planck-2018',
        tier: 'B',
        kind: 'article',
        authors: 'Planck Collaboration (Aghanim, N. et al.)',
        year: 2018,
        title: 'Planck 2018 results. VI. Cosmological parameters',
        publisher: 'Astronomy & Astrophysics, 641, A6',
        url: null,
        relevance: { ar: 'المعايير المرجعية الحالية لمعاملات ΛCDM وأخطائها.', en: 'The current reference values and errors for ΛCDM parameters.' }
      },
      {
        id: 'ref-carroll-2003',
        tier: 'D',
        kind: 'book',
        authors: 'Carroll, Sean M.',
        year: 2003,
        title: 'Spacetime and Geometry: An Introduction to General Relativity',
        publisher: 'Addison-Wesley',
        url: null,
        relevance: { ar: 'مقدمة جامعية للنسبية العامة والنسبية الكونية مع المشكلات الرياضية.', en: 'University introduction to general and cosmological relativity with the mathematics.' }
      },
      {
        id: 'ref-hawking-1988',
        tier: 'E',
        kind: 'book',
        authors: 'Hawking, Stephen W.',
        year: 1988,
        title: 'A Brief History of Time',
        publisher: 'Bantam Books',
        url: null,
        relevance: { ar: 'عرض شعبي مؤثر لكنه أقدم من نتائج WMAP/بلانك؛ يُقرأ كتاريخ للأفكار لا كمرجع حديث.', en: 'An influential popular account predating WMAP/Planck; read as intellectual history, not a current reference.' }
      },
      {
        id: 'ref-guth-1981',
        tier: 'B',
        kind: 'article',
        authors: 'Guth, Alan H.',
        year: 1981,
        title: 'Inflationary universe: A possible solution to the horizon and flatness problems',
        publisher: 'Physical Review D, 23(2), 347–356',
        url: null,
        relevance: { ar: 'الورقة المؤسِّسة للتوسع المبكر كفرضية تحل مشكلات محددة.', en: 'The founding paper of inflation as a hypothesis solving specific problems.' }
      },
      {
        id: 'ref-perlmutter-1999',
        tier: 'B',
        kind: 'article',
        authors: 'Perlmutter, Saul; Aldering, Greg; Goldhaber, Gina; Knop, Robert A.; Nugent, Peter; Perlmutter, Susan et al. (High-z Supernova Search Team)',
        year: 1999,
        title: 'Measurements of the cosmological parameters Ω and Λ from the first seven supernovae with the High-z Supernova Search Team',
        publisher: 'The Astrophysical Journal, 517, 565–586',
        url: null,
        relevance: { ar: 'دليل تسارع التوسع (طاقة مظلمة) — إضافة حديثة للنموذج القياسي.', en: 'Evidence for accelerating expansion (dark energy) — a modern addition to the standard model.' }
      },
      {
        id: 'ref-static-universe-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «علماء الكونيات يخفيون بديلاً كاملاً للانفجار العظيم»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: النماذج البديلة (الحالة الثابتة، المحاذاة الكبيرة) مناقشة علمياً ونشرت، لا كأغطية؛ ادعاءات التآمر تنعدم بنيوياً.',
          en: 'Tier F: alternative models (steady state, large-scale structure) were scientifically debated and published, not covered up; conspiracy claims are structurally empty.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-expansion',
        text: { ar: 'الكون يتمدد: المجرات تبتعد كلما ابتعدت، بعلاقة قابلة للقياس.', en: 'The universe expands: galaxies recede with distance, in a measurable relation.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'قياسات هابل الأصلية + إضاءات الطيف الأحمر + مراقبات مستقلة حديثة بعقود من التكرار.', en: 'Hubble\'s original measurements + spectral redshifts + decades of independent replication.' }
      },
      {
        id: 'claim-cmb-relic',
        text: { ar: 'CMB إشعاع حراري متبقٍّ من عصر مبكر حار للكون.', en: 'The CMB is thermal relic radiation from an early hot cosmic epoch.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'طيف أسود مقيس بدقة COBE FIRAS + تطور التموّجات المتسق مع النموذج عبر WMAP/بلانك.', en: 'The precisely measured COBE FIRAS blackbody spectrum plus anisotropy evolution consistent with the model across WMAP/Planck.' }
      },
      {
        id: 'claim-age-universe',
        text: { ar: 'عمر الكون نحو 13.8 مليار سنة وفق ΛCDM المقيس.', en: 'The universe is about 13.8 billion years old per measured ΛCDM.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'بلانك 2018: 13.797 ± 0.023 مليار سنة؛ تقاطع مع قياسات مستقلة (نوى النجوم، المستعرات العظمى).', en: 'Planck 2018: 13.797 ± 0.023 Gyr; cross-checked with independent channels (stellar ages, supernovae).' }
      },
      {
        id: 'claim-inflation',
        text: { ar: 'حدث توسع مبكر (inflation) بالفعل في أوّل الكون.', en: 'Cosmic inflation actually occurred in the first moments.' },
        classification: 'HYPOTHESIS',
        basis: { ar: 'يفسر مشكلات الانسجام ونمط التموّجات، لكن براهين مباشرة (موجات جاذبية تمددية) لم تُرصَد حتى الآن.', en: 'It explains horizon/flatness puzzles and fluctuation patterns, but direct evidence (primordial gravitational waves) has not been detected to date.' }
      },
      {
        id: 'claim-cmb-anomalies',
        text: { ar: 'شذوذات مقياسات CMB الكبيرة تُبطل ΛCDM.', en: 'Large-scale CMB anomalies invalidate ΛCDM.' },
        classification: 'DEBATED',
        basis: { ar: 'مؤشرات موجودة لكن وزنها الإحصائي وحساسية الاختيار للعيّنة متنازع عليها؛ النموذج ينجح في آلاف المتغيرات الأخرى.', en: 'The indications exist but their statistical weight and sample-selection sensitivity are contested; the model succeeds across thousands of other variables.' }
      },
      {
        id: 'claim-quantum-beginning',
        text: { ar: '«الانفجار العظيم» يصف «اللحظة صفر» وما قبلها بدقة.', en: 'The Big Bang describes the "t = 0 moment" and what preceded it precisely.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'النموذج يصف التطور من مرحلة مبكرة جداً؛ «ما قبل البداية» خارج نطاق النظريات الحالية المُختبرة.', en: 'The model describes evolution from a very early phase; "before the beginning" lies outside current tested theories.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة التجريبية-التجميعية', en: 'Experimental–consilience reading' },
        claim: { ar: 'قوة النموذج من تقارب أربعة قنوات مستقلة، وكل قناة قابلة للخطأ المحدود المُقاس.', en: 'The model\'s strength lies in four independent converging channels, each with quantifiable error.' },
        assessment: { ar: 'المنهج القائم في كونيات ما بعد COBE.', en: 'The working method of post-COBE cosmology.' }
      },
      {
        school: { ar: 'القراءة الفلسفية-التفسيرية', en: 'Philosophical–interpretive reading' },
        claim: { ar: 'النموذج يصف «كيف» وليس «لماذا»؛ تفسير البداية يبقى سؤالاً مفتوحاً خارج الفيزياء.', en: 'The model describes "how", not "why"; explaining the origin remains an open question outside physics.' },
        assessment: { ar: 'مقبول فلسفياً؛ لا يُقدَّم كجزء من الدليل التجريبي.', en: 'Philosophically acceptable; not presented as part of the experimental evidence.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-inflation-evidence',
        question: { ar: 'هل يمكن اختبار التوسع المبكر تجريبياً أم يبقى فرضية تفسيرية؟', en: 'Can inflation be tested experimentally or does it remain an explanatory hypothesis?' },
        positions: [
          { side: { ar: 'قابل للاختبار', en: 'Testable' }, summary: { ar: 'موجات جاذبية تمددية ونمط طيف التموّجات قابلان للرصد بمستشعرات المستقبل.', en: 'Primordial gravitational waves and fluctuation spectra are observable with future sensors.' } },
          { side: { ar: 'غير قابل للاختبار العملي', en: 'Practically untestable' }, summary: { ar: 'مساحات ممكنة للتوسع لا تختلف تجريبياً — حجة «تعدد الممكنات» المنهجية.', en: 'Allowed inflationary landscapes may not differ empirically — the methodological "multiverse" critique.' } }
        ]
      },
      {
        id: 'contradiction-anomalies-weight',
        question: { ar: 'هل شذوذات CMB دليل على فيزياء جديدة أم تقلّب إحصائي؟', en: 'Are CMB anomalies evidence of new physics or statistical fluctuation?' },
        positions: [
          { side: { ar: 'إشارة فيزياء جديدة', en: 'New physics signal' }, summary: { ar: 'نمط متكرر في بعض المؤشرات يستدعي فضاءات نظرية أوسع.', en: 'Recurring patterns in some indicators invite wider theoretical spaces.' } },
          { side: { ar: 'قلّب مع احتمالات الاختيار', en: 'Fluctuation with selection effects' }, summary: { ar: 'اختبارات متعددة على نفس البيانات ترفع احتمال «شذوذ» عشوائي.', en: 'Multiple tests on the same data raise the chance of a random "anomaly".' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل تُرصَد موجات جاذبية تمددية أصلية يوماً، وكيف نفصلها عن غبار المجرات؟', en: 'Will primordial gravitational waves ever be detected, and how can foregrounds be separated?' },
      { ar: 'ما طبيعة الطاقة المظلمة: ثابت كوني أم ديناميكية جديدة؟', en: 'What is dark energy: a cosmological constant or new dynamics?' },
      { ar: 'هل توجد فيزياء ما قبل زمن بلانك قابلة للاختبار من بقايا كونية؟', en: 'Is there testable pre-critical-era physics in cosmic relics?' }
    ],
    related: ['gilgamesh-flood-tradition', 'platonic-forms-plotinus', 'monomyth-critical-examination', 'maat-cosmic-order']
  },

  /* ============================================================
   * 12. COMPARATIVE MYTHOLOGY & THE MONOMYTH
   * ============================================================ */
  {
    id: 'monomyth-critical-examination',
    domainId: 'comparative',
    title: { ar: 'نظرية «البطل بألف وجه»: فحص نقدي للدليل', en: 'The Hero with a Thousand Faces: A Critical Evidence Check' },
    period: { ar: 'صياغة كامبل 1949؛ نقد أكاديمي من 1980 حتى اليوم', en: 'Campbell\'s formulation in 1949; academic critique from the 1980s onward' },
    summary: {
      ar: 'ملف يحلّل أشهر إطار في الأسطورة المقارنة: نظرية «الرحلة الواحدة» (monomyth) لجوزيف كامبل. يُعرض النص الأصلي، ما تثبته القراءة الوصفية فعلاً، وما لا تثبته (الشمول الكوني، القنوات النفسية، ادعاءات النقل المباشر)، مع مثال تطبيقي (رحلة البطل، واستلهام سلسلة «حرب النجوم»).',
      en: 'A dossier on the most famous framework in comparative mythology: Joseph Campbell\'s monomyth. It presents the original text, what descriptive reading actually establishes, and what it does not (universality, psychological channels, direct-transmission claims), with a practical case (Star Wars\' documented borrowings).'
    },
    background: [
      {
        ar: 'جوزيف كامبل (1904–1987) نشر «البطل بألف وجه» 1949، ويقترح نمطاً من ثلاث مراحل: الانفصال، التبديل/الدخول، والعودة — مكرّراً في أساطير العالم. النمط مبني على قراءة كثيفة للأساطير الأيرلندية، الهندية، اليونانية وغيرها عبر مصادر ترجمية.',
        en: 'Joseph Campbell (1904–1987) published The Hero with a Thousand Faces in 1949, proposing a three-stage pattern: departure, initiation, return — recurring across world myths. The pattern rests on dense reading of Irish, Indian, Greek and other mythologies through translated sources.'
      },
      {
        ar: 'النقاش الأكاديمي: روبرت سيغال (1987) ونقد «المنهج المقارن» يرون أن كامبل يدمج سياقات تاريخية مختلفة في «قالب» واحد يفقد الفروق؛ آخرون (مثل ميرسيا إيلياده في سياق آخر) دافعوا عن وحدة الأنماط الأسطورية. النتائج: النمط قابل للوصف في أمثلة كثيرة، لكن «الوجود الكوني» ادعاء أقوى.',
        en: 'Academic debate: Robert Segal (1987) and critiques of comparative method argue Campbell fuses distinct historical contexts into a single mould that loses differences; others (Mircea Eliade in a different context) defended pattern unity. Outcome: the pattern is descriptively present in many examples, but "cosmic existence" is a much stronger claim.'
      },
      {
        ar: 'أثر ثقافي موثّق: جورج لوكاس استشهد بكامبل صراحةً في تصريحاته عن تصميم «حرب النجوم» (مقابلات ومنشورات معاصرة)؛ هذا أثر ثقافي مباشر موثّق — مثال نظيف على فصل «التأثير الموثّق» عن «التشابه المفترض».',
        en: 'A documented cultural influence: George Lucas explicitly cited Campbell in statements about designing Star Wars (contemporary interviews and publications); a clean example of separating "documented influence" from "presumed resemblance".'
      }
    ],
    concepts: [
      {
        id: 'monomyth-structure',
        term: { ar: 'البنية الثلاثية للرحلة', en: 'The three-stage structure' },
        definition: {
          ar: 'انفصال (الدعوة والرفض والعبور)، تبديل (المعلم، التجارب، الشبح)، وعودة (المكافأة، العودة) — تصنيف وصفي لأحداث سردية.',
          en: 'Separation (call, refusal, crossing), initiation (mentor, trials, the abyss), return (boon, return) — a descriptive classification of narrative events.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'cross-cultural-pattern',
        term: { ar: 'النمط عبر الثقافات', en: 'Cross-cultural pattern' },
        definition: {
          ar: 'وجود مجموعات من الحكايات في ثقافات متعددة تتبع مراحل مشابهة؛ موثّق كظاهرة وصفية عند مقارنة قائمة محددة من النصوص.',
          en: 'Groups of tales in multiple cultures follow similar stages; documented as a descriptive phenomenon when comparing a specified list of texts.'
        },
        evidence: 'SUPPORTED'
      },
      {
        id: 'universality',
        term: { ar: 'الشمول الكوني (Universality)', en: 'Universality' },
        definition: {
          ar: 'ادعاء أن كل الأساطير تقريباً تندرج تحت النموذج؛ يصعب إثباته أو نفيه منهجياً لأن «كل الأساطير» مجموعة غير محددة العينة.',
          en: 'The claim that virtually all myths fall under the model; methodologically hard to prove or disprove because "all myths" is an unsampled set.'
        },
        evidence: 'DEBATED'
      },
      {
        id: 'myth-psychology',
        term: { ar: 'القراءة النفسية (يونغ-كامبل)', en: 'Jungian–Campbell psychological reading' },
        definition: {
          ar: 'الأساطير تعبير عن «العقل الجمعي»/أنماط نفسية عالمية؛ قراءة نفسية مفيدة تاريخياً لكنها ليست دليلاً أسطورياً-تاريخياً على الانتشار.',
          en: 'Myths as expressions of a collective unconscious / universal psychic patterns; historically useful as psychology, but not historical-archaeological evidence of spread.'
        },
        evidence: 'SYMBOLIC'
      }
    ],
    originalTexts: [
      {
        id: 'hero-1949',
        title: { ar: 'البطل بألف وجه (النص التأسيسي)', en: 'The Hero with a Thousand Faces (founding text)' },
        originalTitle: 'The Hero with a Thousand Faces',
        lang: 'English',
        era: '1949 (طبعات لاحقة موسّعة)',
        preservedIn: 'Pantheon Books (الأصل)؛ طبعات متعددة لاحقة',
        tier: 'D',
        note: { ar: 'النص التأسيس للنظرية؛ قراءته الوصفية والتأويلية معاً.', en: 'The founding text of the theory; descriptive and interpretive at once.' }
      },
      {
        id: 'propp-1928',
        title: { ar: 'مورفولوجيا القصة (بروب)', en: 'Morphology of the Tale (Propp)' },
        originalTitle: 'Морфология сказки (1928)',
        lang: 'الروسية (ترجمات لاحقة)',
        era: '1928',
        preservedIn: 'Leningrad publications؛ ترجمة إنجليزية 1928',
        tier: 'A',
        note: { ar: 'تصنيف وصفي-وظيفي ل31 وظيفة في حكايات السحر الروسية؛ منهج بديل أكثر صرامة.', en: 'A descriptive-functional classification of 31 functions in Russian wonder tales; a stricter alternative method.' }
      },
      {
        id: 'campbell-interviews',
        title: { ar: 'تصريحات لوكاس-كامبل المعاصرة', en: 'Lucas–Campbell contemporary statements' },
        originalTitle: 'Lucas statements citing Campbell in Star Wars design (contemporary interviews & press)',
        lang: 'English',
        era: '1977–1980 (تصريحات معاصرة)',
        preservedIn: 'مقابلات ونشرات معاصرة موثّقة في دراسات السينما',
        tier: 'A',
        note: { ar: 'شهادة تأثير مباشر موثّقة — تُستخدم هنا كمثال لفصل التأثير الموثّق عن التشابه.', en: 'A documented direct-influence testimony — used here as the example separating documented influence from resemblance.' }
      }
    ],
    references: [
      {
        id: 'ref-campbell-1949',
        tier: 'D',
        kind: 'book',
        authors: 'Campbell, Joseph',
        year: 1949,
        title: 'The Hero with a Thousand Faces',
        publisher: 'Pantheon Books',
        url: null,
        relevance: { ar: 'النص التأسيس للنظرية؛ مرجع أساسي لأي نقاش منهجي حول الـ monomyth.', en: 'The founding text; the primary reference for any methodological discussion of the monomyth.' }
      },
      {
        id: 'ref-segal-1987',
        tier: 'D',
        kind: 'book',
        authors: 'Segal, Robert A.',
        year: 1987,
        title: 'Joseph Campbell: An Introduction',
        publisher: 'E. P. Dutton',
        url: null,
        relevance: { ar: 'مقدمة نقدية-تحليلية لأفكار كامبل ومنهجه المقارن.', en: 'A critical-analytical introduction to Campbell\'s ideas and comparative method.' }
      },
      {
        id: 'ref-propp-1928',
        tier: 'A',
        kind: 'book',
        authors: 'Propp, Vladimir',
        year: 1928,
        title: 'Morphology of the Tale (Morfoligiya skazki)',
        publisher: 'Leningrad (Russian); English translation 1928/1958',
        url: null,
        relevance: { ar: 'المنهج البديل الوصفي-الوظيفي؛ مرجع أساسي لمقارنة الأساليب المقارنة.', en: 'The alternative descriptive-functional method; core reference for comparing comparative approaches.' }
      },
      {
        id: 'ref-eliade-1957',
        tier: 'D',
        kind: 'book',
        authors: 'Eliade, Mircea',
        year: 1957,
        title: 'The Sacred and the Profane (Das Heilige und das Profane)',
        publisher: 'Harcourt Brace Jovanovich (English ed.)',
        url: null,
        relevance: { ar: 'إطار «الأسطورة والطقس» مؤثر في المقارنة — يُناقش مع نقوده المنهجية معاً.', en: 'The influential myth-and-ritual framework — discussed together with its methodological critiques.' }
      },
      {
        id: 'ref-oup-comparative',
        tier: 'C',
        kind: 'institutional',
        authors: 'Oxford University Press (Comparative Literature series)',
        year: null,
        title: 'سلاسل أبحاث الأدب المقارن والأساطرة (منشورات جامعية)',
        publisher: 'Oxford University Press',
        url: 'https://global.oup.com/',
        relevance: { ar: 'سلسلة أكاديمية جامعية؛ رابط موثوق للناشر المؤسسي (بدون رابط عميق مُتحقَّق منه).', en: 'Academic university series; verified publisher homepage (no verified deep link).' }
      },
      {
        id: 'ref-monmyth-universal-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «كل أسطورة في التاريخ هي نسخة من رحلة البطل»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: يعتمد على عيّنة غير محددة ويتجاهل الحكايات التي لا تندرج في النموذج.',
          en: 'Tier F: relies on an unsampled set and ignores tales that do not fit the model.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-structure-descriptively',
        text: { ar: 'البنية الثلاثية (انفصال-تبديل-عودة) تُوصَف فعلاً في أمثلة كثيرة من الأساطير.', en: 'The three-stage structure (separation–initiation–return) is descriptively present in many myths.' },
        classification: 'SUPPORTED',
        basis: { ar: 'قراءات كامبل والباحثين اللاحقين تجد حالات كثيرة مطابقة؛ لكن معايير «الحكة» تختلف بين الباحثين.', en: 'Campbell\'s and later readings find many matching cases; but matching criteria differ between scholars.' }
      },
      {
        id: 'claim-universal-all-myths',
        text: { ar: 'كل (أو تقريباً كل) الأساطير تندرج تحت نموذج واحد.', en: 'All (or nearly all) myths fall under a single model.' },
        classification: 'DEBATED',
        basis: { ar: 'عيّنة غير محددة + حالات خارجة موثّقة؛ منهجياً الادعاء غير قابل للإحصاء العادل.', en: 'Unsampled set + documented counter-examples; methodologically the claim cannot be fairly counted.' }
      },
      {
        id: 'claim-star-wars-influence',
        text: { ar: 'كامبل أثّر مباشرةً في تصميم «حرب النجوم».', en: 'Campbell directly influenced the design of Star Wars.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'تصريحات لوكاس المعاصرة والوثائق المنشورة تذكر كامبل صراحة كمصدر.', en: 'Lucas\'s contemporary statements and published documentation explicitly name Campbell as a source.' }
      },
      {
        id: 'claim-collective-unconscious',
        text: { ar: 'الرحلة الواحدة تُثبت «العقل الجمعي» اليونغي.', en: 'The monomyth proves the Jungian collective unconscious.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'القراءة النفسية لا تُختبر تجاربياً في صياغتها الحالية؛ الـ monomyth بنفسه نمط سردي لا قياس نفسي.', en: 'The psychological reading is not experimentally testable as stated; the monomyth itself is a narrative pattern, not a psychological measurement.' }
      },
      {
        id: 'claim-similarity-diffusion',
        text: { ar: 'التشابه بين حكايتين يثبت انتقالاً تاريخياً بين ثقافتين.', en: 'Resemblance between two tales proves historical transmission between the cultures.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'التشابه الوظيفي ينشأ مستقلاً (تكتيكات سردية مشتركة عند أجناس بشرية)؛ النقل يتطلب قنوات تاريخية موثقة.', en: 'Functional resemblance arises independently (shared narrative strategies across human species); transmission requires documented historical channels.' }
      },
      {
        id: 'claim-myth-kernel-history',
        text: { ar: 'الأساطير «ذاكرة محرّفة» لأحداث تاريخية واقعية.', en: 'Myths are "distorted memory" of real historical events.' },
        classification: 'SYMBOLIC',
        basis: { ar: 'بعض الأساطير تحمل ذكريات جيولوجية/تاريخية جزئياً (طوفان محلي مثلاً)؛ «التحويل» تأويل غير قابل للتحقق الشامل.', en: 'Some myths carry partial geological/historical memories (e.g., a local flood); "distortion" is an interpretation not broadly testable.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'المدرسة الوصفية-الإثنولوجية', en: 'Descriptive–ethnological school' },
        claim: { ar: 'تُقارن الحكايات بمعيار وظيفي صارم وتُحسب الحالات الخارجة قبل إعلان «universal».', en: 'Tales are compared with strict functional criteria and counter-cases counted before declaring "universal".' },
        assessment: { ar: 'المنهج المتّبع في هذا الملف.', en: 'The method used in this dossier.' }
      },
      {
        school: { ar: 'المدرسة النفسية-الرمزية', en: 'Psychological–symbolic school' },
        claim: { ar: 'الرحلة الواحدة تكشف بنى نفسية عميقة مهما اختلفت القشور الخارجية.', en: 'The monomyth reveals deep psychic structures despite surface differences.' },
        assessment: { ar: 'تصنيف SYMBOLIC: قراءة نفسية-فلسفية مثيرة للاهتمام لكنها ليست ادعاءً تاريخياً قابلاً للاختبار.', en: 'Classified SYMBOLIC: an interesting psychological-philosophical reading, not a testable historical claim.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-criteria',
        question: { ar: 'ما معيار «التطابق»: البنية أم التفاصيل أم الوظيفة؟', en: 'What counts as "matching": structure, detail, or function?' },
        positions: [
          { side: { ar: 'البنية العليا', en: 'High-level structure' }, summary: { ar: 'معيار واسع يجعل النمط شائعاً لكنه يفقد التفاصيل الثقافية.', en: 'A broad criterion makes the pattern common but loses cultural detail.' } },
          { side: { ar: 'التفاصيل المحددة', en: 'Specific details' }, summary: { ar: 'معيار صارم يجعل النادرة نادرة ويقلّل عدد الحالات المطابقة.', en: 'A strict criterion makes matches rare and reduces the case count.' } }
        ]
      },
      {
        id: 'contradiction-campbell-value',
        question: { ar: 'هل كامبل «علم أسطرة» أم «تأويل شعبي»؟', en: 'Is Campbell "mythology scholarship" or "popular interpretation"?' },
        positions: [
          { side: { ar: 'قيمة تأويلية', en: 'Interpretive value' }, summary: { ar: 'قراءاته أوسع نطاقاً وأثّرت في الفن والأدب العالمي؛ قراءة كتاريخ للأفكار صحيحة.', en: 'His readings are wide-ranging and shaped world art/literature; correct as intellectual history.' } },
          { side: { ar: 'قصور منهجي', en: 'Methodological shortcoming' }, summary: { ar: 'منهجه المقارن لا يوثّق القنوات ولا يحسب الحالات الخارجة — نقد سيغال والباحثين اللاحقين.', en: 'His comparative method documents no channels and does not count counter-cases — the critique of Segal and later scholars.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل يمكن بناء قاعدة بيانات معايير موحّدة لفحص «الشمول» إحصائياً؟', en: 'Can a standardised criteria database test "universality" statistically?' },
      { ar: 'كيف نفصل بين الانتشار التاريخي والاستقلال الوظيفي في كل حالة مقارنة؟', en: 'How do we separate historical spread from functional independence in each comparative case?' },
      { ar: 'ما أثر أدوات الترجمة والترجمة الاستشراقية على «التطابقات» المكتشفة؟', en: 'How do translation tools and orientalist renderings affect the "matches" discovered?' }
    ],
    related: ['gilgamesh-flood-tradition', 'dharmic-mind-anatta-wuwei', 'gnosticism-nag-hammadi-library', 'cosmology-cmb-evidence', 'epigenetics-inheritance-debate']
  }
];

export default TOPICS_PART3;
