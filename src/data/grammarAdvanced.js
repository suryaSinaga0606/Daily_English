/**
 * GRAMMAR CURRICULUM — INTERMEDIATE & ADVANCED MODULES (Categories 5–7)
 * 5. Adjectives and Adverbs (5)
 * 6. Prepositions (3)
 * 7. Advanced Grammar (10)
 */

export const GRAMMAR_ADVANCED_TOPICS = [
  // =========================================================================
  // 5. ADJECTIVES AND ADVERBS
  // =========================================================================
  {
    id: 'gram-adj-order',
    slug: 'adjective-order',
    title: 'Adjective Order (Urutan Kata Sifat OSASCOMP)',
    category: 'Adjectives and Adverbs',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 12,
    objectives: [
      'Menyusun beberapa kata sifat sebelum kata benda secara alami menggunakan urutan OSASCOMP.',
    ],
    explanation:
      'Ketika lebih dari satu kata sifat mendeskripsikan satu kata benda, bahasa Inggris mengikuti urutan alami: Opinion (opini) → Size (ukuran) → Age (usia) → Shape (bentuk) → Color (warna) → Origin (asal) → Material (bahan) → Purpose (tujuan) sebelum Noun.',
    formula: 'Opinion → Size → Age → Shape → Color → Origin → Material → Purpose + Noun',
    examples: [
      {
        en: 'She bought a sleek, compact, silver Japanese laptop.',
        id: 'Dia membeli sebuah laptop Jepang berwarna perak yang ramping dan ringkas.',
        annotation: 'Opinion (sleek) → Size (compact) → Color (silver) → Origin (Japanese) + Noun (laptop).',
      },
    ],
    notes:
      'Dalam penulisan yang baik, jarang memakai lebih dari tiga kata sifat sekaligus di depan satu kata benda agar kalimat tetap elegan.',
    commonMistakes: [
      {
        wrong: 'We sat at a wooden round large table.',
        right: 'We sat at a large round wooden table.',
        explanation: 'Ukuran (large) → Bentuk (round) → Bahan (wooden) + Noun.',
      },
    ],
    quiz: [
      {
        id: 'gram-adj-ord-q1',
        type: 'multiple-choice',
        prompt: 'Urutan frasa kata benda yang paling alami adalah:',
        options: [
          { id: 'a', text: 'an Italian leather expensive bag' },
          { id: 'b', text: 'an expensive Italian leather bag' },
          { id: 'c', text: 'a leather expensive Italian bag' },
          { id: 'd', text: 'an Italian expensive leather bag' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan OSASCOMP: Opinion (expensive) → Origin (Italian) → Material (leather) + bag.',
      },
    ],
    relatedLessons: ['gram-adj-comparative', 'gram-pos-adjectives'],
  },
  {
    id: 'gram-adj-comparative',
    slug: 'comparative-adjectives',
    title: 'Comparative (Perbandingan Tingkat Lebih)',
    category: 'Adjectives and Adverbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membentuk perbandingan -er untuk kata sifat pendek dan more + adj untuk kata sifat panjang.',
      'Menggunakan bentuk tidak beraturan (better, worse, farther/further).',
    ],
    explanation:
      'Comparative membandingkan dua hal. Kata sifat 1 suku kata (fast → faster) atau 2 suku kata berakhiran -y (easy → easier) memakai akhiran "-er + than". Kata sifat dengan 2+ suku kata memakai "more + adjective + than". Jangan pernah menggabungkan "more" dan "-er" bersamaan.',
    formula: 'Short: Adj-er + than | Long: more + Adj + than | Equal: as + Adj + as',
    examples: [
      {
        en: 'Visual timelines are clearer and more intuitive than dense paragraphs.',
        id: 'Linimasa visual lebih jelas dan lebih intuitif daripada paragraf yang padat.',
        annotation: '"clearer" (1 suku kata) dan "more intuitive" (4 suku kata).',
      },
    ],
    notes:
      'Untuk memperkuat perbandingan, gunakan "much / far / significantly" sebelum comparative ("far more effective", bukan "very more effective").',
    commonMistakes: [
      {
        wrong: 'This edition is more better than the previous one.',
        right: 'This edition is much better than the previous one.',
        explanation: '"Better" sudah merupakan bentuk komparatif dari "good"; jangan ditambah "more".',
      },
    ],
    quiz: [
      {
        id: 'gram-adj-comp-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi perbandingan: "The afternoon session was ___ than the morning briefing."',
        options: [
          { id: 'a', text: 'more productive' },
          { id: 'b', text: 'productiver' },
          { id: 'c', text: 'most productive' },
          { id: 'd', text: 'more productiver' },
        ],
        correctOptionId: 'a',
        explanation: '"Productive" terdiri dari 3 suku kata, sehingga bentuk komparatifnya adalah "more productive".',
      },
    ],
    relatedLessons: ['gram-adj-superlative', 'gram-adj-order'],
  },
  {
    id: 'gram-adj-superlative',
    slug: 'superlative-adjectives',
    title: 'Superlative (Perbandingan Tingkat Paling)',
    category: 'Adjectives and Adverbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membentuk superlative dengan "the + Adj-est" dan "the most + Adj".',
      'Menggunakan preposisi "in" untuk tempat/kelompok dan "of" untuk periode/jumlah.',
    ],
    explanation:
      'Superlative membandingkan satu hal terhadap seluruh kelompoknya (tiga atau lebih). Gunakan artikel "the" di depan bentuk superlatif: "the fastest", "the easiest", "the most comprehensive", serta bentuk tak beraturan "the best" dan "the worst".',
    formula: 'the + Adj-est | the most + Adj (+ in [place/group] / of [all])',
    examples: [
      {
        en: 'This is the most comprehensive grammar guide in our curriculum.',
        id: 'Ini adalah panduan tata bahasa paling komprehensif dalam kurikulum kami.',
        annotation: 'Memakai "the most" dan preposisi "in" sebelum nama kelompok/tempat.',
      },
    ],
    notes:
      'Gunakan "in" setelah superlatif untuk organisasi/tempat ("the tallest building in Jakarta"), bukan "of Jakarta".',
    commonMistakes: [
      {
        wrong: 'She is best speaker of our class.',
        right: 'She is the best speaker in our class.',
        explanation: 'Superlatif wajib diawali "the" ("the best") dan tempat/kelompok memakai "in".',
      },
    ],
    quiz: [
      {
        id: 'gram-adj-sup-q1',
        type: 'multiple-choice',
        prompt: 'Pilih bentuk superlative yang tepat:',
        options: [
          { id: 'a', text: 'the most reliable method' },
          { id: 'b', text: 'most reliable method' },
          { id: 'c', text: 'the reliablest method' },
          { id: 'd', text: 'the more reliable method' },
        ],
        correctOptionId: 'a',
        explanation: 'Kata sifat panjang "reliable" memakai "the most reliable".',
      },
    ],
    relatedLessons: ['gram-adj-comparative', 'gram-nouns-articles'],
  },
  {
    id: 'gram-adv-frequency',
    slug: 'adverbs-of-frequency',
    title: 'Adverbs of Frequency (Always, Usually, Often, Sometimes, Rarely, Never)',
    category: 'Adjectives and Adverbs',
    level: 'Beginner (A1–A2)',
    cefr: 'A2',
    estimatedMinutes: 10,
    objectives: [
      'Menempatkan adverb of frequency secara tepat sebelum kata kerja utama dan setelah To Be.',
    ],
    explanation:
      'Adverbs of frequency menyatakan seberapa sering suatu kebiasaan terjadi (100% always → 80% usually → 60% often → 40% sometimes → 15% rarely → 0% never). Aturan posisinya: letakkan SEBELUM action verb ("She always arrives early"), tetapi SETELAH verb To Be ("She is always punctual").',
    formula: 'S + [Adverb] + Main Verb | S + To Be + [Adverb] | S + Aux + [Adverb] + Verb',
    examples: [
      {
        en: 'We usually review ten new words before breakfast.',
        id: 'Kami biasanya meninjau sepuluh kata baru sebelum sarapan.',
        annotation: '"usually" berdiri sebelum action verb "review".',
      },
      {
        en: 'He is never late for morning stand-up meetings.',
        id: 'Dia tidak pernah terlambat untuk rapat pagi.',
        annotation: '"never" berdiri setelah To Be "is".',
      },
    ],
    notes:
      'Karena "never", "rarely", dan "seldom" sudah bermakna negatif, jangan menggabungkannya dengan "not/don’t".',
    commonMistakes: [
      {
        wrong: 'I drink always coffee in the morning.',
        right: 'I always drink coffee in the morning.',
        explanation: 'Adverb of frequency berdiri sebelum kata kerja utama ("always drink"), bukan sesudahnya.',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-freq-q1',
        type: 'multiple-choice',
        prompt: 'Posisi kata "often" yang paling tepat adalah:',
        options: [
          { id: 'a', text: 'They are often busy on Mondays.' },
          { id: 'b', text: 'They often are busy on Mondays.' },
          { id: 'c', text: 'They are busy often on Mondays.' },
          { id: 'd', text: 'Often they are busy on Mondays never.' },
        ],
        correctOptionId: 'a',
        explanation: 'Setelah To Be ("are"), adverb of frequency diletakkan tepat di belakangnya ("are often").',
      },
    ],
    relatedLessons: ['gram-adv-manner', 'gram-pos-adverbs'],
  },
  {
    id: 'gram-adv-manner',
    slug: 'adverbs-of-manner',
    title: 'Adverbs of Manner (Kata Keterangan Cara)',
    category: 'Adjectives and Adverbs',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 10,
    objectives: [
      'Membentuk adverb of manner dari kata sifat (careful → carefully, fluent → fluently).',
      'Menempatkan adverb of manner setelah objek langsung atau setelah intransitive verb.',
    ],
    explanation:
      'Adverbs of manner menjawab pertanyaan "How?" (bagaimana suatu aksi dilakukan). Umumnya dibentuk dengan menambahkan "-ly" pada kata sifat. Letakkan di akhir frasa kerja atau setelah objek—jangan menyelipkannya di antara kata kerja dan objek.',
    formula: 'Intransitive: S + Verb + Adverb | Transitive: S + Verb + Object + Adverb',
    examples: [
      {
        en: 'She articulated her argument persuasively.',
        id: 'Dia menyampaikan argumennya secara meyakinkan.',
        annotation: 'Setelah objek "her argument", adverb "persuasively" menutup klausa.',
      },
    ],
    notes:
      'Kata sifat berakhiran "-ly" seperti "friendly" atau "lovely" TIDAK bisa langsung menjadi adverb; gunakan frasa "in a friendly way".',
    commonMistakes: [
      {
        wrong: 'He answered quickly the question.',
        right: 'He answered the question quickly.',
        explanation: 'Jangan memisahkan verb "answered" dan objeknya "the question" dengan adverb of manner.',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-man-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "The technician inspected the cable ___."',
        options: [
          { id: 'a', text: 'careful' },
          { id: 'b', text: 'carefully' },
          { id: 'c', text: 'carefulness' },
          { id: 'd', text: 'caring' },
        ],
        correctOptionId: 'b',
        explanation: 'Untuk menjelaskan cara kata kerja "inspected" dilakukan, gunakan adverb "carefully".',
      },
    ],
    relatedLessons: ['gram-adv-frequency', 'gram-sent-word-order'],
  },

  // =========================================================================
  // 6. PREPOSITIONS
  // =========================================================================
  {
    id: 'gram-prep-time',
    slug: 'prepositions-of-time',
    title: 'Prepositions of Time (At, On, In, Since, For, During, By, Until)',
    category: 'Prepositions',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 14,
    objectives: [
      'Membedakan at (jam/titik), on (hari/tanggal), dan in (bulan/tahun/periode).',
      'Membedakan "by" (batas waktu/deadline) dan "until" (berlangsung terus hingga titik tertentu).',
    ],
    explanation:
      'Selain segitiga waktu At–On–In, komunikasi kerja dan akademik sangat bergantung pada ketepatan "since" (titik awal waktu), "for" (durasi), "during" (di dalam periode tertentu, diikuti noun), "by" (paling lambat pada), dan "until" (terus berlanjut sampai).',
    formula: 'AT (08:00, night) | ON (Monday, May 5) | IN (May, 2026, the morning) | BY (deadline) vs UNTIL (duration)',
    examples: [
      {
        en: 'Please submit the essay by Friday. The portal will stay open until 5:00 PM.',
        id: 'Silakan kumpulkan esai paling lambat hari Jumat. Portal akan tetap terbuka hingga pukul 17.00.',
        annotation: '"by Friday" = deadline; "until 5:00 PM" = durasi terus berlangsung.',
      },
    ],
    notes:
      'Jangan memakai at/on/in sebelum kata "today", "tomorrow", "yesterday", "next week", atau "last month".',
    commonMistakes: [
      {
        wrong: 'I will call you on tomorrow morning.',
        right: 'I will call you tomorrow morning.',
        explanation: 'Deictic time words ("tomorrow", "next", "last") tidak didahului preposisi.',
      },
    ],
    quiz: [
      {
        id: 'gram-prep-time-q1',
        type: 'multiple-choice',
        prompt: '"We must finish this report ___ 4:00 PM, because the client meeting starts right after."',
        options: [
          { id: 'a', text: 'until' },
          { id: 'b', text: 'by' },
          { id: 'c', text: 'during' },
          { id: 'd', text: 'since' },
        ],
        correctOptionId: 'b',
        explanation: '"finish" adalah tindakan selesai sebelum batas waktu (deadline), sehingga memakai "by".',
      },
    ],
    relatedLessons: ['gram-prep-place', 'gram-prep-movement'],
  },
  {
    id: 'gram-prep-place',
    slug: 'prepositions-of-place',
    title: 'Prepositions of Place (At, On, In, Between, Among, Above, Below)',
    category: 'Prepositions',
    level: 'Beginner (A2)',
    cefr: 'A2',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan dimensi ruang: at (titik lokasi), on (permukaan/jalan), dan in (ruang tertutup/kota/negara).',
      'Membedakan "between" (dua pihak) dan "among" (tiga atau lebih).',
    ],
    explanation:
      'Dalam bahasa Inggris, "at" melihat lokasi sebagai titik koordinat ("at the entrance", "at the bus stop"), "on" melihat permukaan atau garis ("on the desk", "on Sudirman Street", "on the second floor"), dan "in" melihat ruang berbatas atau wilayah ("in the room", "in Bandung", "in Indonesia").',
    formula: 'AT (Point/Address) | ON (Surface/Floor/Street) | IN (Enclosed Area/City/Country)',
    examples: [
      {
        en: 'Meet me at the reception desk on the ground floor in the main building.',
        id: 'Temui saya di meja resepsionis di lantai dasar di dalam gedung utama.',
        annotation: 'Kombinasi titik (at) + lantai permukaan (on) + gedung tertutup (in).',
      },
    ],
    notes:
      'Untuk kendaraan umum besar (bus, train, plane), gunakan "on" ("on the train"); untuk mobil pribadi kecil, gunakan "in" ("in the car").',
    commonMistakes: [
      {
        wrong: 'My office is in the fourth floor.',
        right: 'My office is on the fourth floor.',
        explanation: 'Lantai bangunan diperlakukan sebagai permukaan, sehingga memakai "on".',
      },
    ],
    quiz: [
      {
        id: 'gram-prep-place-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "She sat ___ her two colleagues during the panel discussion."',
        options: [
          { id: 'a', text: 'among' },
          { id: 'b', text: 'between' },
          { id: 'c', text: 'inside' },
          { id: 'd', text: 'onto' },
        ],
        correctOptionId: 'b',
        explanation: 'Karena ada dua orang spesifik ("her two colleagues"), gunakan "between".',
      },
    ],
    relatedLessons: ['gram-prep-time', 'gram-prep-movement'],
  },
  {
    id: 'gram-prep-movement',
    slug: 'prepositions-of-movement',
    title: 'Prepositions of Movement (To, Into, Onto, Across, Through, Toward)',
    category: 'Prepositions',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 12,
    objectives: [
      'Membedakan preposisi posisi statis (in/on) dengan preposisi perpindahan arah (into/onto/to).',
      'Membedakan "across" (melintasi permukaan terbuka) dan "through" (menembus ruang tiga dimensi).',
    ],
    explanation:
      'Prepositions of movement menggambarkan arah perpindahan dari satu titik ke titik lain. Gunakan "into" saat bergerak masuk ke dalam ruangan/wadah, "across" saat menyeberangi jalan atau jembatan, dan "through" saat melewati terowongan, hutan, atau proses.',
    formula: 'Verb of Motion + [to / into / out of / across / through / toward] + Destination',
    examples: [
      {
        en: 'Walk across the courtyard and go through the glass doors into the lobby.',
        id: 'Berjalanlah melintasi halaman dan masuklah melewati pintu kaca ke dalam lobi.',
        annotation: 'across (halaman terbuka) → through (pintu/lorong) → into (masuk ke ruang lobi).',
      },
    ],
    notes:
      'Kata "home" setelah kata kerja gerak tidak memakai "to" ("go home", "arrive home", bukan "go to home").',
    commonMistakes: [
      {
        wrong: 'We are going to home after the seminar.',
        right: 'We are going home after the seminar.',
        explanation: '"Home" berfungsi sebagai adverb of direction sehingga tidak memakai "to".',
      },
    ],
    quiz: [
      {
        id: 'gram-prep-mov-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "The train passed ___ a long mountain tunnel before reaching the valley."',
        options: [
          { id: 'a', text: 'across' },
          { id: 'b', text: 'through' },
          { id: 'c', text: 'onto' },
          { id: 'd', text: 'between' },
        ],
        correctOptionId: 'b',
        explanation: 'Terowongan adalah ruang tiga dimensi yang ditembus dari satu ujung ke ujung lain, sehingga memakai "through".',
      },
    ],
    relatedLessons: ['gram-prep-place', 'gram-prep-time'],
  },

  // =========================================================================
  // 7. ADVANCED GRAMMAR
  // =========================================================================
  {
    id: 'gram-adv-passive',
    slug: 'passive-voice',
    title: 'Passive Voice (Kalimat Pasif di Berbagai Tenses)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B1–B2)',
    cefr: 'B1',
    estimatedMinutes: 16,
    objectives: [
      'Mengubah kalimat aktif menjadi pasif dengan menjaga tense aslinya tetap tepat.',
      'Memahami kapan passive voice lebih efektif secara komunikasi akademik dan profesional.',
    ],
    explanation:
      'Kalimat pasif memindahkan objek tindakan ke posisi subjek untuk menekankan hasil, proses, atau penerima tindakan—sangat umum dalam penulisan ilmiah, berita, dan laporan kerja. Kuncinya: konjugasikan "to be" sesuai tense kalimat aktifnya, lalu ubah kata kerja utama menjadi Past Participle (V3).',
    formula: 'Subject (Receiver) + BE [conjugated to tense] + V3 (+ by Agent)',
    examples: [
      {
        en: 'The curriculum guidelines are being reviewed by the academic board.',
        id: 'Pedoman kurikulum sedang ditinjau oleh dewan akademik.',
        annotation: 'Present Continuous Passive: are + being + V3.',
      },
      {
        en: 'All invoices have been processed electronically.',
        id: 'Semua faktur telah diproses secara elektronik.',
        annotation: 'Present Perfect Passive tanpa menyebutkan pelaku karena sudah jelas.',
      },
    ],
    notes:
      'Intransitive verbs (happen, occur, arrive, sleep, exist) tidak memiliki objek sehingga TIDAK dapat dipasifkan.',
    commonMistakes: [
      {
        wrong: 'A major breakthrough was occurred in 2024.',
        right: 'A major breakthrough occurred in 2024.',
        explanation: '"Occur" bersifat intransitif sehingga tidak boleh dibuat pasif ("was occurred").',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-pas-q1',
        type: 'multiple-choice',
        prompt: 'Bentuk pasif yang tepat dari "The engineers will deploy the update tonight." adalah:',
        options: [
          { id: 'a', text: 'The update will deploy by the engineers tonight.' },
          { id: 'b', text: 'The update will be deployed by the engineers tonight.' },
          { id: 'c', text: 'The update is going to deployed tonight.' },
          { id: 'd', text: 'The update will been deployed tonight.' },
        ],
        correctOptionId: 'b',
        explanation: 'Simple Future Passive berpola: will + be + V3 ("will be deployed").',
      },
    ],
    relatedLessons: ['gram-verbs-regular-irregular', 'gram-adv-participles'],
  },
  {
    id: 'gram-adv-conditionals',
    slug: 'conditional-sentences',
    title: 'Conditional Sentences (Zero, 1st, 2nd, 3rd & Mixed)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B2)',
    cefr: 'B2',
    estimatedMinutes: 18,
    objectives: [
      'Membedakan fakta umum (Type 0), kemungkinan nyata (Type 1), pengandaian kini (Type 2), dan penyesalan masa lalu (Type 3).',
      'Menghindari penggunaan "will" atau "would" di dalam if-clause standar.',
    ],
    explanation:
      'Conditional sentences memodelkan hubungan sebab-akibat dan situasi hipotesis. Perhatikan pergeseran tense (backshifting): Type 1 memakai Present Simple untuk kemungkinan nyata di masa depan; Type 2 memakai Past Simple untuk khayalan/ketidakmungkinan saat ini; Type 3 memakai Past Perfect (had + V3) untuk membayangkan masa lalu yang berbeda.',
    formula: 'T1: If + V1, will V1 | T2: If + V2/were, would V1 | T3: If + had V3, would have V3',
    examples: [
      {
        en: 'If I had more time today, I would review every dialogue.',
        id: 'Seandainya saya punya lebih banyak waktu hari ini, saya akan meninjau setiap dialog.',
        annotation: 'Type 2 Conditional (situasi kontrafaktual di masa kini).',
      },
      {
        en: 'If they had checked the schedule, they wouldn’t have missed the flight.',
        id: 'Seandainya mereka memeriksa jadwalnya, mereka tidak akan ketinggalan pesawat.',
        annotation: 'Type 3 Conditional (pengandaian masa lalu yang tidak terjadi).',
      },
    ],
    notes:
      'Mixed Conditional menggabungkan sebab masa lalu (If + had V3) dengan dampak masa kini (would + V1): "If I had studied harder in college, I would speak French fluently now."',
    commonMistakes: [
      {
        wrong: 'If it will rain tomorrow, we will cancel the picnic.',
        right: 'If it rains tomorrow, we will cancel the picnic.',
        explanation: 'Di dalam if-clause Type 1, gunakan Present Simple ("rains"), bukan "will rain".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-cond-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi Type 3 Conditional: "If she ___ the error earlier, we would have fixed it before launch."',
        options: [
          { id: 'a', text: 'notices' },
          { id: 'b', text: 'noticed' },
          { id: 'c', text: 'had noticed' },
          { id: 'd', text: 'would notice' },
        ],
        correctOptionId: 'c',
        explanation: 'Klausa hasil memakai "would have fixed", sehingga if-clause wajib memakai Past Perfect ("had noticed").',
      },
    ],
    relatedLessons: ['gram-adv-subjunctive', 'gram-adv-inversion'],
  },
  {
    id: 'gram-adv-relative',
    slug: 'relative-clauses',
    title: 'Relative Clauses (Defining & Non-Defining: Who, Which, That, Whose, Where)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B2)',
    cefr: 'B2',
    estimatedMinutes: 15,
    objectives: [
      'Menggabungkan dua klausa menggunakan relative pronouns secara ringkas dan akurat.',
      'Membedakan defining clause (tanpa koma) dan non-defining clause (dengan koma, tanpa "that").',
    ],
    explanation:
      'Relative clauses mendeskripsikan kata benda secara tepat tanpa membuat kalimat pendek-pendek yang kaku. Defining relative clause sangat penting untuk mengidentifikasi benda mana yang dimaksud (tanpa koma, boleh memakai "that"). Non-defining relative clause hanya memberi informasi tambahan (diapit koma dan TIDAK BOLEH memakai "that").',
    formula: 'Defining: Noun + [who/which/that] + Clause | Non-defining: Noun, + [who/which] + Clause, ...',
    examples: [
      {
        en: 'The method that we adopted improved retention significantly.',
        id: 'Metode yang kami adopsi meningkatkan retensi secara signifikan.',
        annotation: 'Defining clause mengidentifikasi metode spesifik tersebut.',
      },
      {
        en: 'Dr. Vance, who authored the syllabus, will lead the workshop.',
        id: 'Dr. Vance, yang menulis silabus tersebut, akan memimpin lokakarya.',
        annotation: 'Non-defining clause di antara koma: wajib pakai "who", dilarang pakai "that".',
      },
    ],
    notes:
      'Gunakan "whose" untuk kepemilikan, baik bagi orang maupun benda ("a system whose interface is intuitive").',
    commonMistakes: [
      {
        wrong: 'Jakarta, that is the capital city, has a dense transit network.',
        right: 'Jakarta, which is the capital city, has a dense transit network.',
        explanation: 'Setelah tanda koma pada non-defining clause, gunakan "which", bukan "that".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-rel-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "We interviewed a candidate ___ portfolio won an international award."',
        options: [
          { id: 'a', text: 'who' },
          { id: 'b', text: 'whom' },
          { id: 'c', text: 'whose' },
          { id: 'd', text: 'which' },
        ],
        correctOptionId: 'c',
        explanation: '"portfolio" adalah milik "candidate", sehingga membutuhkan relative pronoun kepemilikan "whose".',
      },
    ],
    relatedLessons: ['gram-adv-participles', 'gram-pos-conjunctions'],
  },
  {
    id: 'gram-adv-reported-speech',
    slug: 'reported-speech',
    title: 'Reported Speech (Kalimat Tidak Langsung & Backshifting)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B2)',
    cefr: 'B2',
    estimatedMinutes: 16,
    objectives: [
      'Mengubah ucapan langsung (direct speech) menjadi laporan tidak langsung (indirect speech).',
      'Melakukan penyesuaian tense (backshifting), pronoun, dan keterangan waktu.',
    ],
    explanation:
      'Ketika melaporkan ucapan seseorang di masa lalu ("She said that..."), bahasa Inggris umumnya menggeser tense satu langkah ke belakang (Present Simple → Past Simple; Present Continuous → Past Continuous; will → would; can → could). Kata penunjuk waktu juga bergeser: "today" → "that day", "tomorrow" → "the next day".',
    formula: 'S + said (that) / told [Object] (that) + [Backshifted Clause]',
    examples: [
      {
        en: 'Direct: "I will finish the draft tomorrow." → Reported: He said he would finish the draft the next day.',
        id: 'Dia mengatakan bahwa dia akan menyelesaikan draf itu keesokan harinya.',
        annotation: '"will" bergeser menjadi "would" (Simple Past Future).',
      },
    ],
    notes:
      'Bedakan "say" (tanpa objek orang langsung: "She said that...") dan "tell" (wajib ada objek orang: "She told me that...").',
    commonMistakes: [
      {
        wrong: 'He said me that the meeting was postponed.',
        right: 'He told me that the meeting was postponed.',
        explanation: '"Say" tidak diikuti langsung oleh objek orang tanpa "to"; gunakan "told me" atau "said to me".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-rep-q1',
        type: 'multiple-choice',
        prompt: 'Ubah ke Reported Speech: Maya said, "I am working on the vocabulary list."',
        options: [
          { id: 'a', text: 'Maya said she is working on the vocabulary list.' },
          { id: 'b', text: 'Maya said she was working on the vocabulary list.' },
          { id: 'c', text: 'Maya told she was working on the vocabulary list.' },
          { id: 'd', text: 'Maya said she worked on the vocabulary list.' },
        ],
        correctOptionId: 'b',
        explanation: 'Present Continuous ("am working") bergeser menjadi Past Continuous ("was working").',
      },
    ],
    relatedLessons: ['gram-adv-conditionals', 'gram-sent-interrogative'],
  },
  {
    id: 'gram-adv-gerund-infinitive',
    slug: 'gerund-and-infinitive',
    title: 'Gerund and Infinitive (V-ing vs. to + V1)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B2)',
    cefr: 'B2',
    estimatedMinutes: 16,
    objectives: [
      'Memilih antara Gerund (V-ing) dan To-Infinitive berdasarkan kata kerja pengantarnya.',
      'Memahami perubahan makna pada kata kerja seperti stop, remember, dan try.',
    ],
    explanation:
      'Gerund (V-ing berfungsi sebagai kata benda) dipakai setelah kata kerja seperti enjoy, avoid, suggest, consider, finish, serta setelah SEMUA preposisi. To-infinitive (to + V1) dipakai setelah decide, plan, hope, manage, promise, serta untuk menyatakan tujuan ("in order to").',
    formula: 'Gerund Verbs: enjoy/avoid/suggest + V-ing | Infinitive Verbs: decide/hope/plan + to V1',
    examples: [
      {
        en: 'She suggested practicing pronunciation for fifteen minutes daily.',
        id: 'Dia menyarankan berlatih pelafalan selama lima belas menit setiap hari.',
        annotation: '"suggest" diikuti V-ing ("practicing"), bukan "to practice".',
      },
      {
        en: 'Stop scrolling to focus on the lesson. vs. He stopped smoking last year.',
        id: 'Berhenti menggulir layar untuk fokus pada pelajaran. vs. Dia berhenti merokok tahun lalu.',
        annotation: '"stop + to V1" = berhenti sejenak demi melakukan hal lain; "stop + V-ing" = menghentikan kebiasaan.',
      },
    ],
    notes:
      'Gerund juga dapat menjadi subjek kalimat yang sangat alami ("Reading academic journals improves your syntax").',
    commonMistakes: [
      {
        wrong: 'I avoid to make hasty decisions.',
        right: 'I avoid making hasty decisions.',
        explanation: 'Kata kerja "avoid" wajib diikuti Gerund ("making"), bukan infinitive.',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-gi-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "We decided ___ the conference until next month."',
        options: [
          { id: 'a', text: 'postponing' },
          { id: 'b', text: 'to postpone' },
          { id: 'c', text: 'postpone' },
          { id: 'd', text: 'postponed' },
        ],
        correctOptionId: 'b',
        explanation: 'Kata kerja "decide" selalu diikuti To-Infinitive ("to postpone").',
      },
    ],
    relatedLessons: ['gram-pos-prepositions', 'gram-adv-participles'],
  },
  {
    id: 'gram-adv-participles',
    slug: 'participles-and-participle-clauses',
    title: 'Participles (Present V-ing & Past V3 Clauses)',
    category: 'Advanced Grammar',
    level: 'Advanced (C1)',
    cefr: 'C1',
    estimatedMinutes: 15,
    objectives: [
      'Meringkas klausa panjang menggunakan Present Participle (aktif) dan Past Participle (pasif).',
      'Menghindari kesalahan Dangling Participle (subjek tidak cocok).',
    ],
    explanation:
      'Participle clauses membuat tulisan akademik dan profesional lebih ringkas dan berkelas. Gunakan Present Participle (V-ing) jika subjek melakukan aksi (aktif), dan Past Participle (V3) jika subjek menerima aksi (pasif). Syarat mutlak: subjek pada klausa utama HARUS sama dengan pelaku/penerima pada participle clause.',
    formula: 'Active: [V-ing...], Subject + Verb | Passive: [V3...], Subject + Verb',
    examples: [
      {
        en: 'Designed for self-paced learners, the platform balances clarity and depth.',
        id: 'Dirancang untuk pembelajar mandiri, platform ini menyeimbangkan kejelasan dan kedalaman.',
        annotation: 'Past Participle "Designed..." (makna pasif) merujuk pada subjek "the platform".',
      },
      {
        en: 'Finishing his notes early, Adrian joined the discussion.',
        id: 'Setelah menyelesaikan catatannya lebih awal, Adrian bergabung dalam diskusi.',
        annotation: 'Present Participle "Finishing..." (makna aktif) merujuk pada "Adrian".',
      },
    ],
    notes:
      'Untuk menekankan satu aksi selesai lebih dulu sebelum aksi berikutnya, gunakan Perfect Participle: "Having reviewed the data, we updated the model."',
    commonMistakes: [
      {
        wrong: 'Walking into the library, the quiet atmosphere impressed me.',
        right: 'Walking into the library, I was impressed by the quiet atmosphere.',
        explanation: 'Dangling participle: bukan "atmosphere" yang berjalan masuk perpustakaan, melainkan "I".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-part-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi: "___ in plain English, the manual is easy for beginners to follow."',
        options: [
          { id: 'a', text: 'Writing' },
          { id: 'b', text: 'Written' },
          { id: 'c', text: 'Wrote' },
          { id: 'd', text: 'To write' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek "the manual" ditulis (pasif), sehingga membutuhkan Past Participle "Written".',
      },
    ],
    relatedLessons: ['gram-adv-relative', 'gram-adv-passive'],
  },
  {
    id: 'gram-adv-phrasal-verbs',
    slug: 'phrasal-verbs',
    title: 'Phrasal Verbs (Separable vs. Inseparable)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B1–B2)',
    cefr: 'B2',
    estimatedMinutes: 15,
    objectives: [
      'Memahami bagaimana kombinasi verb + particle membentuk makna idiomatik baru.',
      'Membedakan phrasal verbs yang dapat dipisah (turn off) vs tidak dapat dipisah (look after).',
    ],
    explanation:
      'Phrasal verbs adalah kombinasi kata kerja + partikel (preposisi/adverb) yang menghasilkan makna baru yang sering berbeda dari kata dasarnya ("give up" = menyerah, "put off" = menunda, "look into" = menyelidiki). Pada separable phrasal verbs, jika objeknya berupa kata ganti (it, them), kata ganti WAJIB diletakkan di tengah ("turn it off", bukan "turn off it").',
    formula: 'Separable: turn [the light / it] off | Inseparable: look after [someone]',
    examples: [
      {
        en: 'We had to put the meeting off (put it off) until Thursday.',
        id: 'Kami harus menunda rapat tersebut sampai hari Kamis.',
        annotation: '"put off" bersifat separable; objek "it" wajib di tengah.',
      },
      {
        en: 'Our team is looking into the audio fallback issue.',
        id: 'Tim kami sedang menyelidiki masalah cadangan audio tersebut.',
        annotation: '"look into" bersifat inseparable (tidak dapat dipisah).',
      },
    ],
    notes:
      'Dalam tulisan akademik yang sangat formal, padanan kata tunggal Latinate sering lebih disukai (misalnya "investigate" alih-alih "look into", "postpone" alih-alih "put off"), namun dalam komunikasi lisan dan bisnis sehari-hari, phrasal verbs terdengar jauh lebih natural.',
    commonMistakes: [
      {
        wrong: 'The form is ready; please fill in it.',
        right: 'The form is ready; please fill it in.',
        explanation: 'Objek kata ganti ("it") pada separable phrasal verb wajib berada di antara verb dan partikel.',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-pv-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang tepat secara tata bahasa:',
        options: [
          { id: 'a', text: 'Here is my coat; you can hang up it.' },
          { id: 'b', text: 'Here is my coat; you can hang it up.' },
          { id: 'c', text: 'I came across it them yesterday.' },
          { id: 'd', text: 'Please turn down it.' },
        ],
        correctOptionId: 'b',
        explanation: '"Hang up" bersifat separable dan objek kata ganti "it" wajib di tengah ("hang it up").',
      },
    ],
    relatedLessons: ['gram-pos-prepositions', 'gram-adv-gerund-infinitive'],
  },
  {
    id: 'gram-adv-question-tags',
    slug: 'question-tags',
    title: 'Question Tags (Kalimat Penegas & Konfirmasi)',
    category: 'Advanced Grammar',
    level: 'Intermediate (B1)',
    cefr: 'B1',
    estimatedMinutes: 12,
    objectives: [
      'Membentuk question tags untuk memastikan informasi atau mengundang persetujuan.',
      'Menguasai pengecualian khusus seperti "I am → aren’t I?" dan "Let’s → shall we?".',
    ],
    explanation:
      'Question tags adalah pertanyaan pendek di akhir kalimat pernyataan untuk mengonfirmasi pemahaman. Aturan dasar: pernyataan POSITIF memakai tag NEGATIF ("You’re ready, aren’t you?"), sedangkan pernyataan NEGATIF memakai tag POSITIF ("You didn’t forget, did you?").',
    formula: 'Positive Clause, + Negative Aux + Pronoun? | Negative Clause, + Positive Aux + Pronoun?',
    examples: [
      {
        en: 'She speaks fluent English, doesn’t she?',
        id: 'Dia berbicara bahasa Inggris dengan lancar, bukan?',
        annotation: 'Klausa positif Simple Present ("speaks") memakai tag negatif "doesn’t she?".',
      },
      {
        en: 'Let’s review the timeline together, shall we?',
        id: 'Mari kita tinjau linimasanya bersama, ya?',
        annotation: 'Ajakan dengan "Let’s" selalu memakai tag "shall we?".',
      },
    ],
    notes:
      'Pengecualian penting: "I am late, aren’t I?" (bukan "amn’t I"). Kalimat negatif implisit ("never", "seldom", "hardly") memakai tag positif ("He never complains, does he?").',
    commonMistakes: [
      {
        wrong: 'You have finished the module, haven’t you finished?',
        right: 'You have finished the module, haven’t you?',
        explanation: 'Question tag hanya mengulang auxiliary + pronoun subjek, tanpa mengulang kata kerja utama.',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-qt-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi question tag: "Nobody called while I was out, ___?"',
        options: [
          { id: 'a', text: 'didn’t they' },
          { id: 'b', text: 'did they' },
          { id: 'c', text: 'did he' },
          { id: 'd', text: 'wasn’t it' },
        ],
        correctOptionId: 'b',
        explanation: '"Nobody" bermakna negatif (sehingga tag harus positif) dan kata gantinya dalam tag selalu "they" ("did they").',
      },
    ],
    relatedLessons: ['gram-sent-interrogative', 'gram-verbs-do-does'],
  },
  {
    id: 'gram-adv-inversion',
    slug: 'stylistic-inversion',
    title: 'Inversion (Pembalikan Subjek–Auxiliary untuk Penekanan)',
    category: 'Advanced Grammar',
    level: 'Advanced (C1–C2)',
    cefr: 'C1',
    estimatedMinutes: 15,
    objectives: [
      'Menggunakan negative adverbials di awal kalimat (Never, Rarely, Not only, Little, Seldom) dengan inversi.',
      'Menggunakan conditional inversion tanpa "if" (Were..., Had..., Should...).',
    ],
    explanation:
      'Dalam tulisan retoris dan akademik tingkat lanjut (C1–C2), meletakkan keterangan negatif atau pembatas di awal kalimat memicu pembalikan posisi Auxiliary sebelum Subjek—mirip urutan kalimat tanya, meski kalimatnya adalah pernyataan. Inversi juga dapat menggantikan kata "if" dalam kalimat pengandaian formal.',
    formula: 'Negative Adverbial + Auxiliary + Subject + Main Verb | Had + S + V3, S + would have V3',
    examples: [
      {
        en: 'Not only does Daily English explain grammar rules, but it also visualizes timelines.',
        id: 'Daily English tidak hanya menjelaskan aturan tata bahasa, tetapi juga memvisualisasikan linimasa.',
        annotation: '"Not only" di awal memicu inversi "does Daily English explain".',
      },
      {
        en: 'Had we known about the delay earlier, we would have adjusted the itinerary.',
        id: 'Seandainya kami mengetahui penundaan itu lebih awal, kami pasti sudah menyesuaikan rencana perjalanan.',
        annotation: 'Conditional inversion menggantikan "If we had known...".',
      },
    ],
    notes:
      'Jangan lakukan inversi jika kata negatifnya merupakan bagian dari subjek itu sendiri ("Never have I seen..." memakai inversi, tetapi "No one has seen..." tidak).',
    commonMistakes: [
      {
        wrong: 'Rarely we see such meticulous documentation.',
        right: 'Rarely do we see such meticulous documentation.',
        explanation: 'Karena "Rarely" berada di awal kalimat, wajib menyisipkan auxiliary "do" sebelum subjek "we".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-inv-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat inversi berikut: "Never ___ such a well-structured presentation."',
        options: [
          { id: 'a', text: 'I have attended' },
          { id: 'b', text: 'have I attended' },
          { id: 'c', text: 'did I attended' },
          { id: 'd', text: 'I attended' },
        ],
        correctOptionId: 'b',
        explanation: '"Never" di awal kalimat memicu inversi auxiliary "have" sebelum subjek "I".',
      },
    ],
    relatedLessons: ['gram-adv-subjunctive', 'gram-adv-conditionals'],
  },
  {
    id: 'gram-adv-subjunctive',
    slug: 'subjunctive-structures',
    title: 'Subjunctive Structures (Mandative & Hypothetical Subjunctive)',
    category: 'Advanced Grammar',
    level: 'Advanced (C1–C2)',
    cefr: 'C2',
    estimatedMinutes: 14,
    objectives: [
      'Menggunakan bentuk dasar kata kerja (bare infinitive) setelah kata kerja/sifat rekomendatif (suggest, recommend, insist, essential).',
      'Memahami penggunaan "were" untuk situasi hipotesis formal.',
    ],
    explanation:
      'Mandative Subjunctive digunakan dalam komunikasi formal, hukum, bisnis, dan akademik untuk menyatakan tuntutan, saran, atau urgensi. Setelah ungkapan seperti "recommend that", "insist that", atau "it is essential that", kata kerja pada klausa "that" selalu berbentuk dasar (V1 tanpa "-s", atau "be", atau "not + V1" untuk negatif) terlepas dari subjek maupun waktunya.',
    formula: '[suggest / insist / recommend / essential] + that + Subject + (not) + Base Verb (V1 / be)',
    examples: [
      {
        en: 'The committee recommended that every applicant submit a writing sample.',
        id: 'Komite merekomendasikan agar setiap pelamar menyerahkan contoh tulisan.',
        annotation: 'Pakai "submit" (tanpa -s), bukan "submits" atau "submitted".',
      },
      {
        en: 'It is imperative that the documentation be kept concise.',
        id: 'Sangatlah penting agar dokumentasi tersebut tetap ringkas.',
        annotation: 'Subjunctive pasif memakai "be + V3" ("be kept"), bukan "is kept".',
      },
    ],
    notes:
      'Di British English sehari-hari, pola "should + V1" sering dipakai sebagai alternatif ("recommended that every applicant should submit"), sedangkan American English dan tulisan akademik global sangat menyukai subjunctive langsung.',
    commonMistakes: [
      {
        wrong: 'The advisor insisted that he attends the morning workshop.',
        right: 'The advisor insisted that he attend the morning workshop.',
        explanation: 'Dalam struktur subjunctive setelah "insisted that", kata kerja tetap bentuk dasar "attend" tanpa "-s".',
      },
    ],
    quiz: [
      {
        id: 'gram-adv-subj-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat subjunctive yang benar secara formal:',
        options: [
          { id: 'a', text: 'It is vital that she is present at the briefing.' },
          { id: 'b', text: 'It is vital that she be present at the briefing.' },
          { id: 'c', text: 'It is vital that she was present at the briefing.' },
          { id: 'd', text: 'It is vital that she to be present at the briefing.' },
        ],
        correctOptionId: 'b',
        explanation: 'Setelah "It is vital that...", mandative subjunctive memakai bentuk dasar "be".',
      },
    ],
    relatedLessons: ['gram-adv-inversion', 'gram-adv-conditionals'],
  },
];
