/**
 * CEFR A1–C2 LEARNING PATH ROADMAP
 * Sequenced logically from Basic English → Core Grammar & Tenses → Advanced Mastery.
 */

export const LEARNING_PATH_ROADMAP = [
  {
    tierId: 'beginner-tier',
    levelName: 'Beginner',
    cefrRange: 'A1–A2',
    tagline: 'Bangun fondasi pelafalan, struktur kalimat dasar SVO, dan percakapan sehari-hari.',
    totalDuration: '6 Minggu · ~4 jam/minggu',
    modules: [
      {
        id: 'mod-a1-1',
        code: 'MOD 01 · A1',
        title: 'Basic English: Alphabet, Numbers, Time & Greetings',
        description:
          'Pelajari 26 huruf alfabet, dasar fonetik IPA, angka kardinal/ordinal, jam, tanggal, serta sapaan formal dan kasual.',
        estimatedTime: '60 menit',
        lessonsCount: 7,
        prerequisites: [],
        status: 'completed',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-a1-2',
        code: 'MOD 02 · A1',
        title: 'Core Building Blocks: Pronouns, To Be, Articles & SVO',
        description:
          'Kuasai Subject/Object/Possessive Pronouns, To Be (am/is/are), artikel a/an/the, kata benda jamak, dan pola kalimat dasar SVO.',
        estimatedTime: '75 menit',
        lessonsCount: 8,
        prerequisites: ['MOD 01'],
        status: 'in-progress',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-a2-1',
        code: 'MOD 03 · A2',
        title: 'Present & Past Foundations + Daily Dialogues',
        description:
          'Pahami Simple Present, Present Continuous, Simple Past, Past Continuous, preposisi ruang/waktu, dan 8 skenario percakapan awal.',
        estimatedTime: '90 menit',
        lessonsCount: 10,
        prerequisites: ['MOD 02'],
        status: 'locked',
        linkedRoute: '/tenses',
      },
    ],
  },
  {
    tierId: 'intermediate-tier',
    levelName: 'Intermediate',
    cefrRange: 'B1–B2',
    tagline: 'Hubungkan masa lalu dan kini dengan Perfect Aspect, Modal Verbs, dan bahasa kerja profesional.',
    totalDuration: '8 Minggu · ~4.5 jam/minggu',
    modules: [
      {
        id: 'mod-b1-1',
        code: 'MOD 04 · B1',
        title: 'The Perfect Aspect & Future Timeframes',
        description:
          'Bedakan Present Perfect vs. Simple Past, kuasai Present Perfect Continuous, serta Simple Future & Future Continuous.',
        estimatedTime: '85 menit',
        lessonsCount: 6,
        prerequisites: ['MOD 03'],
        status: 'completed',
        linkedRoute: '/tenses',
      },
      {
        id: 'mod-b1-2',
        code: 'MOD 05 · B1–B2',
        title: 'Modality, Passive Voice & Workplace Conversations',
        description:
          'Gunakan Modal Verbs untuk kesopanan & deduksi, ubah kalimat aktif ke pasif, dan latih dialog bandara, hotel, serta kantor.',
        estimatedTime: '80 menit',
        lessonsCount: 7,
        prerequisites: ['MOD 04'],
        status: 'in-progress',
        linkedRoute: '/conversation',
      },
      {
        id: 'mod-b2-1',
        code: 'MOD 06 · B2',
        title: 'Conditionals, Reported Speech & Past Future',
        description:
          'Susun kalimat pengandaian Type 0–3, Reported Speech (backshifting), Phrasal Verbs, dan Simple Past Future.',
        estimatedTime: '95 menit',
        lessonsCount: 8,
        prerequisites: ['MOD 05'],
        status: 'locked',
        linkedRoute: '/grammar',
      },
    ],
  },
  {
    tierId: 'advanced-tier',
    levelName: 'Advanced',
    cefrRange: 'C1–C2',
    tagline: 'Sempurnakan gaya akademik, klausa partisip, inversi retoris, dan ketajaman leksikal C1–C2.',
    totalDuration: '6 Minggu · ~5 jam/minggu',
    modules: [
      {
        id: 'mod-c1-1',
        code: 'MOD 07 · C1',
        title: 'Participles, Relative Reduction & Academic Lexicon',
        description:
          'Padatkan kalimat kompleks memakai Participle Clauses, Non-Defining Relative Clauses, dan 50+ kosakata Academic & Business C1.',
        estimatedTime: '90 menit',
        lessonsCount: 6,
        prerequisites: ['MOD 06'],
        status: 'locked',
        linkedRoute: '/vocabulary',
      },
      {
        id: 'mod-c1-2',
        code: 'MOD 08 · C1',
        title: 'Stylistic Inversion & Subjunctive Structures',
        description:
          'Kuasai inversi formal ("Not only does...", "Had we known...") dan Mandative Subjunctive untuk rapat eksekutif & tulisan ilmiah.',
        estimatedTime: '85 menit',
        lessonsCount: 5,
        prerequisites: ['MOD 07'],
        status: 'locked',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-c2-1',
        code: 'MOD 09 · C2',
        title: 'Complete Past Future Matrix & Executive Fluency',
        description:
          'Tuntaskan Past Future Perfect & Past Future Perfect Continuous serta wawancara tingkat eksekutif dan negosiasi bisnis.',
        estimatedTime: '95 menit',
        lessonsCount: 6,
        prerequisites: ['MOD 08'],
        status: 'locked',
        linkedRoute: '/tenses',
      },
    ],
  },
];
