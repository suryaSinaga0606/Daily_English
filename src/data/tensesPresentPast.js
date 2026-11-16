/**
 * COMPLETE 16 TENSES — PART 1: PRESENT (1–4) & PAST (5–8)
 * Each tense contains full Indonesian explanations, objectives, functions,
 * verbal & nominal formulas, bilingual examples, time markers, common mistakes,
 * tense comparisons, and 5 interactive quiz items with answer explanations.
 */

export const TENSES_PRESENT_PAST = [
  // =========================================================================
  // 1. SIMPLE PRESENT
  // =========================================================================
  {
    id: 'present-simple',
    code: 'T-01',
    name: 'Simple Present',
    group: 'Present',
    aspect: 'Simple',
    cefr: 'A1',
    level: 'Beginner (A1)',
    timelineType: 'habitual',
    timelineNote: 'Mencakup fakta abadi, rutinitas berulang di masa lalu–sekarang–mendatang, serta jadwal tetap.',
    objectives: [
      'Menyatakan kebiasaan sehari-hari (daily habits), fakta ilmiah, dan jadwal tetap.',
      'Membedakan pola kalimat verbal (do/does + V1) dan nominal (am/is/are).',
      'Menerapkan akhiran -s/-es secara tepat pada subjek tunggal orang ketiga (He, She, It).',
    ],
    summary: 'Menggambarkan kebiasaan rutin, kebenaran umum, dan kondisi permanen di masa kini.',
    explanation:
      'Simple Present adalah fondasi utama komunikasi sehari-hari dalam bahasa Inggris. Tense ini tidak dipakai untuk tindakan yang sedang berlangsung tepat di detik ini, melainkan untuk hal-hal yang berlaku secara berulang, permanen, atau merupakan fakta umum. Pada subjek tunggal orang ketiga (He, She, It), kata kerja positif mendapat akhiran -s/-es.',
    functions: [
      'Kebiasaan atau rutinitas berulang: "I drink black coffee every morning."',
      'Fakta ilmiah & kebenaran umum: "Water boils at 100 degrees Celsius."',
      'Jadwal resmi atau transportasi: "The train departs at 07:15 AM."',
      'Keadaan permanen & profesi: "She works as a curriculum designer."',
    ],
    formulas: {
      affirmative: 'S + V1 (s/es) + O',
      negative: 'S + do/does + not + V1 + O',
      interrogative: 'Do/Does + S + V1 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'Positif: S + V1(s/es) | Negatif: S + do/does not + V1 | Tanya: Do/Does + S + V1?',
      nominal: 'Positif: S + am/is/are + Noun/Adj/Prep | Negatif: S + am/is/are + not + ... | Tanya: Am/Is/Are + S + ...?',
    },
    timeMarkers: ['every day', 'always', 'usually', 'often', 'sometimes', 'on Mondays'],
    examples: {
      affirmative: 'She reviews twenty English vocabulary cards every morning.',
      affirmativeId: 'Dia meninjau dua puluh kartu kosakata bahasa Inggris setiap pagi.',
      negative: 'The museum does not open on public holidays.',
      negativeId: 'Museum tersebut tidak buka pada hari libur nasional.',
      interrogative: 'Do you practice speaking English with your colleagues?',
      interrogativeId: 'Apakah kamu berlatih berbicara bahasa Inggris dengan rekan kerjamu?',
      nominalExample: 'The library is quiet and comfortable for long study sessions.',
      nominalExampleId: 'Perpustakaan itu tenang dan nyaman untuk sesi belajar yang panjang.',
    },
    commonMistakes: [
      {
        wrong: 'Does she works at an international hospital?',
        right: 'Does she work at an international hospital?',
        explanation: 'Saat "does" atau "doesn’t" sudah hadir, akhiran -s pada kata kerja utama harus dihilangkan.',
      },
      {
        wrong: 'I am go to the office by train every day.',
        right: 'I go to the office by train every day.',
        explanation: 'Kalimat verbal Simple Present tidak memakai "am/is/are" sebelum kata kerja dasar.',
      },
    ],
    comparisons: [
      {
        versus: 'Simple Present vs. Present Continuous',
        difference:
          'Simple Present menyatakan kebiasaan rutin atau fakta ("He teaches linguistics" = profesinya), sedangkan Present Continuous menyatakan aksi yang sedang terjadi sekarang atau sementara ("He is teaching a guest lecture right now").',
      },
    ],
    quiz: [
      {
        id: 't01-q1',
        type: 'multiple-choice',
        prompt: 'The commuter train ___ at 06:45 AM every weekday.',
        options: [
          { id: 'a', text: 'depart' },
          { id: 'b', text: 'departs' },
          { id: 'c', text: 'is departing' },
          { id: 'd', text: 'departed' },
        ],
        correctOptionId: 'b',
        explanation: 'Jadwal tetap ("every weekday") dengan subjek tunggal "The commuter train" memakai V1+s ("departs").',
      },
      {
        id: 't01-q2',
        type: 'multiple-choice',
        prompt: 'Why ___ the seminar room look so bright today?',
        options: [
          { id: 'a', text: 'do' },
          { id: 'b', text: 'is' },
          { id: 'c', text: 'does' },
          { id: 'd', text: 'are' },
        ],
        correctOptionId: 'c',
        explanation: 'Kata kerja utama adalah action/linking verb "look" (V1) dengan subjek tunggal "the seminar room", sehingga auxiliary-nya "does".',
      },
      {
        id: 't01-q3',
        type: 'multiple-choice',
        prompt: 'My sister and I ___ coffee after dinner because it keeps us awake.',
        options: [
          { id: 'a', text: 'doesn’t drink' },
          { id: 'b', text: 'don’t drink' },
          { id: 'c', text: 'aren’t drink' },
          { id: 'd', text: 'not drink' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek "My sister and I" (setara "We", jamak) memakai "don’t" + V1.',
      },
      {
        id: 't01-q4',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat nominal Simple Present yang tepat:',
        options: [
          { id: 'a', text: 'These instructions very clear and helpful.' },
          { id: 'b', text: 'These instructions is very clear and helpful.' },
          { id: 'c', text: 'These instructions are very clear and helpful.' },
          { id: 'd', text: 'These instructions do very clear and helpful.' },
        ],
        correctOptionId: 'c',
        explanation: 'Subjek jamak "These instructions" pada kalimat nominal menggunakan to be "are".',
      },
      {
        id: 't01-q5',
        type: 'multiple-choice',
        prompt: 'He ___ his emails before starting any design work.',
        options: [
          { id: 'a', text: 'always check' },
          { id: 'b', text: 'checks always' },
          { id: 'c', text: 'always checks' },
          { id: 'd', text: 'is always check' },
        ],
        correctOptionId: 'c',
        explanation: 'Adverb of frequency "always" diletakkan sebelum kata kerja utama, dan subjek "He" menambah -s pada "checks".',
      },
    ],
  },

  // =========================================================================
  // 2. PRESENT CONTINUOUS
  // =========================================================================
  {
    id: 'present-continuous',
    code: 'T-02',
    name: 'Present Continuous',
    group: 'Present',
    aspect: 'Continuous',
    cefr: 'A1',
    level: 'Beginner (A1)',
    timelineType: 'ongoing-now',
    timelineNote: 'Berpusat tepat pada titik NOW — aksi sedang berlangsung saat berbicara atau berlangsung sementara di sekitar masa kini.',
    objectives: [
      'Menyatakan aktivitas yang sedang berlangsung saat ini juga.',
      'Menyatakan situasi sementara atau rencana pasti dalam waktu dekat.',
      'Mengenali stative verbs yang umumnya tidak dipakai dalam bentuk continuous.',
    ],
    summary: 'Menyatakan aksi yang sedang berlangsung sekarang, tren sementara, atau rencana dekat yang sudah diatur.',
    explanation:
      'Present Continuous dibentuk dari To Be (am/is/are) + Verb-ing. Tense ini dipakai ketika sebuah kegiatan sedang berjalan di momen sekarang atau sedang menjadi tren sementara (meski tidak persis dilakukan detik ini, misalnya "I’m reading a great novel this week").',
    functions: [
      'Aksi yang terjadi tepat saat berbicara: "Listen! Someone is knocking on the door."',
      'Aktivitas sementara di periode sekarang: "She is staying in Bandung for a month."',
      'Tren atau perubahan bertahap: "Digital learning is becoming increasingly accessible."',
      'Rencana dekat yang sudah terjadwal pasti: "We are meeting the client at 2 PM."',
    ],
    formulas: {
      affirmative: 'S + am/is/are + V-ing + O',
      negative: 'S + am/is/are + not + V-ing + O',
      interrogative: 'Am/Is/Are + S + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + am/is/are + V-ing (contoh: "They are discussing the budget.")',
      nominal: 'Umumnya tidak ada bentuk nominal murni, kecuali "be + being + adjective" untuk perilaku sementara yang disengaja ("He is being unusually quiet today").',
    },
    timeMarkers: ['right now', 'at the moment', 'currently', 'nowadays', 'this week', 'Look!'],
    examples: {
      affirmative: 'Our engineering team is currently testing the new audio player.',
      affirmativeId: 'Tim teknik kami saat ini sedang menguji pemutar audio yang baru.',
      negative: 'I am not taking extra classes this semester.',
      negativeId: 'Saya tidak sedang mengambil kelas tambahan semester ini.',
      interrogative: 'Are you preparing the slides for tomorrow’s workshop?',
      interrogativeId: 'Apakah kamu sedang menyiapkan salindia untuk lokakarya besok?',
    },
    commonMistakes: [
      {
        wrong: 'I am knowing the answer to that question.',
        right: 'I know the answer to that question.',
        explanation: 'Stative verbs (know, believe, understand, love, want, own) menyatakan kondisi mental/kepemilikan sehingga tidak dipakai dalam bentuk continuous.',
      },
    ],
    comparisons: [
      {
        versus: 'Present Continuous vs. Simple Present',
        difference:
          'Gunakan Present Continuous untuk aksi sementara yang sedang berlangsung ("I am working from a cafe today") dan Simple Present untuk rutinitas permanen ("I work at an office downtown").',
      },
    ],
    quiz: [
      {
        id: 't02-q1',
        type: 'multiple-choice',
        prompt: 'Please keep your voice down; the candidates ___ their speaking test right now.',
        options: [
          { id: 'a', text: 'take' },
          { id: 'b', text: 'are taking' },
          { id: 'c', text: 'took' },
          { id: 'd', text: 'have taken' },
        ],
        correctOptionId: 'b',
        explanation: 'Penanda waktu "right now" dan konteks sedang berlangsung memakai Present Continuous ("are taking").',
      },
      {
        id: 't02-q2',
        type: 'multiple-choice',
        prompt: 'Manakah kalimat yang TIDAK tepat secara tata bahasa?',
        options: [
          { id: 'a', text: 'She is writing an academic essay at the moment.' },
          { id: 'b', text: 'We are flying to Singapore tomorrow morning.' },
          { id: 'c', text: 'He is believing everything you say.' },
          { id: 'd', text: 'The weather is getting warmer this month.' },
        ],
        correctOptionId: 'c',
        explanation: '"Believe" adalah stative verb sehingga harus memakai Simple Present ("He believes...").',
      },
      {
        id: 't02-q3',
        type: 'multiple-choice',
        prompt: 'What ___ your team ___ on this quarter?',
        options: [
          { id: 'a', text: 'do / working' },
          { id: 'b', text: 'is / working' },
          { id: 'c', text: 'are / work' },
          { id: 'd', text: 'does / working' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek tunggal "your team" memakai "is" + V-ing ("working").',
      },
      {
        id: 't02-q4',
        type: 'multiple-choice',
        prompt: 'Ejaan V-ing yang benar untuk kata kerja "plan" dan "write" adalah:',
        options: [
          { id: 'a', text: 'planing / writeing' },
          { id: 'b', text: 'planning / writing' },
          { id: 'c', text: 'planning / writting' },
          { id: 'd', text: 'planing / writing' },
        ],
        correctOptionId: 'b',
        explanation: 'Kata berpola CVC 1 suku kata menggandakan konsonan akhir ("planning"); kata berakhiran -e membuang -e ("writing").',
      },
      {
        id: 't02-q5',
        type: 'multiple-choice',
        prompt: 'She usually drives to work, but today she ___ the metro.',
        options: [
          { id: 'a', text: 'takes' },
          { id: 'b', text: 'took' },
          { id: 'c', text: 'is taking' },
          { id: 'd', text: 'has taking' },
        ],
        correctOptionId: 'c',
        explanation: 'Kontras antara kebiasaan ("usually drives") dan situasi sementara hari ini ("today she is taking").',
      },
    ],
  },

  // =========================================================================
  // 3. PRESENT PERFECT
  // =========================================================================
  {
    id: 'present-perfect',
    code: 'T-03',
    name: 'Present Perfect',
    group: 'Present',
    aspect: 'Perfect',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    timelineType: 'past-to-present',
    timelineNote: 'Menghubungkan aksi di masa lalu (waktu tidak spesifik) dengan hasil atau relevansinya di titik NOW.',
    objectives: [
      'Menyatakan pengalaman hidup tanpa menyebut kapan tepatnya terjadi.',
      'Menyatakan aksi yang baru saja selesai atau yang hasilnya terasa sekarang.',
      'Membedakan "since" (titik awal) dan "for" (durasi) serta "been" vs "gone".',
    ],
    summary: 'Jembatan antara masa lalu dan masa kini: pengalaman, pencapaian, atau aksi yang berdampak pada saat ini.',
    explanation:
      'Present Perfect (have/has + V3) berfokus pada HASIL saat ini atau PENGALAMAN hingga detik ini, bukan pada kapan persisnya peristiwa itu terjadi di masa lalu. Begitu Anda menyebutkan waktu lampau yang sudah selesai dan spesifik (yesterday, in 2021, two days ago), Anda WAJIB beralih ke Simple Past.',
    functions: [
      'Pengalaman hidup hingga kini: "I have visited Kyoto twice."',
      'Aksi yang baru selesai dan berdampak sekarang: "She has just submitted the final report."',
      'Keadaan yang dimulai di masa lalu dan masih berlanjut hingga kini: "We have lived here for five years."',
    ],
    formulas: {
      affirmative: 'S + have/has + V3 + O',
      negative: 'S + have/has + not + V3 + O',
      interrogative: 'Have/Has + S + V3 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + have/has + V3 ("They have completed the course.")',
      nominal: 'S + have/has + been + Noun/Adj/Prep ("He has been an educator since 2018.")',
    },
    timeMarkers: ['already', 'yet', 'just', 'ever', 'never', 'recently', 'so far', 'since', 'for'],
    examples: {
      affirmative: 'Researchers have discovered a strong link between daily reading and fluency.',
      affirmativeId: 'Para peneliti telah menemukan kaitan kuat antara membaca harian dan kefasihan.',
      negative: 'We have not finalized the travel itinerary yet.',
      negativeId: 'Kami belum memfinalisasi rencana perjalanan tersebut.',
      interrogative: 'Have you ever attended an international design symposium?',
      interrogativeId: 'Apakah kamu pernah menghadiri simposium desain internasional?',
      nominalExample: 'She has been the lead editor for six years.',
      nominalExampleId: 'Dia telah menjadi editor utama selama enam tahun.',
    },
    commonMistakes: [
      {
        wrong: 'I have graduated from university in 2022.',
        right: 'I graduated from university in 2022.',
        explanation: 'Karena ada keterangan waktu lampau spesifik yang sudah selesai ("in 2022"), wajib gunakan Simple Past.',
      },
    ],
    comparisons: [
      {
        versus: 'Present Perfect vs. Simple Past',
        difference:
          'Present Perfect fokus pada hasil kini atau waktu yang belum selesai ("I have written three emails today"); Simple Past fokus pada peristiwa lampau yang waktunya sudah tuntas ("I wrote three emails yesterday").',
      },
    ],
    quiz: [
      {
        id: 't03-q1',
        type: 'multiple-choice',
        prompt: 'We ___ each other since our first semester at university.',
        options: [
          { id: 'a', text: 'know' },
          { id: 'b', text: 'knew' },
          { id: 'c', text: 'have known' },
          { id: 'd', text: 'are knowing' },
        ],
        correctOptionId: 'c',
        explanation: 'Keadaan dari masa lalu hingga sekarang dengan "since" memakai Present Perfect ("have known", karena "know" stative verb).',
      },
      {
        id: 't03-q2',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang benar secara tata bahasa:',
        options: [
          { id: 'a', text: 'She has arrived at the airport an hour ago.' },
          { id: 'b', text: 'She arrived at the airport an hour ago.' },
          { id: 'c', text: 'Did she ever visited Bali?' },
          { id: 'd', text: 'Have you see the updated schedule?' },
        ],
        correctOptionId: 'b',
        explanation: '"an hour ago" adalah waktu lampau spesifik yang sudah selesai, sehingga wajib memakai Simple Past ("arrived").',
      },
      {
        id: 't03-q3',
        type: 'multiple-choice',
        prompt: 'Have they reviewed the contract ___?',
        options: [
          { id: 'a', text: 'already' },
          { id: 'b', text: 'yet' },
          { id: 'c', text: 'since' },
          { id: 'd', text: 'ago' },
        ],
        correctOptionId: 'b',
        explanation: 'Di akhir kalimat tanya dan negatif Present Perfect untuk menanyakan apakah sesuatu sudah terjadi, gunakan "yet".',
      },
      {
        id: 't03-q4',
        type: 'multiple-choice',
        prompt: 'Maya isn’t at her desk—she has ___ to the bank and will be back in twenty minutes.',
        options: [
          { id: 'a', text: 'been' },
          { id: 'b', text: 'gone' },
          { id: 'c', text: 'went' },
          { id: 'd', text: 'going' },
        ],
        correctOptionId: 'b',
        explanation: '"has gone to" berarti pergi dan belum kembali; "has been to" berarti pernah mengunjungi dan sudah kembali.',
      },
      {
        id: 't03-q5',
        type: 'multiple-choice',
        prompt: 'So far this week, the team ___ four major modules.',
        options: [
          { id: 'a', text: 'completes' },
          { id: 'b', text: 'has completed' },
          { id: 'c', text: 'had completed' },
          { id: 'd', text: 'was completing' },
        ],
        correctOptionId: 'b',
        explanation: '"So far this week" menandakan periode yang masih berlangsung hingga kini, memakai Present Perfect.',
      },
    ],
  },

  // =========================================================================
  // 4. PRESENT PERFECT CONTINUOUS
  // =========================================================================
  {
    id: 'present-perfect-continuous',
    code: 'T-04',
    name: 'Present Perfect Continuous',
    group: 'Present',
    aspect: 'Perfect Continuous',
    cefr: 'B1–B2',
    level: 'Intermediate (B1–B2)',
    timelineType: 'duration-to-present',
    timelineNote: 'Menyoroti durasi aktivitas yang dimulai di masa lalu dan terus berlangsung tanpa putus hingga titik NOW.',
    objectives: [
      'Menekankan lamanya suatu aktivitas yang dimulai di masa lalu dan masih berlanjut sekarang.',
      'Menjelaskan bukti fisik saat ini dari aktivitas yang baru saja berhenti.',
    ],
    summary: 'Menekankan durasi dan proses berkelanjutan dari suatu aktivitas yang bermula di masa lalu hingga saat ini.',
    explanation:
      'Present Perfect Continuous (have/has + been + V-ing) berfokus pada PROSES dan DURASI ("How long?"), bukan sekadar jumlah hasil. Sangat sering dipakai bersama "for" dan "since" untuk menjawab berapa lama seseorang telah melakukan sesuatu hingga saat ini.',
    functions: [
      'Menekankan durasi aktivitas yang masih berjalan: "I have been studying English for two hours."',
      'Aktivitas yang baru berhenti namun jejaknya terlihat sekarang: "It has been raining—the pavement is wet."',
    ],
    formulas: {
      affirmative: 'S + have/has + been + V-ing + O',
      negative: 'S + have/has + not + been + V-ing + O',
      interrogative: 'Have/Has + S + been + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + have/has + been + V-ing ("She has been practicing for forty minutes.")',
      nominal: 'Tidak memiliki bentuk nominal terpisah; untuk keadaan/profesi berdurasi digunakan Present Perfect Nominal ("has been a teacher for 5 years").',
    },
    timeMarkers: ['for two hours', 'since morning', 'all day', 'lately', 'how long'],
    examples: {
      affirmative: 'She has been practicing pronunciation shadowing for forty minutes.',
      affirmativeId: 'Dia telah berlatih menirukan pelafalan selama empat puluh menit.',
      negative: 'They have not been waiting at the departure gate for long.',
      negativeId: 'Mereka belum lama menunggu di gerbang keberangkatan.',
      interrogative: 'How long have you been working on this research paper?',
      interrogativeId: 'Sudah berapa lama kamu mengerjakan makalah riset ini?',
    },
    commonMistakes: [
      {
        wrong: 'I am learning English since 2023.',
        right: 'I have been learning English since 2023.',
        explanation: 'Aktivitas yang dimulai di masa lalu ("since 2023") dan berlanjut hingga sekarang wajib memakai Present Perfect Continuous, bukan Present Continuous biasa.',
      },
    ],
    comparisons: [
      {
        versus: 'Present Perfect Continuous vs. Present Perfect',
        difference:
          'Present Perfect Continuous menekankan durasi proses ("I have been reading for two hours"); Present Perfect menekankan hasil kuantitas/selesai ("I have read three chapters").',
      },
    ],
    quiz: [
      {
        id: 't04-q1',
        type: 'multiple-choice',
        prompt: 'You look exhausted! What ___ you ___ all afternoon?',
        options: [
          { id: 'a', text: 'are / doing' },
          { id: 'b', text: 'have / been doing' },
          { id: 'c', text: 'did / do' },
          { id: 'd', text: 'had / been doing' },
        ],
        correctOptionId: 'b',
        explanation: 'Menanyakan aktivitas berkelanjutan sepanjang siang yang hasilnya terlihat sekarang ("You look exhausted") memakai Present Perfect Continuous.',
      },
      {
        id: 't04-q2',
        type: 'multiple-choice',
        prompt: 'Dr. Rina ___ at this university since 2019.',
        options: [
          { id: 'a', text: 'is teaching' },
          { id: 'b', text: 'has been teaching' },
          { id: 'c', text: 'teaches' },
          { id: 'd', text: 'was teaching' },
        ],
        correctOptionId: 'b',
        explanation: 'Aktivitas yang berlangsung terus sejak 2019 hingga sekarang memakai "has been teaching".',
      },
      {
        id: 't04-q3',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang tepat untuk menanyakan durasi hingga saat ini:',
        options: [
          { id: 'a', text: 'How long are you waiting for the bus?' },
          { id: 'b', text: 'How long have you been waiting for the bus?' },
          { id: 'c', text: 'How long did you waiting for the bus?' },
          { id: 'd', text: 'How long do you been waiting for the bus?' },
        ],
        correctOptionId: 'b',
        explanation: 'Pertanyaan "How long...?" untuk aktivitas yang masih berjalan memakai "have/has + S + been + V-ing".',
      },
      {
        id: 't04-q4',
        type: 'multiple-choice',
        prompt: 'The developers ___ on the responsive layout all morning, and they are almost done.',
        options: [
          { id: 'a', text: 'have been working' },
          { id: 'b', text: 'worked' },
          { id: 'c', text: 'had worked' },
          { id: 'd', text: 'will work' },
        ],
        correctOptionId: 'a',
        explanation: 'Penanda durasi "all morning" yang masih berlangsung hingga sekarang ("almost done") memakai "have been working".',
      },
      {
        id: 't04-q5',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat negatif: "He ___ well lately because of the heavy workload."',
        options: [
          { id: 'a', text: 'hasn’t been sleeping' },
          { id: 'b', text: 'didn’t sleeping' },
          { id: 'c', text: 'isn’t been sleeping' },
          { id: 'd', text: 'haven’t been sleeping' },
        ],
        correctOptionId: 'a',
        explanation: 'Subjek tunggal "He" + hasn’t + been + V-ing dengan penanda waktu "lately".',
      },
    ],
  },

  // =========================================================================
  // 5. SIMPLE PAST
  // =========================================================================
  {
    id: 'past-simple',
    code: 'T-05',
    name: 'Simple Past',
    group: 'Past',
    aspect: 'Simple',
    cefr: 'A1–A2',
    level: 'Beginner (A1–A2)',
    timelineType: 'completed-past',
    timelineNote: 'Peristiwa selesai sepenuhnya pada titik waktu tertentu di masa lalu (sebelum NOW).',
    objectives: [
      'Menceritakan kejadian atau kebiasaan masa lalu yang sudah tuntas sepenuhnya.',
      'Menggunakan V2 pada kalimat positif serta "did/didn’t + V1" pada kalimat negatif & tanya.',
      'Membedakan pola verbal dan pola nominal (was/were).',
    ],
    summary: 'Menggambarkan tindakan atau keadaan yang dimulai dan berakhir sepenuhnya di masa lalu.',
    explanation:
      'Simple Past digunakan untuk kejadian masa lalu yang waktunya sudah selesai (yesterday, last week, in 2020, two hours ago). Pada kalimat positif verbal, kata kerja berubah menjadi V2 (regular -ed atau irregular). Pada kalimat negatif dan tanya, auxiliary "did" mengambil penanda lampau sehingga kata kerja utama kembali ke V1.',
    functions: [
      'Aksi tunggal yang selesai di masa lalu: "I sent the proposal yesterday."',
      'Rangkaian peristiwa berurutan dalam cerita: "She arrived, opened her laptop, and started writing."',
      'Kebiasaan masa lalu yang sudah berhenti: "When I was a child, I walked to school."',
    ],
    formulas: {
      affirmative: 'S + V2 + O',
      negative: 'S + did + not + V1 + O',
      interrogative: 'Did + S + V1 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + V2 | S + did not + V1 | Did + S + V1?',
      nominal: 'S + was/were + Noun/Adj/Prep | S + was/were + not + ... | Was/Were + S + ...?',
    },
    timeMarkers: ['yesterday', 'last night', 'two days ago', 'in 2021', 'earlier today'],
    examples: {
      affirmative: 'The symposium concluded with a panel on language acquisition.',
      affirmativeId: 'Simposium itu ditutup dengan panel mengenai pemerolehan bahasa.',
      negative: 'He did not attend the afternoon briefing yesterday.',
      negativeId: 'Dia tidak menghadiri pengarahan siang kemarin.',
      interrogative: 'Did the committee approve the revised syllabus?',
      interrogativeId: 'Apakah komite menyetujui silabus yang telah direvisi?',
      nominalExample: 'The airport terminal was remarkably quiet last night.',
      nominalExampleId: 'Terminal bandara itu sangat tenang tadi malam.',
    },
    commonMistakes: [
      {
        wrong: 'Did you saw the keynote speaker yesterday?',
        right: 'Did you see the keynote speaker yesterday?',
        explanation: 'Setelah "Did", kata kerja wajib kembali ke bentuk dasar V1 ("see", bukan "saw").',
      },
    ],
    comparisons: [
      {
        versus: 'Simple Past vs. Past Continuous',
        difference:
          'Simple Past menyatakan peristiwa singkat/selesai ("The phone rang"), sedangkan Past Continuous menggambarkan aktivitas yang sedang berlangsung sebagai latar belakang ("I was taking notes when the phone rang").',
      },
    ],
    quiz: [
      {
        id: 't05-q1',
        type: 'multiple-choice',
        prompt: 'We ___ a productive workshop in Yogyakarta last month.',
        options: [
          { id: 'a', text: 'hold' },
          { id: 'b', text: 'held' },
          { id: 'c', text: 'have held' },
          { id: 'd', text: 'were hold' },
        ],
        correctOptionId: 'b',
        explanation: '"last month" adalah waktu lampau yang selesai; V2 dari "hold" adalah "held".',
      },
      {
        id: 't05-q2',
        type: 'multiple-choice',
        prompt: 'Where ___ you yesterday afternoon? I couldn’t reach you.',
        options: [
          { id: 'a', text: 'did' },
          { id: 'b', text: 'was' },
          { id: 'c', text: 'were' },
          { id: 'd', text: 'are' },
        ],
        correctOptionId: 'c',
        explanation: 'Kalimat nominal tanpa kata kerja aksi untuk subjek "you" di masa lampau memakai "were".',
      },
      {
        id: 't05-q3',
        type: 'multiple-choice',
        prompt: 'She ___ the confirmation email until this morning.',
        options: [
          { id: 'a', text: 'didn’t receive' },
          { id: 'b', text: 'didn’t received' },
          { id: 'c', text: 'not received' },
          { id: 'd', text: 'wasn’t receive' },
        ],
        correctOptionId: 'a',
        explanation: 'Bentuk negatif Simple Past verbal adalah "didn’t" + V1 ("receive").',
      },
      {
        id: 't05-q4',
        type: 'multiple-choice',
        prompt: 'Who ___ that article on syntactic structures?',
        options: [
          { id: 'a', text: 'did write' },
          { id: 'b', text: 'wrote' },
          { id: 'c', text: 'written' },
          { id: 'd', text: 'was write' },
        ],
        correctOptionId: 'b',
        explanation: 'Pada subject question ("Who" sebagai pelaku langsung), gunakan langsung V2 ("wrote") tanpa "did".',
      },
      {
        id: 't05-q5',
        type: 'multiple-choice',
        prompt: 'When I was a student, I ___ three hours every day in the library.',
        options: [
          { id: 'a', text: 'spend' },
          { id: 'b', text: 'spent' },
          { id: 'c', text: 'have spent' },
          { id: 'd', text: 'was spend' },
        ],
        correctOptionId: 'b',
        explanation: 'Kebiasaan lampau yang sudah berakhir ("When I was a student") memakai V2 ("spent").',
      },
    ],
  },

  // =========================================================================
  // 6. PAST CONTINUOUS
  // =========================================================================
  {
    id: 'past-continuous',
    code: 'T-06',
    name: 'Past Continuous',
    group: 'Past',
    aspect: 'Continuous',
    cefr: 'A2',
    level: 'Beginner (A2)',
    timelineType: 'ongoing-past',
    timelineNote: 'Aksi sedang berlangsung pada titik waktu tertentu di masa lalu atau menjadi latar belakang kejadian lain.',
    objectives: [
      'Menggambarkan aktivitas yang sedang berlangsung pada jam tertentu di masa lalu.',
      'Menggabungkan Past Continuous (aksi latar) dengan Simple Past (aksi penyela) menggunakan "when" dan "while".',
    ],
    summary: 'Menggambarkan aktivitas yang sedang dalam proses pada momen tertentu di masa lalu.',
    explanation:
      'Past Continuous (was/were + V-ing) berfungsi seperti kamera yang memotret aksi yang sedang berjalan di masa lampau. Sering dipakai berpasangan dengan Simple Past: aksi yang panjang/sedang berlangsung memakai Past Continuous ("I was drafting the report"), sedangkan kejadian tiba-tiba yang menyela memakai Simple Past ("when the power went out").',
    functions: [
      'Aksi sedang berlangsung pada jam spesifik di masa lalu: "At 9 PM last night, I was reading."',
      'Latar belakang yang disela aksi lain: "We were walking to the station when it started raining."',
      'Dua aksi berlangsung paralel bersamaan di masa lalu: "While I was cooking, she was setting the table."',
    ],
    formulas: {
      affirmative: 'S + was/were + V-ing + O',
      negative: 'S + was/were + not + V-ing + O',
      interrogative: 'Was/Were + S + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + was/were + V-ing ("They were preparing the slides.")',
      nominal: 'Umumnya memakai Simple Past nominal ("was/were + adj/noun"), kecuali untuk perilaku sementara ("He was being overly cautious").',
    },
    timeMarkers: ['while', 'when', 'at 8 PM last night', 'this time yesterday', 'all afternoon'],
    examples: {
      affirmative: 'I was drafting the executive summary when the call connected.',
      affirmativeId: 'Saya sedang menyusun ringkasan eksekutif ketika panggilan terhubung.',
      negative: 'They were not expecting the flight schedule to change.',
      negativeId: 'Mereka tidak sedang menduga jadwal penerbangan akan berubah.',
      interrogative: 'What were you discussing before the session started?',
      interrogativeId: 'Apa yang sedang kalian bahas sebelum sesi dimulai?',
    },
    commonMistakes: [
      {
        wrong: 'While I walked to work, I saw my former professor.',
        right: 'While I was walking to work, I saw my former professor.',
        explanation: 'Setelah "while" untuk aktivitas latar yang sedang berlangsung, gunakan Past Continuous ("was walking").',
      },
    ],
    comparisons: [
      {
        versus: 'Past Continuous vs. Simple Past',
        difference:
          '"When I arrived, they were having dinner" (mereka sudah mulai makan sebelum saya tiba) vs. "When I arrived, they had dinner" (mereka baru mulai makan setelah saya tiba).',
      },
    ],
    quiz: [
      {
        id: 't06-q1',
        type: 'multiple-choice',
        prompt: 'At 10:30 AM yesterday, we ___ a usability test with five learners.',
        options: [
          { id: 'a', text: 'conducted' },
          { id: 'b', text: 'were conducting' },
          { id: 'c', text: 'are conducting' },
          { id: 'd', text: 'had conduct' },
        ],
        correctOptionId: 'b',
        explanation: 'Jam spesifik di masa lalu ("At 10:30 AM yesterday") menunjukkan aksi sedang berlangsung → Past Continuous.',
      },
      {
        id: 't06-q2',
        type: 'multiple-choice',
        prompt: 'While Adrian ___ the slides, Clara ___ the audio script.',
        options: [
          { id: 'a', text: 'designed / was checking' },
          { id: 'b', text: 'was designing / was checking' },
          { id: 'c', text: 'is designing / checked' },
          { id: 'd', text: 'designs / checks' },
        ],
        correctOptionId: 'b',
        explanation: 'Dua aktivitas yang berlangsung bersamaan secara paralel di masa lalu memakai Past Continuous keduanya.',
      },
      {
        id: 't06-q3',
        type: 'multiple-choice',
        prompt: 'She ___ her notes when the fire alarm suddenly went off.',
        options: [
          { id: 'a', text: 'reviewed' },
          { id: 'b', text: 'was reviewing' },
          { id: 'c', text: 'has reviewed' },
          { id: 'd', text: 'will review' },
        ],
        correctOptionId: 'b',
        explanation: 'Aksi yang sedang berjalan saat disela oleh "went off" memakai "was reviewing".',
      },
      {
        id: 't06-q4',
        type: 'multiple-choice',
        prompt: '___ it ___ when you left the hotel this morning?',
        options: [
          { id: 'a', text: 'Did / raining' },
          { id: 'b', text: 'Was / raining' },
          { id: 'c', text: 'Were / raining' },
          { id: 'd', text: 'Is / raining' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek "it" (cuaca) pada Past Continuous tanya memakai "Was it raining...?".',
      },
      {
        id: 't06-q5',
        type: 'multiple-choice',
        prompt: 'They ___ attention during the announcement, so they missed the gate change.',
        options: [
          { id: 'a', text: 'weren’t paying' },
          { id: 'b', text: 'wasn’t paying' },
          { id: 'c', text: 'didn’t paying' },
          { id: 'd', text: 'aren’t paying' },
        ],
        correctOptionId: 'a',
        explanation: 'Subjek jamak "They" memakai "weren’t" + V-ing ("paying").',
      },
    ],
  },

  // =========================================================================
  // 7. PAST PERFECT
  // =========================================================================
  {
    id: 'past-perfect',
    code: 'T-07',
    name: 'Past Perfect',
    group: 'Past',
    aspect: 'Perfect',
    cefr: 'B1–B2',
    level: 'Intermediate (B1–B2)',
    timelineType: 'prior-past',
    timelineNote: 'Menunjukkan peristiwa yang SUDAH selesai LEBIH DULU sebelum peristiwa masa lalu lainnya terjadi ("past before the past").',
    objectives: [
      'Mengurutkan dua kejadian di masa lalu secara logis tanpa kebingungan kronologi.',
      'Menggunakan Past Perfect dalam klausa "by the time", "before", "after", dan Reported Speech.',
    ],
    summary: 'Menandai peristiwa masa lalu yang telah rampung sebelum titik waktu atau peristiwa masa lalu berikutnya.',
    explanation:
      'Past Perfect (had + V3) disebut sebagai "the past before the past". Ketika ada dua kejadian di masa lampau, kejadian yang terjadi LEBIH AWAL memakai Past Perfect (had + V3), sedangkan kejadian yang menyusul kemudian memakai Simple Past (V2). Jika hanya ada satu kejadian masa lalu tanpa perbandingan titik waktu lampau lain, cukup pakai Simple Past.',
    functions: [
      'Menunjukkan urutan kronologis masa lalu: "By the time we arrived, the lecture had already started."',
      'Menjelaskan alasan kondisi di masa lalu: "She was confident because she had prepared thoroughly."',
      'Pengandaian masa lalu (Type 3 Conditional): "If he had checked the map..."',
    ],
    formulas: {
      affirmative: 'S + had + V3 + O',
      negative: 'S + had + not + V3 + O',
      interrogative: 'Had + S + V3 + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + had + V3 ("The guests had left.")',
      nominal: 'S + had + been + Noun/Adj/Prep ("He had been exhausted before the break.")',
    },
    timeMarkers: ['by the time', 'before', 'after', 'already', 'never ... before', 'until then'],
    examples: {
      affirmative: 'By the time the keynote began, all delegates had registered.',
      affirmativeId: 'Pada saat pidato utama dimulai, seluruh delegasi telah mendaftar.',
      negative: 'She had not encountered that idiomatic phrase before the trip.',
      negativeId: 'Dia belum pernah menjumpai frasa idiomatik itu sebelum perjalanan tersebut.',
      interrogative: 'Had they backed up the dataset before the server rebooted?',
      interrogativeId: 'Apakah mereka sudah mencadangkan dataset sebelum server dimulai ulang?',
    },
    commonMistakes: [
      {
        wrong: 'Yesterday I had eaten lunch at 12 PM.',
        right: 'Yesterday I ate lunch at 12 PM.',
        explanation: 'Jangan memakai Past Perfect untuk satu peristiwa masa lalu tunggal tanpa peristiwa pembanding sesudahnya.',
      },
    ],
    comparisons: [
      {
        versus: 'Past Perfect vs. Simple Past',
        difference:
          '"When I got to the station, the train left" (kereta berangkat setelah/saat saya tiba) vs. "When I got to the station, the train had left" (kereta sudah berangkat lebih dulu sebelum saya tiba).',
      },
    ],
    quiz: [
      {
        id: 't07-q1',
        type: 'multiple-choice',
        prompt: 'By the time we reached the theater, the film ___ already ___.',
        options: [
          { id: 'a', text: 'has / started' },
          { id: 'b', text: 'had / started' },
          { id: 'c', text: 'was / starting' },
          { id: 'd', text: 'did / start' },
        ],
        correctOptionId: 'b',
        explanation: 'Film mulai lebih dulu sebelum "we reached" (V2), sehingga memakai Past Perfect ("had started").',
      },
      {
        id: 't07-q2',
        type: 'multiple-choice',
        prompt: 'She realized she ___ her boarding pass at the hotel.',
        options: [
          { id: 'a', text: 'leaves' },
          { id: 'b', text: 'had left' },
          { id: 'c', text: 'has left' },
          { id: 'd', text: 'was leaving' },
        ],
        correctOptionId: 'b',
        explanation: 'Meninggalkan boarding pass terjadi sebelum ia menyadarinya ("realized"), sehingga memakai "had left".',
      },
      {
        id: 't07-q3',
        type: 'multiple-choice',
        prompt: 'Before moving to London in 2023, he ___ never ___ abroad.',
        options: [
          { id: 'a', text: 'has / lived' },
          { id: 'b', text: 'had / lived' },
          { id: 'c', text: 'did / live' },
          { id: 'd', text: 'was / living' },
        ],
        correctOptionId: 'b',
        explanation: 'Pengalaman sebelum titik masa lalu tertentu ("Before moving... in 2023") memakai Past Perfect.',
      },
      {
        id: 't07-q4',
        type: 'multiple-choice',
        prompt: 'After they ___ the agreement, they shook hands.',
        options: [
          { id: 'a', text: 'had signed' },
          { id: 'b', text: 'sign' },
          { id: 'c', text: 'have signed' },
          { id: 'd', text: 'are signing' },
        ],
        correctOptionId: 'a',
        explanation: 'Menandatangani perjanjian terjadi lebih dulu sebelum berjabat tangan ("shook hands").',
      },
      {
        id: 't07-q5',
        type: 'multiple-choice',
        prompt: 'The room was spotless because the staff ___ it earlier.',
        options: [
          { id: 'a', text: 'have cleaned' },
          { id: 'b', text: 'had cleaned' },
          { id: 'c', text: 'are cleaning' },
          { id: 'd', text: 'clean' },
        ],
        correctOptionId: 'b',
        explanation: 'Pembersihan terjadi sebelum kondisi ruangan ditemukan bersih ("was spotless").',
      },
    ],
  },

  // =========================================================================
  // 8. PAST PERFECT CONTINUOUS
  // =========================================================================
  {
    id: 'past-perfect-continuous',
    code: 'T-08',
    name: 'Past Perfect Continuous',
    group: 'Past',
    aspect: 'Perfect Continuous',
    cefr: 'B2',
    level: 'Intermediate (B2)',
    timelineType: 'duration-before-past',
    timelineNote: 'Mengukur durasi aktivitas yang berlangsung terus-menerus hingga titik waktu tertentu di masa lalu.',
    objectives: [
      'Menyatakan berapa lama suatu aktivitas telah berlangsung sebelum kejadian masa lalu lain terjadi.',
      'Menjelaskan sebab kondisi lelah/basah/sibuk di masa lampau.',
    ],
    summary: 'Menyoroti durasi berkelanjutan suatu aktivitas yang berlangsung hingga sebuah titik referensi di masa lalu.',
    explanation:
      'Past Perfect Continuous (had + been + V-ing) adalah padanan lampau dari Present Perfect Continuous. Tense ini menjawab pertanyaan "How long had it been happening before X happened?"—menekankan durasi dan kesinambungan sebelum titik waktu masa lalu.',
    functions: [
      'Durasi sebelum kejadian lampau lain: "They had been negotiating for three hours before reaching a deal."',
      'Penyebab kondisi di masa lalu: "Her eyes were red because she had been reading all night."',
    ],
    formulas: {
      affirmative: 'S + had + been + V-ing + O',
      negative: 'S + had + not + been + V-ing + O',
      interrogative: 'Had + S + been + V-ing + O?',
    },
    verbalNominalPatterns: {
      verbal: 'S + had + been + V-ing ("We had been waiting for 40 minutes when the train arrived.")',
      nominal: 'Tidak memiliki bentuk nominal continuous; gunakan Past Perfect Nominal ("had been a manager for 3 years").',
    },
    timeMarkers: ['for two hours before', 'since dawn until', 'all morning before', 'how long ... when'],
    examples: {
      affirmative: 'The team had been iterating on the prototype for months before launch.',
      affirmativeId: 'Tim tersebut telah mengiterasi purwarupanya selama berbulan-bulan sebelum peluncuran.',
      negative: 'He had not been sleeping well prior to the examination week.',
      negativeId: 'Dia tidak tidur dengan nyenyak menjelang pekan ujian.',
      interrogative: 'How long had you been working there when you received the promotion?',
      interrogativeId: 'Sudah berapa lama kamu bekerja di sana ketika kamu mendapat promosi?',
    },
    commonMistakes: [
      {
        wrong: 'We were waiting for an hour before the doctor finally called us.',
        right: 'We had been waiting for an hour before the doctor finally called us.',
        explanation: 'Saat menekankan durasi ("for an hour") sebelum kejadian lampau lain ("called us"), gunakan Past Perfect Continuous.',
      },
    ],
    comparisons: [
      {
        versus: 'Past Perfect Continuous vs. Past Continuous',
        difference:
          'Past Continuous hanya menyatakan aksi sedang berjalan di satu titik lalu ("I was studying when he called"); Past Perfect Continuous mengukur total durasi hingga titik itu ("I had been studying for two hours when he called").',
      },
    ],
    quiz: [
      {
        id: 't08-q1',
        type: 'multiple-choice',
        prompt: 'They ___ for nearly forty minutes when the boarding announcement finally came.',
        options: [
          { id: 'a', text: 'have been queuing' },
          { id: 'b', text: 'had been queuing' },
          { id: 'c', text: 'are queuing' },
          { id: 'd', text: 'queue' },
        ],
        correctOptionId: 'b',
        explanation: 'Durasi "for nearly forty minutes" sebelum kejadian lampau ("finally came") memakai Past Perfect Continuous.',
      },
      {
        id: 't08-q2',
        type: 'multiple-choice',
        prompt: 'The streets were flooded because it ___ heavily for two days.',
        options: [
          { id: 'a', text: 'had been raining' },
          { id: 'b', text: 'has been raining' },
          { id: 'c', text: 'was rain' },
          { id: 'd', text: 'rains' },
        ],
        correctOptionId: 'a',
        explanation: 'Penyebab berkelanjutan dari kondisi masa lalu ("were flooded") memakai "had been raining".',
      },
      {
        id: 't08-q3',
        type: 'multiple-choice',
        prompt: 'How long ___ she ___ English before she moved to Melbourne?',
        options: [
          { id: 'a', text: 'has / been studying' },
          { id: 'b', text: 'had / been studying' },
          { id: 'c', text: 'was / studying' },
          { id: 'd', text: 'did / been studying' },
        ],
        correctOptionId: 'b',
        explanation: 'Durasi belajar sebelum pindah di masa lalu ("moved") memakai "had she been studying".',
      },
      {
        id: 't08-q4',
        type: 'multiple-choice',
        prompt: 'He ___ very hard all semester, so he passed the exam with ease.',
        options: [
          { id: 'a', text: 'had been studying' },
          { id: 'b', text: 'has been studying' },
          { id: 'c', text: 'is studying' },
          { id: 'd', text: 'studies' },
        ],
        correctOptionId: 'a',
        explanation: 'Proses berkelanjutan sebelum hasil masa lalu ("passed") memakai Past Perfect Continuous.',
      },
      {
        id: 't08-q5',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang tepat secara tata bahasa:',
        options: [
          { id: 'a', text: 'I had been knowing him for five years before he left.' },
          { id: 'b', text: 'I had known him for five years before he left.' },
          { id: 'c', text: 'I had been know him for five years.' },
          { id: 'd', text: 'I was knowing him for five years.' },
        ],
        correctOptionId: 'b',
        explanation: '"Know" adalah stative verb sehingga tidak memakai bentuk -ing; gunakan Past Perfect Simple ("had known").',
      },
    ],
  },
];
