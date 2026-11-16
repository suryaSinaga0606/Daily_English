/**
 * COMPLETE 16 TENSES — PART 2: FUTURE (9–12) & PAST FUTURE (13–16)
 * Includes explicit pedagogical explanations of Past Future as Future-in-the-Past
 * (reported future & counterfactual/hypothetical situations).
 */

export const TENSES_FUTURE_PAST_FUTURE = [
  // =========================================================================
  // 9. SIMPLE FUTURE
  // =========================================================================
  {
    id: 'future-simple',
    code: 'T-09',
    name: 'Simple Future',
    group: 'Future',
    aspect: 'Simple',
    cefr: 'A2',
    level: 'Beginner (A2)',
    timelineType: 'future-point',
    timelineNote: 'Menunjuk pada titik waktu di masa depan (setelah NOW) untuk keputusan spontan, prediksi, atau rencana.',
    objectives: [
      'Menyatakan keputusan spontan, janji, tawaran, dan prediksi masa depan dengan "will + V1".',
      'Memahami perbedaan nuansa antara "will" (spontan/prediksi opini) dan "be going to" (rencana sudah diputuskan/bukti visual).',
    ],
    summary: 'Menyatakan tindakan masa depan, keputusan spontan saat berbicara, janji, dan prediksi.',
    explanation:
      'Simple Future paling umum dibentuk dengan "will + V1" untuk semua subjek. Gunakan "will" ketika Anda baru memutuskan sesuatu tepat saat berbicara, membuat janji, atau memberi prediksi. Jika rencana tersebut sudah diputuskan jauh sebelumnya atau sudah ada tanda bukti kuat sekarang (awan gelap), bahasa Inggris sehari-hari lebih sering memakai "be going to + V1".',
    functions: [
      'Keputusan spontan saat berbicara: "Oh, it’s raining—I’ll grab an umbrella."',
      'Janji & kesediaan membantu: "I will send you the notes right after lunch."',
      'Prediksi masa depan: "Artificial intelligence will reshape many workflows."',
      'Rencana yang sudah matang ("be going to"): "We are going to launch Stage 2 next month."',
    ],
    formulas: {
      affirmative: 'S + will + V1 + O  (atau: S + am/is/are + going to + V1)',
      negative: 'S + will + not (won’t) + V1 + O',
      interrogative: 'Will + S + V1 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + will + V1 ("She will present the findings tomorrow.")',
      nominal: 'S + will + be + Noun/Adj/Prep ("The office will be open at 8 AM.")',
    },
    timeMarkers: ['tomorrow', 'next week', 'soon', 'in 2027', 'later tonight'],
    examples: {
      affirmative: 'We will publish the interactive vocabulary drills next week.',
      affirmativeId: 'Kami akan menerbitkan latihan kosakata interaktif minggu depan.',
      negative: 'The responsive layout will not cause horizontal overflow on mobile.',
      negativeId: 'Tata letak responsif tersebut tidak akan menyebabkan luapan horizontal di ponsel.',
      interrogative: 'Will the webinar include a live Q&A session?',
      interrogativeId: 'Apakah webinar tersebut akan menyertakan sesi tanya jawab langsung?',
      nominalExample: 'Dr. Vance will be in Edinburgh next Friday.',
      nominalExampleId: 'Dr. Vance akan berada di Edinburgh hari Jumat depan.',
    },
    commonMistakes: [
      {
        wrong: 'I will to call you tomorrow morning.',
        right: 'I will call you tomorrow morning.',
        explanation: 'Modal "will" diikuti langsung oleh V1 tanpa "to".',
      },
    ],
    comparisons: [
      {
        versus: 'Will vs. Be Going To',
        difference:
          '"I’ll answer the phone" (keputusan spontan detik ini) vs. "I’m going to study linguistics next year" (niat yang sudah direncanakan sebelumnya).',
      },
    ],
    quiz: [
      {
        id: 't09-q1',
        type: 'multiple-choice',
        prompt: '"Someone is at the front door." — "Don’t get up, I ___ it."',
        options: [
          { id: 'a', text: 'am going to get' },
          { id: 'b', text: 'will get' },
          { id: 'c', text: 'am getting' },
          { id: 'd', text: 'got' },
        ],
        correctOptionId: 'b',
        explanation: 'Tawaran atau keputusan spontan saat berbicara wajib memakai "will" ("I’ll get it").',
      },
      {
        id: 't09-q2',
        type: 'multiple-choice',
        prompt: 'The conference room ___ available until 2:00 PM tomorrow.',
        options: [
          { id: 'a', text: 'won’t' },
          { id: 'b', text: 'won’t be' },
          { id: 'c', text: 'will not is' },
          { id: 'd', text: 'isn’t will be' },
        ],
        correctOptionId: 'b',
        explanation: 'Kalimat nominal Simple Future negatif memakai "won’t + be + adjective".',
      },
      {
        id: 't09-q3',
        type: 'multiple-choice',
        prompt: 'Look at those dark clouds! It ___ soon.',
        options: [
          { id: 'a', text: 'is going to rain' },
          { id: 'b', text: 'rains' },
          { id: 'c', text: 'rained' },
          { id: 'd', text: 'is rain' },
        ],
        correctOptionId: 'a',
        explanation: 'Prediksi berdasarkan bukti fisik yang terlihat sekarang ("dark clouds") paling alami memakai "is going to rain".',
      },
      {
        id: 't09-q4',
        type: 'multiple-choice',
        prompt: '___ you ___ me review my cover letter this evening?',
        options: [
          { id: 'a', text: 'Will / help' },
          { id: 'b', text: 'Will / to help' },
          { id: 'c', text: 'Are / will help' },
          { id: 'd', text: 'Do / will help' },
        ],
        correctOptionId: 'a',
        explanation: 'Permintaan atau pertanyaan Simple Future berpola "Will + S + V1?".',
      },
      {
        id: 't09-q5',
        type: 'multiple-choice',
        prompt: 'I promise I ___ your confidential notes with anyone else.',
        options: [
          { id: 'a', text: 'won’t share' },
          { id: 'b', text: 'don’t share' },
          { id: 'c', text: 'didn’t share' },
          { id: 'd', text: 'not sharing' },
        ],
        correctOptionId: 'a',
        explanation: 'Janji untuk masa depan memakai "will not (won’t) + V1".',
      },
    ],
  },

  // =========================================================================
  // 10. FUTURE CONTINUOUS
  // =========================================================================
  {
    id: 'future-continuous',
    code: 'T-10',
    name: 'Future Continuous',
    group: 'Future',
    aspect: 'Continuous',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    timelineType: 'ongoing-future',
    timelineNote: 'Aksi yang diproyeksikan sedang aktif berlangsung pada titik waktu tertentu di masa depan.',
    objectives: [
      'Menggambarkan aktivitas yang akan sedang berlangsung pada waktu spesifik di masa depan.',
      'Menanyakan rencana orang lain secara sopan tanpa terkesan memaksa.',
    ],
    summary: 'Memproyeksikan suatu aktivitas yang akan sedang berjalan pada momen tertentu di masa depan.',
    explanation:
      'Future Continuous (will + be + V-ing) membawa pendengar membayangkan situasi yang sedang berlangsung di masa depan ("This time tomorrow, we will be flying over Tokyo"). Tense ini juga sering dipakai untuk bertanya dengan sangat sopan tentang jadwal seseorang ("Will you be using the projector later?").',
    functions: [
      'Aksi yang sedang berjalan pada jam spesifik nanti: "At 9 AM tomorrow, I’ll be presenting."',
      'Pertanyaan sopan mengenai rencana: "Will you be passing by the post office?"',
    ],
    formulas: {
      affirmative: 'S + will + be + V-ing + O',
      negative: 'S + will + not + be + V-ing + O',
      interrogative: 'Will + S + be + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + will + be + V-ing ("They will be conducting interviews all morning.")',
      nominal: 'Tidak ada bentuk nominal terpisah; gunakan Simple Future Nominal ("will be busy").',
    },
    timeMarkers: ['this time tomorrow', 'at 3 PM next Friday', 'all next week', 'in two hours'],
    examples: {
      affirmative: 'This time tomorrow, we will be presenting our findings in Kyoto.',
      affirmativeId: 'Pada jam seperti ini besok, kami akan sedang mempresentasikan temuan kami di Kyoto.',
      negative: 'I will not be using the conference room after 4:00 PM.',
      negativeId: 'Saya tidak akan sedang memakai ruang konferensi setelah pukul 16.00.',
      interrogative: 'Will you be attending the editorial workshop on Thursday?',
      interrogativeId: 'Apakah Anda akan menghadiri lokakarya editorial pada hari Kamis?',
    },
    commonMistakes: [
      {
        wrong: 'At 10 AM tomorrow, I will working on the report.',
        right: 'At 10 AM tomorrow, I will be working on the report.',
        explanation: 'Jangan melupakan auxiliary "be" di antara "will" dan "V-ing".',
      },
    ],
    comparisons: [
      {
        versus: 'Future Continuous vs. Simple Future',
        difference:
          '"I’ll call you at 8 PM" (aksi dimulai tepat pukul 8) vs. "Don’t call at 8 PM—I’ll be having dinner" (makan malam sudah berlangsung sebelum pukul 8 dan masih berjalan saat pukul 8).',
      },
    ],
    quiz: [
      {
        id: 't10-q1',
        type: 'multiple-choice',
        prompt: 'Please don’t call between 2:00 and 3:00 PM tomorrow; I ___ a live client demo.',
        options: [
          { id: 'a', text: 'will host' },
          { id: 'b', text: 'will be hosting' },
          { id: 'c', text: 'hosted' },
          { id: 'd', text: 'have hosted' },
        ],
        correctOptionId: 'b',
        explanation: 'Aktivitas yang sedang berlangsung pada rentang waktu masa depan memakai Future Continuous ("will be hosting").',
      },
      {
        id: 't10-q2',
        type: 'multiple-choice',
        prompt: 'This time next month, Maya ___ her fellowship in Amsterdam.',
        options: [
          { id: 'a', text: 'will be starting' },
          { id: 'b', text: 'will starting' },
          { id: 'c', text: 'is start' },
          { id: 'd', text: 'has started' },
        ],
        correctOptionId: 'a',
        explanation: 'Penanda "This time next month" berpasangan dengan "will be + V-ing".',
      },
      {
        id: 't10-q3',
        type: 'multiple-choice',
        prompt: '___ you ___ the studio laptop later this afternoon?',
        options: [
          { id: 'a', text: 'Will / be using' },
          { id: 'b', text: 'Are / will use' },
          { id: 'c', text: 'Will / using' },
          { id: 'd', text: 'Do / be using' },
        ],
        correctOptionId: 'a',
        explanation: 'Pertanyaan sopan Future Continuous berpola "Will + S + be + V-ing?".',
      },
      {
        id: 't10-q4',
        type: 'multiple-choice',
        prompt: 'The maintenance crew ___ the servers overnight, so the portal will stay offline.',
        options: [
          { id: 'a', text: 'will be upgrading' },
          { id: 'b', text: 'will upgrading' },
          { id: 'c', text: 'upgraded' },
          { id: 'd', text: 'were upgrade' },
        ],
        correctOptionId: 'a',
        explanation: 'Proses yang berlangsung sepanjang malam nanti memakai "will be upgrading".',
      },
      {
        id: 't10-q5',
        type: 'multiple-choice',
        prompt: 'I ___ at the office on Friday afternoon because I have a remote workshop.',
        options: [
          { id: 'a', text: 'won’t be working' },
          { id: 'b', text: 'won’t working' },
          { id: 'c', text: 'not will be working' },
          { id: 'd', text: 'don’t be working' },
        ],
        correctOptionId: 'a',
        explanation: 'Bentuk negatif Future Continuous: "won’t be + V-ing".',
      },
    ],
  },

  // =========================================================================
  // 11. FUTURE PERFECT
  // =========================================================================
  {
    id: 'future-perfect',
    code: 'T-11',
    name: 'Future Perfect',
    group: 'Future',
    aspect: 'Perfect',
    cefr: 'B2',
    level: 'Intermediate (B2)',
    timelineType: 'completed-before-future',
    timelineNote: 'Menoleh ke belakang dari sebuah tenggat masa depan — aksi tersebut akan SUDAH rampung sebelum tenggat itu tiba.',
    objectives: [
      'Menyatakan target yang akan sudah tuntas sebelum batas waktu tertentu di masa depan.',
      'Menggunakan penanda waktu "by + future deadline" dan "by the time + Present Simple".',
    ],
    summary: 'Menyatakan suatu tindakan yang akan sudah selesai sebelum titik waktu tertentu di masa depan.',
    explanation:
      'Future Perfect (will + have + V3) sangat berguna dalam perencanaan proyek dan penetapan target. Bayangkan diri Anda berdiri di sebuah tanggal masa depan (misalnya "by Friday" atau "by 2028"), lalu melihat ke belakang: tindakan itu sudah tuntas sebelum tanggal tersebut.',
    functions: [
      'Target penyelesaian sebelum tenggat: "By 5 PM, I will have reviewed all 20 scripts."',
      'Pencapaian sebelum peristiwa masa depan lain: "By the time you arrive, we will have set up the room."',
    ],
    formulas: {
      affirmative: 'S + will + have + V3 + O',
      negative: 'S + will + not + have + V3 + O',
      interrogative: 'Will + S + have + V3 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + will + have + V3 ("She will have completed the course by June.")',
      nominal: 'S + will + have + been + Noun/Adj ("By next May, he will have been director for a decade.")',
    },
    timeMarkers: ['by Friday', 'by the end of the year', 'by the time', 'before 2030'],
    examples: {
      affirmative: 'By December, you will have mastered over three hundred academic words.',
      affirmativeId: 'Menjelang Desember, Anda akan telah menguasai lebih dari tiga ratus kata akademik.',
      negative: 'They will not have completed the audit before Tuesday.',
      negativeId: 'Mereka belum akan menyelesaikan audit tersebut sebelum hari Selasa.',
      interrogative: 'Will she have graduated by the time the fellowship starts?',
      interrogativeId: 'Apakah dia akan sudah lulus pada saat program fellowship dimulai?',
    },
    commonMistakes: [
      {
        wrong: 'By the time she will arrive, we will have finished dinner.',
        right: 'By the time she arrives, we will have finished dinner.',
        explanation: 'Dalam klausa waktu ("by the time / before / when"), gunakan Present Simple ("arrives"), bukan "will arrive".',
      },
    ],
    comparisons: [
      {
        versus: 'Future Perfect vs. Simple Future',
        difference:
          '"I will finish the report at 5 PM" (selesai tepat pukul 5) vs. "I will have finished the report by 5 PM" (sudah tuntas sebelum atau paling lambat pukul 5).',
      },
    ],
    quiz: [
      {
        id: 't11-q1',
        type: 'multiple-choice',
        prompt: 'By the end of this quarter, our team ___ all sixteen tense modules.',
        options: [
          { id: 'a', text: 'will publish' },
          { id: 'b', text: 'will have published' },
          { id: 'c', text: 'publishes' },
          { id: 'd', text: 'has published' },
        ],
        correctOptionId: 'b',
        explanation: 'Penanda tenggat "By the end of this quarter" menandakan penyelesaian sebelum batas waktu → Future Perfect.',
      },
      {
        id: 't11-q2',
        type: 'multiple-choice',
        prompt: 'By the time the flight ___, the passengers will have filled out the customs forms.',
        options: [
          { id: 'a', text: 'will land' },
          { id: 'b', text: 'lands' },
          { id: 'c', text: 'landed' },
          { id: 'd', text: 'is landing' },
        ],
        correctOptionId: 'b',
        explanation: 'Setelah "By the time", klausa waktu memakai Present Simple ("lands").',
      },
      {
        id: 't11-q3',
        type: 'multiple-choice',
        prompt: '___ you ___ reading the entire novel before the book club meets?',
        options: [
          { id: 'a', text: 'Will / have finished' },
          { id: 'b', text: 'Will / finished' },
          { id: 'c', text: 'Have / finished' },
          { id: 'd', text: 'Will / be finishing' },
        ],
        correctOptionId: 'a',
        explanation: 'Menanyakan apakah sesuatu sudah rampung sebelum acara mendatang memakai "Will + S + have + V3?".',
      },
      {
        id: 't11-q4',
        type: 'multiple-choice',
        prompt: 'Unfortunately, the parcel ___ before Monday because of the weekend holiday.',
        options: [
          { id: 'a', text: 'won’t have arrived' },
          { id: 'b', text: 'won’t arrived' },
          { id: 'c', text: 'hasn’t arrived' },
          { id: 'd', text: 'didn’t have arrived' },
        ],
        correctOptionId: 'a',
        explanation: 'Bentuk negatif Future Perfect: "won’t have + V3".',
      },
      {
        id: 't11-q5',
        type: 'multiple-choice',
        prompt: 'By next August, Clara ___ a senior researcher for five years.',
        options: [
          { id: 'a', text: 'will be' },
          { id: 'b', text: 'will have been' },
          { id: 'c', text: 'has been' },
          { id: 'd', text: 'was' },
        ],
        correctOptionId: 'b',
        explanation: 'Durasi status hingga titik masa depan memakai Future Perfect Nominal ("will have been").',
      },
    ],
  },

  // =========================================================================
  // 12. FUTURE PERFECT CONTINUOUS
  // =========================================================================
  {
    id: 'future-perfect-continuous',
    code: 'T-12',
    name: 'Future Perfect Continuous',
    group: 'Future',
    aspect: 'Perfect Continuous',
    cefr: 'C1',
    level: 'Advanced (C1)',
    timelineType: 'duration-to-future',
    timelineNote: 'Mengukur total durasi aktivitas yang terus berlangsung hingga sebuah titik pencapaian di masa depan.',
    objectives: [
      'Menghitung akumulasi lama berlangsungnya suatu aktivitas hingga titik waktu masa depan.',
    ],
    summary: 'Menekankan total durasi suatu aktivitas berkelanjutan hingga momen tertentu di masa depan.',
    explanation:
      'Future Perfect Continuous (will + have + been + V-ing) memadukan unsur durasi ("for 10 years") dengan titik referensi masa depan ("by next May"). Tense ini dipakai untuk menyoroti betapa lamanya seseorang atau sesuatu telah berproses ketika titik masa depan itu tercapai.',
    functions: [
      'Menghitung akumulasi durasi hingga titik masa depan: "By June, I will have been living in Jakarta for eight years."',
    ],
    formulas: {
      affirmative: 'S + will + have + been + V-ing + O',
      negative: 'S + will + not + have + been + V-ing + O',
      interrogative: 'Will + S + have + been + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + will + have + been + V-ing ("By 6 PM, we will have been driving for five hours.")',
      nominal: 'Tidak memiliki bentuk nominal continuous; gunakan Future Perfect Nominal ("will have been married for 10 years").',
    },
    timeMarkers: ['for ten years by next May', 'for three hours by noon', 'by the time ...'],
    examples: {
      affirmative: 'By next month, Dr. Vance will have been teaching linguistics for twenty years.',
      affirmativeId: 'Menjelang bulan depan, Dr. Vance akan telah mengajar linguistik selama dua puluh tahun.',
      negative: 'We will not have been collaborating long enough to qualify for the grant.',
      negativeId: 'Kami belum akan berkolaborasi cukup lama untuk memenuhi syarat hibah tersebut.',
      interrogative: 'How long will you have been researching this topic by June?',
      interrogativeId: 'Sudah berapa lama kamu akan meneliti topik ini pada bulan Juni nanti?',
    },
    commonMistakes: [
      {
        wrong: 'By 2027, she will have been owning this bookstore for ten years.',
        right: 'By 2027, she will have owned this bookstore for ten years.',
        explanation: 'Stative verb seperti "own" tidak memakai bentuk continuous (-ing); gunakan Future Perfect Simple.',
      },
    ],
    comparisons: [
      {
        versus: 'Future Perfect Continuous vs. Future Perfect',
        difference:
          'Future Perfect fokus pada hasil selesai ("will have written 50 pages"); Future Perfect Continuous fokus pada lamanya proses ("will have been writing for 4 hours").',
      },
    ],
    quiz: [
      {
        id: 't12-q1',
        type: 'multiple-choice',
        prompt: 'By the time the train reaches Surabaya, we ___ for nine hours.',
        options: [
          { id: 'a', text: 'will travel' },
          { id: 'b', text: 'will have been traveling' },
          { id: 'c', text: 'have been traveling' },
          { id: 'd', text: 'are traveling' },
        ],
        correctOptionId: 'b',
        explanation: 'Menekankan durasi ("for nine hours") hingga titik masa depan ("By the time... reaches") memakai Future Perfect Continuous.',
      },
      {
        id: 't12-q2',
        type: 'multiple-choice',
        prompt: 'How long ___ your sister ___ at that hospital by the end of this year?',
        options: [
          { id: 'a', text: 'will / have been working' },
          { id: 'b', text: 'will / be working' },
          { id: 'c', text: 'has / been working' },
          { id: 'd', text: 'does / work' },
        ],
        correctOptionId: 'a',
        explanation: 'Pertanyaan "How long... by [future point]" memakai "will + S + have been + V-ing?".',
      },
      {
        id: 't12-q3',
        type: 'multiple-choice',
        prompt: 'By 5:00 PM, the candidates ___ the exam for three straight hours.',
        options: [
          { id: 'a', text: 'will have been taking' },
          { id: 'b', text: 'will be taking' },
          { id: 'c', text: 'had been taking' },
          { id: 'd', text: 'took' },
        ],
        correctOptionId: 'a',
        explanation: 'Terdapat titik masa depan ("By 5:00 PM") dan durasi ("for three straight hours").',
      },
      {
        id: 't12-q4',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang BENAR untuk stative verb "know":',
        options: [
          { id: 'a', text: 'By next April, I will have been knowing him for a decade.' },
          { id: 'b', text: 'By next April, I will have known him for a decade.' },
          { id: 'c', text: 'By next April, I will know him for a decade.' },
          { id: 'd', text: 'By next April, I have known him for a decade.' },
        ],
        correctOptionId: 'b',
        explanation: 'Karena "know" adalah stative verb, durasi hingga masa depan memakai Future Perfect Simple ("will have known").',
      },
      {
        id: 't12-q5',
        type: 'multiple-choice',
        prompt: 'By midnight, they ___ not ___ for long enough to finish the migration.',
        options: [
          { id: 'a', text: 'will / have been working' },
          { id: 'b', text: 'will / working' },
          { id: 'c', text: 'did / have been working' },
          { id: 'd', text: 'are / have been working' },
        ],
        correctOptionId: 'a',
        explanation: 'Pola negatif Future Perfect Continuous: "will not have been + V-ing".',
      },
    ],
  },

  // =========================================================================
  // 13. SIMPLE PAST FUTURE
  // =========================================================================
  {
    id: 'past-future-simple',
    code: 'T-13',
    name: 'Simple Past Future',
    group: 'Past Future',
    aspect: 'Simple',
    cefr: 'B2',
    level: 'Intermediate (B2)',
    timelineType: 'future-from-past',
    timelineNote: 'Memandang masa depan DARI sudut pandang masa lalu (Reported Future), atau menyatakan hasil pengandaian masa kini (Type 2 Conditional).',
    objectives: [
      'Memahami hubungan Past Future dengan sudut pandang masa lalu (Future-in-the-Past).',
      'Menggunakan "would + V1" dalam Reported Speech dan Type 2 Conditional.',
    ],
    summary: 'Menyatakan rencana masa depan dilihat dari perspektif masa lalu, atau hasil hipotesis Type 2 Conditional.',
    explanation:
      'Simple Past Future (would + V1) bukan sekadar "masa lalu dari will", melainkan berfungsi pada dua konteks nyata yang sangat penting: (1) Reported Future — melaporkan rencana masa depan yang diucapkan di masa lalu ("Yesterday, he promised he would call me today"), dan (2) Hypothetical / Type 2 Conditional — membayangkan apa yang akan terjadi jika kondisi sekarang berbeda ("If I had a car, I would drive to work").',
    functions: [
      'Reported Future dari sudut pandang masa lalu: "She knew that daily practice would build fluency."',
      'Hasil pengandaian kini (Type 2 Conditional): "If we lived closer, we would walk to campus."',
      'Permintaan sopan & kebiasaan lampau: "When we were kids, we would play by the river."',
    ],
    formulas: {
      affirmative: 'S + would + V1 + O',
      negative: 'S + would + not (wouldn’t) + V1 + O',
      interrogative: 'Would + S + V1 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + would + V1 ("He said he would send the slides.")',
      nominal: 'S + would + be + Noun/Adj/Prep ("She thought the test would be difficult.")',
    },
    timeMarkers: ['the following day (reported)', 'if + Past Simple', 'she knew that...'],
    examples: {
      affirmative: 'She knew that consistent daily practice would yield measurable fluency.',
      affirmativeId: 'Dia tahu (saat itu) bahwa latihan harian yang konsisten akan menghasilkan kefasihan yang terukur.',
      negative: 'He promised he would not miss the editorial deadline.',
      negativeId: 'Dia berjanji tidak akan melewatkan tenggat waktu editorial.',
      interrogative: 'Would you accept the fellowship if they offered it to you?',
      interrogativeId: 'Apakah kamu akan menerima program fellowship itu jika mereka menawarkannya kepadamu?',
    },
    commonMistakes: [
      {
        wrong: 'She told me yesterday that she will attend the meeting today.',
        right: 'She told me yesterday that she would attend the meeting today.',
        explanation: 'Karena kata kerja pelapornya lampau ("told"), sudut pandang masa depan bergeser dari "will" menjadi "would".',
      },
    ],
    comparisons: [
      {
        versus: 'Simple Past Future vs. Simple Future',
        difference:
          '"She says she will help" (sudut pandang sekarang melihat ke depan) vs. "She said she would help" (sudut pandang masa lalu melihat ke depan).',
      },
    ],
    quiz: [
      {
        id: 't13-q1',
        type: 'multiple-choice',
        prompt: 'Last week, the coordinator assured us that the materials ___ ready by Monday.',
        options: [
          { id: 'a', text: 'will be' },
          { id: 'b', text: 'would be' },
          { id: 'c', text: 'are' },
          { id: 'd', text: 'were been' },
        ],
        correctOptionId: 'b',
        explanation: 'Reported future dengan kata kerja lampau ("assured") menggeser "will be" menjadi "would be".',
      },
      {
        id: 't13-q2',
        type: 'multiple-choice',
        prompt: 'If I spoke Mandarin fluently, I ___ for the Taipei exchange program.',
        options: [
          { id: 'a', text: 'will apply' },
          { id: 'b', text: 'would apply' },
          { id: 'c', text: 'applied' },
          { id: 'd', text: 'would applied' },
        ],
        correctOptionId: 'b',
        explanation: 'Type 2 Conditional (If + V2) memakai "would + V1" pada klausa hasil.',
      },
      {
        id: 't13-q3',
        type: 'multiple-choice',
        prompt: 'He promised he ___ anyone about the confidential announcement.',
        options: [
          { id: 'a', text: 'wouldn’t tell' },
          { id: 'b', text: 'won’t tell' },
          { id: 'c', text: 'wouldn’t told' },
          { id: 'd', text: 'didn’t would tell' },
        ],
        correctOptionId: 'a',
        explanation: 'Janji yang dilaporkan dari masa lalu memakai "wouldn’t + V1".',
      },
      {
        id: 't13-q4',
        type: 'multiple-choice',
        prompt: '___ you ___ joining our study group if it met on Saturday mornings?',
        options: [
          { id: 'a', text: 'Would / consider' },
          { id: 'b', text: 'Will / considered' },
          { id: 'c', text: 'Would / considering' },
          { id: 'd', text: 'Did / would consider' },
        ],
        correctOptionId: 'a',
        explanation: 'Pertanyaan pengandaian Type 2 berpola "Would + S + V1?".',
      },
      {
        id: 't13-q5',
        type: 'multiple-choice',
        prompt: 'They never imagined that their small blog ___ into a global platform.',
        options: [
          { id: 'a', text: 'grows' },
          { id: 'b', text: 'would grow' },
          { id: 'c', text: 'will grow' },
          { id: 'd', text: 'has grown' },
        ],
        correctOptionId: 'b',
        explanation: 'Proyeksi masa depan dari sudut pandang masa lalu ("never imagined") memakai "would grow".',
      },
    ],
  },

  // =========================================================================
  // 14. PAST FUTURE CONTINUOUS
  // =========================================================================
  {
    id: 'past-future-continuous',
    code: 'T-14',
    name: 'Past Future Continuous',
    group: 'Past Future',
    aspect: 'Continuous',
    cefr: 'C1',
    level: 'Advanced (C1)',
    timelineType: 'ongoing-from-past',
    timelineNote: 'Aktivitas yang diproyeksikan sedang berlangsung dilihat dari sudut pandang masa lalu, atau kondisi hipotesis yang sedang berlangsung sekarang.',
    objectives: [
      'Menggunakan "would + be + V-ing" untuk melaporkan Future Continuous dari masa lalu.',
      'Menyatakan situasi hipotesis yang seharusnya sedang terjadi saat ini.',
    ],
    summary: 'Menggambarkan aksi yang diproyeksikan sedang berlangsung dari perspektif masa lalu atau dalam situasi hipotesis.',
    explanation:
      'Past Future Continuous (would + be + V-ing) muncul saat kita melaporkan rencana aktivitas yang sedang berlangsung di masa depan dari sudut pandang lampau ("They told us they would be traveling the next week"), atau saat membayangkan aktivitas yang sedang terjadi sekarang jika kondisinya berbeda ("If it weren’t raining, we would be sitting in the garden").',
    functions: [
      'Reported Future Continuous: "She mentioned she would be working from London in May."',
      'Hipotesis aktivitas yang sedang berlangsung saat ini: "Without this deadline, I would be relaxing right now."',
    ],
    formulas: {
      affirmative: 'S + would + be + V-ing + O',
      negative: 'S + would + not + be + V-ing + O',
      interrogative: 'Would + S + be + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + would + be + V-ing ("They said they would be waiting at Gate 4.")',
      nominal: 'Tidak ada bentuk nominal terpisah; gunakan Simple Past Future Nominal ("would be busy").',
    },
    timeMarkers: ['the following week (reported)', 'at that moment (hypothetical)', 'right now (if...)'],
    examples: {
      affirmative: 'They told us they would be traveling through Zurich the following week.',
      affirmativeId: 'Mereka memberi tahu kami bahwa mereka akan sedang bepergian melintasi Zurich minggu berikutnya.',
      negative: 'If the instructions were clearer, users would not be asking for help right now.',
      negativeId: 'Seandainya instruksinya lebih jelas, pengguna tidak akan sedang meminta bantuan sekarang.',
      interrogative: 'Would the team be working overtime if the scope were smaller?',
      interrogativeId: 'Apakah tim akan sedang bekerja lembur seandainya cakupan kerjanya lebih kecil?',
    },
    commonMistakes: [
      {
        wrong: 'If I weren’t at work now, I would resting at home.',
        right: 'If I weren’t at work now, I would be resting at home.',
        explanation: 'Jangan menghilangkan "be" di antara "would" dan "V-ing".',
      },
    ],
    comparisons: [
      {
        versus: 'Past Future Continuous vs. Simple Past Future',
        difference:
          '"She said she would call" (tindakan tunggal) vs. "She said she would be flying at 3 PM" (aksi sedang berlangsung pada jam tersebut).',
      },
    ],
    quiz: [
      {
        id: 't14-q1',
        type: 'multiple-choice',
        prompt: 'Direct: "We will be hosting the workshop tomorrow." → Reported: They told us they ___ the workshop the next day.',
        options: [
          { id: 'a', text: 'would be hosting' },
          { id: 'b', text: 'will be hosting' },
          { id: 'c', text: 'would hosted' },
          { id: 'd', text: 'were be hosting' },
        ],
        correctOptionId: 'a',
        explanation: '"will be hosting" pada reported speech bergeser menjadi "would be hosting".',
      },
      {
        id: 't14-q2',
        type: 'multiple-choice',
        prompt: 'If our flight hadn’t been delayed, we ___ over the Alps right now.',
        options: [
          { id: 'a', text: 'would be flying' },
          { id: 'b', text: 'will be flying' },
          { id: 'c', text: 'would flying' },
          { id: 'd', text: 'flew' },
        ],
        correctOptionId: 'a',
        explanation: 'Mixed conditional untuk membayangkan aksi yang seharusnya sedang terjadi sekarang ("right now") memakai "would be + V-ing".',
      },
      {
        id: 't14-q3',
        type: 'multiple-choice',
        prompt: 'If the transit strike ended today, commuters ___ longer at the bus stops.',
        options: [
          { id: 'a', text: 'wouldn’t be waiting' },
          { id: 'b', text: 'won’t be waiting' },
          { id: 'c', text: 'wouldn’t waiting' },
          { id: 'd', text: 'didn’t be waiting' },
        ],
        correctOptionId: 'a',
        explanation: 'Bentuk negatif Past Future Continuous: "wouldn’t be + V-ing".',
      },
      {
        id: 't14-q4',
        type: 'multiple-choice',
        prompt: '___ you ___ studying for finals this week if you hadn’t taken an early exam?',
        options: [
          { id: 'a', text: 'Would / be' },
          { id: 'b', text: 'Will / be' },
          { id: 'c', text: 'Had / been' },
          { id: 'd', text: 'Did / be' },
        ],
        correctOptionId: 'a',
        explanation: 'Pertanyaan pengandaian aksi berlangsung saat ini memakai "Would + S + be + V-ing?".',
      },
      {
        id: 't14-q5',
        type: 'multiple-choice',
        prompt: 'She explained that at 8 PM, the crew ___ the stage lights.',
        options: [
          { id: 'a', text: 'would be testing' },
          { id: 'b', text: 'will be testing' },
          { id: 'c', text: 'tested' },
          { id: 'd', text: 'are testing' },
        ],
        correctOptionId: 'a',
        explanation: 'Aksi berlangsung di masa depan yang dilaporkan dari masa lalu ("explained") memakai "would be testing".',
      },
    ],
  },

  // =========================================================================
  // 15. PAST FUTURE PERFECT
  // =========================================================================
  {
    id: 'past-future-perfect',
    code: 'T-15',
    name: 'Past Future Perfect',
    group: 'Past Future',
    aspect: 'Perfect',
    cefr: 'C1',
    level: 'Advanced (C1)',
    timelineType: 'counterfactual-past',
    timelineNote: 'Menyatakan hasil masa lalu yang tidak terjadi (Type 3 Conditional), atau penyelesaian aksi dilihat dari masa lalu.',
    objectives: [
      'Menggunakan "would + have + V3" pada klausa hasil Type 3 Conditional (pengandaian masa lalu).',
      'Melaporkan Future Perfect dari sudut pandang masa lalu.',
    ],
    summary: 'Mengungkapkan hasil yang akan telah terjadi di masa lalu andaikan kondisinya berbeda (Type 3 Conditional).',
    explanation:
      'Past Future Perfect (would + have + V3) adalah salah satu struktur paling penting di tingkat B2–C1. Fungsi utamanya adalah menyatakan hasil kontrafaktual di masa lalu (sesuatu yang SEHARUSNYA sudah terjadi, tetapi kenyataannya tidak karena syaratnya tidak terpenuhi), serta untuk melaporkan Future Perfect dalam Reported Speech.',
    functions: [
      'Hasil pengandaian masa lalu (Type 3 Conditional): "If you had asked me, I would have helped."',
      'Reported Future Perfect: "He promised he would have finished the edits by Friday."',
    ],
    formulas: {
      affirmative: 'S + would + have + V3 + O',
      negative: 'S + would + not + have + V3 + O',
      interrogative: 'Would + S + have + V3 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + would + have + V3 ("We would have arrived earlier.")',
      nominal: 'S + would + have + been + Noun/Adj ("The trip would have been smoother.")',
    },
    timeMarkers: ['if + Past Perfect (had + V3)', 'otherwise', 'by then (unreal/reported)'],
    examples: {
      affirmative: 'With clearer metrics, we would have identified the trend much sooner.',
      affirmativeId: 'Dengan metrik yang lebih jelas, kami pasti sudah mengidentifikasi tren itu jauh lebih awal.',
      negative: 'She would not have signed the contract without legal review.',
      negativeId: 'Dia tidak akan menandatangani kontrak tersebut tanpa tinjauan hukum.',
      interrogative: 'Would you have chosen the same methodology in hindsight?',
      interrogativeId: 'Apakah kamu akan memilih metodologi yang sama jika menengok ke belakang?',
    },
    commonMistakes: [
      {
        wrong: 'If I had known about the traffic, I would leave earlier.',
        right: 'If I had known about the traffic, I would have left earlier.',
        explanation: 'Untuk pengandaian masa lalu (If + had V3), hasil yang juga berada di masa lalu wajib memakai "would have + V3".',
      },
    ],
    comparisons: [
      {
        versus: 'Past Future Perfect vs. Simple Past Future',
        difference:
          '"I would help you" (sekarang/masa depan jika kondisinya ada) vs. "I would have helped you" (di masa lalu, tapi kesempatannya sudah lewat).',
      },
    ],
    quiz: [
      {
        id: 't15-q1',
        type: 'multiple-choice',
        prompt: 'If they had documented the API earlier, the integration ___ much faster.',
        options: [
          { id: 'a', text: 'would be' },
          { id: 'b', text: 'would have been' },
          { id: 'c', text: 'will have been' },
          { id: 'd', text: 'had been' },
        ],
        correctOptionId: 'b',
        explanation: 'Type 3 Conditional nominal memakai "would have been" + adjective.',
      },
      {
        id: 't15-q2',
        type: 'multiple-choice',
        prompt: 'She ___ the seminar if she hadn’t caught a fever that morning.',
        options: [
          { id: 'a', text: 'would have attended' },
          { id: 'b', text: 'would attend' },
          { id: 'c', text: 'will have attended' },
          { id: 'd', text: 'attended' },
        ],
        correctOptionId: 'a',
        explanation: 'Kejadian masa lalu yang batal karena sakit ("hadn’t caught") memakai "would have + V3".',
      },
      {
        id: 't15-q3',
        type: 'multiple-choice',
        prompt: 'Without your timely reminder, I ___ to attach the slides.',
        options: [
          { id: 'a', text: 'would have forgotten' },
          { id: 'b', text: 'will forget' },
          { id: 'c', text: 'would forgot' },
          { id: 'd', text: 'had forgotten' },
        ],
        correctOptionId: 'a',
        explanation: '"Without your reminder" berfungsi sebagai syarat kontrafaktual masa lalu → "would have forgotten".',
      },
      {
        id: 't15-q4',
        type: 'multiple-choice',
        prompt: 'He assured us he ___ the draft by noon the next day.',
        options: [
          { id: 'a', text: 'would have reviewed' },
          { id: 'b', text: 'will have reviewed' },
          { id: 'c', text: 'has reviewed' },
          { id: 'd', text: 'reviews' },
        ],
        correctOptionId: 'a',
        explanation: 'Reported Future Perfect dari sudut pandang masa lalu ("assured") memakai "would have reviewed".',
      },
      {
        id: 't15-q5',
        type: 'multiple-choice',
        prompt: '___ you ___ the offer if the salary had been 15% higher?',
        options: [
          { id: 'a', text: 'Would / have accepted' },
          { id: 'b', text: 'Will / have accepted' },
          { id: 'c', text: 'Would / accepted' },
          { id: 'd', text: 'Had / accepted' },
        ],
        correctOptionId: 'a',
        explanation: 'Kalimat tanya Type 3 Conditional: "Would + S + have + V3?".',
      },
    ],
  },

  // =========================================================================
  // 16. PAST FUTURE PERFECT CONTINUOUS
  // =========================================================================
  {
    id: 'past-future-perfect-continuous',
    code: 'T-16',
    name: 'Past Future Perfect Continuous',
    group: 'Past Future',
    aspect: 'Perfect Continuous',
    cefr: 'C2',
    level: 'Advanced (C2)',
    timelineType: 'counterfactual-duration',
    timelineNote: 'Mengukur durasi hipotesis atau durasi Future-in-the-Past yang akan telah berlangsung hingga titik waktu tertentu di masa lalu.',
    objectives: [
      'Menggunakan "would + have + been + V-ing" untuk durasi kontrafaktual masa lalu maupun reported duration.',
    ],
    summary: 'Menyatakan durasi suatu aktivitas yang akan telah sedang berlangsung di masa lalu andaikan situasi tidak berubah.',
    explanation:
      'Past Future Perfect Continuous (would + have + been + V-ing) adalah tense paling kompleks di sistem 16 tenses. Tense ini digunakan dalam dua situasi tingkat lanjut (C2): (1) menyatakan berapa lama suatu aktivitas SEHARUSNYA telah berlangsung hingga titik masa lalu tertentu jika tidak terhenti ("Had the grant been renewed, we would have been researching for five years by last December"), dan (2) melaporkan Future Perfect Continuous dari masa lalu.',
    functions: [
      'Durasi kontrafaktual di masa lalu: "If she hadn’t resigned, she would have been working here for ten years by last May."',
      'Reported Future Perfect Continuous: "He noted that by June, they would have been operating for a decade."',
    ],
    formulas: {
      affirmative: 'S + would + have + been + V-ing + O',
      negative: 'S + would + not + have + been + V-ing + O',
      interrogative: 'Would + S + have + been + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + would + have + been + V-ing ("We would have been collaborating for five years.")',
      nominal: 'Tidak memiliki bentuk nominal continuous; gunakan Past Future Perfect Nominal ("would have been partners for 5 years").',
    },
    timeMarkers: ['for ... by last [month/year]', 'if + Past Perfect', 'had + S + V3 (inversion)'],
    examples: {
      affirmative: 'Had the project continued, we would have been collaborating for five years.',
      affirmativeId: 'Seandainya proyek itu berlanjut, kami akan telah berkolaborasi selama lima tahun.',
      negative: 'He would not have been waiting outside if he had received the passcode.',
      negativeId: 'Dia tidak akan sedang menunggu di luar seandainya dia menerima kode aksesnya.',
      interrogative: 'How long would they have been operating without that grant?',
      interrogativeId: 'Sudah berapa lama mereka akan telah beroperasi tanpa hibah tersebut?',
    },
    commonMistakes: [
      {
        wrong: 'If he hadn’t moved, he would have been living here for ten years by last month.',
        right: 'Penggunaan di atas SUDAH BENAR apabila "live" dipandang sebagai aktivitas berdurasi; hindari memakainya pada stative verb seperti "own" atau "know".',
        explanation: 'Jangan gunakan struktur -ing pada stative verbs ("would have known", bukan "would have been knowing").',
      },
    ],
    comparisons: [
      {
        versus: 'Past Future Perfect Continuous vs. Past Future Perfect',
        difference:
          '"We would have finished the study" (hasil tuntas) vs. "We would have been conducting the study for three years" (durasi proses yang tidak terwujud).',
      },
    ],
    quiz: [
      {
        id: 't16-q1',
        type: 'multiple-choice',
        prompt: 'If the studio hadn’t relocated, we ___ in that building for eight years by last June.',
        options: [
          { id: 'a', text: 'would have been working' },
          { id: 'b', text: 'will have been working' },
          { id: 'c', text: 'would be working' },
          { id: 'd', text: 'had been working' },
        ],
        correctOptionId: 'a',
        explanation: 'Durasi kontrafaktual ("for eight years") hingga titik lampau ("by last June") memakai Past Future Perfect Continuous.',
      },
      {
        id: 't16-q2',
        type: 'multiple-choice',
        prompt: 'She mentioned that by the end of that year, she ___ at the academy for a decade.',
        options: [
          { id: 'a', text: 'would have been teaching' },
          { id: 'b', text: 'will have been teaching' },
          { id: 'c', text: 'would teaching' },
          { id: 'd', text: 'is teaching' },
        ],
        correctOptionId: 'a',
        explanation: 'Reported Future Perfect Continuous dari kata kerja lampau ("mentioned") memakai "would have been teaching".',
      },
      {
        id: 't16-q3',
        type: 'multiple-choice',
        prompt: 'If you had texted earlier, we ___ in the rain for forty minutes.',
        options: [
          { id: 'a', text: 'wouldn’t have been standing' },
          { id: 'b', text: 'won’t have been standing' },
          { id: 'c', text: 'wouldn’t standing' },
          { id: 'd', text: 'hadn’t been standing' },
        ],
        correctOptionId: 'a',
        explanation: 'Bentuk negatif Past Future Perfect Continuous: "wouldn’t have been + V-ing".',
      },
      {
        id: 't16-q4',
        type: 'multiple-choice',
        prompt: 'How long ___ they ___ on that prototype if the funding hadn’t stopped?',
        options: [
          { id: 'a', text: 'would / have been working' },
          { id: 'b', text: 'will / have been working' },
          { id: 'c', text: 'would / been working' },
          { id: 'd', text: 'had / been working' },
        ],
        correctOptionId: 'a',
        explanation: 'Kalimat tanya durasi kontrafaktual: "How long + would + S + have been + V-ing?".',
      },
      {
        id: 't16-q5',
        type: 'multiple-choice',
        prompt: 'Had the train not been canceled, the delegates ___ toward Kyoto for two hours by then.',
        options: [
          { id: 'a', text: 'would have been traveling' },
          { id: 'b', text: 'will have been traveling' },
          { id: 'c', text: 'would have traveled' },
          { id: 'd', text: 'were traveling' },
        ],
        correctOptionId: 'a',
        explanation: 'Inversi pengandaian masa lalu ("Had the train not been...") + durasi ("for two hours") memakai "would have been traveling".',
      },
    ],
  },
];
