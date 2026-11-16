/**
 * DAILY ENGLISH — GUIDED LEARNING TRACK (STAGE 4)
 * 22 Learning Units + 3 Gate Evaluations = 25 Sequential Steps
 * Strictly references verified IDs from basicEnglish.js, grammar.js, tenses.js,
 * vocabulary.js, and conversations.js without duplicating curriculum datasets.
 */

import { BASIC_ENGLISH_TOPICS } from './basicEnglish.js';
import { GRAMMAR_CURRICULUM } from './grammar.js';
import { TENSES_CURRICULUM } from './tenses.js';
import { CONVERSATIONS_BANK } from './conversations.js';

export const GUIDED_PHASES = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Fase 1: Bunyi, Angka & Kalimat Nominal Pertama',
    subtitle: 'Pondasi Bahasa Inggris (Target Kurikulum: A1 Awal)',
    description:
      'Mulai dari nol: mengenal huruf, bunyi dasar, angka, kata ganti, kata kerja To Be, serta dialog perkenalan pertama.',
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Fase 2: Waktu Dasar, Benda & Kalimat Sederhana',
    subtitle: 'Pondasi Bahasa Inggris (Target Kurikulum: A1)',
    description:
      'Membaca jam dan tanggal dengan at/on/in waktu dasar, kepemilikan, kata sandang a/an/the, pola SVO, dan dialog kafe.',
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Fase 3: Aksi Sehari-hari, Tanya/Negatif & Preposisi',
    subtitle: 'Komunikasi Sehari-hari (Target Kurikulum: A1–A2)',
    description:
      'Beralih ke kata kerja aksi dengan Simple Present, kalimat tanya & negatif, Present Continuous, dan preposisi ruang/waktu.',
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Fase 4: Masa Lalu, Rencana & Evaluasi Akhir',
    subtitle: 'Komunikasi Sehari-hari (Target Kurikulum: A2)',
    description:
      'Menceritakan kejadian kemarin (Simple Past), frekuensi, perbandingan, rencana masa depan (Simple Future), dan Final Assessment.',
  },
];

export const GUIDED_STEPS = [
  // =========================================================================
  // FASE 1 (7 Units + 1 Checkpoint = 8 Steps)
  // =========================================================================
  {
    stepCode: '1.1',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Alfabet & Cara Mengeja',
    summary: 'Mengenal 26 huruf bahasa Inggris beserta perbedaan bunyi vokal A, E, I, O, U.',
    primaryId: 'basic-01',
    lessonIds: ['basic-01'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'Spell', phonetic: '/spel/', meaningId: 'Mengeja huruf demi huruf', example: 'Could you spell your name?' },
      { word: 'Vowel', phonetic: '/ˈvaʊ.əl/', meaningId: 'Huruf vokal (A, E, I, O, U)', example: 'Apple starts with a vowel.' },
    ],
    prerequisites: [],
    learningOutcome: 'Mampu mengeja nama sendiri dan alamat email dalam bahasa Inggris.',
    practicePrompt: 'Eja nama depan Anda huruf demi huruf dengan suara keras, lalu dengarkan bunyi huruf E (/iː/) vs I (/aɪ/).',
  },
  {
    stepCode: '1.2',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Dasar Pelafalan & Bunyi Khas (th, sh)',
    summary: 'Membedakan bunyi vokal panjang/pendek dan bunyi konsonan /θ/ (think) serta /ð/ (this).',
    primaryId: 'basic-02',
    lessonIds: ['basic-02'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'Think', phonetic: '/θɪŋk/', meaningId: 'Berpikir (ujung lidah di antara gigi)', example: 'I think this is clear.' },
      { word: 'This', phonetic: '/ðɪs/', meaningId: 'Ini (bunyi th bergetar)', example: 'This book is useful.' },
    ],
    prerequisites: ['1.1'],
    learningOutcome: 'Memahami hubungan tulisan, simbol IPA, dan cara mengucapkannya tanpa ragu.',
    practicePrompt: 'Putar audio kecepatan 0.75× untuk kata "think" dan "this", lalu tirukan perlahan dua kali.',
  },
  {
    stepCode: '1.3',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Angka Kardinal & Ordinal',
    summary: 'Membedakan angka jumlah (one, two, three) dan angka urutan (first, second, third).',
    primaryId: 'basic-03',
    lessonIds: ['basic-03'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'First', phonetic: '/fɜːst/', meaningId: 'Pertama (1st)', example: 'This is my first English lesson.' },
      { word: 'Fifteen', phonetic: '/ˌfɪfˈtiːn/', meaningId: 'Lima belas (15)', example: 'I study for fifteen minutes.' },
    ],
    prerequisites: ['1.1'],
    learningOutcome: 'Mampu menyebutkan usia, jumlah benda, harga, dan urutan lantai gedung.',
    practicePrompt: 'Ucapkan nomor telepon atau tanggal lahir Anda menggunakan angka bahasa Inggris.',
  },
  {
    stepCode: '1.4',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Kata Ganti Subjek (I, You, We, They, He, She, It)',
    summary: 'Mengenal 7 kata ganti pelaku sebelum menyusun kalimat bahasa Inggris pertama.',
    primaryId: 'basic-08',
    lessonIds: ['basic-08'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'They', phonetic: '/ðeɪ/', meaningId: 'Mereka (orang atau benda jamak)', example: 'They are my classmates.' },
      { word: 'It', phonetic: '/ɪt/', meaningId: 'Itu (benda/hewan/konsep tunggal)', example: 'It is a helpful guide.' },
    ],
    prerequisites: ['1.2'],
    learningOutcome: 'Mampu memilih kata ganti subjek yang tepat untuk orang dan benda.',
    practicePrompt: 'Tunjuk 3 benda di sekitar Anda dan sebutkan apakah kata gantinya "It" (tunggal) atau "They" (jamak).',
  },
  {
    stepCode: '1.5',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Kata Kerja To Be (Am, Is, Are)',
    summary: 'Menghubungkan subjek dengan identitas, profesi, sifat, dan lokasi menggunakan am, is, are.',
    primaryId: 'basic-12',
    lessonIds: ['basic-12'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'Ready', phonetic: '/ˈred.i/', meaningId: 'Siap', example: 'I am ready to learn.' },
      { word: 'Quiet', phonetic: '/ˈkwaɪ.ət/', meaningId: 'Tenang / sunyi', example: 'The room is quiet.' },
    ],
    prerequisites: ['1.4'],
    learningOutcome: 'Mampu membentuk kalimat nominal positif, negatif, dan tanya dengan To Be.',
    practicePrompt: 'Buat 1 kalimat tentang diri Anda sendiri dengan "I am..." (mis. "I am happy" atau "I am from Jakarta").',
  },
  {
    stepCode: '1.6',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Sapaan, Salam & Memperkenalkan Diri',
    summary: 'Menggabungkan sapaan sopan (Good morning/evening) dan pola perkenalan diri.',
    primaryId: 'basic-06',
    lessonIds: ['basic-06', 'basic-07'],
    lessonType: 'basic',
    vocabIds: [],
    inlineLexicon: [
      { word: 'Name', phonetic: '/neɪm/', meaningId: 'Nama', example: 'My name is Raka.' },
      { word: 'From', phonetic: '/frɒm/', meaningId: 'Berasal dari', example: 'I am from Bandung.' },
      { word: 'Live', phonetic: '/lɪv/', meaningId: 'Tinggal', example: 'I live in Surabaya.' },
      { word: 'Student', phonetic: '/ˈstjuː.dənt/', meaningId: 'Pelajar / mahasiswa', example: 'She is a university student.' },
      { word: 'Age', phonetic: '/eɪdʒ/', meaningId: 'Usia / umur', example: 'At my age, learning is still fun.' },
    ],
    prerequisites: ['1.5'],
    learningOutcome: 'Mampu menyapa sesuai waktu dan memperkenalkan nama, asal, serta peran diri.',
    practicePrompt: 'Ucapkan perkenalan 2 kalimat lengkap Anda dengan suara lantang: "Hello, my name is... I am from..."',
  },
  {
    stepCode: '1.7',
    phaseId: 'phase-1',
    type: 'unit',
    title: 'Dialog Terpandu #1: Introducing Yourself',
    summary: 'Mempraktikkan perkenalan nyata dua pembicara bersama kosakata kunci dan audio berurutan.',
    primaryId: 'conv-01',
    lessonIds: ['conv-01'],
    lessonType: 'conversation',
    vocabIds: ['v-039'],
    inlineLexicon: [
      { word: 'Name', phonetic: '/neɪm/', meaningId: 'Nama', example: 'My name is Raka Pratama.' },
      { word: 'From', phonetic: '/frɒm/', meaningId: 'Berasal dari', example: 'I’m from Bandung, Indonesia.' },
      { word: 'Live', phonetic: '/lɪv/', meaningId: 'Tinggal', example: 'I live near the campus.' },
      { word: 'Student', phonetic: '/ˈstjuː.dənt/', meaningId: 'Pelajar / mahasiswa', example: 'Are you a new student?' },
      { word: 'Age', phonetic: '/eɪdʒ/', meaningId: 'Usia', example: 'Learners of any age can join.' },
    ],
    prerequisites: ['1.6'],
    learningOutcome: 'Mampu mendengar, memahami, dan menirukan percakapan perkenalan dasar.',
    practicePrompt: 'Putar seluruh dialog sekali dengan kecepatan 0.75×, lalu tirukan peran Raka dengan suara keras.',
  },
  {
    stepCode: '1.8',
    phaseId: 'phase-1',
    type: 'checkpoint',
    checkpointId: 'checkpoint-phase-1',
    title: 'Checkpoint Evaluasi Fase 1 (5 Soal)',
    summary: 'Uji pemahaman Alfabet, Bunyi, Angka, Pronouns, To Be, dan Sapaan. Skor ≥ 80% berstatus Mastered.',
    lessonIds: [],
    prerequisites: ['1.7'],
    learningOutcome: 'Memastikan fondasi bunyi dan kalimat nominal Fase 1 telah dipahami dengan baik.',
  },

  // =========================================================================
  // FASE 2 (5 Units + 1 Checkpoint = 6 Steps)
  // =========================================================================
  {
    stepCode: '2.1',
    phaseId: 'phase-2',
    type: 'unit',
    title: 'Hari, Bulan, Jam & Tanggal (Pola Waktu at/on/in)',
    summary: 'Membaca jam, nama hari, bulan, dan tanggal dengan pasangan kata depan waktu dasar (at + jam, on + hari/tanggal, in + bulan).',
    primaryId: 'basic-04',
    lessonIds: ['basic-04', 'basic-05'],
    lessonType: 'basic',
    vocabIds: ['v-008', 'v-011'],
    prerequisites: ['1.3'],
    learningOutcome: 'Mampu menyebut jam, hari, dan tanggal menggunakan at/on/in waktu dasar secara tepat.',
    practicePrompt: 'Sebutkan hari ini dan jam sekarang dalam bahasa Inggris, misalnya: "Today is Monday, it is 9 o’clock."',
  },
  {
    stepCode: '2.2',
    phaseId: 'phase-2',
    type: 'unit',
    title: 'Kata Ganti Objek & Kepemilikan',
    summary: 'Membedakan kata ganti objek (me, him, them) serta kepemilikan (my/your vs. mine/yours).',
    primaryId: 'basic-09',
    lessonIds: ['basic-09', 'basic-10', 'basic-11'],
    lessonType: 'basic',
    vocabIds: [],
    prerequisites: ['1.4'],
    learningOutcome: 'Mampu menyatakan kepemilikan benda tanpa tertukar antara "my" dan "mine".',
    practicePrompt: 'Pegang satu barang milik Anda dan ucapkan: "This is my [item]. It is mine."',
  },
  {
    stepCode: '2.3',
    phaseId: 'phase-2',
    type: 'unit',
    title: 'Kata Sandang (A, An, The) & Tunggal/Jamak',
    summary: 'Memilih a/an berdasarkan bunyi awal, memakai "the" untuk benda spesifik, serta mengubah kata benda ke bentuk jamak.',
    primaryId: 'basic-13',
    lessonIds: ['basic-13', 'basic-14'],
    lessonType: 'basic',
    vocabIds: [],
    prerequisites: ['1.5'],
    learningOutcome: 'Mampu menyebutkan satu atau banyak benda secara akurat dengan artikel yang tepat.',
    practicePrompt: 'Sebutkan 2 benda di meja Anda memakai "a" atau "an" (mis. "a pen, an apple").',
  },
  {
    stepCode: '2.4',
    phaseId: 'phase-2',
    type: 'unit',
    title: 'Pola Kalimat Dasar (S + V + O + Tempat + Waktu)',
    summary: 'Menyusun kalimat bahasa Inggris berurutan alami tanpa menyelipkan waktu di tengah kalimat.',
    primaryId: 'basic-15',
    lessonIds: ['basic-15'],
    lessonType: 'basic',
    vocabIds: [],
    prerequisites: ['1.5', '2.3'],
    learningOutcome: 'Mampu menyusun kalimat berita utuh dengan penempatan Tempat sebelum Waktu.',
    practicePrompt: 'Susun 1 kalimat tentang aktivitas Anda: "[Saya] + [kata kerja] + [objek] + [di rumah] + [setiap hari]."',
  },
  {
    stepCode: '2.5',
    phaseId: 'phase-2',
    type: 'unit',
    title: 'Dialog Terpandu #2: Ordering Coffee',
    summary: 'Mempelajari ungkapan sopan memesan di kafe ("Could I get...", "For here or to go?") sebelum mendengarkan dialog.',
    primaryId: 'conv-08',
    lessonIds: ['conv-08'],
    lessonType: 'conversation',
    vocabIds: ['v-081', 'v-085'],
    politePrimer: [
      { phrase: 'Could I get... please?', meaning: 'Bisakah saya pesan...? (ungkapan paling sopan dan alami saat memesan).' },
      { phrase: 'I’ll have...', meaning: 'Saya mau pesan... (alternatif singkat yang sopan).' },
      { phrase: 'For here or to go?', meaning: 'Diminum/dimakan di tempat atau dibawa pulang?' },
    ],
    prerequisites: ['2.3', '2.4'],
    learningOutcome: 'Mampu memesan minuman dan makanan dengan sopan tanpa terkesan memerintah.',
    practicePrompt: 'Latih kalimat pesanan Anda sendiri: "Hi! Could I get an iced tea, please? For here."',
  },
  {
    stepCode: '2.6',
    phaseId: 'phase-2',
    type: 'checkpoint',
    checkpointId: 'checkpoint-phase-2',
    title: 'Checkpoint Evaluasi Fase 2 (5 Soal)',
    summary: 'Uji pemahaman Waktu dasar, Kepemilikan, Artikel a/an/the, Tunggal/Jamak, SVO, dan Ungkapan Kafe.',
    lessonIds: [],
    prerequisites: ['2.5'],
    learningOutcome: 'Memastikan struktur kalimat dasar Fase 2 sudah dikuasai sebelum masuk ke Tenses.',
  },

  // =========================================================================
  // FASE 3 (6 Units)
  // =========================================================================
  {
    stepCode: '3.1',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Kebiasaan & Fakta (Simple Present)',
    summary: 'Beralih ke kalimat kata kerja aksi untuk kebiasaan rutin, fakta umum, dan jadwal tetap.',
    primaryId: 'present-simple',
    lessonIds: ['present-simple'],
    lessonType: 'tense',
    vocabIds: ['v-001', 'v-006'],
    prerequisites: ['2.4'],
    learningOutcome: 'Mampu membedakan kalimat nominal (To Be) dan verbal (V1/V1+s) pada Simple Present.',
    practicePrompt: 'Ucapkan 2 kebiasaan pagi Anda memakai Simple Present ("I wake up at 6 AM. I drink water.").',
  },
  {
    stepCode: '3.2',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Kalimat Negatif & Tanya (Do / Does)',
    summary: 'Menggunakan kata kerja bantu do/does untuk menyangkal dan bertanya pada kalimat verbal.',
    primaryId: 'gram-verbs-do-does',
    lessonIds: ['gram-verbs-do-does', 'gram-sent-negative', 'gram-sent-interrogative'],
    lessonType: 'grammar',
    vocabIds: [],
    prerequisites: ['3.1'],
    learningOutcome: 'Mampu bertanya ("Do you...?", "Where does she...?") dan menyangkal ("doesn’t work").',
    practicePrompt: 'Ubah kalimat "She reads books" menjadi bentuk tanya ("Does she read books?") dan negatif.',
  },
  {
    stepCode: '3.3',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Dialog Terpandu #3: Talking About Daily Routines',
    summary: 'Menerapkan Simple Present dan kosakata rutinitas dalam percakapan di tempat kerja/belajar.',
    primaryId: 'conv-05',
    lessonIds: ['conv-05'],
    lessonType: 'conversation',
    vocabIds: ['v-002'],
    prerequisites: ['3.2'],
    learningOutcome: 'Mampu menceritakan rutinitas pagi dan kebiasaan belajar bersama rekan.',
    practicePrompt: 'Putar dialog dan jawab pertanyaan: pukul berapa Dina biasanya bangun tidur?',
  },
  {
    stepCode: '3.4',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Aksi Sedang Terjadi (Present Continuous)',
    summary: 'Menggambarkan aktivitas yang sedang berlangsung saat ini juga menggunakan am/is/are + V-ing.',
    primaryId: 'present-continuous',
    lessonIds: ['present-continuous'],
    lessonType: 'tense',
    vocabIds: [],
    prerequisites: ['3.1'],
    learningOutcome: 'Mampu membedakan kebiasaan ("I read daily") dengan proses saat ini ("I am reading now").',
    practicePrompt: 'Sebutkan apa yang sedang Anda lakukan detik ini dalam 1 kalimat: "Right now, I am studying English."',
  },
  {
    stepCode: '3.5',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Preposisi Ruang & Waktu Lanjutan',
    summary: 'Memperluas at/on/in ke posisi ruang (lantai, permukaan, ruangan) serta durasi waktu (since, for, by, until).',
    primaryId: 'gram-prep-place',
    lessonIds: ['gram-prep-place', 'gram-prep-time'],
    lessonType: 'grammar',
    vocabIds: [],
    prerequisites: ['2.1', '3.4'],
    learningOutcome: 'Mampu menjelaskan letak lokasi dan batas waktu/durasi dengan preposisi yang tepat.',
    practicePrompt: 'Jelaskan posisi benda di dekat Anda memakai "on" dan "in" ("My phone is on the desk in my room.").',
  },
  {
    stepCode: '3.6',
    phaseId: 'phase-3',
    type: 'unit',
    title: 'Dialog Terpandu #4: Asking for Directions & Shopping',
    summary: 'Mempraktikkan preposisi lokasi dalam bertanya arah jalan dan berbelanja menanyakan ukuran/diskon.',
    primaryId: 'conv-06',
    lessonIds: ['conv-06', 'conv-09'],
    lessonType: 'conversation',
    vocabIds: ['v-120', 'v-122', 'v-268'],
    prerequisites: ['3.5'],
    learningOutcome: 'Mampu memahami petunjuk arah dan menanyakan ketersediaan barang serta struk belanja.',
    practicePrompt: 'Tirukan kalimat kunci dari Dialog #4: "Excuse me, could you tell me how to get to the library?"',
  },

  // =========================================================================
  // FASE 4 (4 Units + 1 Final Assessment = 5 Steps)
  // =========================================================================
  {
    stepCode: '4.1',
    phaseId: 'phase-4',
    type: 'unit',
    title: 'Kejadian Lampau (Simple Past & Did)',
    summary: 'Menceritakan kejadian yang sudah selesai di masa lalu memakai V2 serta didn’t/did + V1.',
    primaryId: 'past-simple',
    lessonIds: ['past-simple', 'gram-verbs-did'],
    lessonType: 'tense',
    vocabIds: [],
    prerequisites: ['3.2'],
    learningOutcome: 'Mampu menceritakan aktivitas kemarin dan mengajukan pertanyaan masa lalu.',
    practicePrompt: 'Sebutkan 1 hal yang Anda lakukan kemarin memakai V2 (mis. "Yesterday, I studied English.").',
  },
  {
    stepCode: '4.2',
    phaseId: 'phase-4',
    type: 'unit',
    title: 'Frekuensi & Perbandingan (Always–Never & Comparative)',
    summary: 'Menjelaskan seberapa sering kebiasaan dilakukan dan membandingkan dua benda/pilihan.',
    primaryId: 'gram-adv-frequency',
    lessonIds: ['gram-adv-frequency', 'gram-adj-comparative'],
    lessonType: 'grammar',
    vocabIds: [],
    prerequisites: ['3.1'],
    learningOutcome: 'Mampu menempatkan always/usually/never secara tepat dan membandingkan dengan -er/more.',
    practicePrompt: 'Bandingkan dua aplikasi atau minuman favorit Anda: "Coffee is warmer than iced tea."',
  },
  {
    stepCode: '4.3',
    phaseId: 'phase-4',
    type: 'unit',
    title: 'Rencana Masa Depan (Simple Future: Will & Going To)',
    summary: 'Menyampaikan janji, keputusan spontan, prediksi, dan rencana yang sudah diatur.',
    primaryId: 'future-simple',
    lessonIds: ['future-simple'],
    lessonType: 'tense',
    vocabIds: [],
    prerequisites: ['4.1'],
    learningOutcome: 'Mampu menyatakan keputusan spontan ("I’ll help") dan rencana matang ("I’m going to study").',
    practicePrompt: 'Ucapkan 1 rencana belajar Anda besok: "Tomorrow, I am going to review my vocabulary."',
  },
  {
    stepCode: '4.4',
    phaseId: 'phase-4',
    type: 'unit',
    title: 'Dialog Terpandu #5: Making Plans & Asking for Help',
    summary: 'Mengajak teman menyusun rencana akhir pekan dan meminta bantuan petugas secara sopan.',
    primaryId: 'conv-20',
    lessonIds: ['conv-20', 'conv-13'],
    lessonType: 'conversation',
    vocabIds: [],
    prerequisites: ['4.3'],
    learningOutcome: 'Mampu mengusulkan jadwal pertemuan dan meminta bantuan saat menghadapi kendala.',
    practicePrompt: 'Latih kalimat ajakan sopan: "Are you free this Saturday? How about meeting at 11 AM?"',
  },
  {
    stepCode: '4.5',
    phaseId: 'phase-4',
    type: 'final-assessment',
    checkpointId: 'guided-final-assessment',
    title: 'Final Assessment Jalur Pemula (12 Soal Multi-Format)',
    summary: 'Evaluasi akhir mencakup Pilihan Ganda, Melengkapi Kalimat, Menyusun Kata, dan Pemahaman Dialog lintas Fase 1–4.',
    lessonIds: [],
    prerequisites: ['4.4'],
    learningOutcome: 'Mengukur kesiapan menyeluruh sebelum melanjutkan ke materi Mandiri & Dunia Kerja (B1–B2).',
  },
];

// ============================================================================
// CHECKPOINT QUIZZES (5 Questions each -> Eligible for Checkpoint Mastered >= 80%)
// ============================================================================

export const CHECKPOINT_QUIZZES = {
  'checkpoint-phase-1': {
    id: 'checkpoint-phase-1',
    title: 'Checkpoint Evaluasi Fase 1',
    subtitle: '5 Soal Fondasi (Alfabet, Pelafalan, Angka, Pronouns, To Be, Perkenalan)',
    questions: [
      {
        id: 'cp1-q1',
        type: 'multiple-choice',
        prompt: 'Huruf bahasa Inggris manakah yang dilafalkan /iː/ (seperti "i" panjang)?',
        options: [
          { id: 'a', text: 'A' },
          { id: 'b', text: 'E' },
          { id: 'c', text: 'I' },
          { id: 'd', text: 'Y' },
        ],
        correctOptionId: 'b',
        explanation: 'Huruf E dilafalkan /iː/, sedangkan I dilafalkan /aɪ/.',
      },
      {
        id: 'cp1-q2',
        type: 'multiple-choice',
        prompt: 'Penulisan angka urutan (ordinal) untuk lantai ke-3 adalah:',
        options: [
          { id: 'a', text: 'three floor' },
          { id: 'b', text: 'third floor' },
          { id: 'c', text: 'threeth floor' },
          { id: 'd', text: 'first floor' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan ke-3 menggunakan ordinal number "third".',
      },
      {
        id: 'cp1-q3',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "My friends and I ___ ready for the first session."',
        options: [
          { id: 'a', text: 'am' },
          { id: 'b', text: 'is' },
          { id: 'c', text: 'are' },
          { id: 'd', text: 'be' },
        ],
        correctOptionId: 'c',
        explanation: '"My friends and I" setara dengan subjek jamak "We", sehingga memakai To Be "are".',
      },
      {
        id: 'cp1-q4',
        type: 'multiple-choice',
        prompt: 'Anda bertemu dosen di acara seminar pukul 19:30 malam. Sapaan pembuka yang tepat adalah:',
        options: [
          { id: 'a', text: 'Good night, Professor.' },
          { id: 'b', text: 'Good evening, Professor.' },
          { id: 'c', text: 'Good afternoon, Professor.' },
          { id: 'd', text: 'See you tomorrow, Professor.' },
        ],
        correctOptionId: 'b',
        explanation: 'Gunakan "Good evening" untuk menyapa di malam hari; "Good night" hanya untuk berpisah/tidur.',
      },
      {
        id: 'cp1-q5',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat perkenalan diri yang benar secara tata bahasa:',
        options: [
          { id: 'a', text: 'I am work as designer.' },
          { id: 'b', text: 'My name Raka and I from Bandung.' },
          { id: 'c', text: 'I am Raka, and I work as a designer.' },
          { id: 'd', text: 'I is a student from Bandung.' },
        ],
        correctOptionId: 'c',
        explanation: 'Kalimat tersebut memakai To Be ("I am Raka") dan profesi dengan artikel ("a designer") secara tepat.',
      },
    ],
  },
  'checkpoint-phase-2': {
    id: 'checkpoint-phase-2',
    title: 'Checkpoint Evaluasi Fase 2',
    subtitle: '5 Soal Struktur Dasar (Jam/Hari, Kepemilikan, Artikel, Jamak, SVO, Kafe)',
    questions: [
      {
        id: 'cp2-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi waktu dasar: "Our class meets ___ Monday ___ 09:00 AM."',
        options: [
          { id: 'a', text: 'in / on' },
          { id: 'b', text: 'on / at' },
          { id: 'c', text: 'at / in' },
          { id: 'd', text: 'on / in' },
        ],
        correctOptionId: 'b',
        explanation: 'Nama hari memakai "on" (on Monday) dan jam spesifik memakai "at" (at 09:00 AM).',
      },
      {
        id: 'cp2-q2',
        type: 'multiple-choice',
        prompt: 'Lengkapi kepemilikan: "This is ___ notebook, and that blue one is ___."',
        options: [
          { id: 'a', text: 'my / yours' },
          { id: 'b', text: 'mine / your' },
          { id: 'c', text: 'me / yours' },
          { id: 'd', text: 'my / your' },
        ],
        correctOptionId: 'a',
        explanation: 'Sebelum kata benda "notebook" gunakan possessive adjective "my"; berdiri sendiri di akhir gunakan possessive pronoun "yours".',
      },
      {
        id: 'cp2-q3',
        type: 'multiple-choice',
        prompt: 'Pilih pasangan artikel yang benar: "It takes ___ hour to finish ___ easy exercise."',
        options: [
          { id: 'a', text: 'a / a' },
          { id: 'b', text: 'an / an' },
          { id: 'c', text: 'a / an' },
          { id: 'd', text: 'an / a' },
        ],
        correctOptionId: 'b',
        explanation: 'Baik "hour" (/aʊər/) maupun "easy" (/ˈiː.zi/) diawali bunyi vokal sehingga keduanya memakai "an".',
      },
      {
        id: 'cp2-q4',
        type: 'multiple-choice',
        prompt: 'Susunan kalimat SVO yang paling alami adalah:',
        options: [
          { id: 'a', text: 'We drink warm tea every evening at home.' },
          { id: 'b', text: 'We drink warm tea at home every evening.' },
          { id: 'c', text: 'Every evening we at home drink tea warm.' },
          { id: 'd', text: 'We at home drink warm tea every evening.' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan standar menempatkan Place ("at home") sebelum Time ("every evening").',
      },
      {
        id: 'cp2-q5',
        type: 'multiple-choice',
        prompt: 'Saat memesan kopi di kafe dengan sopan, ungkapan yang paling natural adalah:',
        options: [
          { id: 'a', text: 'Give me an iced latte now.' },
          { id: 'b', text: 'Could I get an iced oat latte, please?' },
          { id: 'c', text: 'I want you make coffee for me.' },
          { id: 'd', text: 'Coffee for me, please give.' },
        ],
        correctOptionId: 'b',
        explanation: '"Could I get..., please?" adalah ungkapan sopan standar saat memesan di kafe.',
      },
    ],
  },
};

// ============================================================================
// GUIDED FINAL ASSESSMENT (12 Questions across 4 Formats)
// ============================================================================

export const GUIDED_FINAL_ASSESSMENT = {
  id: 'guided-final-assessment',
  title: 'Final Assessment Jalur Pemula (12 Soal)',
  subtitle: 'Evaluasi menyeluruh Fase 1–4: Pilihan Ganda, Melengkapi Kalimat, Menyusun Kata, dan Memahami Dialog.',
  questions: [
    // 1-4: Multiple Choice
    {
      id: 'gfa-01',
      type: 'multiple-choice',
      category: 'To Be & Subject',
      cefr: 'A1',
      prompt: 'The library ___ quiet today, and all students ___ reading silently.',
      options: [
        { id: 'a', text: 'is / are' },
        { id: 'b', text: 'are / is' },
        { id: 'c', text: 'is / is' },
        { id: 'd', text: 'am / are' },
      ],
      correctOptionId: 'a',
      explanation: '"The library" tunggal (is) dan "all students" jamak (are).',
    },
    {
      id: 'gfa-02',
      type: 'multiple-choice',
      category: 'Simple Present',
      cefr: 'A1',
      prompt: 'My sister ___ to work by train every morning.',
      options: [
        { id: 'a', text: 'commute' },
        { id: 'b', text: 'commutes' },
        { id: 'c', text: 'is commute' },
        { id: 'd', text: 'commuting' },
      ],
      correctOptionId: 'b',
      explanation: 'Subjek tunggal "My sister" (she) pada Simple Present positif menambah -s ("commutes").',
    },
    {
      id: 'gfa-03',
      type: 'multiple-choice',
      category: 'Simple Past',
      cefr: 'A2',
      prompt: 'They ___ the museum yesterday because it rained heavily.',
      options: [
        { id: 'a', text: 'didn’t visit' },
        { id: 'b', text: 'didn’t visited' },
        { id: 'c', text: 'don’t visit' },
        { id: 'd', text: 'weren’t visit' },
      ],
      correctOptionId: 'a',
      explanation: 'Negatif Simple Past memakai "didn’t" diikuti kata kerja dasar V1 ("visit").',
    },
    {
      id: 'gfa-04',
      type: 'multiple-choice',
      category: 'Simple Future',
      cefr: 'A2',
      prompt: '"Someone is knocking on the door." — "Don’t worry, I ___ it."',
      options: [
        { id: 'a', text: 'open' },
        { id: 'b', text: 'will open' },
        { id: 'c', text: 'opened' },
        { id: 'd', text: 'am open' },
      ],
      correctOptionId: 'b',
      explanation: 'Keputusan spontan saat berbicara menggunakan "will + V1".',
    },

    // 5-7: Fill in the Blank
    {
      id: 'gfa-05',
      type: 'fill-blank',
      category: 'Prepositions of Time',
      cefr: 'A1',
      prompt: 'Lengkapi preposisi waktu (in / on / at): "The morning briefing begins ___ 08:30 AM."',
      acceptedAnswers: ['at'],
      placeholder: 'Ketik in / on / at...',
      explanation: 'Jam spesifik selalu menggunakan preposisi "at".',
    },
    {
      id: 'gfa-06',
      type: 'fill-blank',
      category: 'Do / Does Questions',
      cefr: 'A1',
      prompt: 'Lengkapi kata bantu tanya (Do / Does): "___ your brother speak English at work?"',
      acceptedAnswers: ['does'],
      placeholder: 'Ketik Do atau Does...',
      explanation: 'Subjek tunggal "your brother" (he) menggunakan kata bantu tanya "Does".',
    },
    {
      id: 'gfa-07',
      type: 'fill-blank',
      category: 'Present Continuous',
      cefr: 'A2',
      prompt: 'Lengkapi kata kerja "read" agar tepat: "Listen! Clara is ___ the dialogue aloud right now."',
      acceptedAnswers: ['reading'],
      placeholder: 'Ketik bentuk V-ing...',
      explanation: 'Penanda "right now" setelah "is" memakai Present Continuous V-ing ("reading").',
    },

    // 8-10: Sentence Builder
    {
      id: 'gfa-08',
      type: 'sentence-builder',
      category: 'Basic Word Order',
      cefr: 'A1',
      translationHint: 'Saya belajar bahasa Inggris di rumah setiap pagi.',
      tokens: ['I', 'study', 'English', 'at', 'home', 'every', 'morning.'],
      explanation: 'Pola: Subject (I) + Verb (study) + Object (English) + Place (at home) + Time (every morning).',
    },
    {
      id: 'gfa-09',
      type: 'sentence-builder',
      category: 'Adverbs of Frequency',
      cefr: 'A2',
      translationHint: 'Dia selalu minum kopi hangat sebelum bekerja.',
      tokens: ['She', 'always', 'drinks', 'warm', 'coffee', 'before', 'work.'],
      explanation: 'Adverb of frequency "always" diletakkan sebelum action verb "drinks".',
    },
    {
      id: 'gfa-10',
      type: 'sentence-builder',
      category: 'Simple Past Question',
      cefr: 'A2',
      translationHint: 'Apakah kamu menghadiri rapat itu kemarin?',
      tokens: ['Did', 'you', 'attend', 'the', 'meeting', 'yesterday?'],
      explanation: 'Pertanyaan Simple Past memakai "Did + Subject + V1 (attend)".',
    },

    // 11-12: Dialogue Comprehension (with optional dialogueExcerpt + audio!)
    {
      id: 'gfa-11',
      type: 'dialogue-comprehension',
      category: 'Dialogue Comprehension',
      cefr: 'A1',
      dialogueExcerpt: [
        { speaker: 'Barista', en: 'Hi! Would you like your iced oat latte for here or to go?', id: 'Hai! Apakah iced oat latte Anda untuk diminum di sini atau dibawa pulang?' },
        { speaker: 'Nadia', en: 'For here, please. I’m going to study at the corner table.', id: 'Untuk di sini saja. Saya akan belajar di meja sudut.' },
      ],
      prompt: 'Berdasarkan cuplikan dialog di atas, di mana Nadia akan menikmati kopinya?',
      options: [
        { id: 'a', text: 'Di dalam perjalanan pulang' },
        { id: 'b', text: 'Di dalam kafe (di meja sudut)' },
        { id: 'c', text: 'Di kantornya' },
      ],
      correctOptionId: 'b',
      explanation: 'Nadia menjawab "For here, please" dan menyatakan akan belajar di meja sudut kafe.',
    },
    {
      id: 'gfa-12',
      type: 'dialogue-comprehension',
      category: 'Dialogue Comprehension',
      cefr: 'A2',
      dialogueExcerpt: [
        { speaker: 'Bima', en: 'Are you free this Saturday morning to practice conversation?', id: 'Apakah kamu luang Sabtu pagi ini untuk berlatih percakapan?' },
        { speaker: 'Sinta', en: 'I’d love to join, though I have a dentist appointment at 9 AM. How about 11 AM?', id: 'Saya senang sekali bergabung, meski ada janji dokter gigi pukul 9 pagi. Bagaimana kalau pukul 11 siang?' },
      ],
      prompt: 'Mengapa Sinta mengusulkan bertemu pukul 11 siang?',
      options: [
        { id: 'a', text: 'Karena ia baru bangun pukul 10 pagi' },
        { id: 'b', text: 'Karena ia memiliki janji dokter gigi pukul 9 pagi' },
        { id: 'c', text: 'Karena kafe baru buka pukul 11 siang' },
      ],
      correctOptionId: 'b',
      explanation: 'Sinta menjelaskan alasan sopan: "I have a dentist appointment at 9 AM."',
    },
  ],
};

// ============================================================================
// HELPER: Lookup Curriculum Items & Build Spaced Review Questions
// ============================================================================

export function findCurriculumItemById(id) {
  return (
    BASIC_ENGLISH_TOPICS.find((t) => t.id === id) ||
    GRAMMAR_CURRICULUM.find((t) => t.id === id) ||
    TENSES_CURRICULUM.find((t) => t.id === id) ||
    CONVERSATIONS_BANK.find((c) => c.id === id) ||
    null
  );
}

export function buildSpacedReviewSession(unitIds = [], maxQuestions = 3) {
  const collected = [];
  for (const unitId of unitIds) {
    const item = findCurriculumItemById(unitId);
    if (!item) continue;
    const pool = item.quiz || item.comprehensionQuiz || [];
    for (const q of pool) {
      collected.push({
        ...q,
        sourceUnitId: unitId,
        category: item.title || item.name || 'Spaced Review',
        cefr: item.cefr || 'A1',
      });
      if (collected.length >= maxQuestions) {
        return collected;
      }
    }
  }
  return collected;
}
