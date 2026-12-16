/**
 * NINURTA KNOWLEDGE ATLAS — Research dataset, part 2
 * Domains 5–8: Buddhism/Taoism/Meditation · Kabbalah · Gnosticism · Greek & Neoplatonism
 */

export const TOPICS_PART2 = [
  /* ============================================================
   * 5. BUDDHISM, TAOISM & MEDITATION
   * ============================================================ */
  {
    id: 'dharmic-mind-anatta-wuwei',
    domainId: 'dharmic',
    title: { ar: 'اللاذات وو وي: الذهن في البوذية والطاوية', en: 'Anattā & Wu Wei: Mind in Buddhism and Taoism' },
    period: { ar: 'البوذية: من نحو 500 ق.م ؛ الطاوية: تراث متدرّج من نحو 300 ق.م فما بعد', en: 'Buddhism: from c. 500 BCE; Taoism: layered tradition from c. 300 BCE onward' },
    summary: {
      ar: 'ملف مقارن بين مبدأ اللاذات البوذية (anattā) ومبدأ وو وي الطاوي (wu wei)، مع تقييم صارم لادعاءات «تشابه الحكمة العالمية» ولأثر التأمل السريري الحديث. التشابه هنا يُعرض كموضوع بحث لا كدليل انتقال أو تطابق عقدي.',
      en: 'A comparative dossier on the Buddhist principle of non-self (anattā) and the Taoist principle of wu wei, with a strict assessment of claims of "shared world wisdom" and of modern clinical meditation research. Resemblance here is a subject of study, not proof of transmission or doctrinal identity.'
    },
    background: [
      {
        ar: 'اللاذات مبدأ تحليلي في البوذية المبكرة: تحليل «الذات» إلى مجموعات خاضعة للتغيّر (الأجزاء الخمسة) دون جوهر ثابت. الأناتالاكا سوترا (SN 22.59) يعرضه كتشخيص لعلة الألم. في الطاوية، وو وي (تعمل من غير تدخّل/فعل بلا إكراه) يظهر في داو تاو تشنغ بوصفه نمط سلوك متفق مع الطبيعة، متصلاً بمفهوم «الطبيعة الذاتية» (زيران).',
        en: 'Anattā is an early Buddhist analytical principle: the "self" is analysed into changing aggregates with no fixed essence. The Anattalakkhana Sutta (SN 22.59) presents it as a diagnosis of the origin of suffering. In Taoism, wu wei (non-coercive action) appears in the Tao Te Ching as behaviour aligned with nature, linked to self-so-ness (ziran).'
      },
      {
        ar: '«داو تاو تشنغ» (道德經) نص قصير منسوب تقليدياً للاو تزو؛ أقدم الشواهد المادية: نسخة حرير ماوانغدوئي (مقبرة مختومة 168 ق.م) وألواح غووديان الخشبية (1993، نحو 300 ق.م). ترتيب الفصول يختلف بين النسختين — دليل مباشر على طبقات التحرير.',
        en: 'The Tao Te Ching (道德經) is a short text traditionally ascribed to Laozi; earliest physical witnesses: the Mawangdui silk manuscripts (tomb sealed 168 BCE) and the Guodian bamboo slips (found 1993, c. 300 BCE). Chapter ordering differs between the recensions — direct evidence of textual layering.'
      },
      {
        ar: 'التأمل في البوذية (السمادهي (samādhi) والفيباسي (vipassanā) والساتيباتانا (MN 10)) ممارسة انضباط موصوفة في النصوص؛ في القرن العشرين أُعيد إحياؤها كبرامج إكلينيكية (برنامج MBSR من جون كابات-زين، 1979) وأصبحت موضوع تجارب سريرية كثيرة بنتائج متباينة الحجم.',
        en: 'Buddhist meditation (samādhi, vipassanā, satipaṭṭhāna MN 10) is a discipline described in the texts; in the 20th century it was revived as clinical programming (Jon Kabat-Zinn\'s MBSR, 1979) and became the subject of many clinical trials with variable effect sizes.'
      }
    ],
    concepts: [
      {
        id: 'anatta',
        term: { ar: 'أناطا (اللاذات)', en: 'Anattā (non-self)' },
        definition: {
          ar: 'لا يوجد «أنا» مستقل ثابت خارج عملية متشكّلة من الأجزاء الخمسة والشروط؛ الادعاء تحليلي-تجريبي ضمن منظومة النصوص لا ادّعاء وجودي عام.',
          en: 'No independent, fixed "self" exists apart from a process constituted by five aggregates and conditions; an analytical-experiential claim within the textual system, not a blanket ontological denial.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'wu-wei',
        term: { ar: 'وو وي (الفعل بلا إكراه)', en: 'Wu wei (non-coercive action)' },
        definition: {
          ar: 'مبدأ متعدد الترجمات: «عدم الفعل»، «الفعل دون إكراه»، «السلوك المتّسع»؛ النزاع الترجمي نفسه موثّق بين الباحثين ولا توجد ترجمة واحدة مسلَّمة.',
          en: 'A multi-translated principle: "non-action", "action without force", "effortless action"; the translation dispute itself is documented among scholars and no single rendering is uncontested.'
        },
        evidence: 'DEBATED'
      },
      {
        id: 'ziran',
        term: { ar: 'زيران (ال natura / الطبيعة الذاتية)', en: 'Ziran (self-so-ness, "nature")' },
        definition: {
          ar: 'ما هو «كما هو بذاته»؛ الوو وي يُفهم غالباً كموافقة على هذا النمط بدل فرض إرادة على الأشياء.',
          en: 'That which is "so of itself"; wu wei is often understood as consenting to this pattern rather than imposing one\'s will on things.'
        },
        evidence: 'SUPPORTED'
      },
      {
        id: 'mindfulness-clinical',
        term: { ar: 'الميندفولنس السريري (برامج الانتباه)', en: 'Clinical mindfulness' },
        definition: {
          ar: 'برامج مثل MBSR/MBCT تُدرس بتجارب عشوائية؛ تحليلات بعدية (منها Goyal et al. 2014 في JAMA Internal Medicine) وجدت فوائد صغيرة إلى متوسطة للاكتئاب والقلق والألم، مع تحفظات على جودة الدراسات.',
          en: 'Programs such as MBSR/MBCT are tested in randomised trials; meta-analyses (including Goyal et al. 2014, JAMA Internal Medicine) found small-to-moderate benefits for depression, anxiety and pain, with caveats on study quality.'
        },
        evidence: 'SUPPORTED'
      }
    ],
    originalTexts: [
      {
        id: 'anattalakkhana',
        title: { ar: 'سوترة اللاذات (أناتالاكا سوترا)', en: 'Anattalakkhana Sutta' },
        originalTitle: 'अनात्तलक्खणसुत्त (Pāli)',
        lang: 'Pāli',
        era: 'ترميز مبكر نحو القرن الخامس ق.م (تقديري)',
        preservedIn: 'الكنّية الجامعية (Saṃyutta Nikāya, SN 22.59)',
        tier: 'A',
        note: { ar: 'التشخيص المنهجي لللاذات كعلاج الألم؛ من أشهر سوترا التحليل الخمسية.', en: 'The systematic diagnosis of non-self as a remedy for suffering; among the most cited discourses of aggregate analysis.' }
      },
      {
        id: 'satipatthana',
        title: { ar: 'ساتيباتانا سوترا', en: 'Satipaṭṭhāna Sutta' },
        originalTitle: 'सतिपट्टानसुत्त (Pāli)',
        lang: 'Pāli',
        era: 'الماجهيمة نيكاية (MN 10)',
        preservedIn: 'الماجهيمة نيكاية',
        tier: 'A',
        note: { ar: 'النص المؤسّس لممارسة الانتباه الموجّه؛ شرحه اللاحق في «فيسبودهي ماها» ( Buddhaghosa, Visuddhimagga, القرن الخامس م ).', en: 'Foundational text for attentive practice; later explained in Buddhaghosa\'s Visuddhimagga (5th c. CE).' }
      },
      {
        id: 'tao-te-ching',
        title: { ar: 'داو تاو تشنغ', en: 'Tao Te Ching' },
        originalTitle: '道德經',
        lang: 'الصينية الكلاسيكية',
        era: 'تكوين نحو 300 ق.م فما بعد (تاريخ مؤلف متنازع)',
        preservedIn: 'ألواح غووديان (1993) ونسختا ماوانغدوئي الحريرية',
        tier: 'A',
        note: { ar: 'اختلاف ترتيب الفصول بين النسخ المادية دليل تحريري مباشر؛ النسبة التقليدية للاو تزو غير مثبتة.', en: 'Chapter-order differences between physical recensions are direct textual evidence; traditional attribution to Laozi is unproven.' }
      },
      {
        id: 'dhammapada',
        title: { ar: 'دهامابادا', en: 'Dhammapada' },
        originalTitle: 'धम्मपद (Pāli)',
        lang: 'Pāli',
        era: 'تراكم نحو القرن الثالث ق.م – الم الأول (تقديري)',
        preservedIn: 'أغامة التراث (Khuddaka Nikāya)',
        tier: 'A',
        note: { ar: 'أبيات مأثورة عن المنهج الأخلاقي والذهني؛ من أكثر نصوص البوذية ترجمة عالمياً.', en: 'Verses on ethical and mental discipline; among the most translated Buddhist texts worldwide.' }
      }
    ],
    references: [
      {
        id: 'ref-gombrich-2005',
        tier: 'D',
        kind: 'book',
        authors: 'Gombrich, Richard F.',
        year: 2005,
        title: 'What the Buddha Thought',
        publisher: 'Columbia University Press',
        url: null,
        relevance: { ar: 'دراسة أكاديمية لمفاهيم البوذية المبكرة (لاذات، كارما) بنَفَس نقدي-تاريخي.', en: 'Academic study of early Buddhist concepts (non-self, karma) with a critical-historical lens.' }
      },
      {
        id: 'ref-keown-1997',
        tier: 'D',
        kind: 'book',
        authors: 'Keown, Damien',
        year: 1997,
        title: 'Buddhism: A Very Short Introduction',
        publisher: 'Oxford University Press',
        url: null,
        relevance: { ar: 'مقدمة جامعية موجزة تغطي المدارس والمفاهيم والتأمل.', en: 'Concise university introduction covering schools, concepts and meditation.' }
      },
      {
        id: 'ref-lau-tao',
        tier: 'A',
        kind: 'translation',
        authors: 'Lau, D. C. (trans.)',
        year: 1963,
        title: 'Tao Te Ching (Penguin Classics)',
        publisher: 'Penguin Books',
        url: null,
        relevance: { ar: 'ترجمة كلاسيكية مع مقدمة لغوية؛ مرجع شائع في الدراسات الأكاديمية.', en: 'Classic translation with a linguistic introduction; widely used in academic teaching.' }
      },
      {
        id: 'ref-redpine-2009',
        tier: 'A',
        kind: 'translation',
        authors: 'Red Pine (Bill Porter) (trans.)',
        year: 2009,
        title: 'Lao Tzu\'s Tao Te Ching: A Version with Notes and Commentaries',
        publisher: 'Counterpoint',
        url: null,
        relevance: { ar: 'ترجمة مصحوبة بتعليقات المخطوطات (غووديان وماوانغدوئي) مفيدة لمقارنة النسخ.', en: 'Translation with manuscript-based commentary (Guodian, Mawangdui) useful for comparing recensions.' }
      },
      {
        id: 'ref-goyal-2014',
        tier: 'B',
        kind: 'article',
        authors: 'Goyal, Madhav; Singh, Shefali; Sibinga, Erica M. S.; Gould, Neda F.; Rowland-Seymour, Abigail; Mehrotra, Shruti; Bibbel-Zimmerman, Jon; Bale, Jonathan; Calkins, Amanda; Djoussé, Luc; Mukherjee, Samiran; Miller, Kevin N.; Hirshberg, Jeffrey M.; Yeh, George Y.; Kaptchuk, Ted J.',
        year: 2014,
        title: 'Meditation Programs for Psychological Stress and Well-being: A Systematic Review and Meta-analysis',
        publisher: 'JAMA Internal Medicine, 174(3), 357–368',
        url: null,
        relevance: { ar: 'تحليل بعدي محكّم وجد فوائد صغيرة-متوسطة وتحفظات على جودة الدراسات؛ مرجع علمي حديث لادعاءات الفاعلية.', en: 'Peer-reviewed meta-analysis finding small-to-moderate benefits with study-quality caveats; a modern scientific reference for efficacy claims.' }
      },
      {
        id: 'ref-universal-wisdom-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات شعبية متداولة',
        year: null,
        title: 'ادعاء: «البوذية والطاوية تعلّمان الحقيقة نفسها تمامًا»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: الاشتراكات اللفظية تُغفل الفروق المنهجية (لاذات مقابل الذات في الطاوية المتأخرة) وغياب أي قناة نقل تاريخية موثقة.',
          en: 'Tier F: verbal overlaps omit methodological differences (non-self versus later Taoist self) and the absence of any documented transmission channel.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-anatta-early',
        text: { ar: 'مبدأ اللاذات موثّق في أقدم طبقات البوذية النصية.', en: 'The principle of non-self is documented in the oldest textual strata of Buddhism.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'ساترا موثّقة في الكونايا باللغة البالية المبكرة ومتداولة كتشخيص مركزي.', en: 'Sūttas attested in early Pāli in the Nikāyas and circulated as a central diagnosis.' }
      },
      {
        id: 'claim-wuwei-translation',
        text: { ar: 'معنى «وو وي» في داو تاو تشنغ «عدم الفعل» ببساطة.', en: 'The meaning of wu wei in the Tao Te Ching is simply "doing nothing".' },
        classification: 'DEBATED',
        basis: { ar: 'النص يستخدم العبارة في سياقات فعلية (الحكم، الحرب، الحصاد)؛ الترجمات المتداولة بين «عدم التدخّل» و«الفعالية دون إكراه».', en: 'The text applies the phrase in active contexts (governing, war, harvest); translations range from "non-interference" to "effortless effectiveness".' }
      },
      {
        id: 'claim-identical-wisdom',
        text: { ar: 'البوذية والطاوية «مذهب واحد في لغتين».', en: 'Buddhism and Taoism are "one school in two languages".' },
        classification: 'SPECULATIVE',
        basis: { ar: 'تشابهات وظيفية حقيقية لكن الاختلافات الجوهرية (اللاذات مقابل مفاهيم الذات اللاحق) وتعدد المدارس داخل كل تقليد يبطلان «الوحدة».', en: 'Real functional resemblances, but core differences (non-self versus later self-concepts) and internal pluralism in each tradition defeat the "identity" claim.' }
      },
      {
        id: 'claim-meditation-efficacy',
        text: { ar: 'برامج التأمل تُحدث تحسناً موثقاً في الضغط النفسي والاكتئاب الخفيف.', en: 'Meditation programs produce documented improvement in psychological stress and mild depression.' },
        classification: 'SUPPORTED',
        basis: { ar: 'تحاليل بعدية محكّمة (منها Goyal 2014) تجد فوائد صغيرة-متوسطة؛ لا تُثبت فوائد كبيرة ولا استثناءات للحالات الشديدة.', en: 'Peer-reviewed meta-analyses (incl. Goyal 2014) find small-to-moderate benefits; large effects and severe-condition claims are not established.' }
      },
      {
        id: 'claim-meditation-spiritual',
        text: { ar: 'التأمل يُثبت تجارب روحانية «خارج الجسد» عبر الأبحاث الحديثة.', en: 'Meditation research proves "out-of-body" spiritual experiences.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'تجارب التأمل تقيس سلوكيات ومؤشرات فسيولوجية ونفسية؛ الادعاءات الخارقة للطبيعة خارج نطاق تصميمها المنهجي.', en: 'Meditation trials measure behavioural and physiological/psychological endpoints; extraordinary claims lie outside their methodological design.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة المقارنة الحذرة', en: 'Cautious comparative reading' },
        claim: { ar: 'التشابهات بين النصوص تُقارَن وظيفياً (كيف يعالج كل نص «الكبت» أو «الإرادة») دون افتراض أصل مشترك.', en: 'Resemblances are compared functionally (how each text treats "contrivance" or "will") without presuming a common origin.' },
        assessment: { ar: 'المنهج المعتمد في هذا الملف؛ يحترم غياب القنوات التاريخية الموثقة.', en: 'The method adopted in this dossier; it respects the absence of documented historical channels.' }
      },
      {
        school: { ar: 'قراءة «الأسطورة المشتركة»', en: '"Shared myth" reading' },
        claim: { ar: 'التشابهات تدلّ على «وحدة الحكمة القديمة» الكونية.', en: 'Resemblances indicate a universal "unity of ancient wisdom".' },
        assessment: { ar: 'تصنيف F: يفترض ما يجب إثباته (وحدة أصلية) ولا يعالج التشابهات المستقلة الناشئة.', en: 'Tier F: assumes what it must prove (a single origin) and ignores independently arising resemblances.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-anatta-self-tao',
        question: { ar: 'هل يتقابل اللاذات البوذية مع مفاهيم «الذات» في الطاوية؟', en: 'Does Buddhist non-self contradict Taoist notions of the self?' },
        positions: [
          { side: { ar: 'تقابل جوهري', en: 'Essential opposition' }, summary: { ar: 'اللاذات تحليل نقدي للذات، بينما التقاليد الطاوية اللاحقة تبني «جسم الروح» وأشكال ذات متينة.', en: 'Non-self is a critical analysis of self, while later Taoist traditions build "spirit-body" and durable self forms.' } },
          { side: { ar: 'تقارب مبكر', en: 'Early convergence' }, summary: { ar: 'النصوص الطاوية المبكرة (داو تاو تشنغ) أقل تثبيتاً للذات مما تفترض المقارنات الساذجة.', en: 'Early Taoist texts (Tao Te Ching) fix the self less than facile comparisons assume.' } }
        ]
      },
      {
        id: 'contradiction-clinical-scope',
        question: { ar: 'إلى أي مدى تُعمَّم نتائج تجارب التأمل إلى «التأمل» عموماً؟', en: 'How far do trial results generalise to "meditation" as a whole?' },
        positions: [
          { side: { ar: 'تعميم محدود', en: 'Limited generalisation' }, summary: { ar: 'البرامج المدروسة (MBSR) منتجات معاصرة معيارية، لا بالضرورة ممارسات تراثية بالكامل.', en: 'The studied programs (MBSR) are standardised modern products, not necessarily whole traditional practices.' } },
          { side: { ar: 'تعميم واسع', en: 'Broad generalisation' }, summary: { ar: 'بعض الباحثين يرون المكوّن الانتباهي مشتركاً يبرّر تعميم النتائج بحذر.', en: 'Some researchers hold the attentional component is shared, justifying cautious generalisation.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل توجد أثر لغوية-فكرية بين النصوص الصينية والهندية عبر طرق الحرير، أم استقلال تام؟', en: 'Is there linguistic-intellectual exchange between Chinese and Indian texts via the Silk Roads, or full independence?' },
      { ar: 'كيف يتغيّر أثر البرامج الإكلينيكية للمؤسسات البوذية التراثية نفسها؟', en: 'How do clinical programs feed back into traditional Buddhist institutions themselves?' },
      { ar: 'هل يمكن فصل «وو وي» كمفهوم سلوكي عن بقية الميتافيزيقا الطاوية في الدراسات الحديثة؟', en: 'Can wu wei be studied as a behavioural concept apart from Taoist metaphysics?' }
    ],
    related: ['upanishads-brahman-atman', 'consciousness-neural-correlates', 'monomyth-critical-examination']
  },

  /* ============================================================
   * 6. KABBALAH & THE ZOHAR
   * ============================================================ */
  {
    id: 'kabbalah-zohar-sefirot',
    domainId: 'kabbalah',
    title: { ar: 'الكابالا والزهرة: السفيروت ومسألة التأريخ', en: 'Kabbalah & the Zohar: The Sefirot and the Dating Question' },
    period: { ar: 'الباهير واليعزيرة: القرنان الثاني عشر-الثالث عشر ؛ الزهرة: نحو 1270–1290 م', en: 'Bahir & Yetzirah: 12th–13th c.; the Zohar: c. 1270–1290 CE' },
    summary: {
      ar: 'الكابالا تيار اليهودية الغامضة الذي يبني منظومة السفيروت (الصفات العشر) وعالم الانبثاق حول كتاب الزهرة. الملف يفصل بين التأريخ التقليدي (الرابي شمعون بار يوحاي، القرن الثاني م) وما تتفق عليه الدراسات الأكاديمية (التأليف في قشتالة أواخر القرن الثالث عشر) — دراسة حالة كلاسيكية في فصل الاعتقاد عن الدليل.',
      en: 'Kabbalah is the Jewish mystical tradition that builds the system of the ten sefirot and emanation around the Zohar. The dossier separates the traditional dating (Rabbi Shimon bar Yohai, 2nd c. CE) from the scholarly consensus (composition in late 13th-century Castile) — a classic case study in separating conviction from evidence.'
    },
    background: [
      {
        ar: 'المصطلح «كابالا» (الاستلام/التقليد) يتوسّع من القرن الثاني عشر ليشمل تيارات غامضة متنوعة: كتاب الباهير (أواخر القرن الثاني عشر، بروفانس/إيطاليا)، كتاب اليتزيرة (تاريخه متنازع من القرن الثالث إلى السادس م)، و«الزهرة» المؤلف في قشتالة نحو 1270–1290 م.',
        en: 'The term Kabbalah (reception/tradition) widened from the 12th century to cover diverse mystical currents: the Bahir (late 12th c., Provence/Italy), the Sefer Yetzirah (dated anywhere from the 3rd to 6th c. CE), and the Zohar, composed in Castile c. 1270–1290.'
      },
      {
        ar: 'النص التقليدي ينسب الزهرة إلى شمعون بار يوحاي (القرن الثاني م)؛ موسى دي ليون (ت. نحو 1305) هو المؤلف المعروف في الوثائق. جرشون شوم قال (وتابعه معظم الباحثين) أن التأليف في العصور الوسطى، بينما بعض الباحثين (مثل إيدل في قراءات معاصرة) ينعشون بقايا التقاليد القديمة داخل النص.',
        en: 'Traditional attribution assigns the Zohar to bar Yohai (2nd c. CE); Moses de León (d. c. 1305) is the documented author figure. Gershom Scholem (and most scholars since) argued for medieval composition, while some modern scholars (e.g., Idel in places) revive older traditional cores within the text.'
      },
      {
        ar: 'منظومة السفيروت (كتر، حُكم، رحمة…) تصف انحدار الإله من «إين سوف» (لا نهاية) إلى العالم عبر عشر مراتب؛ الكتابية الرسمية للنظام في الزهرة وكتب أخرى من القرنين الثالث عشر-الرابع عشر، مع تطور لاحق في «النور الإشعاعي» (تسوهار) القرن الخامس عشر.',
        en: 'The sefirot system (Keter, Ḥokhmah, Ḥesed…) describes the divine descent from Ein Sof (without end) through ten gradations; the system is formalised in the Zohar and 13th–14th c. works, with the later Lurianic elaboration (tsimtsum, sparks) in the 15th century.'
      }
    ],
    concepts: [
      {
        id: 'sefirot',
        term: { ar: 'السفيروت', en: 'The sefirot' },
        definition: {
          ar: 'عشر مراتب/صفات إلهية عبرها يُظهَر الإله في العالم؛ تُقرأ كصور للتفاعل بين اللانهائي والعالم لا كآلهة مستقلة في الكابالا الكلاسيكية.',
          en: 'Ten divine attributes/gradations through which God is manifest in the world; read in classical Kabbalah as modes of interaction between the infinite and the world, not as independent deities.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'ein-sof',
        term: { ar: 'إين سوف (لا نهاية)', en: 'Ein Sof (without end)' },
        definition: {
          ar: 'المصطلح للدلالة على الإله قبل أي تجلٍّ؛ مفهوم مطوَّر أساساً في كابالا قشتالة (الزهرة وأعمال إسحق السبي).',
          en: 'The term for God prior to any self-revelation; developed chiefly in Castilian Kabbalah (the Zohar and Isaac the Blind\'s circle).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'zohar-dating',
        term: { ar: 'مسألة تأريخ الزهرة', en: 'The Zohar dating question' },
        definition: {
          ar: 'التقليد ينسبه للقرن الثاني م؛ الوثائق واللغة والأسلوب ترجّح التأليف في قشتالة نحو 1270–1290 م. التصنيف العلمي للادعاء «لبار يوحاي»: متنازع عليه.',
          en: 'Tradition assigns it to the 2nd c. CE; documents, language and style favour composition in Castile c. 1270–1290. The scientific classification of the "bar Yohai" claim: debated.'
        },
        evidence: 'DEBATED'
      },
      {
        id: 'kabbalah-christian',
        term: { ar: 'الكابالا المسيحية', en: 'Christian Kabbalah' },
        definition: {
          ar: 'تيار عصر النهضة (بيكو ديلا ميراندولا، يوهان روشلين) يقرأ اليهودية الغامضة عبر العبرية كمفتاح لوحدة الحكمة؛ تطور موثّق بالطبعات والمراسلات في القرنين الخامس عشر-السادس عشر.',
          en: 'A Renaissance current (Pico della Mirandola, Johannes Reuchlin) reading Jewish mysticism through Hebrew as a key to wisdom unity; documented through print and correspondence in the 15th–16th centuries.'
        },
        evidence: 'ESTABLISHED'
      }
    ],
    originalTexts: [
      {
        id: 'zohar',
        title: { ar: 'كتاب الزهرة', en: 'Sefer ha-Zohar' },
        originalTitle: 'זוהר ("الإشراق")',
        lang: 'العبرية-الأرامية (أجزاء بالآرامية)',
        era: 'تأليف نحو 1270–1290 م (النقاش العلمي)',
        preservedIn: 'مخطوطات إسبانية مبكرة ومطبوعات لاحقة؛ طبعة بكالتنك (كراكوف/ القدس) وطبعة بريتزكر',
        tier: 'A',
        note: { ar: 'متن تأملي مطوّل على التوراة بالتفسير الرمزي والأسطورة؛ الطبعة العلمية: Daniel Matt, The Zohar: Pritzker Edition (Stanford UP, 2004–).', en: 'A long homiletical commentary on the Torah in midrashic and legendary style; scholarly edition: Daniel Matt, The Zohar: Pritzker Edition (Stanford UP, 2004–).' }
      },
      {
        id: 'bahir',
        title: { ar: 'كتاب الباهير', en: 'Sefer ha-Bahir' },
        originalTitle: 'באור ("الإشراق")',
        lang: 'العبرية-الأرامية',
        era: 'نحو 1176 م (الطبعة اللاتينية 1176؛ المتن العبري متفق عليه)',
        preservedIn: 'مخطوطات ومطبوعات؛ من أولى الكابالا التأثيرية',
        tier: 'A',
        note: { ar: 'يقدّم تصويراً مبكراً للسفيروت و«الميزان» والرموز الرقمية للحروف.', en: 'An early presentation of sefirot, the "balance" and numerical letter symbolism.' }
      },
      {
        id: 'yetzirah',
        title: { ar: 'كتاب اليتزيرة', en: 'Sefer Yetzirah' },
        originalTitle: 'ספר היצירה ("كتاب الخلق")',
        lang: 'العبرية',
        era: 'تاريخ متنازع: من القرن الثالث إلى السادس م (التقديرات)',
        preservedIn: 'نسخ متعددة (النسخة القصيرة/الطويلة) وطبعات بحثية',
        tier: 'A',
        note: { ar: 'أقدم نص كابالي بارز؛ يربط العدد والحروف وتكوين العالم — نواة «الخلوطة» الحرفية.', en: 'The earliest prominent Kabbalistic text; links number, letters and world-formation — the core of letter-mysticism.' }
      },
      {
        id: 'pirke-de-rabbi-eliezer',
        title: { ar: 'أعمال حاخام إيلعازر المجزّأة (سياق مقارن)', en: 'Pirke de-Rabbi Eliezer (comparative context)' },
        originalTitle: 'פִּרְקֵי דְּרַבִּי אֱלִיעֶזֶר',
        lang: 'العبرية (مع عناصر آرامية)',
        era: 'نحو القرن الثامن-التاسع م',
        preservedIn: 'طبعات حديثة؛ مصدر مقارن للأسطورة اليهودية القديمة',
        tier: 'A',
        note: { ar: 'مصدر تمهيدي لأساطير الخلق والتشخيص اليهودية القديمة تُقارَن به كابالا اللاحق.', en: 'An older source of Jewish cosmogony and legend compared against later Kabbalah.' }
      }
    ],
    references: [
      {
        id: 'ref-scholem-1941',
        tier: 'D',
        kind: 'book',
        authors: 'Scholem, Gershom',
        year: 1941,
        title: 'Major Trends in Jewish Mysticism',
        publisher: 'Schocken Books / Jewish Publication Society',
        url: null,
        relevance: { ar: 'الأساس المؤسسي لدراسة اليهودية الغامضة أكاديمياً ومناقشة أصول الكابالا.', en: 'The foundational academic framework for Jewish mysticism and the origins of Kabbalah.' }
      },
      {
        id: 'ref-scholem-kabbalah',
        tier: 'D',
        kind: 'book',
        authors: 'Scholem, Gershom',
        year: 1974,
        title: 'Kabbalah',
        publisher: 'Weidenfeld & Nicolson ( Jerusalem editions )',
        url: null,
        relevance: { ar: 'عرض شامل لتاريخ المفاهيم والمدارس الكابالية.', en: 'Comprehensive survey of Kabbalistic concepts and schools.' }
      },
      {
        id: 'ref-idel-1988',
        tier: 'D',
        kind: 'book',
        authors: 'Idel, Moshe',
        year: 1988,
        title: 'Kabbalah: New Perspectives',
        publisher: 'Yale University Press',
        url: null,
        relevance: { ar: 'قراءات بعد-شوملية تُعيد التقييم للكابالا المقارنة والمتجذّرة نفسيّاً.', en: 'Post-Scholemian readings reassessing comparative and psychologically-rooted Kabbalah.' }
      },
      {
        id: 'ref-matt-zohar',
        tier: 'A',
        kind: 'translation',
        authors: 'Matt, Daniel C. (trans. & ed.)',
        year: 2004,
        title: 'The Zohar: Pritzker Edition, Volume 1',
        publisher: 'Stanford University Press',
        url: null,
        relevance: { ar: 'الطبعة العلمية الإنجليزية الحديثة لكتاب الزهرة مع مقدمة نقدية.', en: 'The modern scholarly English edition of the Zohar with critical introduction.' }
      },
      {
        id: 'ref-oxford-judaism',
        tier: 'C',
        kind: 'institutional',
        authors: 'Oxford Centre for Hebrew and Jewish Studies (منشورات)',
        year: null,
        title: 'سلاسل أبحاث اليهودية (دراسات أكاديمية جامعية)',
        publisher: 'Oxford University Press (institutional series)',
        url: 'https://global.oup.com/',
        relevance: { ar: 'سلسلة أبحاث جامعية؛ رابط موثوق للمؤسسة الأكاديمية.', en: 'University research series; verified institutional link.' }
      },
      {
        id: 'ref-zohar-bar-yohai-f',
        tier: 'F',
        kind: 'claim',
        authors: 'الادعاء التقليدي المطلق',
        year: null,
        title: 'ادعاء: «الزهرة نص حرفي كتبه شمعون بار يوحاي في القرن الثاني م»',
        publisher: 'مصادر تراثية-شعبيّة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'معترَف به كاعتقاد تراثي؛ التصنيف العلمي: DEBATED — الوثائق واللغة ترجّح قشتالة في أواخر القرن الثالث عشر.',
          en: 'Recognised as a traditional conviction; scientific classification: DEBATED — documents and language favour late 13th-century Castile.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-sefirot-system',
        text: { ar: 'منظومة السفيروت العشر نمط موثّق للفكر الكابالي الكلاسيكي.', en: 'The ten-sefirot system is a documented pattern of classical Kabbalistic thought.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'تكرار موثّق في الباهير والزهرة والكتب اللاحقة عبر قرون من المخطوطات والمطبوعات.', en: 'Documented repetition across the Bahir, Zohar and later works through centuries of manuscripts and print.' }
      },
      {
        id: 'claim-zohar-late',
        text: { ar: 'كتاب الزهرة تألف في أواخر القرن الثالث عشر الميلادي في قشتالة.', en: 'The Zohar was composed in late 13th-century Castile.' },
        classification: 'SUPPORTED',
        basis: { ar: 'اللغة، الاقتباسات، الوثائق حول موسى دي ليون، وغياب ذكر النص قبل القرن الثالث عشر — مؤشرات مركّبة ترجّح هذا التاريخ.', en: 'Language, citations, the Moses de León documentation and the absence of earlier citations converge on this date.' }
      },
      {
        id: 'claim-bar-yohai',
        text: { ar: 'شمعون بار يوحاي هو مؤلف الزهرة الفعلي.', en: 'Shimon bar Yohai is the actual author of the Zohar.' },
        classification: 'DEBATED',
        basis: { ar: 'الاعتقاد التراثي قائم ومحترم، لكن الوثائق التاريخية المكتشفة تتحدّث عن دي ليون؛ الطرفان يستشهدان بنصوص مختلفة.', en: 'The traditional conviction stands and is respected, but the discovered documentation speaks of de León; both sides cite different texts.' }
      },
      {
        id: 'claim-sefirot-modern',
        text: { ar: 'السفيروت تطابق بنى نفسية/عصبية حديثة (علم الأعصاب).', en: 'The sefirot correspond to modern psychological/neural structures.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'تشابهات استعارية بين فئات مختلفة؛ لا يوجد تطابق منهجي أو تجارب؛ إسقاط معاصر بلا سند.', en: 'Metaphorical resemblances between different categories; no methodology or experiments; a modern projection without warrant.' }
      },
      {
        id: 'claim-christian-kabbalah-influence',
        text: { ar: 'أثّرت الكابالا اليهودية في الحركة الكابالا المسيحية وحركة النهضة.', en: 'Jewish Kabbalah influenced the Christian Kabbalah movement and the Renaissance.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'مراسلات وطبعات ونصوص مؤسسين (بيكو، روشلين) توثّق الاقتباس العبري والنقاش المباشر.', en: 'Correspondence, print and founding texts (Pico, Reuchlin) document direct Hebrew borrowing and debate.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'المدرسة التاريخية-الوثائقية (شومل)', en: 'Historical–documentary school (Scholem)' },
        claim: { ar: 'دراسة الكابالا كظاهرة تاريخية تُؤرَّخ عبر نصوصها وسياقاتها الاجتماعية.', en: 'Study Kabbalah as a historical phenomenon dated through its texts and social contexts.' },
        assessment: { ar: 'الأساس الأكاديمي؛ يضع التأريخ النقدي في قلب البحث.', en: 'The academic foundation; places critical dating at the heart of research.' }
      },
      {
        school: { ar: 'المدرسة التأملية-التجريبية (إيدل وغيره)', en: 'Experiential–contemplative school (Idel et al.)' },
        claim: { ar: 'التركيز على تجارب المتصوّر والتمارين الروحية بدل الاعتماد الكامل على التواريخ.', en: 'Focus on the practitioner\'s experiences and spiritual exercises rather than relying wholly on dating.' },
        assessment: { ar: 'إثراء منهجي؛ لا يلغي التواريخ بل يضيف بُعداً للبحث.', en: 'Methodological enrichment; complements rather than cancels historical dating.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-zohar-authorship',
        question: { ar: 'من «صاحب» الزهرة: بار يوحاي أم موسى دي ليون أم «مدرسة»؟', en: 'Who "owns" the Zohar: bar Yohai, Moses de León, or a "school"?' },
        positions: [
          { side: { ar: 'النسب التقليدي', en: 'Traditional attribution' }, summary: { ar: 'النص يقدّم بار يوحاي كمتحدث؛ السياق الرباني مقصود داخل العمل.', en: 'The text presents bar Yohai as speaker; the rabbinic frame is intended within the work.' } },
          { side: { ar: 'التحليل النقلي', en: 'Redactional analysis' }, summary: { ar: 'الأسلوب والوثائق تربط المتن بدي ليون ودوائره في قشتالة.', en: 'Style and documentation tie the composition to de León and his Castilian circle.' } }
        ]
      },
      {
        id: 'contradiction-influence-gnosis',
        question: { ar: 'هل تأثّرت الكابالا القروسطية بالغنوصية/الإيرانية القديمة؟', en: 'Was medieval Kabbalah influenced by older Gnostic/Iranian currents?' },
        positions: [
          { side: { ar: 'أثر محتمل', en: 'Possible influence' }, summary: { ar: 'تشابهات في الانبثاق و«الأب الأعلى» تُناقش كاحتمال تاريخي في بعض الدراسات.', en: 'Resemblances in emanation and a "highest father" are discussed as historical possibilities in some studies.' } },
          { side: { ar: 'استقلال أو تشابه مستقل', en: 'Independence or independent resemblance' }, summary: { ar: 'الفجوة الزمنية والوثائقية كبيرة؛ كثير من التشابهات ناشئة وظيفياً.', en: 'The chronological and documentary gap is large; many resemblances arise functionally.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'ما مقدار «النواة القديمة» (إن وُجدت) داخل نصوص الزهرة المتأخرة؟', en: 'How much "ancient core" (if any) survives inside the late Zohar compositions?' },
      { ar: 'كيف تطوّرت قراءة «إين سوف» بين الباهير والزهرة ولوريا؟', en: 'How did the reading of Ein Sof develop from the Bahir through the Zohar to Luria?' },
      { ar: 'ما أثر الطباعة المبكرة على توحيد النصوص الكابالية وتشتيتها؟', en: 'How did early print affect the standardisation and dispersal of Kabbalistic texts?' }
    ],
    related: ['gnosticism-nag-hammadi-library', 'hermetic-thoth-corpus', 'upanishads-brahman-atman', 'consciousness-neural-correlates']
  },

  /* ============================================================
   * 7. GNOSTICISM & NAG HAMMADI
   * ============================================================ */
  {
    id: 'gnosticism-nag-hammadi-library',
    domainId: 'gnosticism',
    title: { ar: 'الغنوصية ومكتبة ناج حمادي', en: 'Gnosticism and the Nag Hammadi Library' },
    period: { ar: 'النصوص: القرنان الأول-الرابع م ؛ الاكتشاف: 1945 م', en: 'Texts: 1st–4th c. CE; discovery: 1945 CE' },
    summary: {
      ar: 'مكتبة ناج حمادي (13 مخطوط قبطي، مصر، 1945) أعادت إنتاج عشرات النصوص الغنوصية «المفقودة»، وأطلقت مناقشة حديثة حول حدود مصطلح «غنوصية». الملف يعرض النصوص والنقاش الأكاديمي حول المنشأ والتصنيف، ويفصل بين ما تثبته المخطوطات وما تدّعيه القراءات الشعبية.',
      en: 'The Nag Hammadi library (13 Coptic codices, Egypt, 1945) recovered dozens of "lost" Gnostic texts and launched the modern debate over the limits of the category "Gnosticism". The dossier presents the texts and the scholarly discussion of origin and classification, separating what the codices establish from popular readings.'
    },
    background: [
      {
        ar: 'اكتُشفت المجموعة عام 1945 بالقرب من ناج حمادي (مصر العليا) داخل جرة حديثة؛ مخطوطات قبطية من القرن الرابع م تحتوي ترجمات لنصوص يونانية كُتبت نحو 150–300 م: إنجيل توما، إنجيل فيليب، الكتاب الخفي ليوحنا، وكتب فالنتينوس وغيره.',
        en: 'The collection was found in 1945 near Nag Hammadi (Upper Egypt) inside a modern jar; 4th-century Coptic codices containing translations of Greek compositions written c. 150–300 CE: the Gospel of Thomas, the Gospel of Philip, the Apocryphon of John (the "secret book"), and works of Valentinus and others.'
      },
      {
        ar: 'المصطلح «غنوصية» اخترقه الكتاب المعادون في القرن الثاني (إيرينيؤس «كبح الهرطقات» نحو 180 م) ثم استخدمه البحث الحديث كتصنيف — وهو تصنيف ناقشه ميخائيل ويليامز وكارين كينغ بحجة أن «المدارس» المفترضة لا وجود لها كما وُصفت.',
        en: 'The term "gnosticism" was coined by second-century opponents (Irenaeus\'s Adversus Haereses, c. 180 CE) and later used by scholarship as a category — a category challenged by Michael Williams and Karen King on the grounds that the presumed "systems" never existed as described.'
      },
      {
        ar: 'هل نصوص ناج حمادي «كنسية مُنكرَة» أم تنوع مسيحي مبكر؟ النقاش مستمر: بعض النصوص (مثل إنجيل توما) لا يظهر فيها «خلق الشر» القيصري، ونصوص أخرى (أسرار يوحنا) تقدّم كونموغونيا غنوصية واضحة. التصنيف الأنسب حسب النص لا حسب الوصف العام.',
        en: 'Are the Nag Hammadi texts a "rejected church" or early Christian diversity? The debate continues: some texts (e.g., the Gospel of Thomas) lack the anti-cosmic scheme, while others (John\'s revelations) present full Gnostic cosmogony. Classification per text, not by blanket description, is the preferred approach.'
      }
    ],
    concepts: [
      {
        id: 'gnosis-term',
        term: { ar: 'غنوصا (المعرفة)', en: 'Gnosis (knowledge)' },
        definition: {
          ar: '«معرفة» منقذة في نصوص الغنوصيين: معرفة بالهوية الأصلية وموضع النفس في العالم؛ تُميَّز عن المعرفة العلمية المعاصرة بالوظيفة الخلاصية.',
          en: 'Saving "knowledge" in Gnostic texts: knowledge of one\'s origin and the soul\'s place in the world; distinguished from modern scientific knowledge by its soteriological function.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'demiurge',
        term: { ar: 'الصانع (Demiurge) / يالداباوث', en: 'The Demiurge / Yaldabaoth' },
        definition: {
          ar: 'في بعض النصوص: إله خالق جاهل أو متعجرف يصنع العالم السفلي، متحالفاً مع «الآرشونات» الحاكمة؛ ليس مشتركاً في كل النصوص المُصنَّفة «غنوستية».',
          en: 'In some texts: an ignorant or arrogant creator deity who fashions the lower world with the ruling archons; not present in every text labelled "Gnostic".'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'thomas-gospel',
        term: { ar: 'إنجيل توما', en: 'Gospel of Thomas' },
        definition: {
          ar: '114 مقالة منسوبة يسوع؛ نص «أقوال» بلا سرد للفعل؛ سياقه وأصالته (مستقل أم متأثر بالإنجيليات الكتابية؟) موضوع نقاش منهجي.',
          en: '114 sayings attributed to Jesus; a "sayings" text without a passion narrative; its context and independence (independent of or dependent on the canonical gospels?) is a methodological debate.'
        },
        evidence: 'DEBATED'
      },
      {
        id: 'apocryphon-john',
        term: { ar: 'الكتاب الخفي ليوحنا (Apocryphon)', en: 'Apocryphon of John' },
        definition: {
          ar: 'سرد غنوصي كامل: الإله الأعلى، انحدار الإيونات، خلق العالم من خطأ صوفيا، وخلاص النفوس — النص الأنسب لوصف «الغنوصية» الأنطولوجية.',
          en: 'A full Gnostic account: the highest God, the descent of the eons, the world\'s creation from Sophia\'s error, and the soul\'s redemption — the text most apt to describe "Gnostic" ontology.'
        },
        evidence: 'ESTABLISHED'
      }
    ],
    originalTexts: [
      {
        id: 'nh-lib',
        title: { ar: 'مكتبة ناج حمادي (13 مخطوط)', en: 'Nag Hammadi library (13 codices)' },
        lang: 'القبطية (ترجمات عن اليونانية)',
        era: 'النسخ القرن الرابع م؛ المضامين نحو 150–300 م',
        preservedIn: 'المتحف القبطي (القاهرة) ونسخ مصوّرة؛ طبعة: The Nag Hammadi Library (ed. Robinson, 1977)',
        tier: 'A',
        note: { ar: 'مصدر أولي لكل مناقشة منهجية؛ المخطوطات نفسها موثّقة مادياً وتاريخياً.', en: 'The primary source for any methodological discussion; the codices are materially and historically documented.' }
      },
      {
        id: 'irenaeus-ah',
        title: { ar: 'كبح الهرطقات (Adversus Haereses)', en: 'Against Heresies (Adversus Haereses)' },
        originalTitle: 'Ἔλεγχος καὶ ἀνατροπὴ τῆς ψευδωνύμου γνώσεως',
        lang: 'اليونانية (ترجمات لاتينية/سورية)',
        era: 'نحو 180 م',
        preservedIn: 'اقتباسات لاحقة كاملة؛ الترجمة اللاتينية محفوظة',
        tier: 'A',
        note: { ar: 'شاهد معادٍ مؤسّس لوصف «الغنوصيين» (فالنتينوس، باسيليدس)؛ مصدر مهم لكنه معادي — يُقابَل بنصوصهم مباشرة.', en: 'A foundational hostile witness describing "Gnostics" (Valentinus, Basilides); important but adversarial — read against their own texts.' }
      },
      {
        id: 'gospel-thomas',
        title: { ar: 'إنجيل توما', en: 'Gospel of Thomas' },
        originalTitle: 'Εὐαγγέλιον κατὰ Θωμᾶν (الترجمة اليونانية مفقودة؛ النص محفوظ بالقبطية)',
        lang: 'القبطية عن اليونانية',
        era: 'المضمون نحو 150–200 م (النقاش مستمر)',
        preservedIn: 'المخطوط IV من ناج حمادي',
        tier: 'A',
        note: { ar: 'أحد أشهر نصوص «الأقوال»؛ موضع نقاش حول استقلاله عن الإنجيليات.', en: 'One of the most cited sayings texts; debated regarding independence from the canonical gospels.' }
      },
      {
        id: 'gospel-philip',
        title: { ar: 'إنجيل فيليب', en: 'Gospel of Philip' },
        originalTitle: 'Εὐαγγέλιον κατὰ Φίλιππον',
        lang: 'القبطية',
        era: 'المضمون نحو 200–350 م (تقديرات متفاوتة)',
        preservedIn: 'المخطوط II من ناج حمادي',
        tier: 'A',
        note: { ar: 'نص هوميلي-تأويلي عن الأسرار والزواج والصورة؛ كثير الاقتباس في مناقشات الطقوس المبكرة.', en: 'A homiletical-exegetical text on mysteries, marriage and the image; widely cited in discussions of early ritual.' }
      }
    ],
    references: [
      {
        id: 'ref-robinson-1977',
        tier: 'A',
        kind: 'collection',
        authors: 'Robinson, James M. (ed.)',
        year: 1977,
        title: 'The Nag Hammadi Library',
        publisher: 'Harper & Row (later Brill/Leiden edition, 1984)',
        url: null,
        relevance: { ar: 'الطبعة المعيارية للنص الإنجليزي الكامل لمكتبة ناج حمادي.', en: 'The standard English edition of the complete Nag Hammadi library.' }
      },
      {
        id: 'ref-layton-1987',
        tier: 'D',
        kind: 'book',
        authors: 'Layton, Bentley (ed. & trans.)',
        year: 1987,
        title: 'The Gnostic Scriptures: A New Translation with Annotations',
        publisher: 'Doubleday (Anchor Books)',
        url: null,
        relevance: { ar: 'ترجمة معلَّقة للمصادر الأساسية مع مقدمات نقدية.', en: 'Annotated translation of the primary sources with critical introductions.' }
      },
      {
        id: 'ref-king-2003',
        tier: 'D',
        kind: 'book',
        authors: 'King, Karen L.',
        year: 2003,
        title: 'What Is Gnosticism?',
        publisher: 'Harvard University Press',
        url: null,
        relevance: { ar: 'نقد منهجي لتصنيف «الغنوصية» وتاريخ المصطلح في البحث الحديث.', en: 'A methodological critique of the category "Gnosticism" and its history in modern scholarship.' }
      },
      {
        id: 'ref-williams-1996',
        tier: 'D',
        kind: 'book',
        authors: 'Williams, Michael A.',
        year: 1996,
        title: 'Rethinking "Gnosticism": An Argument for Dismantling a Dubious Category',
        publisher: 'Princeton University Press',
        url: null,
        relevance: { ar: 'الحجة الأكاديمية الأبرز لفكّ الارتباط بين نصوص متفاوتة تحت مظلة واحدة.', en: 'The leading academic argument for dismantling a single umbrella over heterogeneous texts.' }
      },
      {
        id: 'ref-jewish-origins-gnosis',
        tier: 'C',
        kind: 'institutional',
        authors: 'Society of Biblical Literature (SBL) — Nag Hammadi & Christian Origins seminars',
        year: null,
        title: 'منشورات ومحاضرات السمينار حول ناج حمادي والمساكر المسيحية المبكرة',
        publisher: 'Society of Biblical Literature',
        url: null,
        relevance: { ar: 'إطار مؤسسي لبحث النصوص الغنوصية المنشور أكاديمياً.', en: 'Institutional venue for academic publication on Gnostic texts.' }
      },
      {
        id: 'ref-buddhism-gnosticism-f',
        tier: 'F',
        kind: 'claim',
        authors: 'فرضيات قديمة غير محسومة',
        year: null,
        title: 'ادعاء: «الغنوصية تأثرت بالبوذية عبر طريق الحرير»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: فرضية قديمة بلا قناة نقل موثقة؛ الاختلافات المنهجية العميقة تضعفها أكثر من التشابهات.',
          en: 'Tier F: an old hypothesis without a documented transmission channel; deep methodological differences weaken it further than the resemblances support it.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-nh-discovery',
        text: { ar: 'مكتبة ناج حمادي مخطوطات مادية موثّقة اكتُشفت 1945 وتحتوي نصوصاً مسيحية مبكرة.', en: 'The Nag Hammadi library is a documented material find from 1945 containing early Christian writings.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'المخطوطات المادية، سياق الاكتشاف، والتاريخ النصي-اللغوي للنسخ.', en: 'The physical codices, the find context, and the textual-linguistic dating of the copies.' }
      },
      {
        id: 'claim-gnosticism-category',
        text: { ar: '«الغنوصية» ديانة واحدة منظّمة تاريخياً ككنيسة موحّدة.', en: '"Gnosticism" was one organised historical religion, a single church.' },
        classification: 'DEBATED',
        basis: { ar: 'النقاش الأكاديمي (ويليامز، كينغ) يظهر أن الوحدة وصفية متأخرة؛ النصوص متعددة المصادر والمدارس.', en: 'The scholarly debate (Williams, King) shows the unity is a late description; the texts are multi-sourced and multi-school.' }
      },
      {
        id: 'claim-thomas-independence',
        text: { ar: 'إنجيل توما شاهد مستقل لقول يسوع لا يعتمد على الإنجيليات.', en: 'The Gospel of Thomas is an independent witness to Jesus\' sayings, independent of the canonical gospels.' },
        classification: 'DEBATED',
        basis: { ar: 'قراءات ترى استقلالاً مبكراً (Crossan) وقراءات ترى اعتماداً على التقاليد الكتابية؛ الأدلة اللغوية-الشكلية متضاربة.', en: 'Readings argue early independence (Crossan) and others dependence on literary tradition; linguistic-formal evidence cuts both ways.' }
      },
      {
        id: 'claim-valentinus-early',
        text: { ar: 'فالنتينوس كان مرشحاً لرئاسة أسقفية روما في وقت مبكر.', en: 'Valentinus was a candidate for the Roman episcopate at an early point.' },
        classification: 'SUPPORTED',
        basis: { ar: 'مصدر قديم (Epiphanius وآخرون) يذكر ذلك؛ المصدر لاحق بعض الشيء فيصمد كـ«مدعوم» لا «مُثبَت».', en: 'An early-ish source (Epiphanius et al.) reports it; the source is late enough to stand as "supported" rather than "established".' }
      },
      {
        id: 'claim-gnosis-secrets',
        text: { ar: 'الغنوصيون «احتفظوا بأسرار» تجعلهم مصدر معرفة مخفية عن البشرية.', en: 'Gnostics "kept secrets" making them a source of hidden knowledge for humanity.' },
        classification: 'SYMBOLIC',
        basis: { ar: 'كلمة «أسرار» في النصوص تعني طقوس-تعليمية داخل جماعات؛ قراءتها كـ«معرفة كونية مخفية» تأويل لاحق.', en: '"Mystery" in the texts means ritual-instructional forms inside communities; reading it as "hidden cosmic knowledge" is a later interpretation.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'المدرسة الوصفية-التاريخية', en: 'Historical–descriptive school' },
        claim: { ar: 'يجب وصف كل نص وسياقه قبل تجميعها في «غنوسيس» عامة.', en: 'Each text and its context should be described before assembling them into a general "gnosis".' },
        assessment: { ar: 'الاتجاه الأكاديمي السائد بعد ويليامز وكينغ.', en: 'The dominant academic direction after Williams and King.' }
      },
      {
        school: { ar: 'القراءة الجوهرانية (الغنوسيس كظاهرة نفسية-دينية عالمية)', en: 'Essentialist reading (gnosis as a universal religious-psychological phenomenon)' },
        claim: { ar: '«الغنوصية» تعبير عن نمط وجودي متكرر عبر الحضارات (كما في القراءات اليونغية لاحقاً).', en: '"Gnosticism" expresses a recurrent existential pattern across civilisations (as in later Jungian readings).' },
        assessment: { ar: 'تصنيف SYMBOLIC/F: قراءة كونية مفيدة كنظرية نفسية لكنها ليست وصفاً تاريخياً للنصوص.', en: 'Classified SYMBOLIC/F: a useful psychological reading but not a historical description of the texts.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-thomas-date',
        question: { ar: 'متى كُتب إنجيل توما، وهل هو مستقل أم متأثر بالإنجيليات؟', en: 'When was the Gospel of Thomas written, and is it independent of the canonical gospels?' },
        positions: [
          { side: { ar: 'مستقل ومبكر', en: 'Early & independent' }, summary: { ar: 'قراءة ترى طبقات قابلة للتأريخ قبل عام 70 م ونصاً قائماً على تقاليد شفوية مستقلة.', en: 'A reading dating layers before 70 CE on an independent oral tradition.' } },
          { side: { ar: 'متأثر ومتأخر', en: 'Dependent & later' }, summary: { ar: 'قراءة ترى تراكباً على النصوص الكتابية وتأليفاً في القرن الثاني.', en: 'A reading seeing overlay on the literary gospels and composition in the 2nd c.' } }
        ]
      },
      {
        id: 'contradiction-hostile-sources',
        question: { ar: 'ما وزن مصادر المعادين (إيرينيؤس) في وصف الغنوصيين؟', en: 'How much weight should hostile sources (Irenaeus) carry in describing Gnostics?' },
        positions: [
          { side: { ar: 'شهادة قابلة للاستخدام', en: 'Usable testimony' }, summary: { ar: 'الاقتباسات الطويلة تحفظ مقولات الغنوصيين أحياناً بدقة شكلية.', en: 'Long quotations sometimes preserve Gnostic formulations with formal accuracy.' } },
          { side: { ar: 'تشويه منهجي', en: 'Systematic distortion' }, summary: { ar: 'الهدف الحجاجي يُخفي التنوع ويبني «الآخر» المنظّم الهش.', en: 'The polemical goal hides diversity and constructs a monolithic "other".' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل يمكن تصنيف النصوص حسب «المدارس» فعلية أم حسب أنماط النصوص فقط؟', en: 'Can the texts be classified by actual "schools" or only by textual patterns?' },
      { ar: 'ما العلاقة بين أسرار الطقوس المذكورة في إنجيل فيليب والمسيحية المبكّرة «الرسمية»؟', en: 'How do the sacramental "mysteries" of the Gospel of Philip relate to "official" early Christianity?' },
      { ar: 'هل كانت المكتبة مكتبة جماعة واحدة أم مكتبة جمعت متنوعاً من النصوص؟', en: 'Was the library one community\'s collection or an assembled miscellany?' }
    ],
    related: ['hermetic-thoth-corpus', 'kabbalah-zohar-sefirot', 'platonic-forms-plotinus', 'monomyth-critical-examination']
  },

  /* ============================================================
   * 8. PLATO & NEOPLATONISM
   * ============================================================ */
  {
    id: 'platonic-forms-plotinus',
    domainId: 'greek',
    title: { ar: 'المثل الأفلاطونية وتطوّرها النيوبلاطوني', en: 'Plato\'s Forms and Their Neoplatonic Development' },
    period: { ar: 'أفلاطون: نحو 428–348 ق.م ؛ بلاتينوس: 204–270 م', en: 'Plato: c. 428–348 BCE; Plotinus: 204–270 CE' },
    summary: {
      ar: 'النظرية إلى المثل (الأفلاطونية) وتكييفها النيوبلاطوني عند بلاتينوس: من «الخير» والعالم الصوري إلى «الواحد» والانبثاق. الملف يعرض النصوص الأصلية، القراءات التنافسة داخل الترجمة الأكاديمية، وقنوات النقل المؤرَّخة إلى العصور الوسطى والإسلام والنهضة.',
      en: 'The Theory of Forms and its Neoplatonic development in Plotinus: from the Good and the intelligible world to "the One" and emanation. The dossier presents the primary texts, competing scholarly readings, and the documented transmission channels into the medieval, Islamic and Renaissance worlds.'
    },
    background: [
      {
        ar: 'أفلاطون (428–348 ق.م تقريباً) يقدّم نظرية المثل في «الجمهورية» (خط المقسوم، وحكمة الكهف في الكتاب السابع) و«طيماوس» (الخالق والعالم المحسوس كنسخة). المثل ليست «أفكار في رأسنا» بل واقع أعلى مشارَك إليه العالم الحسّي بحسب القراءة الرائجة.',
        en: 'Plato (c. 428–348 BCE) presents the Theory of Forms in the Republic (the divided line, the cave in Book VII) and the Timaeus (demiurge and the sensible world as a copy). On the standard reading the Forms are not "ideas in our heads" but a higher reality in which the sensible world participates.'
      },
      {
        ar: 'بلاتينوس (204–270 م) تلميذ أممونيوس ساكاس، يجمع أصولاً أفلاطونية وأرسطية ومشرقة في «الأنّيادات» (24 رسالة في ست مجموعات جمّعها بورفيري). «الواحد» يتجاوز الوجود والمعرفة، وينبعث منه العقل ثم النفس ثم الطبيعة — نموذج الانبثاق المؤسِّس للنيوبلاطونية.',
        en: 'Plotinus (204–270 CE), pupil of Ammonius Saccas, fuses Platonic, Aristotelian and Persian elements in the Enneads (24 treatises in six groups, arranged by Porphyry). "The One" beyond being and knowledge gives rise to Nous, then Soul, then Nature — the emanation model that founded Neoplatonism.'
      },
      {
        ar: 'النقل: بورفيري (نحو 270–300 م) يحرر ترجمة وسيرة لبلاتينوس؛ القنوات الوسيطة: الفيثاغورية المتأخرة، الأفلاطونية المتأخرة عند سيمبليكيوس وبروكليوس، ثم القنوات المسيحية (الديونيسيوس المنسوب) والإسلامية (الفارابي وابن سينا) واليهودية (ابن غبرول في ترجمات لاتينية). كل قناة موثقة بطبعات وترجمات محددة.',
        en: 'Transmission: Porphyry (c. 270–300 CE) edited and life-wrote Plotinus; intermediate channels: later Pythagoreanism, late Platonism (Simplicius, Ambrose), then Christian (Pseudo-Dionysius), Islamic (al-Fārābī, Ibn Sīnā) and Jewish (Ibn Gabirol in Latin translations) channels — each documented through specific editions and translations.'
      }
    ],
    concepts: [
      {
        id: 'theory-of-forms',
        term: { ar: 'نظرية المثل (الأفلاطونية)', en: 'The Theory of Forms' },
        definition: {
          ar: 'العالم الحسّي نسخ متغيّرة؛ المثل (إيداي) واقع ثابت مشارَك إليه؛ «الخير» أعلى المثل في الجمهورية (مَثَل الشمس في الكتاب السادس).',
          en: 'The sensible world is changing copies; the Forms (eidea) are a stable reality participated in; the "Good" is the highest Form in the Republic (sun analogy, Book VI).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'divided-line',
        term: { ar: 'خط المقسوم وحكمة الكهف', en: 'The Divided Line and the Cave' },
        definition: {
          ar: 'تشبيهات ترتّب أنواع المعرفة (التخيل والظن، الاعتقاد، الفهم الرياضي، الفكر) في سلّم تصاعدي نحو المعرفة اليقينية — أسلوب تعليمي لا نموذج فيزيائي.',
          en: 'Analogies ranking modes of knowledge (image, belief, understanding, reason) on a ladder toward certain knowledge — a pedagogical device, not a physical model.'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'emanation',
        term: { ar: 'الانبثاق (الإشعاع)', en: 'Emanation' },
        definition: {
          ar: 'الترتيب النيوبلاطوني: الواحد ← العقل ← النفس ← الطبيعة؛ «الانبثاق» ليس خلوقاً بالمعنى الإبداعي بل تجاوٍ درجات الوجود (كما وصفه بلاتينوس في الأنّيادات).',
          en: 'The Neoplatonic order: One → Nous → Soul → Nature; "emanation" is not creation ex nihilo but gradation of being (as Plotinus describes in the Enneads).'
        },
        evidence: 'ESTABLISHED'
      },
      {
        id: 'henosis',
        term: { ar: 'حنوسيس (الاتحاد)', en: 'Henosis (union)' },
        definition: {
          ar: 'هدف الممارسة النيوبلاطونية: العودة/الاتحاد مع الواحد؛ يُقارن تقارباً-وظيفياً مع الهدف الصوفي في تقاليد أخرى دون ادعاء تطابق عقدي.',
          en: 'The goal of Neoplatonic practice: return/union with the One; compared functionally with mystical aims in other traditions without doctrinal identity claims.'
        },
        evidence: 'SUPPORTED'
      }
    ],
    originalTexts: [
      {
        id: 'republic',
        title: { ar: 'الجمهورية', en: 'The Republic' },
        originalTitle: 'Πολιτεία',
        lang: 'اليونانية',
        era: 'كتابة نحو 375 ق.م (تقدير شائع)',
        preservedIn: 'مخطوطات بيزنطية؛ طبعات نقدية حديثة',
        tier: 'A',
        note: { ar: 'كتب VI–VII تحمل نظرية المثل وخط المقسوم وحكمة الكهف.', en: 'Books VI–VII carry the Forms, the divided line and the cave.' }
      },
      {
        id: 'timaeus',
        title: { ar: 'طيماوس', en: 'Timaeus' },
        originalTitle: 'Τίμαιος',
        lang: 'اليونانية',
        era: 'نحو 360 ق.م',
        preservedIn: 'مخطوطات بيزنطية؛ طبعات نقدية حديثة (منها لوب)',
        tier: 'A',
        note: { ar: 'الخالق والعالم كنسخة؛ قراءة كبرى في تاريخ الفلسفة الطبيعية والتركيب.', en: 'The demiurge and the world as copy; a major text in the history of natural philosophy and composition.' }
      },
      {
        id: 'enneads',
        title: { ar: 'الأنّيادات', en: 'The Enneads' },
        originalTitle: 'Ἐννεάδες',
        lang: 'اليونانية',
        era: 'مؤلفات 245–270 م تقريباً؛ ترتيب بورفيري نحو 300 م',
        preservedIn: 'مخطوطات يونانية متعددة؛ ترجمات حديثة (MacKenna؛ Armstrong Loeb)',
        tier: 'A',
        note: { ar: 'المرجع الأساسي لفلسفة بلاتينوس: الطبيعة، النفس، الوجود الواحد، ورأي النظر.', en: 'The primary reference for Plotinus: nature, soul, being and the vision of the One.' }
      },
      {
        id: 'life-porphyry',
        title: { ar: 'حياة بلاتينوس (بورفيري)', en: 'Life of Plotinus (Porphyry)' },
        originalTitle: 'Βίος Πλωτίνου',
        lang: 'اليونانية',
        era: 'نحو 300 م',
        preservedIn: 'مقدمة لترتيب الأنّيادات',
        tier: 'A',
        note: { ar: 'مصدر أولي لسيرة بلاتينوس واجتماعه وتعليمه على أفلاطون.', en: 'Primary source for Plotinus\'s life, his circle and his teaching of Plato.' }
      }
    ],
    references: [
      {
        id: 'ref-grube-reeve',
        tier: 'A',
        kind: 'translation',
        authors: 'Plato; Grube, G. M. A. (trans.), rev. C. D. C. Reeve',
        year: 1992,
        title: 'Plato: Republic',
        publisher: 'Hackett Publishing (2nd ed.)',
        url: null,
        relevance: { ar: 'ترجمة أكاديمية شائعة في التعليم الجامعي مع مقدمة وملاحظات.', en: 'Academic translation widely used in university teaching with introduction and notes.' }
      },
      {
        id: 'ref-annas-1981',
        tier: 'D',
        kind: 'book',
        authors: 'Annas, Julia',
        year: 1981,
        title: 'An Introduction to Plato\'s Republic',
        publisher: 'Oxford University Press',
        url: null,
        relevance: { ar: 'تحليل فلسفي منهجي للجمهورية يناقش القراءات التنافسة لنظرية المثل.', en: 'Systematic philosophical analysis of the Republic discussing rival readings of the Forms.' }
      },
      {
        id: 'ref-armstrong-loeb',
        tier: 'A',
        kind: 'translation',
        authors: 'Plotinus; Armstrong, A. H. (ed. & trans.)',
        year: 1966,
        title: 'Plotinus, Enneads (Loeb Classical Library, 7 volumes)',
        publisher: 'Harvard University Press',
        url: null,
        relevance: { ar: 'الطبعة اللاتينية-الإنجليزية المرجعية للنصوص اليونانية مع ترجمة.', en: 'The reference Greek–English Loeb edition with translation.' }
      },
      {
        id: 'ref-mackenna',
        tier: 'A',
        kind: 'translation',
        authors: 'MacKenna, Stephen (trans.)',
        year: 1917,
        title: 'Plotinus: The Enneads (revised by John Dillon)',
        publisher: 'Penguin Classics (later editions)',
        url: null,
        relevance: { ar: 'ترجمة كلاسيكية متداولة ومحبوبة؛ مفيدة للمقارنة مع ترجمات أكاديمية أحدث.', en: 'A classic, widely circulated translation; useful alongside newer scholarly renderings.' }
      },
      {
        id: 'ref-sep-plotinus',
        tier: 'C',
        kind: 'institutional',
        authors: 'Stanford Encyclopedia of Philosophy (ed. Zalta & Nodelman)',
        year: null,
        title: 'مدخل «بلاتينوس» و«نظرية المثل»',
        publisher: 'Stanford University (Center for the Study of Language and Information)',
        url: 'https://plato.stanford.edu/entries/plotinus/',
        relevance: { ar: 'مرجع مؤسسي جامعي محكّم بتأليف باحثين معروفين؛ رابط موثوق ومُتحقَّق منه.', en: 'Peer-reviewed university reference by named scholars; a verified, stable link.' }
      },
      {
        id: 'ref-perennial-f',
        tier: 'F',
        kind: 'claim',
        authors: 'ادعاءات «الفلسفة الخالدة» الشعبية',
        year: null,
        title: 'ادعاء: «كل الفلسفة والأديان عبارة عن تعبير واحد عن الحقيقة نفسها»',
        publisher: 'مصادر غير محكّمة (فهرس نقدي)',
        url: null,
        relevance: {
          ar: 'نموذج F: يلغي اختلاف الأسئلة والمنهجيات بين التقاليد ويقدم ادعاءً غير قابل للتحقق.',
          en: 'Tier F: erases differences of questions and methods across traditions and makes an unfalsifiable claim.'
        }
      }
    ],
    claims: [
      {
        id: 'claim-forms-attributed',
        text: { ar: 'نظرية المثل مدرََجة في نصوص متعددة منسوبة لأفلاطون.', en: 'The Theory of Forms is set out in multiple texts attributed to Plato.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'الجمهورية، الفيدروس، طيماوس، والسفسطي تكرّر مضمون المثل؛ التأريخ الداخلي للنصوص مختلف لكنها كلها مجمع عليها.', en: 'Republic, Phaedrus, Timaeus and the Sophist repeat the Forms; internal dating differs but the corpus is not in doubt.' }
      },
      {
        id: 'claim-one-beyond-being',
        text: { ar: 'بلاتينوس جعل «الواحد» مفهوماً يتجاوز الوجود والمعرفة.', en: 'Plotinus made "the One" a concept beyond being and knowledge.' },
        classification: 'ESTABLISHED',
        basis: { ar: 'نصوص صريحة في الأنّيادات (II.3, V.1, V.3) ووصف بورفيري للترتيب الفكري.', en: 'Explicit passages in the Enneads (II.3, V.1, V.3) and Porphyry\'s account of the treatise order.' }
      },
      {
        id: 'claim-neoplatonism-medieval',
        text: { ar: 'أثّرت النيوبلاطونية في الفلسفة المسيحية والإسلامية واليهودية الوسيطة.', en: 'Neoplatonism shaped medieval Christian, Islamic and Jewish philosophy.' },
        classification: 'SUPPORTED',
        basis: { ar: 'قنوات موثقة: بوسيليوس، أغوسطينوس، ابن سينا، الفارابي، ابن رشد، وقف على الترجمات اللاتينية في النهضة — كلها بأدلة نصية.', en: 'Documentary channels: Pseudo-Dionysius, Augustine, Ibn Sīnā, al-Fārābī, Ibn Rushd, and the Latin translation renaissance — all with textual evidence.' }
      },
      {
        id: 'claim-plato-direct-source',
        text: { ar: 'فلسفة بلاتينوس نقل حرفي مباشر عن أفلاطون دون تحوّل.', en: 'Plotinus\'s philosophy is a literal, unmediated copy of Plato.' },
        classification: 'DEBATED',
        basis: { ar: 'بلاتينوس يعيد قراءة أفلاطون بحرية كبيرة (الواحد خارج المثل)؛ الباحثون مختلفون في مدى «الأفلاطونية» في قراءاته.', en: 'Plotinus rereads Plato freely (the One beyond the Forms); scholars differ on how "Platonic" his readings remain.' }
      },
      {
        id: 'claim-forms-neuroscience',
        text: { ar: 'المثل الأفلاطونية تصف «واقعًا» يمكن رصده بأجهزة المسح العصبي.', en: 'Platonic Forms describe a "reality" detectable by brain scanners.' },
        classification: 'SPECULATIVE',
        basis: { ar: 'الفئات المعرفية للمسح تقيس نشاطاً عصبياً لمحفزات محددة؛ ربطها بـ«المثل» تشبيه فلسفي لا فرضية قابلة للاختبار.', en: 'Imaging measures neural activity for specific stimuli; mapping it onto "Forms" is a philosophical analogy, not a testable hypothesis.' }
      }
    ],
    interpretations: [
      {
        school: { ar: 'القراءة الحقيقية-الوجودية', en: 'Realist-ontological reading' },
        claim: { ar: 'المثل واقع مستقل عن العقول البشرية؛ فلسفة أفلاطون ميتافيزيقا جادة.', en: 'The Forms are mind-independent realities; Plato\'s philosophy is serious metaphysics.' },
        assessment: { ar: 'قراءة تاريخية شائعة (فلاسفة كـVlastos وغيره) ومستمرة الجدل.', en: 'A common historical reading (philosophers such as Vlastos) that remains contested.' }
      },
      {
        school: { ar: 'القراءة التأويلية-التعليمية', en: 'Interpretive–pedagogical reading' },
        claim: { ar: 'المثل أدوات تحليل وتعليم (مثلاً في الأخلاق والرياضيات) لا كيانات متسامية.', en: 'The Forms are analytic and pedagogical devices (e.g., in ethics and mathematics) rather than transcendent entities.' },
        assessment: { ar: 'قراءة معاصرة مدعومة بصعوبات النصوص نفسها؛ تُناقش جنبًا إلى جنب مع القراءة الحقيقية.', en: 'A modern reading grounded in the texts\' own difficulties; discussed alongside the realist reading.' }
      }
    ],
    contradictions: [
      {
        id: 'contradiction-forms-location',
        question: { ar: 'أين «مكان» المثل: في واقع مستقل أم في بنى العقل؟', en: 'Where are the Forms located: in an independent reality or in structures of thought?' },
        positions: [
          { side: { ar: 'المكانية الميتافيزيقية', en: 'Metaphysical placement' }, summary: { ar: 'قراءات ترى المثل موجودة «فوق» السماء كما في طيماوس والجمهورية.', en: 'Readings placing the Forms "above" the heavens as in Timaeus and Republic.' } },
          { side: { ar: 'المفهومية التحليلية', en: 'Analytic-conceptual' }, summary: { ar: 'قراءات ترى «المكان» تشبيهاً تربوياً داخل نصوص مترددة.', en: 'Readings treating "place" as a pedagogical metaphor inside hesitant texts.' } }
        ]
      },
      {
        id: 'contradiction-islamic-plotinus',
        question: { ar: 'إلى أي مدى احتفظت الترجمات العربية بـ«بلاتينوس» بدل تحوّلها إلى «فلسفة إخوان الصفا»؟', en: 'How far did Arabic translations preserve "Plotinus" versus turning into the philosophy of the Ikhwān al-Ṣafā?' },
        positions: [
          { side: { ar: 'نقل واسع', en: 'Wide transmission' }, summary: { ar: 'الترجمات العربية (أرسطو «الإلهيات» (اللاهوتي)) تحفظ أجزاء من الأنّيادات بوضوح.', en: 'Arabic translations (the "Theology of Aristotle") clearly preserve Ennead material.' } },
          { side: { ar: 'تركيب منهجي', en: 'Systematic reworking' }, summary: { ar: 'المترجمون أعادوا تركيب النصوص داخل أفلاطونية-أرسطية متطورة، بتعديلات موثقة.', en: 'Translators reworked the texts within a developed Platonic-Aristotelian frame, with documented changes.' } }
        ]
      }
    ],
    openQuestions: [
      { ar: 'هل يمكن تأريخ طبقات النصوص الأفلاطونية بدقة عبر تحليل المصطلحات؟', en: 'Can Platonic textual strata be dated precisely through terminological analysis?' },
      { ar: 'ما مقدار البصمة الفيثاغورية في ترتيب الأنّيادات عند بورفيري؟', en: 'How much Pythagorean imprint is there in Porphyry\'s arrangement of the Enneads?' },
      { ar: 'كيف تغيّر معنى «الخير» بين الجمهورية وفيليبوس في القراءات اللاحقة؟', en: 'How did the meaning of "the Good" shift between Republic and Philebus in later readings?' }
    ],
    related: ['hermetic-thoth-corpus', 'gnosticism-nag-hammadi-library', 'upanishads-brahman-atman', 'maat-cosmic-order', 'consciousness-neural-correlates']
  }
];

export default TOPICS_PART2;
