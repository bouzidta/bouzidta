/**
 * NINURTA KNOWLEDGE ATLAS — Knowledge domains
 * Each domain is a research field. The architecture supports unlimited
 * future domains: append an object here and the whole application
 * (navigation, atlas, filters, graph colours) picks it up automatically.
 */

export const DOMAINS = [
  {
    id: 'egypt',
    order: 1,
    title: { ar: 'مصر القديمة وماعت', en: 'Ancient Egypt & Ma\'at' },
    blurb: {
      ar: 'النظام الكوني، الحقيقة والعدالة في الفكر المصري القديم: من أهرامات الأسرة الخامسة إلى المحاكمة الآخرية.',
      en: 'Cosmic order, truth and justice in ancient Egyptian thought: from Fifth Dynasty pyramids to the post-mortem judgment.'
    },
    color: '#c9a227'
  },
  {
    id: 'mesopotamia',
    order: 2,
    title: { ar: 'بلاد الرافدين والساميون والأكاديون', en: 'Mesopotamia, Sumer & Akkad' },
    blurb: {
      ar: 'ملّحمة غلغيش، قائمة الملوك السومرية، أسطورة الطوفان والمكتبة المسمارية الأولى.',
      en: 'The Epic of Gilgamesh, the Sumerian King List, the flood narrative and the first libraries.'
    },
    color: '#b07d4b'
  },
  {
    id: 'hermeticism',
    order: 3,
    title: { ar: 'الهرمسية وثوثر والخيمياء', en: 'Hermeticism, Thoth & Alchemy' },
    blurb: {
      ar: 'النصوص الهرمسية الإغريقية المصرية، الاعتدال بين الفلسفة والطبيعة، ومسار الخيمياء إلى الكيمياء.',
      en: 'Greco-Egyptian Hermetic texts, the philosophy–nature bridge, and the road from alchemy to chemistry.'
    },
    color: '#7d8f6f'
  },
  {
    id: 'hindu',
    order: 4,
    title: { ar: 'الفلسفة الهندية واليوغا والأبانيشاد', en: 'Hindu Philosophy, Yoga & Upanishads' },
    blurb: {
      ar: 'براهمان والآدمان، نصوص الأبانيشاد القديمة، وتعاليم اليوغا وتأريخها المتنازع عليه.',
      en: 'Brahman and Ātman, the early Upaniṣadic corpus, yoga teachings and their contested chronology.'
    },
    color: '#a8683a'
  },
  {
    id: 'dharmic',
    order: 5,
    title: { ar: 'البوذية والطاوية والتأمل', en: 'Buddhism, Taoism & Meditation' },
    blurb: {
      ar: 'مبدأ اللاذات، وو وي، تقنيات الذهن اليقظ، وما تُثبته الأبحاث السريرية فعلاً.',
      en: 'Anattā, wu wei, mindfulness techniques — and what clinical research actually demonstrates.'
    },
    color: '#5f8f8f'
  },
  {
    id: 'kabbalah',
    order: 6,
    title: { ar: 'الكابالا والزهرة واليهودية الغامضة', en: 'Kabbalah, Zohar & Jewish Mysticism' },
    blurb: {
      ar: 'السفيروت، تأريخ كتاب الزهرة المتنازع عليه، ومدارس اليهودية الغامضة القديمة والقروسطية.',
      en: 'The sefirot, the contested dating of the Zohar, and ancient & medieval Jewish mystical schools.'
    },
    color: '#8a6fb0'
  },
  {
    id: 'gnosticism',
    order: 7,
    title: { ar: 'الغنوسيس والنصوص المسيحية المبكرة', en: 'Gnosticism & Early Christian Texts' },
    blurb: {
      ar: 'مكتبة ناج حمادي، إنجيل توما، ومناقشة حدود مصطلح «غنوسيس» داخل الدراسات الأكاديمية.',
      en: 'The Nag Hammadi library, the Gospel of Thomas, and the academic debate over the category «Gnosticism».'
    },
    color: '#7f9bb3'
  },
  {
    id: 'greek',
    order: 8,
    title: { ar: 'الفلسفة اليونانية والنيوبلاطونية', en: 'Greek Philosophy & Neoplatonism' },
    blurb: {
      ar: 'نظرية المثل عند أفلاطون، تطورها عند بلاتينوس، وقنوات نقلها إلى العصور الوسطى.',
      en: 'Plato\'s Theory of Forms, its development in Plotinus, and the channels that carried it into the medieval world.'
    },
    color: '#9d8ac4'
  },
  {
    id: 'consciousness',
    order: 9,
    title: { ar: 'الوعي وعلم الأعصاب وعلم النفس', en: 'Consciousness, Neuroscience & Psychology' },
    blurb: {
      ar: 'الأوجه العصبية للوعي، النظريات الكبرى (GNW, IIT, Orch-OR)، والحاجة التفسيرية.',
      en: 'Neural correlates of consciousness, the major theories (GNW, IIT, Orch-OR), and the explanatory gap.'
    },
    color: '#c46a6a'
  },
  {
    id: 'genetics',
    order: 10,
    title: { ar: 'الوراثة والوراثة فوق الجينية والتطور', en: 'Genetics, Epigenetics & Human Evolution' },
    blurb: {
      ar: 'من لامارك إلى الطفرات الجينية: ما تثبته الوراثة فوق الجينية في الإنسان، وما لا تثبته بعد.',
      en: 'From Lamarck to DNA: what epigenetics establishes in humans — and what it still does not.'
    },
    color: '#8fae5f'
  },
  {
    id: 'physics',
    order: 11,
    title: { ar: 'الفلك والكونيات والفيزياء', en: 'Astronomy, Cosmology & Physics' },
    blurb: {
      ar: 'النموذج الكبير، إشعاع الخلفية الكونية، الانفجار العظيم بوصفه نظرية تجريبية.',
      en: 'The Big Bang model, the cosmic microwave background, and cosmology as an experimental science.'
    },
    color: '#5f7fc4'
  },
  {
    id: 'comparative',
    order: 12,
    title: { ar: 'النصوص القديمة والتقاليد المفقودة والأسطورة المقارنة', en: 'Ancient Texts, Lost Traditions & Comparative Mythology' },
    blurb: {
      ar: 'منهجيات المقارنة الأسطورية، نظرية «البطل بألف وجه»، وحدود الاستدلال بالتشابه.',
      en: 'Comparative mythological method, the Hero with a Thousand Faces, and the limits of reasoning from similarity.'
    },
    color: '#c48a5f'
  }
];

export default DOMAINS;
