/**
 * NINURTA KNOWLEDGE ATLAS — Timeline events
 * year: negative = BCE, positive = CE. Display strings are bilingual.
 * kind: text | event | publication | discovery | science
 */

export const TIMELINE = [
  /* --- Ancient --- */
  { id: 'tl-pyramid-texts', year: -2350, display: { ar: 'نصوص الأهرام في أهرامات الأسرة الخامسة', en: 'Pyramid Texts in Fifth Dynasty pyramids' }, topicId: 'maat-cosmic-order', kind: 'text' },
  { id: 'tl-gilgamesh-king', year: -2700, display: { ar: 'غلغيش: ذكره كملك لأوروك في التقليد السومري (تاريخيّته متنازع)', en: 'Gilgamesh: registered as king of Uruk in Sumerian tradition (historicity debated)' }, topicId: 'gilgamesh-flood-tradition', kind: 'event' },
  { id: 'tl-sk-list', year: -2100, display: { ar: 'تأليف القائمة السومرية للملوك', en: 'Sumerian King List composed' }, topicId: 'gilgamesh-flood-tradition', kind: 'text' },
  { id: 'tl-coffin-texts', year: -2050, display: { ar: 'نصوص التوابيت في كهونة وبني حسن', en: 'Coffin Texts at Qau el-Kebir and Beni Hasan' }, topicId: 'maat-cosmic-order', kind: 'text' },
  { id: 'tl-ziusudra', year: -1600, display: { ar: 'النسخة المدوّنة للطوفان السومري (زيو-سودرا)', en: 'Written Sumerian flood tale (Ziusudra)' }, topicId: 'gilgamesh-flood-tradition', kind: 'text' },
  { id: 'tl-book-of-dead', year: -1250, display: { ar: 'بردية آني لكت الموتى (الفصل 125: الميزان)', en: 'Papyrus of Ani, Book of the Dead (ch. 125: the scale)' }, topicId: 'maat-cosmic-order', kind: 'text' },
  { id: 'tl-standard-epic', year: -1200, display: { ar: 'النسخة البابلية القياسية لملحمة غلغيش', en: 'Standard Babylonian Epic of Gilgamesh' }, topicId: 'gilgamesh-flood-tradition', kind: 'text' },
  { id: 'tl-upanishads-early', year: -700, display: { ar: 'طبقات الأبانيشاد القديمة (التواريخ متنازعة: 800–200 ق.م)', en: 'Early Upanishadic strata (dates disputed: 800–200 BCE)' }, topicId: 'upanishads-brahman-atman', kind: 'text' },
  { id: 'tl-buddha-traditional', year: -500, display: { ar: 'البوذا: التواريخ التقليدية (متفاوتة ومقتضبة)', en: 'The Buddha: traditional dates (various, debated)' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'event' },
  { id: 'tl-laozi-traditional', year: -400, display: { ar: 'تكوين داو تاو تشنغ (التواريخ متنازع؛ ألواح غووديان نحو 300 ق.م)', en: 'Tao Te Ching formation (disputed; Guodian slips c. 300 BCE)' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'text' },
  { id: 'tl-plato', year: -375, display: { ar: 'أفلاطون يكتب الجمهورية وطيماوس (نحو 375–360 ق.م)', en: 'Plato writes the Republic and Timaeus (c. 375–360 BCE)' }, topicId: 'platonic-forms-plotinus', kind: 'text' },
  { id: 'tl-mawangdui', year: -168, display: { ar: 'إغلاق مقبرة ماوانغدوئي بنسخ داو تاو تشنغ الحريرية', en: 'Mawangdui tomb sealed with silk copies of the Tao Te Ching' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'discovery' },
  { id: 'tl-yetzirah-dating', year: 400, display: { ar: 'كتاب اليتزيرة (التواريخ متنازع: القرن الثالث–السادس م)', en: 'Sefer Yetzirah (disputed: 3rd–6th c. CE)' }, topicId: 'kabbalah-zohar-sefirot', kind: 'text' },
  { id: 'tl-hermetica', year: 220, display: { ar: 'تأليف نصوص الهرمس الإغريقي في مصر الرومانية (نحو 150–300 م)', en: 'Greek Hermetic discourses composed in Roman Egypt (c. 150–300 CE)' }, topicId: 'hermetic-thoth-corpus', kind: 'text' },
  { id: 'tl-gospel-thomas', year: 140, display: { ar: 'إنجيل توما: التأليف المقدَّر (نقاش مستمر)', en: 'Gospel of Thomas: estimated composition (debated)' }, topicId: 'gnosticism-nag-hammadi-library', kind: 'text' },
  { id: 'tl-irenaeus', year: 180, display: { ar: 'إيرينيؤس يكتب «كبح الهرطقات» (نحو 180 م)', en: 'Irenaeus writes Against Heresies (c. 180 CE)' }, topicId: 'gnosticism-nag-hammadi-library', kind: 'text' },
  { id: 'tl-plotinus', year: 205, display: { ar: 'ميلاد بلاتينوس (204/205–270 م) وتأسيس مدرسته', en: 'Birth of Plotinus (204/205–270 CE) and his school' }, topicId: 'platonic-forms-plotinus', kind: 'event' },
  { id: 'tl-porphyry', year: 300, display: { ar: 'بورفيري يجمع الأنّيادات ويكتب سيرة بلاتينوس', en: 'Porphyry arranges the Enneads and writes the Life of Plotinus' }, topicId: 'platonic-forms-plotinus', kind: 'text' },
  { id: 'tl-nag-hammadi-discovery', year: 1945, display: { ar: 'اكتشاف مكتبة ناج حمادي في مصر', en: 'Discovery of the Nag Hammadi library in Egypt' }, topicId: 'gnosticism-nag-hammadi-library', kind: 'discovery' },

  /* --- Medieval / early modern --- */
  { id: 'tl-bahir-print', year: 1176, display: { ar: 'الطبعة اللاتينية لكتاب الباهير (نحو 1176 م)', en: 'Latin edition of the Sefer ha-Bahir (c. 1176 CE)' }, topicId: 'kabbalah-zohar-sefirot', kind: 'text' },
  { id: 'tl-zohar-compose', year: 1280, display: { ar: 'تأليف كتاب الزهرة في قشتالة (نحو 1270–1290 م — الوصف العلمي)', en: 'The Zohar composed in Castile (c. 1270–1290 — scholarly dating)' }, topicId: 'kabbalah-zohar-sefirot', kind: 'text' },
  { id: 'tl-propp', year: 1928, display: { ar: 'فلاديمير بروب ينشر «مورفولوجيا القصة»', en: 'Vladimir Propp publishes Morphology of the Tale' }, topicId: 'monomyth-critical-examination', kind: 'publication' },
  { id: 'tl-ficino', year: 1463, display: { ar: 'فيتشينو يترجم الهرمس الإغريقي إلى اللاتينية', en: 'Ficino translates the Greek Hermetica into Latin' }, topicId: 'hermetic-thoth-corpus', kind: 'event' },
  { id: 'tl-copernicus', year: 1543, display: { ar: 'كوبرنيкус: «دورات الأفلاك» (De revolutionibus)', en: 'Copernicus: De revolutionibus orbium coelestium' }, topicId: 'cosmology-cmb-evidence', kind: 'publication' },
  { id: 'tl-kepler', year: 1609, display: { ar: 'كبلر: «الفلك الجديد» (Astronomia nova)', en: 'Kepler: Astronomia nova' }, topicId: 'cosmology-cmb-evidence', kind: 'publication' },
  { id: 'tl-lamarck', year: 1809, display: { ar: 'لامارك ينشر «فلسفة الحيوانات» (Philosophie Zoologique)', en: 'Lamarck publishes Philosophie Zoologique' }, topicId: 'epigenetics-inheritance-debate', kind: 'publication' },
  { id: 'tl-darwin', year: 1859, display: { ar: 'داروين ينشر «أصل الأنواع»', en: 'Darwin publishes On the Origin of Species' }, topicId: 'epigenetics-inheritance-debate', kind: 'publication' },

  /* --- Modern scholarship & science --- */
  { id: 'tl-waddington', year: 1942, display: { ar: 'كونراد وادينغتون يصوغ «الأبيجينوتايب»', en: 'Conrad Waddington coins "the epigenotype"' }, topicId: 'epigenetics-inheritance-debate', kind: 'publication' },
  { id: 'tl-campbell', year: 1949, display: { ar: 'جوزيف كامبل ينشر «البطل بألف وجه»', en: 'Joseph Campbell publishes The Hero with a Thousand Faces' }, topicId: 'monomyth-critical-examination', kind: 'publication' },
  { id: 'tl-scholem', year: 1941, display: { ar: 'جيرشون شومل ينشر «الاتجاهات الكبرى في اليهودية الغامضة»', en: 'Gershom Scholem publishes Major Trends in Jewish Mysticism' }, topicId: 'kabbalah-zohar-sefirot', kind: 'publication' },
  { id: 'tl-friedmann', year: 1922, display: { ar: 'فريدمان ينشر حلول حالات كونية متمددة', en: 'Friedmann publishes expanding cosmological solutions' }, topicId: 'cosmology-cmb-evidence', kind: 'science' },
  { id: 'tl-hubble', year: 1929, display: { ar: 'هابل يقيس قانون الابتعاد-السرعة', en: 'Hubble measures the distance–velocity relation' }, topicId: 'cosmology-cmb-evidence', kind: 'science' },
  { id: 'tl-libet', year: 1983, display: { ar: 'تجارب ليبيت حول الإرادة المسبقة (ملاحظتها متنازع تفسيرها)', en: 'Libet\'s prior-intention experiments (interpretation contested)' }, topicId: 'consciousness-neural-correlates', kind: 'science' },
  { id: 'tl-crick-koch', year: 1990, display: { ar: 'كريك وكوخ يؤسسان برنامج الأوجه العصبية للوعي', en: 'Crick & Koch found the NCC research programme' }, topicId: 'consciousness-neural-correlates', kind: 'science' },
  { id: 'tl-cobe', year: 1992, display: { ar: 'قمر COBE يقيس طيف CMB الأسود ويراقب التموّجات', en: 'COBE measures the CMB blackbody spectrum and anisotropies' }, topicId: 'cosmology-cmb-evidence', kind: 'science' },
  { id: 'tl-chalmers', year: 1995, display: { ar: 'تشالمرز يصوغ «المشكلة الصعبة»', en: 'Chalmers formulates the "hard problem"' }, topicId: 'consciousness-neural-correlates', kind: 'publication' },
  { id: 'tl-orch-or', year: 1996, display: { ar: 'بيروز وهاميروف ينشران فرضية Orch-OR', en: 'Penrose & Hameroff publish the Orch-OR hypothesis' }, topicId: 'consciousness-neural-correlates', kind: 'science' },
  { id: 'tl-star-wars', year: 1977, display: { ar: '«حرب النجوم»: لوكاس يستشهد بكامبل علناً كمصدر', en: 'Star Wars: Lucas publicly cites Campbell as a source' }, topicId: 'monomyth-critical-examination', kind: 'event' },
  { id: 'tl-tegmark', year: 2000, display: { ar: 'تِجمارك ينشر نقد التفكّك الكمّي في الدماغ', en: 'Tegmark publishes the quantum-decoherence critique of brain processes' }, topicId: 'consciousness-neural-correlates', kind: 'science' },
  { id: 'tl-wmap', year: 2001, display: { ar: 'إطلاق مسبار WMAP لخرائط CMB', en: 'WMAP launched to map the CMB' }, topicId: 'cosmology-cmb-evidence', kind: 'science' },
  { id: 'tl-agouti', year: 2003, display: { ar: 'واترلاند وجرتلي: دراسة الفأر الأغوتي والتغذية الأمومية', en: 'Waterland & Jirtle: agouti mouse and maternal diet study' }, topicId: 'epigenetics-inheritance-debate', kind: 'science' },
  { id: 'tl-iit', year: 2004, display: { ar: 'طونيوني ينشر نظرية تكامل المعلومات (IIT)', en: 'Tononi publishes Integrated Information Theory' }, topicId: 'consciousness-neural-correlates', kind: 'science' },
  { id: 'tl-jablonka-lamb', year: 2005, display: { ar: 'جابلونكا ولامب: «التطور ببُعد أربعة»', en: 'Jablonka & Lamb: Evolution in Four Dimensions' }, topicId: 'epigenetics-inheritance-debate', kind: 'publication' },
  { id: 'tl-famine-epi', year: 2008, display: { ar: 'هايمانز وآخرون: دراسات مجاعة الهولند والعلامات الميثيلية', en: 'Heijmans et al.: Dutch famine and methylation marks' }, topicId: 'epigenetics-inheritance-debate', kind: 'science' },
  { id: 'tl-goyal', year: 2014, display: { ar: 'غويال وآخرون: تحليل بعدي لبرامج التأمل في JAMA', en: 'Goyal et al.: meta-analysis of meditation programs in JAMA' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'science' },
  { id: 'tl-extended-synthesis', year: 2015, display: { ar: 'لاند وآخرون: بيان «التركيب التطوري الممتد»', en: 'Laland et al.: the extended evolutionary synthesis statement' }, topicId: 'epigenetics-inheritance-debate', kind: 'publication' },
  { id: 'tl-planck', year: 2018, display: { ar: 'نتائج بلانك: عمر الكون 13.797 ± 0.023 مليار سنة', en: 'Planck results: universe age 13.797 ± 0.023 Gyr' }, topicId: 'cosmology-cmb-evidence', kind: 'science' },
  { id: 'tl-hungerwinter', year: 1944, display: { ar: 'مجاعة الهولند الشتوية (1944–45) — كوهورت لاحقة لأبحاث الوراثة فوق الجينية', en: 'Dutch Hunger Winter (1944–45) — later cohort for epigenetic research' }, topicId: 'epigenetics-inheritance-debate', kind: 'event' },
  { id: 'tl-mowangdui-exc', year: 1973, display: { ar: 'حفريات ماوانغدوئي تكشف نسخ داو تاو تشنغ الحريرية', en: 'Mawangdui excavations reveal silk copies of the Tao Te Ching' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'discovery' },
  { id: 'tl-guodian', year: 1993, display: { ar: 'اكتشاف ألواح غووديان الخشبية', en: 'Discovery of the Guodian bamboo slips' }, topicId: 'dharmic-mind-anatta-wuwei', kind: 'discovery' },
  { id: 'tl-nag-hammadi-pub', year: 1977, display: { ar: 'نشر «مكتبة ناج حمادي» بالإنجليزية (روبنسون)', en: 'The Nag Hammadi Library published in English (Robinson)' }, topicId: 'gnosticism-nag-hammadi-library', kind: 'publication' },
  { id: 'tl-copenhaver', year: 1992, display: { ar: 'كوبنهافر ينشر ترجمة الهرمس الإغريقي المرجعية', en: 'Copenhaver publishes the reference Hermetica translation' }, topicId: 'hermetic-thoth-corpus', kind: 'publication' },
  { id: 'tl-hijmans-tobii', year: 2013, display: { ar: 'مشاريع WMAP/بلانك تُكمل خرائط التموّجات عالية الدقة', en: 'WMAP/Planck complete high-precision fluctuation maps' }, topicId: 'cosmology-cmb-evidence', kind: 'science' }
];

export default TIMELINE;
