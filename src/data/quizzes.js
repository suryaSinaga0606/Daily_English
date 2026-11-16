/**
 * PRACTICE QUIZ BANK & CEFR PLACEMENT TEST
 * Supports:
 * - Multiple Choice
 * - Fill in the Blank (exact / normalized text validation)
 * - Sentence Correction
 * - Sentence Building (token assembly)
 * - Vocabulary Challenge
 * - Placement Test (A1–C2 estimation, non-official certification disclaimer)
 */

export const PRACTICE_QUIZ_ITEMS = [
  {
    id: 'pq-01',
    type: 'multiple-choice',
    category: 'Tenses & Aspect',
    cefr: 'B1',
    prompt: 'By the time the symposium begins tomorrow morning, the editorial team ___ all delegate handbooks.',
    options: [
      { id: 'a', text: 'will print' },
      { id: 'b', text: 'will have printed' },
      { id: 'c', text: 'has been printing' },
      { id: 'd', text: 'had printed' },
    ],
    correctOptionId: 'b',
    explanation:
      'Gunakan Future Perfect ("will have + V3") bersama "By the time + Present Simple" untuk menyatakan aksi yang sudah selesai sebelum titik waktu masa depan.',
  },
  {
    id: 'pq-02',
    type: 'fill-blank',
    category: 'Prepositions of Time',
    cefr: 'A2',
    prompt: 'Isi bagian kosong dengan preposisi waktu yang tepat (in / on / at): "Our English workshop starts ___ 09:00 AM."',
    acceptedAnswers: ['at'],
    placeholder: 'Ketik satu kata (mis. in / on / at)...',
    explanation: 'Jam spesifik (09:00 AM) selalu menggunakan preposisi "at".',
  },
  {
    id: 'pq-03',
    type: 'sentence-correction',
    category: 'Conditionals',
    cefr: 'B2',
    prompt: 'Perbaiki kesalahan tata bahasa pada kalimat berikut dengan memilih versi yang benar: "If the client will approve the draft tomorrow, we will launch on Monday."',
    options: [
      { id: 'a', text: 'If the client approves the draft tomorrow, we will launch on Monday.' },
      { id: 'b', text: 'If the client would approve the draft tomorrow, we will launch on Monday.' },
      { id: 'c', text: 'If the client approved the draft tomorrow, we will launch on Monday.' },
      { id: 'd', text: 'If the client approving the draft tomorrow, we will launch on Monday.' },
    ],
    correctOptionId: 'a',
    explanation: 'Pada First Conditional (Type 1), if-clause menggunakan Simple Present ("approves"), bukan "will approve".',
  },
  {
    id: 'pq-04',
    type: 'fill-blank',
    category: 'Gerund & Infinitive',
    cefr: 'B2',
    prompt: 'Lengkapi dengan bentuk kata kerja "meet" yang tepat: "We look forward to ___ you at the conference."',
    acceptedAnswers: ['meeting'],
    placeholder: 'Ketik bentuk kata kerja yang tepat...',
    explanation: 'Pada ungkapan "look forward to", kata "to" adalah preposisi sehingga wajib diikuti Gerund ("meeting").',
  },
  {
    id: 'pq-05',
    type: 'sentence-correction',
    category: 'Subject-Verb Agreement',
    cefr: 'B1',
    prompt: 'Pilih perbaikan yang tepat untuk kalimat: "The list of confirmed participants are already on my desk."',
    options: [
      { id: 'a', text: 'The list of confirmed participants is already on my desk.' },
      { id: 'b', text: 'The list of confirmed participants were already on my desk.' },
      { id: 'c', text: 'The lists of confirmed participant is already on my desk.' },
      { id: 'd', text: 'The list of confirmed participants be already on my desk.' },
    ],
    correctOptionId: 'a',
    explanation: 'Inti subjek kalimat adalah "The list" (tunggal), bukan "participants", sehingga kata kerja to be yang tepat adalah "is".',
  },
  {
    id: 'pq-06',
    type: 'multiple-choice',
    category: 'Inversion (C1)',
    cefr: 'C1',
    prompt: 'Rarely ___ such meticulous documentation in an introductory syllabus.',
    options: [
      { id: 'a', text: 'we see' },
      { id: 'b', text: 'do we see' },
      { id: 'c', text: 'we have seen' },
      { id: 'd', text: 'seen we' },
    ],
    correctOptionId: 'b',
    explanation: 'Negative adverbial "Rarely" di awal kalimat memicu inversi auxiliary "do" sebelum subjek "we".',
  },
];

export const SENTENCE_BUILDER_ITEMS = [
  {
    id: 'sb-01',
    cefr: 'B1',
    category: 'Present Perfect Continuous',
    translationHint: 'Dia telah berlatih pengucapan bahasa Inggris selama tiga puluh menit.',
    tokens: ['She', 'has', 'been', 'practicing', 'English', 'pronunciation', 'for', 'thirty', 'minutes.'],
    explanation: 'Pola: Subject (She) + has been + V-ing (practicing) + Object (English pronunciation) + Duration (for thirty minutes).',
  },
  {
    id: 'sb-02',
    cefr: 'B2',
    category: 'Passive Voice',
    translationHint: 'Pedoman desain tersebut sedang ditinjau oleh arsitek utama.',
    tokens: ['The', 'design', 'guidelines', 'are', 'being', 'reviewed', 'by', 'the', 'lead', 'architect.'],
    explanation: 'Present Continuous Passive: Subject (The design guidelines) + are being + V3 (reviewed) + by Agent (the lead architect).',
  },
  {
    id: 'sb-03',
    cefr: 'A2',
    category: 'Word Order (Place before Time)',
    translationHint: 'Kami membaca artikel bahasa Inggris di perpustakaan setiap pagi.',
    tokens: ['We', 'read', 'English', 'articles', 'in', 'the', 'library', 'every', 'morning.'],
    explanation: 'Urutan standar kalimat bahasa Inggris menempatkan Place ("in the library") sebelum Time ("every morning").',
  },
  {
    id: 'sb-04',
    cefr: 'C1',
    category: 'Type 3 Conditional',
    translationHint: 'Seandainya kamu bertanya kepadaku, aku pasti sudah membantumu.',
    tokens: ['If', 'you', 'had', 'asked', 'me,', 'I', 'would', 'have', 'helped', 'you.'],
    explanation: 'Type 3 Conditional: If + Past Perfect (had asked), Subject + would have + V3 (helped).',
  },
];

export const VOCABULARY_CHALLENGE_ITEMS = [
  {
    id: 'vc-01',
    type: 'multiple-choice',
    cefr: 'C1',
    word: 'Meticulous',
    phonetic: '/məˈtɪk.jə.ləs/',
    prompt: 'Pilih arti yang paling tepat untuk kata "Meticulous":',
    options: [
      { id: 'a', text: 'Sangat teliti, cermat, dan memperhatikan detail terkecil.' },
      { id: 'b', text: 'Terjadi secara kebetulan tanpa perencanaan.' },
      { id: 'c', text: 'Berlangsung sangat singkat dan sementara.' },
      { id: 'd', text: 'Enggan mengubah pendapat meskipun ada bukti baru.' },
    ],
    correctOptionId: 'a',
    explanation: '"Meticulous" menggambarkan ketelitian dan kecermatan tinggi hingga detail terkecil.',
  },
  {
    id: 'vc-02',
    type: 'multiple-choice',
    cefr: 'B2',
    word: 'Articulate',
    phonetic: '/ɑːˈtɪk.jə.leɪt/',
    prompt: 'Kalimat manakah yang menggunakan kata "Articulate" secara tepat?',
    options: [
      { id: 'a', text: 'She was able to articulate complex grammatical rules with remarkable clarity.' },
      { id: 'b', text: 'The train articulate at the platform ten minutes late.' },
      { id: 'c', text: 'Please articulate the window before leaving the office.' },
      { id: 'd', text: 'We bought three articulate notebooks at the campus store.' },
    ],
    correctOptionId: 'a',
    explanation: '"Articulate" berarti mengungkapkan gagasan secara jelas, fasih, dan terstruktur.',
  },
  {
    id: 'vc-03',
    type: 'multiple-choice',
    cefr: 'B1',
    word: 'Itinerary',
    phonetic: '/aɪˈtɪn.ər.ər.i/',
    prompt: 'Dalam konteks perjalanan, apa makna kata "Itinerary"?',
    options: [
      { id: 'a', text: 'Rencana perjalanan terperinci beserta jadwal dan rute.' },
      { id: 'b', text: 'Biaya tambahan bagasi di bandara.' },
      { id: 'c', text: 'Dokumen paspor sementara.' },
      { id: 'd', text: 'Asuransi kesehatan internasional.' },
    ],
    correctOptionId: 'a',
    explanation: '"Itinerary" adalah jadwal atau rencana perjalanan yang terperinci.',
  },
  {
    id: 'vc-04',
    type: 'multiple-choice',
    cefr: 'B2',
    word: 'Hit the nail on the head',
    phonetic: '/hɪt ðə neɪl ɒn ðə hed/',
    prompt: 'Apa makna idiom "You hit the nail on the head"?',
    options: [
      { id: 'a', text: 'Anda melakukan kesalahan kecil saat bekerja.' },
      { id: 'b', text: 'Anda menyebutkan inti permasalahan secara sangat tepat sasaran.' },
      { id: 'c', text: 'Anda menunda pekerjaan hingga tenggat waktu.' },
      { id: 'd', text: 'Anda berbicara terlalu cepat dalam rapat.' },
    ],
    correctOptionId: 'b',
    explanation: '"Hit the nail on the head" berarti menyatakan sesuatu dengan tepat sasaran.',
  },
];

export const PLACEMENT_TEST_QUESTIONS = [
  {
    id: 'pt-01',
    skill: 'Grammar (A1)',
    cefrTarget: 'A1',
    prompt: 'Hello! My name is Raka, and my sister ___ a university student in Bandung.',
    options: [
      { id: 'a', text: 'am' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'are' },
      { id: 'd', text: 'be' },
    ],
    correctOptionId: 'b',
    explanation: 'Subjek tunggal "my sister" berpasangan dengan to be "is".',
  },
  {
    id: 'pt-02',
    skill: 'Vocabulary (A1)',
    cefrTarget: 'A1',
    prompt: 'I need ___ umbrella because it is raining outside.',
    options: [
      { id: 'a', text: 'a' },
      { id: 'b', text: 'an' },
      { id: 'c', text: 'two' },
      { id: 'd', text: 'many' },
    ],
    correctOptionId: 'b',
    explanation: '"Umbrella" diawali bunyi vokal /ʌ/, sehingga memakai artikel "an".',
  },
  {
    id: 'pt-03',
    skill: 'Tenses (A2)',
    cefrTarget: 'A2',
    prompt: 'They ___ to the museum yesterday afternoon because it was raining.',
    options: [
      { id: 'a', text: 'didn’t go' },
      { id: 'b', text: 'didn’t went' },
      { id: 'c', text: 'don’t go' },
      { id: 'd', text: 'weren’t go' },
    ],
    correctOptionId: 'a',
    explanation: 'Kalimat negatif Simple Past ("yesterday afternoon") memakai "didn’t" + V1 ("go").',
  },
  {
    id: 'pt-04',
    skill: 'Grammar (A2)',
    cefrTarget: 'A2',
    prompt: 'How ___ time do we have before the boarding gate closes?',
    options: [
      { id: 'a', text: 'many' },
      { id: 'b', text: 'much' },
      { id: 'c', text: 'few' },
      { id: 'd', text: 'several' },
    ],
    correctOptionId: 'b',
    explanation: '"Time" bersifat uncountable dalam pertanyaan kuantitas umum, sehingga memakai "much".',
  },
  {
    id: 'pt-05',
    skill: 'Tenses (B1)',
    cefrTarget: 'B1',
    prompt: 'We ___ in this neighborhood since 2021, and we really enjoy it.',
    options: [
      { id: 'a', text: 'live' },
      { id: 'b', text: 'lived' },
      { id: 'c', text: 'have lived' },
      { id: 'd', text: 'are living' },
    ],
    correctOptionId: 'c',
    explanation: 'Keadaan yang dimulai di masa lalu ("since 2021") dan berlanjut hingga kini memakai Present Perfect.',
  },
  {
    id: 'pt-06',
    skill: 'Sentence Comprehension (B1)',
    cefrTarget: 'B1',
    prompt: '"You don’t have to wear a tie to the Friday workshop." Apa arti kalimat ini?',
    options: [
      { id: 'a', text: 'Anda dilarang keras memakai dasi.' },
      { id: 'b', text: 'Anda tidak diwajibkan memakai dasi (bersifat opsional).' },
      { id: 'c', text: 'Anda harus membeli dasi sebelum Jumat.' },
      { id: 'd', text: 'Lokakarya hari Jumat dibatalkan.' },
    ],
    correctOptionId: 'b',
    explanation: '"Don’t have to" berarti tidak wajib / opsional (berbeda dengan "must not" = dilarang).',
  },
  {
    id: 'pt-07',
    skill: 'Grammar (B2)',
    cefrTarget: 'B2',
    prompt: 'If we ___ the usability issue earlier, we would have fixed it before the release.',
    options: [
      { id: 'a', text: 'noticed' },
      { id: 'b', text: 'had noticed' },
      { id: 'c', text: 'would notice' },
      { id: 'd', text: 'have noticed' },
    ],
    correctOptionId: 'b',
    explanation: 'Type 3 Conditional (hasil memakai "would have fixed") menuntut Past Perfect ("had noticed") pada if-clause.',
  },
  {
    id: 'pt-08',
    skill: 'Vocabulary (B2)',
    cefrTarget: 'B2',
    prompt: 'Pilih kata yang paling tepat: "A ___ learning routine adapts smoothly even during busy weeks."',
    options: [
      { id: 'a', text: 'resilient' },
      { id: 'b', text: 'counterfeit' },
      { id: 'c', text: 'hesitant' },
      { id: 'd', text: 'drought' },
    ],
    correctOptionId: 'a',
    explanation: '"Resilient" berarti tangguh dan mampu beradaptasi cepat dalam situasi sulit.',
  },
  {
    id: 'pt-09',
    skill: 'Grammar (C1)',
    cefrTarget: 'C1',
    prompt: 'Not only ___ the grammar rules, but the platform also visualizes all 16 timelines.',
    options: [
      { id: 'a', text: 'it explains' },
      { id: 'b', text: 'does it explain' },
      { id: 'c', text: 'explains it' },
      { id: 'd', text: 'it does explain' },
    ],
    correctOptionId: 'b',
    explanation: '"Not only" di awal kalimat memicu inversi auxiliary "does" sebelum subjek "it".',
  },
  {
    id: 'pt-10',
    skill: 'Sentence Comprehension (C1–C2)',
    cefrTarget: 'C2',
    prompt: '"Had the project continued, the two universities would have been collaborating for five years by last June." Apa makna tersiratnya?',
    options: [
      { id: 'a', text: 'Proyek tersebut masih berjalan hingga sekarang.' },
      { id: 'b', text: 'Proyek tersebut sudah berhenti sebelum genap lima tahun.' },
      { id: 'c', text: 'Kedua universitas baru akan mulai bekerja sama Juni depan.' },
      { id: 'd', text: 'Kolaborasi tersebut berlangsung tepat lima tahun tanpa hambatan.' },
    ],
    correctOptionId: 'b',
    explanation: 'Inversi Type 3 + Past Future Perfect Continuous ("Had the project continued... would have been collaborating") menyatakan durasi masa lalu yang tidak terwujud karena proyeknya terhenti.',
  },
];

export function evaluatePlacementResult(score, total) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  if (pct <= 30) {
    return {
      cefr: 'A1',
      tierName: 'Beginner (A1 — Foundation)',
      summary:
        'Anda berada di tahap awal pembelajaran. Disarankan memulai dari modul Basic English (Alphabet, To Be, Pronouns, Basic Sentence Structure) sebelum masuk ke Simple Present & Simple Past.',
      recommendedRoute: '/learning-path',
    };
  }
  if (pct <= 50) {
    return {
      cefr: 'A2',
      tierName: 'Elementary (A2 — Core Fluency)',
      summary:
        'Anda sudah memahami struktur kalimat dasar. Fokus berikutnya adalah memperkuat Prepositions, Countable/Uncountable Nouns, serta Present & Past Continuous.',
      recommendedRoute: '/grammar',
    };
  }
  if (pct <= 70) {
    return {
      cefr: 'B1',
      tierName: 'Intermediate (B1 — Independent User)',
      summary:
        'Fondasi Anda sudah baik! Lanjutkan dengan mendalami Present Perfect, Modal Verbs, Passive Voice, dan percakapan situasional kantor/perjalanan.',
      recommendedRoute: '/tenses',
    };
  }
  if (pct <= 85) {
    return {
      cefr: 'B2',
      tierName: 'Upper-Intermediate (B2 — Structural Precision)',
      summary:
        'Pemahaman Anda sangat solid. Tahap selanjutnya adalah menguasai Conditionals (Types 0–3), Reported Speech, Phrasal Verbs, dan kosakata Business/Academic.',
      recommendedRoute: '/tenses',
    };
  }
  if (pct <= 95) {
    return {
      cefr: 'C1',
      tierName: 'Advanced (C1 — Effective Operational Proficiency)',
      summary:
        'Kemampuan Anda sudah berada di tingkat mahir. Perhalus gaya bahasa dengan Participle Clauses, Stylistic Inversion, serta Past Future Perfect.',
      recommendedRoute: '/grammar',
    };
  }
  return {
    cefr: 'C2',
    tierName: 'Mastery (C2 — Near-Native Precision)',
    summary:
      'Luar biasa! Anda menguasai struktur sintaksis kompleks, nuansa idiomatik, dan inversi tingkat lanjut. Gunakan Bank Kosakata C1–C2 dan skenario bisnis untuk menjaga ketajaman.',
    recommendedRoute: '/vocabulary',
  };
}
