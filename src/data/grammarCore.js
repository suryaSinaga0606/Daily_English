/**
 * GRAMMAR CURRICULUM — CORE MODULES (Categories 1–4)
 * 1. Parts of Speech (8)
 * 2. Sentence Structure (7)
 * 3. Verbs and Auxiliary Verbs (6)
 * 4. Nouns and Articles (5)
 */

export const GRAMMAR_CORE_TOPICS = [
  // =========================================================================
  // 1. PARTS OF SPEECH
  // =========================================================================
  {
    id: 'gram-pos-nouns',
    slug: 'parts-of-speech-nouns',
    title: 'Nouns (Kata Benda: Common, Proper, Abstract & Collective)',
    category: 'Parts of Speech',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    objectives: [
      'Membedakan common nouns, proper nouns, abstract nouns, dan collective nouns.',
      'Menggunakan kata benda secara tepat sebagai subjek dan objek kalimat.',
    ],
    explanation:
      'Nouns menamai orang, tempat, benda, gagasan, atau kualitas. Dalam komunikasi nyata, membedakan Proper Nouns (nama spesifik yang wajib kapital seperti "London" atau "Monday") dari Common Nouns ("city", "day") serta Abstract Nouns ("confidence", "accuracy") membantu Anda menyusun frasa subjek dan objek yang akurat beserta kesesuaian kata kerjanya (subject-verb agreement).',
    formula: '[Determiner] + [Adjective] + Head Noun',
    examples: [
      {
        en: 'Clarity and consistency are essential in academic communication.',
        id: 'Kejelasan dan konsistensi sangat penting dalam komunikasi akademik.',
        annotation: '"Clarity" dan "consistency" adalah abstract nouns.',
      },
      {
        en: 'The committee meets every Thursday in Jakarta.',
        id: 'Komite tersebut bertemu setiap hari Kamis di Jakarta.',
        annotation: '"committee" = collective noun; "Thursday" & "Jakarta" = proper nouns.',
      },
    ],
    notes:
      'Collective nouns (team, family, committee) diperlakukan sebagai tunggal di American English saat bertindak sebagai satu kesatuan ("The team is ready").',
    commonMistakes: [
      {
        wrong: 'She gave me many good advices.',
        right: 'She gave me a lot of good advice.',
        explanation: '"Advice" adalah abstract uncountable noun yang tidak memiliki bentuk jamak "-s".',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-nouns-q1',
        type: 'multiple-choice',
        prompt: 'Kata manakah yang termasuk Abstract Noun?',
        options: [
          { id: 'a', text: 'Library' },
          { id: 'b', text: 'Persistence' },
          { id: 'c', text: 'Notebook' },
          { id: 'd', text: 'London' },
        ],
        correctOptionId: 'b',
        explanation: '"Persistence" (ketekunan) adalah konsep abstrak yang tidak dapat disentuh secara fisik.',
      },
    ],
    relatedLessons: ['gram-pos-pronouns', 'gram-nouns-countable'],
  },
  {
    id: 'gram-pos-pronouns',
    slug: 'parts-of-speech-pronouns',
    title: 'Pronouns (Subject, Object, Reflexive & Demonstrative)',
    category: 'Parts of Speech',
    level: 'Beginner (A1–A2)',
    cefr: 'A1',
    estimatedMinutes: 12,
    objectives: [
      'Memilih bentuk kata ganti yang tepat sesuai peran gramatikalnya.',
      'Menggunakan Reflexive Pronouns (myself, yourself, themselves) secara alami.',
    ],
    explanation:
      'Pronouns menjaga agar percakapan dan tulisan tetap ringkas tanpa mengulang nama orang atau benda berkali-kali. Selain Subject/Object pronouns, bahasa Inggris juga memakai Demonstrative Pronouns (this/that untuk tunggal, these/those untuk jamak) serta Reflexive Pronouns ketika pelaku dan penerima tindakan adalah orang yang sama.',
    formula: 'Reflexive: Subject + Verb + [myself / yourself / himself / herself / itself / ourselves / themselves]',
    examples: [
      {
        en: 'She taught herself how to pronounce IPA symbols accurately.',
        id: 'Dia mengajari dirinya sendiri cara melafalkan simbol IPA secara akurat.',
        annotation: '"herself" merujuk kembali ke subjek "She".',
      },
      {
        en: 'These are the guidelines we discussed earlier.',
        id: 'Ini adalah pedoman yang kita bahas sebelumnya.',
        annotation: '"These" merujuk pada benda jamak ("guidelines") yang dekat.',
      },
    ],
    notes:
      'Gunakan "by myself / on my own" untuk menyatakan melakukan sesuatu sendirian tanpa bantuan.',
    commonMistakes: [
      {
        wrong: 'Please send the report to John and myself.',
        right: 'Please send the report to John and me.',
        explanation: 'Jangan memakai reflexive pronoun sebagai pengganti object pronoun biasa setelah preposisi jika subjeknya bukan orang tersebut.',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-pronouns-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "We repaired the presentation slides by ___."',
        options: [
          { id: 'a', text: 'us' },
          { id: 'b', text: 'our' },
          { id: 'c', text: 'ourselves' },
          { id: 'd', text: 'ours' },
        ],
        correctOptionId: 'c',
        explanation: 'Frasa "by + reflexive pronoun" untuk subjek "We" adalah "by ourselves" (sendiri/tanpa bantuan).',
      },
    ],
    relatedLessons: ['gram-pos-nouns', 'gram-pos-verbs'],
  },
  {
    id: 'gram-pos-verbs',
    slug: 'parts-of-speech-verbs',
    title: 'Verbs (Action, Linking, Transitive & Intransitive)',
    category: 'Parts of Speech',
    level: 'Beginner (A1–A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan Action Verbs dan Linking Verbs (be, seem, appear, become, feel).',
      'Memahami perbedaan kata kerja transitif (butuh objek) dan intransitif (tanpa objek).',
    ],
    explanation:
      'Verb adalah jantung kalimat bahasa Inggris. Action verbs menyatakan aktivitas fisik atau mental (write, analyze, decide), sedangkan Linking verbs menghubungkan subjek dengan kondisi/identitas (be, seem, look, become) dan diikuti kata sifat, bukan kata keterangan. Kata kerja transitif menuntut objek langsung ("discuss the plan"), sedangkan intransitif berdiri tanpa objek ("arrive", "happen").',
    formula: 'Transitive: S + V + Object | Linking: S + Linking Verb + Adjective/Noun',
    examples: [
      {
        en: 'Your explanation sounds remarkably clear.',
        id: 'Penjelasanmu terdengar sangat jelas.',
        annotation: '"sounds" adalah linking verb, sehingga diikuti adjective "clear" (bukan "clearly").',
      },
      {
        en: 'The conference begins at nine, and the guests arrive early.',
        id: 'Konferensi dimulai pukul sembilan, dan para tamu tiba lebih awal.',
        annotation: '"begins" dan "arrive" berfungsi intransitif tanpa objek.',
      },
    ],
    notes:
      'Kata kerja seperti "discuss", "explain", dan "enter" sering salah diberi preposisi tambahan. Gunakan "discuss the issue" (bukan "discuss about the issue").',
    commonMistakes: [
      {
        wrong: 'Let us discuss about the curriculum changes.',
        right: 'Let us discuss the curriculum changes.',
        explanation: '"Discuss" bersifat transitif langsung dan tidak memerlukan "about".',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-verbs-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang tepat setelah linking verb:',
        options: [
          { id: 'a', text: 'The soup tastes deliciously.' },
          { id: 'b', text: 'The soup tastes delicious.' },
          { id: 'c', text: 'The soup is taste delicious.' },
          { id: 'd', text: 'The soup tasting delicious.' },
        ],
        correctOptionId: 'b',
        explanation: 'Linking verb "taste" diikuti adjective ("delicious"), bukan adverb ("deliciously").',
      },
    ],
    relatedLessons: ['gram-pos-adjectives', 'gram-pos-adverbs'],
  },
  {
    id: 'gram-pos-adjectives',
    slug: 'parts-of-speech-adjectives',
    title: 'Adjectives (Kata Sifat & Fungsinya dalam Frasa)',
    category: 'Parts of Speech',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    objectives: [
      'Menempatkan adjective sebelum noun (attributive) dan setelah linking verb (predicative).',
      'Memahami bahwa adjective bahasa Inggris tidak berubah bentuk untuk jamak.',
    ],
    explanation:
      'Adjectives mendeskripsikan kualitas, ukuran, asal, atau status dari suatu kata benda atau kata ganti. Tidak seperti beberapa bahasa lain, adjective dalam bahasa Inggris tidak pernah ditambah "-s" meskipun kata bendanya jamak.',
    formula: 'Attributive: Adj + Noun | Predicative: Subject + Linking Verb + Adj',
    examples: [
      {
        en: 'We reviewed several comprehensive reports.',
        id: 'Kami meninjau beberapa laporan yang komprehensif.',
        annotation: '"comprehensive" tetap tanpa "-s" meski "reports" jamak.',
      },
      {
        en: 'The instructions are concise and practical.',
        id: 'Instruksi-instruksi tersebut ringkas dan praktis.',
        annotation: 'Posisi predikatif setelah to be "are".',
      },
    ],
    notes:
      'Perhatikan pasangan -ed vs -ing adjectives: "-ed" menyatakan perasaan orang ("I am interested"), sedangkan "-ing" menyatakan sifat penyebabnya ("The lesson is interesting").',
    commonMistakes: [
      {
        wrong: 'I am very boring in this lecture.',
        right: 'I am very bored in this lecture.',
        explanation: 'Gunakan "-ed" (bored) untuk menyatakan perasaan yang Anda alami.',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-adjectives-q1',
        type: 'multiple-choice',
        prompt: 'Pilih bentuk adjective yang tepat: "The documentary was so ___ that everyone stayed until the end."',
        options: [
          { id: 'a', text: 'fascinated' },
          { id: 'b', text: 'fascinating' },
          { id: 'c', text: 'fascinate' },
          { id: 'd', text: 'fascinates' },
        ],
        correctOptionId: 'b',
        explanation: 'Film dokumenter adalah hal yang memukau (penyebab rasa kagum), jadi gunakan "-ing" (fascinating).',
      },
    ],
    relatedLessons: ['gram-adj-order', 'gram-pos-adverbs'],
  },
  {
    id: 'gram-pos-adverbs',
    slug: 'parts-of-speech-adverbs',
    title: 'Adverbs (Kata Keterangan Cara, Waktu, Tingkat & Kalimat)',
    category: 'Parts of Speech',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Memahami bahwa adverb memodifikasi verb, adjective, adverb lain, atau seluruh kalimat.',
      'Membedakan bentuk irregular adverbs seperti good → well dan fast → fast.',
    ],
    explanation:
      'Adverbs menjelaskan bagaimana (carefully), seberapa sering (usually), kapan (recently), di mana (here), atau seberapa kuat (extremely) suatu tindakan atau sifat terjadi. Banyak adverb dibentuk dengan menambahkan "-ly" pada kata sifat, namun beberapa kata seperti "fast", "hard", dan "late" memiliki bentuk yang sama, dan bentuk adverb dari "good" adalah "well".',
    formula: 'Verb + Adverb of Manner | Adverb of Degree + Adjective',
    examples: [
      {
        en: 'She speaks English remarkably well.',
        id: 'Dia berbicara bahasa Inggris dengan sangat baik.',
        annotation: '"remarkably" memodifikasi adverb "well"; "well" memodifikasi verb "speaks".',
      },
      {
        en: 'Fortunately, the train arrived on schedule.',
        id: 'Untungnya, kereta tiba tepat jadwal.',
        annotation: '"Fortunately" memodifikasi keseluruhan kalimat.',
      },
    ],
    notes:
      '"Hard" berarti dengan giat/keras ("work hard"), sedangkan "hardly" berarti hampir tidak pernah ("I hardly slept").',
    commonMistakes: [
      {
        wrong: 'He performed very good during the interview.',
        right: 'He performed very well during the interview.',
        explanation: 'Untuk menerangkan kata kerja "performed", gunakan adverb "well", bukan adjective "good".',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-adverbs-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "They worked ___ to meet the project deadline."',
        options: [
          { id: 'a', text: 'hardly' },
          { id: 'b', text: 'hard' },
          { id: 'c', text: 'harder thanly' },
          { id: 'd', text: 'good' },
        ],
        correctOptionId: 'b',
        explanation: 'Adverb dari bekerja keras adalah "hard", bukan "hardly" (yang berarti hampir tidak).',
      },
    ],
    relatedLessons: ['gram-adv-frequency', 'gram-adv-manner'],
  },
  {
    id: 'gram-pos-prepositions',
    slug: 'parts-of-speech-prepositions',
    title: 'Prepositions (Kata Depan & Frasa Preposisional)',
    category: 'Parts of Speech',
    level: 'Beginner (A1–A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Memahami fungsi preposisi dalam menunjukkan hubungan waktu, ruang, arah, dan sebab.',
      'Menggunakan gerund (V-ing) setelah preposisi.',
    ],
    explanation:
      'Prepositions (in, on, at, for, with, by, about, despite) menghubungkan kata benda, kata ganti, atau frasa benda ke bagian kalimat lainnya. Aturan emas komunikasi bahasa Inggris: setiap kata kerja yang langsung mengikuti preposisi wajib berbentuk Gerund (Verb-ing), bukan bentuk dasar.',
    formula: 'Preposition + Noun / Pronoun / Verb-ing',
    examples: [
      {
        en: 'Thank you for reviewing the draft before noon.',
        id: 'Terima kasih telah meninjau draf tersebut sebelum siang.',
        annotation: 'Setelah preposisi "for", kata kerja menjadi "reviewing" (V-ing).',
      },
      {
        en: 'Despite the heavy rain, everyone attended the seminar.',
        id: 'Meskipun hujan deras, semua orang menghadiri seminar.',
        annotation: '"Despite" langsung diikuti frasa benda (tanpa "of").',
      },
    ],
    notes:
      'Gunakan "despite" (tanpa "of") atau "in spite of" (dengan "of")—jangan pernah menggabungkan keduanya menjadi "despite of".',
    commonMistakes: [
      {
        wrong: 'She is interested in learn English literature.',
        right: 'She is interested in learning English literature.',
        explanation: 'Setelah preposisi "in", wajib memakai gerund ("learning").',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-prepositions-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "We look forward to ___ from you soon."',
        options: [
          { id: 'a', text: 'hear' },
          { id: 'b', text: 'hearing' },
          { id: 'c', text: 'heard' },
          { id: 'd', text: 'hears' },
        ],
        correctOptionId: 'b',
        explanation: 'Pada ungkapan "look forward to", kata "to" adalah preposisi, sehingga diikuti V-ing ("hearing").',
      },
    ],
    relatedLessons: ['gram-prep-time', 'gram-prep-place'],
  },
  {
    id: 'gram-pos-conjunctions',
    slug: 'parts-of-speech-conjunctions',
    title: 'Conjunctions (Coordinating, Subordinating & Correlative)',
    category: 'Parts of Speech',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 14,
    objectives: [
      'Menghubungkan klausa setara menggunakan FANBOYS (for, and, nor, but, or, yet, so).',
      'Menghubungkan klausa bertingkat dengan subordinating conjunctions (although, because, since, while).',
    ],
    explanation:
      'Conjunctions menjembatani ide agar kalimat tidak terdengar terputus-putus. Coordinating conjunctions (and, but, so, yet) menggabungkan dua unsur setara, sedangkan Subordinating conjunctions (because, although, unless, while) menunjukkan hubungan sebab-akibat, pertentangan, atau syarat. Dalam bahasa Inggris, Anda tidak boleh memakai "although" dan "but" bersamaan dalam satu kalimat.',
    formula: 'Clause 1 + , + [and/but/so] + Clause 2 | Although + Clause 1, Clause 2',
    examples: [
      {
        en: 'Although the schedule was tight, we delivered the module on time.',
        id: 'Meskipun jadwalnya padat, kami menyelesaikan modul tersebut tepat waktu.',
        annotation: 'Jangan tambahkan "but" setelah "Although".',
      },
      {
        en: 'Neither the manager nor the analysts were available.',
        id: 'Baik manajer maupun para analis tidak ada yang tersedia.',
        annotation: 'Correlative conjunction: neither ... nor.',
      },
    ],
    notes:
      'Bedakan "because" (diikuti klausa S+V) dengan "because of" (diikuti frasa kata benda).',
    commonMistakes: [
      {
        wrong: 'Although he was tired, but he continued studying.',
        right: 'Although he was tired, he continued studying.',
        explanation: 'Bahasa Inggris hanya memakai satu kata hubung pertentangan per kalimat ("although" atau "but", tidak keduanya).',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-conjunctions-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang gramatikal:',
        options: [
          { id: 'a', text: 'Because of it rained, we stayed indoors.' },
          { id: 'b', text: 'Because it rained, we stayed indoors.' },
          { id: 'c', text: 'Although it rained, but we went out.' },
          { id: 'd', text: 'Because the rain, we stayed indoors.' },
        ],
        correctOptionId: 'b',
        explanation: '"Because" diikuti klausa lengkap ("it rained"), sedangkan "because of" diikuti frasa benda ("the rain").',
      },
    ],
    relatedLessons: ['gram-sent-word-order', 'gram-adv-conditionals'],
  },
  {
    id: 'gram-pos-interjections',
    slug: 'parts-of-speech-interjections',
    title: 'Interjections (Kata Seru & Penanda Reaksi Lisan)',
    category: 'Parts of Speech',
    level: 'Beginner (A1–A2)',
    cefr: 'A2',
    estimatedMinutes: 8,
    objectives: [
      'Mengenali interjections alami dalam percakapan seperti "Oh!", "Well,", "Actually,", dan "Wait a second!".',
      'Memahami tanda baca koma atau tanda seru pada interjections.',
    ],
    explanation:
      'Interjections adalah kata atau frasa pendek yang mengekspresikan emosi spontan, keraguan, keterkejutan, atau jeda berpikir dalam percakapan sehari-hari ("Oh!", "Wow!", "Well,", "Oops!", "Excuse me,"). Secara gramatikal, interjection berdiri terpisah dari struktur inti kalimat.',
    formula: '[Interjection!] / [Interjection,] + Main Sentence',
    examples: [
      {
        en: 'Well, let me check the calendar before confirming.',
        id: 'Baiklah, biar saya periksa kalender sebelum mengonfirmasi.',
        annotation: '"Well," dipakai sebagai jeda berpikir sopan dalam percakapan.',
      },
      {
        en: 'Oh! I completely forgot to attach the slides.',
        id: 'Oh! Saya benar-benar lupa melampirkan salindianya.',
        annotation: '"Oh!" mengekspresikan kesadaran spontan.',
      },
    ],
    notes:
      'Hindari penggunaan interjections kasual seperti "Wow!" atau "Hey!" dalam penulisan laporan akademik atau surat resmi.',
    commonMistakes: [
      {
        wrong: 'Menggunakan interjection informal di tengah esai formal.',
        right: 'Gunakan interjection hanya pada dialog, transkrip lisan, atau komunikasi personal.',
        explanation: 'Register akademik menuntut kalimat formal tanpa kata seru emosional.',
      },
    ],
    quiz: [
      {
        id: 'gram-pos-interjections-q1',
        type: 'multiple-choice',
        prompt: 'Manakah fungsi kata "Well," dalam kalimat "Well, I think we should review the budget first."?',
        options: [
          { id: 'a', text: 'Kata kerja utama' },
          { id: 'b', text: 'Interjection / penanda jeda percakapan' },
          { id: 'c', text: 'Preposisi waktu' },
          { id: 'd', text: 'Kata ganti objek' },
        ],
        correctOptionId: 'b',
        explanation: '"Well," di awal kalimat berfungsi sebagai interjection/discourse marker untuk memulai respons secara halus.',
      },
    ],
    relatedLessons: ['gram-pos-conjunctions', 'gram-sent-subject-predicate'],
  },

  // =========================================================================
  // 2. SENTENCE STRUCTURE
  // =========================================================================
  {
    id: 'gram-sent-subject-predicate',
    slug: 'subject-and-predicate',
    title: 'Subject and Predicate (Subjek & Predikat Kalimat)',
    category: 'Sentence Structure',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    objectives: [
      'Mengidentifikasi Subject (siapa/apa yang dibicarakan) dan Predicate (kata kerja + pelengkapnya).',
      'Memastikan kesesuaian jumlah subjek dan kata kerja (Subject-Verb Agreement).',
    ],
    explanation:
      'Setiap kalimat lengkap bahasa Inggris minimal memiliki satu Subject dan satu Predicate (yang wajib mengandung kata kerja berkonjugasi). Jika subjeknya tunggal (he, she, it, the report), kata kerjanya menyesuaikan (is, was, has, works).',
    formula: '[Subject] + [Predicate: Finite Verb + Rest of Clause]',
    examples: [
      {
        en: 'The quality of the articles improves every semester.',
        id: 'Kualitas artikel-artikel tersebut meningkat setiap semester.',
        annotation: 'Inti subjek adalah "The quality" (tunggal), sehingga verb-nya "improves" (+s).',
      },
    ],
    notes:
      'Jangan terkecoh oleh kata benda jamak di dalam frasa preposisi ("of the articles"); kata kerja selalu mengikuti inti subjek sebelum "of".',
    commonMistakes: [
      {
        wrong: 'The list of participants are on the table.',
        right: 'The list of participants is on the table.',
        explanation: 'Inti subjeknya adalah "The list" (tunggal), bukan "participants".',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-sp-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kata kerja yang tepat: "Every student in these classes ___ a workbook."',
        options: [
          { id: 'a', text: 'have' },
          { id: 'b', text: 'has' },
          { id: 'c', text: 'are having' },
          { id: 'd', text: 'were' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek yang diawali "Every" selalu dianggap tunggal, sehingga memakai "has".',
      },
    ],
    relatedLessons: ['gram-sent-objects', 'gram-sent-word-order'],
  },
  {
    id: 'gram-sent-objects',
    slug: 'direct-and-indirect-objects',
    title: 'Objects (Direct & Indirect Objects)',
    category: 'Sentence Structure',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan Direct Object (apa yang dikenai tindakan) dan Indirect Object (penerima).',
      'Menyusun dua pola posisi objek setelah kata kerja seperti give, send, offer, tell.',
    ],
    explanation:
      'Kata kerja tertentu seperti "give", "send", "show", dan "tell" dapat menerima dua objek: Indirect Object (orang penerima) dan Direct Object (benda/informasi yang diberikan). Anda bisa menaruh penerima langsung setelah kata kerja tanpa preposisi, atau menaruhnya di belakang dengan "to" / "for".',
    formula: 'S + V + Indirect Object + Direct Object  <=>  S + V + Direct Object + to/for + Indirect Object',
    examples: [
      {
        en: 'She sent her manager the quarterly summary. (= She sent the quarterly summary to her manager.)',
        id: 'Dia mengirimkan ringkasan kuartalan tersebut kepada manajernya.',
        annotation: 'Kedua pola memiliki arti yang sama persis.',
      },
    ],
    notes:
      'Kata kerja "explain" dan "suggest" TIDAK bisa memakai pola tanpa preposisi; wajib gunakan "explain [something] to [someone]".',
    commonMistakes: [
      {
        wrong: 'Could you explain me this grammar rule?',
        right: 'Could you explain this grammar rule to me?',
        explanation: '"Explain" tidak menerima indirect object langsung di belakangnya; gunakan "to me".',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-obj-q1',
        type: 'multiple-choice',
        prompt: 'Manakah kalimat yang benar secara tata bahasa?',
        options: [
          { id: 'a', text: 'He explained us the instructions clearly.' },
          { id: 'b', text: 'He explained the instructions to us clearly.' },
          { id: 'c', text: 'He suggested me to take a break.' },
          { id: 'd', text: 'He said me the truth.' },
        ],
        correctOptionId: 'b',
        explanation: '"Explain" wajib diikuti objek benda dulu baru "to + orang".',
      },
    ],
    relatedLessons: ['gram-sent-complements', 'gram-sent-word-order'],
  },
  {
    id: 'gram-sent-complements',
    slug: 'subject-and-object-complements',
    title: 'Complements (Pelengkap Subjek & Objek)',
    category: 'Sentence Structure',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 12,
    objectives: [
      'Memahami perbedaan antara Object dan Subject Complement setelah linking verbs.',
      'Menggunakan Object Complements setelah kata kerja seperti "make", "consider", "find", dan "name".',
    ],
    explanation:
      'Complement melengkapi makna subjek atau objek agar informasi kalimat tuntas. Subject Complement hadir setelah linking verbs (is, becomes, seems) untuk mendeskripsikan subjek. Object Complement hadir setelah objek langsung untuk menyatakan status atau hasil baru dari objek tersebut.',
    formula: 'Subject Complement: S + Linking Verb + Adj/Noun | Object Complement: S + V + O + Adj/Noun',
    examples: [
      {
        en: 'Consistent practice makes English communication effortless.',
        id: 'Latihan yang konsisten membuat komunikasi bahasa Inggris terasa mudah.',
        annotation: '"effortless" adalah object complement yang menerangkan objek "English communication".',
      },
      {
        en: 'The board appointed Elena chief architect.',
        id: 'Dewan menunjuk Elena sebagai arsitek utama.',
        annotation: '"chief architect" melengkapi identitas objek "Elena".',
      },
    ],
    notes:
      'Object complement berbentuk kata sifat ("keep the room clean"), bukan adverb ("cleanly").',
    commonMistakes: [
      {
        wrong: 'This software makes our workflow easily.',
        right: 'This software makes our workflow easy.',
        explanation: 'Setelah pola "make + object", gunakan adjective ("easy"), bukan adverb ("easily").',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-comp-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "We found the new curriculum remarkably ___."',
        options: [
          { id: 'a', text: 'usefully' },
          { id: 'b', text: 'useful' },
          { id: 'c', text: 'usefulness' },
          { id: 'd', text: 'use' },
        ],
        correctOptionId: 'b',
        explanation: 'Kata kerja "find + object" membutuhkan object complement berbentuk adjective ("useful").',
      },
    ],
    relatedLessons: ['gram-sent-objects', 'gram-pos-verbs'],
  },
  {
    id: 'gram-sent-word-order',
    slug: 'english-word-order',
    title: 'Word Order (Urutan Kata Standar & Keterangan)',
    category: 'Sentence Structure',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Menempatkan subjek, kata kerja, objek, cara, tempat, dan waktu secara alami.',
      'Menghindari pemisahan kata kerja dan objeknya secara tidak wajar.',
    ],
    explanation:
      'Bahasa Inggris memiliki urutan kata yang cukup ketat karena tidak memiliki penanda kasus seperti beberapa bahasa lain. Jangan menyelipkan keterangan waktu atau cara di antara kata kerja dan objek langsungnya ("I like very much coffee" → salah). Tempatkan keterangan di belakang objek dengan urutan Manner → Place → Time.',
    formula: 'Subject + Verb + Object + [Manner] + [Place] + [Time]',
    examples: [
      {
        en: 'I enjoyed the keynote speech very much at the auditorium yesterday.',
        id: 'Saya sangat menikmati pidato utama di auditorium kemarin.',
        annotation: '"very much" diletakkan setelah objek "the keynote speech".',
      },
    ],
    notes:
      'Keterangan waktu ("Yesterday,", "Every Monday,") boleh diletakkan di awal kalimat jika ingin memberi penekanan waktu.',
    commonMistakes: [
      {
        wrong: 'She speaks very well English.',
        right: 'She speaks English very well.',
        explanation: 'Jangan memisahkan kata kerja "speaks" dan objek "English" dengan keterangan "very well".',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-wo-q1',
        type: 'multiple-choice',
        prompt: 'Urutan kalimat manakah yang benar?',
        options: [
          { id: 'a', text: 'He plays every Sunday tennis at the club.' },
          { id: 'b', text: 'He plays tennis at the club every Sunday.' },
          { id: 'c', text: 'He plays at the club tennis every Sunday.' },
          { id: 'd', text: 'He every Sunday plays tennis at the club.' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan standar adalah Verb (plays) + Object (tennis) + Place (at the club) + Time (every Sunday).',
      },
    ],
    relatedLessons: ['basic-15', 'gram-sent-affirmative'],
  },
  {
    id: 'gram-sent-affirmative',
    slug: 'affirmative-sentences',
    title: 'Affirmative Sentences (Kalimat Pernyataan Positif)',
    category: 'Sentence Structure',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    objectives: [
      'Menyusun kalimat berita positif pada pola verbal dan nominal.',
      'Menggunakan penekanan auxiliary "do/does/did" dalam pernyataan afirmatif empatik.',
    ],
    explanation:
      'Kalimat afirmatif menyampaikan fakta, opini, atau kejadian secara langsung. Selain pola standar S + V + O, dalam percakapan nyata Anda dapat menambahkan "do/does/did" sebelum kata kerja dasar untuk memberi penekanan kuat ("I DO understand your concern").',
    formula: 'Standard: S + Verb (+ Object) | Emphatic: S + do/does/did + Base Verb',
    examples: [
      {
        en: 'Our team values clear feedback.',
        id: 'Tim kami menghargai umpan balik yang jelas.',
        annotation: 'Pernyataan positif standar Simple Present.',
      },
      {
        en: 'I do appreciate your patience during the transition.',
        id: 'Saya sungguh menghargai kesabaran Anda selama masa transisi ini.',
        annotation: 'Emphatic "do" menegaskan ketulusan pernyataan.',
      },
    ],
    notes:
      'Bentuk emphatic "do/does/did" sangat berguna dalam komunikasi profesional untuk meyakinkan lawan bicara.',
    commonMistakes: [
      {
        wrong: 'She does appreciates your help.',
        right: 'She does appreciate your help.',
        explanation: 'Setelah auxiliary "does", kata kerja kembali ke bentuk dasar tanpa "-s".',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-aff-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat pernyataan positif yang tepat:',
        options: [
          { id: 'a', text: 'He do understand the instructions.' },
          { id: 'b', text: 'He does understand the instructions.' },
          { id: 'c', text: 'He does understands the instructions.' },
          { id: 'd', text: 'He understanding the instructions.' },
        ],
        correctOptionId: 'b',
        explanation: 'Untuk subjek "He", auxiliary penegas adalah "does" diikuti verb dasar "understand".',
      },
    ],
    relatedLessons: ['gram-sent-negative', 'gram-sent-interrogative'],
  },
  {
    id: 'gram-sent-negative',
    slug: 'negative-sentences',
    title: 'Negative Sentences (Kalimat Negatif & Kontraksi)',
    category: 'Sentence Structure',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 12,
    objectives: [
      'Membentuk kalimat negatif dengan menambahkan "not" setelah auxiliary verb atau to be.',
      'Menghindari kesalahan double negative dalam bahasa Inggris standar.',
    ],
    explanation:
      'Untuk menyangkal kalimat dalam bahasa Inggris, "not" diletakkan setelah auxiliary verb (be, do/does/did, have/has, will, modal). Jika kalimat verbal belum memiliki auxiliary, sisipkan "do/does/did" terlebih dahulu. Bahasa Inggris standar melarang dua kata negatif sekaligus dalam satu klausa.',
    formula: 'S + Auxiliary + not + Base Verb / Complement',
    examples: [
      {
        en: 'They did not (didn’t) receive any notification.',
        id: 'Mereka tidak menerima pemberitahuan apa pun.',
        annotation: 'Gunakan "any" (bukan "no") setelah kata kerja negatif "did not".',
      },
    ],
    notes:
      'Dalam percakapan dan penulisan semi-formal, bentuk kontraksi (don’t, doesn’t, isn’t, won’t) terdengar jauh lebih alami.',
    commonMistakes: [
      {
        wrong: 'I don’t know nothing about that schedule.',
        right: 'I don’t know anything about that schedule.',
        explanation: 'Hindari double negative ("don’t" + "nothing"); gunakan "anything".',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-neg-q1',
        type: 'multiple-choice',
        prompt: 'Ubah ke bentuk negatif yang benar: "She attended the meeting yesterday."',
        options: [
          { id: 'a', text: 'She not attended the meeting yesterday.' },
          { id: 'b', text: 'She did not attended the meeting yesterday.' },
          { id: 'c', text: 'She did not attend the meeting yesterday.' },
          { id: 'd', text: 'She doesn’t attend the meeting yesterday.' },
        ],
        correctOptionId: 'c',
        explanation: 'Kalimat lampau memakai "did not" + verb dasar (V1: "attend").',
      },
    ],
    relatedLessons: ['gram-sent-affirmative', 'gram-sent-interrogative'],
  },
  {
    id: 'gram-sent-interrogative',
    slug: 'interrogative-sentences',
    title: 'Interrogative Sentences (Yes/No & Wh-Questions)',
    category: 'Sentence Structure',
    level: 'Beginner (A1–A2)',
    cefr: 'A2',
    estimatedMinutes: 14,
    objectives: [
      'Membentuk Yes/No Questions dengan inversi auxiliary.',
      'Membentuk Wh-Questions (What, Where, When, Why, Who, How) secara tepat.',
    ],
    explanation:
      'Kalimat tanya bahasa Inggris memindahkan auxiliary verb ke depan subjek. Pada Wh-Questions, kata tanya diletakkan paling depan diikuti auxiliary dan subjek—kecuali ketika "Who" atau "What" menanyakan subjek itu sendiri ("Who wrote this?"), di mana urutan S+V tetap normal tanpa "do/did".',
    formula: 'Yes/No: Auxiliary + S + V? | Wh-: Wh-Word + Auxiliary + S + V?',
    examples: [
      {
        en: 'Where did you purchase that reference book?',
        id: 'Di mana kamu membeli buku referensi itu?',
        annotation: 'Wh-word (Where) + Auxiliary (did) + Subject (you) + V1 (purchase).',
      },
      {
        en: 'Who designed the curriculum architecture?',
        id: 'Siapa yang merancang arsitektur kurikulum ini?',
        annotation: 'Subject question: "Who" menjadi subjek langsung tanpa "did".',
      },
    ],
    notes:
      'Untuk kalimat tanya tidak langsung yang sopan ("Could you tell me where the station is?"), urutan kata kembali ke Subject + Verb (tanpa inversi).',
    commonMistakes: [
      {
        wrong: 'Could you tell me where is the nearest bank?',
        right: 'Could you tell me where the nearest bank is?',
        explanation: 'Pada embedded/indirect question, klausa kedua memakai urutan pernyataan ("the nearest bank is").',
      },
    ],
    quiz: [
      {
        id: 'gram-sent-int-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat tanya sopan (indirect question) yang tepat:',
        options: [
          { id: 'a', text: 'Do you know what time does the train leave?' },
          { id: 'b', text: 'Do you know what time the train leaves?' },
          { id: 'c', text: 'Do you know what time leaves the train?' },
          { id: 'd', text: 'Do you know what time is the train leave?' },
        ],
        correctOptionId: 'b',
        explanation: 'Setelah frasa pembuka "Do you know...", klausa tanya memakai urutan pernyataan ("the train leaves").',
      },
    ],
    relatedLessons: ['gram-verbs-do-does', 'gram-adv-question-tags'],
  },

  // =========================================================================
  // 3. VERBS AND AUXILIARY VERBS
  // =========================================================================
  {
    id: 'gram-verbs-to-be',
    slug: 'auxiliary-to-be',
    title: 'To Be (Am, Is, Are, Was, Were, Been, Being)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Beginner (A1–A2)',
    cefr: 'A1',
    estimatedMinutes: 12,
    objectives: [
      'Menggunakan To Be sebagai kata kerja utama (nominal) maupun kata kerja bantu (continuous & passive).',
      'Memilih bentuk present (am/is/are) dan past (was/were) secara akurat.',
    ],
    explanation:
      'Kata kerja "To Be" memiliki dua peran besar: (1) sebagai linking verb pada kalimat nominal (identitas, sifat, lokasi), dan (2) sebagai auxiliary verb pembentuk kalimat Continuous (be + V-ing) serta Passive Voice (be + V3).',
    formula: 'Nominal: S + be + Noun/Adj/Prep | Continuous: S + be + V-ing | Passive: S + be + V3',
    examples: [
      {
        en: 'They were reviewing the documents when I arrived.',
        id: 'Mereka sedang meninjau dokumen ketika saya tiba.',
        annotation: '"were" (Past) sebagai auxiliary pembentuk Past Continuous.',
      },
      {
        en: 'The schedule has been finalized.',
        id: 'Jadwalnya telah difinalisasi.',
        annotation: '"been" membentuk Present Perfect Passive.',
      },
    ],
    notes:
      'Dalam kalimat pengandaian (Type 2 Conditional), "were" digunakan untuk semua subjek termasuk "I/he/she" ("If I were you...").',
    commonMistakes: [
      {
        wrong: 'I am agree with your proposal.',
        right: 'I agree with your proposal.',
        explanation: '"Agree" adalah action verb aktif, bukan adjective, sehingga tidak memakai "am".',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-be-q1',
        type: 'multiple-choice',
        prompt: 'Manakah kalimat yang benar?',
        options: [
          { id: 'a', text: 'She is agree with the decision.' },
          { id: 'b', text: 'She agrees with the decision.' },
          { id: 'c', text: 'She is agrees with the decision.' },
          { id: 'd', text: 'She agree with the decision.' },
        ],
        correctOptionId: 'b',
        explanation: '"Agree" adalah kata kerja aksi/sikap dan tidak digabungkan dengan "is" untuk Simple Present aktif.',
      },
    ],
    relatedLessons: ['basic-12', 'gram-verbs-have-has'],
  },
  {
    id: 'gram-verbs-have-has',
    slug: 'have-and-has',
    title: 'Have and Has (Kepemilikan, Keharusan & Perfect Auxiliary)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan "have" (I/You/We/They) dan "has" (He/She/It) serta bentuk lampau "had".',
      'Menggunakan "have/has" untuk kepemilikan, keharusan ("have to"), dan pembentuk Perfect Tense.',
    ],
    explanation:
      'Kata kerja "have/has" memiliki tiga fungsi utama dalam komunikasi sehari-hari: menyatakan kepemilikan/pengalaman ("have a meeting"), menyatakan keharusan eksternal ("have to submit"), dan menjadi auxiliary pembentuk Perfect Tenses (have/has + V3).',
    formula: 'Possession: S + have/has + Noun | Obligation: S + have/has to + V1 | Perfect: S + have/has + V3',
    examples: [
      {
        en: 'Elena has a briefing at ten, so she has to prepare the notes.',
        id: 'Elena ada pengarahan pukul sepuluh, jadi ia harus menyiapkan catatannya.',
        annotation: '"has" (kepemilikan/agenda) dan "has to" (keharusan).',
      },
    ],
    notes:
      'Bentuk negatif dari kepemilikan "She has a car" dalam bahasa Inggris modern adalah "She doesn’t have a car" (memakai V1 "have" setelah "doesn’t").',
    commonMistakes: [
      {
        wrong: 'Does he has enough time?',
        right: 'Does he have enough time?',
        explanation: 'Setelah "Does", kata kerja kembali ke bentuk dasar "have".',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-have-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "My brother ___ to commute two hours every day."',
        options: [
          { id: 'a', text: 'have' },
          { id: 'b', text: 'has' },
          { id: 'c', text: 'having' },
          { id: 'd', text: 'is have' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek tunggal "My brother" berpasangan dengan "has".',
      },
    ],
    relatedLessons: ['gram-verbs-do-does', 'gram-verbs-modals'],
  },
  {
    id: 'gram-verbs-do-does',
    slug: 'do-and-does',
    title: 'Do and Does (Auxiliary Present & Kata Kerja Aksi)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    objectives: [
      'Membedakan "do" (I/You/We/They) dan "does" (He/She/It).',
      'Menggunakan do/does sebagai kata kerja bantu tanya & negatif pada Simple Present.',
    ],
    explanation:
      '"Do" dan "Does" bekerja di dua level: sebagai main verb yang berarti "melakukan/mengerjakan" ("do homework"), dan sebagai auxiliary verb pembantu kalimat negatif serta tanya pada Simple Present verbal. Setelah "does/doesn’t", kata kerja utama tidak lagi diberi akhiran "-s/-es".',
    formula: 'Negative: S + do/does + not + V1 | Question: Do/Does + S + V1?',
    examples: [
      {
        en: 'Does the library open on Sundays? — No, it doesn’t.',
        id: 'Apakah perpustakaan buka pada hari Minggu? — Tidak.',
        annotation: 'Setelah "Does", verb "open" tetap tanpa "-s".',
      },
    ],
    notes:
      'Jangan pernah menggunakan "do/does" untuk kalimat yang sudah memakai To Be ("Are you ready?", bukan "Do you be ready?").',
    commonMistakes: [
      {
        wrong: 'Does she works in the finance department?',
        right: 'Does she work in the finance department?',
        explanation: 'Akhiran "-s" sudah diserap oleh "Does", jadi kata kerja utama kembali ke "work".',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-do-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat tanya yang tepat:',
        options: [
          { id: 'a', text: 'Do your sister speaks Japanese?' },
          { id: 'b', text: 'Does your sister speaks Japanese?' },
          { id: 'c', text: 'Does your sister speak Japanese?' },
          { id: 'd', text: 'Is your sister speak Japanese?' },
        ],
        correctOptionId: 'c',
        explanation: '"Your sister" (she) memakai "Does", diikuti V1 "speak".',
      },
    ],
    relatedLessons: ['gram-verbs-did', 'gram-verbs-have-has'],
  },
  {
    id: 'gram-verbs-did',
    slug: 'auxiliary-did',
    title: 'Did (Auxiliary Lampau untuk Semua Subjek)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 10,
    objectives: [
      'Menggunakan "did" untuk kalimat negatif dan tanya Simple Past pada seluruh subjek.',
      'Mengembalikan kata kerja dari V2 ke V1 ketika "did" atau "didn’t" muncul.',
    ],
    explanation:
      'Kabar baiknya, dalam bentuk lampau (Simple Past), semua subjek (I, you, we, they, he, she, it) memakai satu auxiliary yang sama, yaitu "did". Begitu "did" atau "did not (didn’t)" hadir, kata kerja utama wajib kembali ke bentuk dasar (V1), bukan V2.',
    formula: 'Negative: S + did not (didn’t) + V1 | Question: Did + S + V1?',
    examples: [
      {
        en: 'Did you finish the reading assignment last night?',
        id: 'Apakah kamu menyelesaikan tugas bacaan tadi malam?',
        annotation: '"Did" menandai waktu lampau, sehingga "finish" tetap V1.',
      },
    ],
    notes:
      'Sama seperti "do/does", "did" juga dapat dipakai di kalimat positif untuk penekanan ("I did send the email!").',
    commonMistakes: [
      {
        wrong: 'We didn’t went to the museum yesterday.',
        right: 'We didn’t go to the museum yesterday.',
        explanation: 'Setelah "didn’t", gunakan V1 "go", bukan V2 "went".',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-did-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "Where ___ they stay during their trip to Kyoto?"',
        options: [
          { id: 'a', text: 'were' },
          { id: 'b', text: 'did' },
          { id: 'c', text: 'do' },
          { id: 'd', text: 'had' },
        ],
        correctOptionId: 'b',
        explanation: 'Karena ada kata kerja aksi "stay" (V1) pada konteks lampau, gunakan "did".',
      },
    ],
    relatedLessons: ['gram-verbs-do-does', 'gram-verbs-regular-irregular'],
  },
  {
    id: 'gram-verbs-modals',
    slug: 'modal-verbs-core',
    title: 'Modal Verbs (Can, Could, May, Might, Must, Should, Will, Would)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 15,
    objectives: [
      'Mengekspresikan kemampuan, izin, saran, keharusan, dan tingkat kemungkinan.',
      'Memahami perbedaan "must not" (larangan) dan "don’t have to" (tidak wajib).',
    ],
    explanation:
      'Modal verbs memodifikasi sikap pembicara terhadap suatu tindakan—apakah itu wajib (must), dianjurkan (should), mungkin terjadi (might/may), atau permintaan sopan (could/would). Modal tidak pernah ditambah "-s" dan selalu diikuti kata kerja dasar (bare infinitive) tanpa "to".',
    formula: 'Subject + Modal + Base Verb (V1) | Past Deduction: Modal + have + V3',
    examples: [
      {
        en: 'You don’t have to print the handout; a digital copy is sufficient.',
        id: 'Anda tidak perlu mencetak materinya; salinan digital sudah cukup.',
        annotation: '"don’t have to" = tidak wajib (berbeda jauh dengan "must not" = dilarang).',
      },
      {
        en: 'Could you clarify the second requirement?',
        id: 'Bisakah Anda memperjelas persyaratan kedua?',
        annotation: '"Could" membuat permintaan jauh lebih sopan dibanding "Can".',
      },
    ],
    notes:
      'Untuk deduksi masa lalu yang sangat yakin, gunakan "must have + V3" ("She must have left early").',
    commonMistakes: [
      {
        wrong: 'He cans speak three languages fluently.',
        right: 'He can speak three languages fluently.',
        explanation: 'Modal verb tidak pernah diberi akhiran "-s" meskipun subjeknya tunggal orang ketiga.',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-modals-q1',
        type: 'multiple-choice',
        prompt: 'Anda ingin memberi tahu rekan bahwa kehadiran rapat bersifat opsional (tidak wajib). Kalimat yang tepat adalah:',
        options: [
          { id: 'a', text: 'You must not attend the meeting.' },
          { id: 'b', text: 'You don’t have to attend the meeting.' },
          { id: 'c', text: 'You shouldn’t to attend the meeting.' },
          { id: 'd', text: 'You cannot attend the meeting.' },
        ],
        correctOptionId: 'b',
        explanation: '"Don’t have to" berarti tidak ada keharusan, sedangkan "must not" berarti dilarang.',
      },
    ],
    relatedLessons: ['gram-verbs-have-has', 'gram-adv-conditionals'],
  },
  {
    id: 'gram-verbs-regular-irregular',
    slug: 'regular-and-irregular-verbs',
    title: 'Regular and Irregular Verbs (V1, V2, V3)',
    category: 'Verbs and Auxiliary Verbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 14,
    objectives: [
      'Memahami perubahan bentuk dasar (V1), lampau (V2), dan past participle (V3).',
      'Mengenali pola umum irregular verbs agar lebih mudah dihafal.',
    ],
    explanation:
      'Regular verbs membentuk V2 dan V3 secara teratur dengan menambahkan "-ed" atau "-d" (work → worked → worked). Sebaliknya, Irregular verbs berubah dengan pola khusus—ada yang tetap sama (put-put-put, read-read-read), ada yang berubah dua bentuk (buy-bought-bought), dan ada yang berubah ketiganya (write-wrote-written, speak-spoke-spoken).',
    formula: 'Regular: V1 + -ed | Irregular: V1 → V2 (Past Simple) → V3 (Perfect & Passive)',
    examples: [
      {
        en: 'She wrote the report yesterday and has already sent it.',
        id: 'Dia menulis laporan itu kemarin dan sudah mengirimkannya.',
        annotation: 'V2 "wrote" untuk Simple Past; V3 "sent" untuk Present Perfect.',
      },
    ],
    notes:
      'V2 hanya dipakai di kalimat positif Simple Past. V3 dipakai setelah have/has/had (Perfect) dan setelah to be (Passive).',
    commonMistakes: [
      {
        wrong: 'I have wrote three essays this week.',
        right: 'I have written three essays this week.',
        explanation: 'Setelah "have", gunakan V3 ("written"), bukan V2 ("wrote").',
      },
    ],
    quiz: [
      {
        id: 'gram-verbs-reg-q1',
        type: 'multiple-choice',
        prompt: 'Pasangan V2 dan V3 yang tepat dari kata kerja "choose" adalah:',
        options: [
          { id: 'a', text: 'choosed / choosed' },
          { id: 'b', text: 'chose / chosen' },
          { id: 'c', text: 'chosen / chose' },
          { id: 'd', text: 'chose / chosed' },
        ],
        correctOptionId: 'b',
        explanation: 'Bentuk tidak beraturan dari choose adalah choose (V1) – chose (V2) – chosen (V3).',
      },
    ],
    relatedLessons: ['gram-verbs-did', 'gram-adv-passive'],
  },

  // =========================================================================
  // 4. NOUNS AND ARTICLES
  // =========================================================================
  {
    id: 'gram-nouns-countable',
    slug: 'countable-and-uncountable-nouns',
    title: 'Countable and Uncountable Nouns',
    category: 'Nouns and Articles',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan benda yang dapat dihitung (countable) dan yang tidak dapat dihitung (uncountable).',
      'Menggunakan satuan ukur ("a piece of advice", "two cups of coffee") untuk uncountable nouns.',
    ],
    explanation:
      'Countable nouns bisa dihitung satuan dan punya bentuk jamak (one idea, two ideas). Uncountable nouns—seperti cairan, bahan, serta konsep informasi (information, advice, equipment, research, luggage, furniture)—selalu diperlakukan sebagai tunggal dan tidak boleh diberi "a/an" atau akhiran "-s".',
    formula: 'Uncountable + Singular Verb | Counter: a piece of + [information / advice / equipment]',
    examples: [
      {
        en: 'This equipment is essential, and the information is up to date.',
        id: 'Peralatan ini sangat penting, dan informasinya mutakhir.',
        annotation: '"equipment" dan "information" memakai kata kerja tunggal "is".',
      },
    ],
    notes:
      'Beberapa kata seperti "experience" atau "paper" bisa countable maupun uncountable tergantung makna ("an unforgettable experience" vs "five years of experience").',
    commonMistakes: [
      {
        wrong: 'We bought new furnitures for the studio.',
        right: 'We bought new furniture for the studio.',
        explanation: '"Furniture" bersifat uncountable sehingga tidak pernah ditambah "-s".',
      },
    ],
    quiz: [
      {
        id: 'gram-nouns-cnt-q1',
        type: 'multiple-choice',
        prompt: 'Manakah kalimat yang benar secara tata bahasa?',
        options: [
          { id: 'a', text: 'The news are very encouraging today.' },
          { id: 'b', text: 'The news is very encouraging today.' },
          { id: 'c', text: 'I have a good news for you.' },
          { id: 'd', text: 'Many informations were shared.' },
        ],
        correctOptionId: 'b',
        explanation: '"News" berakhiran -s tetapi bersifat uncountable tunggal, sehingga memakai "is".',
      },
    ],
    relatedLessons: ['gram-nouns-articles', 'gram-nouns-much-many'],
  },
  {
    id: 'gram-nouns-articles',
    slug: 'articles-a-an-the-deep',
    title: 'A, An, The & Zero Article (Penggunaan Kontekstual)',
    category: 'Nouns and Articles',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 14,
    objectives: [
      'Menentukan kapan memakai a/an, the, atau tanpa artikel (zero article) dalam wacana.',
      'Memahami penggunaan "the" pada nama geografis tertentu dan superlatif.',
    ],
    explanation:
      'Pemilihan artikel bergantung pada pengetahuan bersama antara pembicara dan pendengar. Pakai "a/an" untuk memperkenalkan entitas tunggal yang belum spesifik bagi pendengar; pakai "the" ketika kedua pihak tahu persis benda mana yang dimaksud; dan hilangkan artikel (Zero Article) untuk pernyataan umum dengan kata benda jamak atau uncountable.',
    formula: 'a/an (New/General Singular) | the (Shared/Unique/Superlative) | Ø (General Plural/Uncountable)',
    examples: [
      {
        en: 'Ø Languages evolve constantly, yet the grammar of classical texts remains stable.',
        id: 'Bahasa berevolusi terus-menerus, namun tata bahasa teks klasik tetap stabil.',
        annotation: 'Generalisasi ("Languages") tanpa artikel; spesifik ("the grammar of classical texts") memakai "the".',
      },
    ],
    notes:
      'Nama negara jamak atau berbentuk republik/kerajaan memakai "the" ("the United States", "the Netherlands"), sedangkan sebagian besar negara tunggal tidak ("Indonesia", "Japan").',
    commonMistakes: [
      {
        wrong: 'The patience is a key virtue in learning.',
        right: 'Patience is a key virtue in learning.',
        explanation: 'Kata benda abstrak yang berbicara secara universal tidak diawali "the".',
      },
    ],
    quiz: [
      {
        id: 'gram-nouns-art-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "___ Mount Everest is ___ highest peak in the world."',
        options: [
          { id: 'a', text: 'The / a' },
          { id: 'b', text: 'Ø / the' },
          { id: 'c', text: 'The / the' },
          { id: 'd', text: 'A / the' },
        ],
        correctOptionId: 'b',
        explanation: 'Nama gunung tunggal tidak memakai "the" (Ø Mount Everest), sedangkan bentuk superlatif selalu memakai "the" (the highest).',
      },
    ],
    relatedLessons: ['basic-13', 'gram-nouns-some-any'],
  },
  {
    id: 'gram-nouns-some-any',
    slug: 'some-and-any',
    title: 'Some and Any (Penanda Jumlah Tak Tentu)',
    category: 'Nouns and Articles',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 10,
    objectives: [
      'Membedakan penggunaan "some" di kalimat positif dan penawaran sopan dengan "any" di kalimat negatif/tanya.',
    ],
    explanation:
      'Baik "some" maupun "any" dapat dipakai untuk kata benda jamak maupun uncountable. "Some" digunakan pada kalimat positif dan pada kalimat tanya yang berupa tawaran/permintaan sopan ("Would you like some tea?"). "Any" digunakan pada kalimat negatif dan kalimat tanya informasi umum.',
    formula: 'Positive & Polite Offers: some | Negative & Open Questions: any',
    examples: [
      {
        en: 'Would you like some coffee while we review the notes?',
        id: 'Apakah Anda mau sedikit kopi selagi kita meninjau catatannya?',
        annotation: 'Tawaran sopan memakai "some" meskipun berbentuk kalimat tanya.',
      },
      {
        en: 'Do you have any questions about the assignment?',
        id: 'Apakah Anda memiliki pertanyaan tentang tugas tersebut?',
        annotation: 'Pertanyaan terbuka memakai "any".',
      },
    ],
    notes:
      'Jika dipakai di kalimat positif ("You can choose any topic"), "any" berarti "apa saja / mana pun".',
    commonMistakes: [
      {
        wrong: 'We don’t have some time left before the flight.',
        right: 'We don’t have any time left before the flight.',
        explanation: 'Dalam kalimat negatif ("don’t have"), gunakan "any".',
      },
    ],
    quiz: [
      {
        id: 'gram-nouns-sa-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi tawaran sopan: "Could I have ___ water, please?"',
        options: [
          { id: 'a', text: 'any' },
          { id: 'b', text: 'some' },
          { id: 'c', text: 'many' },
          { id: 'd', text: 'few' },
        ],
        correctOptionId: 'b',
        explanation: 'Permintaan dan tawaran sopan menggunakan "some".',
      },
    ],
    relatedLessons: ['gram-nouns-much-many', 'gram-nouns-few-little'],
  },
  {
    id: 'gram-nouns-much-many',
    slug: 'much-and-many',
    title: 'Much, Many, and A Lot Of (Kuantitas Besar)',
    category: 'Nouns and Articles',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 10,
    objectives: [
      'Memasangkan "many" dengan countable plural nouns dan "much" dengan uncountable nouns.',
      'Menggunakan "a lot of / lots of" secara alami dalam kalimat positif.',
    ],
    explanation:
      '"Many" digunakan untuk benda yang dapat dihitung dalam bentuk jamak (many books, many opportunities), sedangkan "much" untuk benda tak terhitung (much time, much effort). Dalam percakapan positif sehari-hari, penutur asli lebih sering memakai "a lot of" atau "plenty of" dibanding "much".',
    formula: 'many + Plural Countable | much + Uncountable | a lot of + Both',
    examples: [
      {
        en: 'How much time do we have, and how many participants are joining?',
        id: 'Berapa banyak waktu yang kita miliki, dan berapa banyak peserta yang bergabung?',
        annotation: 'time (uncountable → much) · participants (countable plural → many).',
      },
    ],
    notes:
      'Dalam kalimat positif, "too much" dan "so much" sangat umum ("There is too much noise"), tetapi "much" berdiri sendiri jarang dipakai di kalimat berita positif.',
    commonMistakes: [
      {
        wrong: 'How many money did the ticket cost?',
        right: 'How much money did the ticket cost?',
        explanation: '"Money" bersifat uncountable dalam bahasa Inggris, sehingga memakai "much".',
      },
    ],
    quiz: [
      {
        id: 'gram-nouns-mm-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "There weren’t ___ seats left in the auditorium."',
        options: [
          { id: 'a', text: 'much' },
          { id: 'b', text: 'many' },
          { id: 'c', text: 'little' },
          { id: 'd', text: 'a little' },
        ],
        correctOptionId: 'b',
        explanation: '"Seats" adalah kata benda jamak yang dapat dihitung, sehingga menggunakan "many".',
      },
    ],
    relatedLessons: ['gram-nouns-few-little', 'gram-nouns-countable'],
  },
  {
    id: 'gram-nouns-few-little',
    slug: 'few-and-little',
    title: 'Few, A Few, Little, and A Little (Nuansa Kuantitas Kecil)',
    category: 'Nouns and Articles',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan pasangan countable (few / a few) dan uncountable (little / a little).',
      'Memahami perbedaan nada positif ("a few / a little" = cukup ada) vs negatif ("few / little" = hampir habis/kurang).',
    ],
    explanation:
      'Kehadiran atau ketiadaan kata "a" mengubah makna kalimat secara drastis. "A few" (countable) dan "a little" (uncountable) bernada positif: jumlahnya memang sedikit, tetapi cukup memadai. Sebaliknya, "few" dan "little" tanpa "a" bernada negatif: hampir tidak ada / kurang dari yang dibutuhkan.',
    formula: '(a) few + Plural Countable | (a) little + Uncountable',
    examples: [
      {
        en: 'We still have a little time, so we can review a few examples.',
        id: 'Kita masih punya sedikit waktu (cukup), jadi kita bisa meninjau beberapa contoh.',
        annotation: '"a little" dan "a few" bermakna cukup/positif.',
      },
      {
        en: 'Sadly, few students attended the optional workshop.',
        id: 'Sayangnya, sangat sedikit siswa yang menghadiri lokakarya opsional tersebut.',
        annotation: '"few" tanpa "a" menekankan jumlah yang mengecewakan/kurang.',
      },
    ],
    notes:
      'Tambahkan "very" untuk memperkuat nada kekurangan ("very few errors", "very little progress").',
    commonMistakes: [
      {
        wrong: 'I have a few information about the new schedule.',
        right: 'I have a little information about the new schedule.',
        explanation: '"Information" bersifat uncountable, sehingga memakai "a little".',
      },
    ],
    quiz: [
      {
        id: 'gram-nouns-fl-q1',
        type: 'multiple-choice',
        prompt: '"Don’t rush—we have ___ minutes before the boarding gate closes."',
        options: [
          { id: 'a', text: 'a little' },
          { id: 'b', text: 'little' },
          { id: 'c', text: 'a few' },
          { id: 'd', text: 'few' },
        ],
        correctOptionId: 'c',
        explanation: '"Minutes" dapat dihitung (countable plural) dan konteks "Don’t rush" bernada positif (masih cukup), jadi gunakan "a few".',
      },
    ],
    relatedLessons: ['gram-nouns-much-many', 'gram-nouns-countable'],
  },
];
