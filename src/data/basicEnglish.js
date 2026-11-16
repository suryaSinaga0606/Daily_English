/**
 * BASIC ENGLISH CURRICULUM (CEFR A1 Foundation)
 * 15 foundational topics ordered progressively for absolute beginners.
 */
export const BASIC_ENGLISH_TOPICS = [
  {
    id: 'basic-01',
    slug: 'english-alphabet',
    title: '1. English Alphabet (Alfabet Bahasa Inggris)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: [],
    objectives: [
      'Mengenal 26 huruf alfabet bahasa Inggris (A–Z) beserta pelafalan standarnya.',
      'Membedakan huruf vokal (vowels: A, E, I, O, U) dan konsonan (consonants).',
      'Mengeja nama pribadi atau kata sederhana secara lisan.',
    ],
    explanation:
      'Bahasa Inggris menggunakan 26 huruf Latin yang sama dengan bahasa Indonesia, namun cara pelafalannya berbeda jauh. Lima huruf utama—A (/eɪ/), E (/iː/), I (/aɪ/), O (/oʊ/), dan U (/juː/)—disebut vowels (vokal), sedangkan 21 huruf lainnya adalah consonants (konsonan). Menguasai pelafalan alfabet sangat penting saat Anda perlu mengeja nama, alamat email, atau kode reservasi di telepon.',
    formula: 'Vowels: A /eɪ/ · E /iː/ · I /aɪ/ · O /oʊ/ · U /juː/',
    examples: [
      {
        en: 'Could you spell your last name, please? — Yes, it is W-I-J-A-Y-A.',
        id: 'Bisakah Anda mengeja nama belakang Anda? — Ya, W-I-J-A-Y-A.',
        annotation: 'W (/ˈdʌb.əl.juː/) · I (/aɪ/) · J (/dʒeɪ/) · A (/eɪ/) · Y (/waɪ/) · A (/eɪ/)',
      },
      {
        en: 'The word "apple" starts with the vowel A.',
        id: 'Kata "apple" diawali dengan huruf vokal A.',
        annotation: 'A pada awal kata "apple" dibaca /æ/, berbeda dengan nama hurufnya /eɪ/.',
      },
    ],
    notes:
      'Hati-hati dengan pasangan huruf yang sering tertukar bagi penutur bahasa Indonesia: E (/iː/) vs I (/aɪ/), G (/dʒiː/) vs J (/dʒeɪ/), serta C (/siː/) vs S (/es/).',
    commonMistakes: [
      {
        wrong: 'Membaca huruf "E" sebagai /e/ dan "I" sebagai /i/.',
        right: 'Huruf "E" dibaca /iː/ (seperti "i" panjang) dan "I" dibaca /aɪ/ (seperti "ai").',
        explanation: 'Dalam ejaan bahasa Inggris, bunyi huruf E dan I berkebalikan dari pelafalan huruf di bahasa Indonesia.',
      },
    ],
    quiz: [
      {
        id: 'basic-01-q1',
        type: 'multiple-choice',
        prompt: 'Huruf manakah yang dilafalkan /dʒeɪ/ dalam alfabet bahasa Inggris?',
        options: [
          { id: 'a', text: 'G' },
          { id: 'b', text: 'J' },
          { id: 'c', text: 'Y' },
          { id: 'd', text: 'Z' },
        ],
        correctOptionId: 'b',
        explanation: 'Huruf J dilafalkan /dʒeɪ/ ("jei"), sedangkan G dilafalkan /dʒiː/ ("ji").',
      },
      {
        id: 'basic-01-q2',
        type: 'multiple-choice',
        prompt: 'Manakah yang merupakan kelompok huruf vokal (vowels) dalam bahasa Inggris?',
        options: [
          { id: 'a', text: 'A, E, I, O, U' },
          { id: 'b', text: 'A, E, I, O, Y' },
          { id: 'c', text: 'B, C, D, F, G' },
          { id: 'd', text: 'A, I, U, W, Y' },
        ],
        correctOptionId: 'a',
        explanation: 'Lima huruf vokal utama dalam bahasa Inggris adalah A, E, I, O, dan U.',
      },
    ],
    relatedLessons: ['basic-02', 'basic-13'],
  },
  {
    id: 'basic-02',
    slug: 'pronunciation-basics',
    title: '2. Pronunciation Basics (Dasar Pelafalan & IPA)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 12,
    prerequisites: ['basic-01'],
    objectives: [
      'Memahami bahwa ejaan bahasa Inggris tidak selalu sama dengan bunyinya.',
      'Mengenal bunyi khas bahasa Inggris seperti /θ/ (think), /ð/ (this), dan /ʃ/ (she).',
      'Memahami konsep panjang-pendek vokal dan penekanan suku kata (word stress).',
    ],
    explanation:
      'Tidak seperti bahasa Indonesia yang bersifat fonetis (satu huruf umumnya satu bunyi), bahasa Inggris memiliki 44 bunyi (phonemes) yang direpresentasikan oleh 26 huruf. Simbol fonetik IPA (International Phonetic Alphabet) di dalam kamus membantu Anda mengetahui cara membaca kata secara akurat tanpa menebak-nebak.',
    formula: 'th (voiceless) = /θ/ (think) | th (voiced) = /ð/ (this) | sh = /ʃ/ (shop)',
    examples: [
      {
        en: 'I think this theory is very thorough.',
        id: 'Saya pikir teori ini sangat menyeluruh.',
        annotation: 'think /θɪŋk/ · this /ðɪs/ · theory /ˈθɪə.ri/ · thorough /ˈθʌr.ə/',
      },
      {
        en: 'Please leave the ship before it leaves the sheep.',
        id: 'Silakan tinggalkan kapal sebelum meninggalkan domba-domba itu.',
        annotation: 'ship /ʃɪp/ (pendek) vs. sheep /ʃiːp/ (panjang)',
      },
    ],
    notes:
      'Tanda titik dua (ː) pada transkripsi IPA menandakan bunyi vokal panjang, sedangkan tanda petik atas (ˈ) menunjukkan suku kata yang mendapat tekanan utama.',
    commonMistakes: [
      {
        wrong: 'Mengucapkan "think" menjadi /tɪŋk/ (seperti huruf T biasa).',
        right: 'Letakkan ujung lidah sedikit di antara gigi atas dan bawah untuk bunyi /θɪŋk/.',
        explanation: 'Bunyi /θ/ dan /t/ membedakan arti kata, misalnya "thank" (terima kasih) vs "tank" (tangki).',
      },
    ],
    quiz: [
      {
        id: 'basic-02-q1',
        type: 'multiple-choice',
        prompt: 'Simbol IPA /iː/ pada kata "sheep" (/ʃiːp/) menunjukkan:',
        options: [
          { id: 'a', text: 'Bunyi vokal "i" yang diucapkan pendek dan cepat' },
          { id: 'b', text: 'Bunyi vokal "i" yang diucapkan panjang' },
          { id: 'c', text: 'Huruf "e" yang tidak dibaca (silent letter)' },
          { id: 'd', text: 'Tekanan kata di akhir suku kata' },
        ],
        correctOptionId: 'b',
        explanation: 'Tanda (ː) pada simbol IPA selalu menandakan bunyi vokal panjang.',
      },
      {
        id: 'basic-02-q2',
        type: 'multiple-choice',
        prompt: 'Kata manakah yang diawali bunyi /ð/ (lidah di antara gigi dengan getaran suara)?',
        options: [
          { id: 'a', text: 'Table' },
          { id: 'b', text: 'This' },
          { id: 'c', text: 'Three' },
          { id: 'd', text: 'Tea' },
        ],
        correctOptionId: 'b',
        explanation: '"This" (/ðɪs/) menggunakan bunyi bersuara /ð/, sedangkan "three" menggunakan /θ/ tanpa getaran.',
      },
    ],
    relatedLessons: ['basic-01', 'basic-03'],
  },
  {
    id: 'basic-03',
    slug: 'numbers',
    title: '3. Numbers (Angka Kardinal & Ordinal)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 12,
    prerequisites: ['basic-01'],
    objectives: [
      'Membedakan Cardinal Numbers (1, 2, 3...) untuk jumlah dan Ordinal Numbers (1st, 2nd, 3rd...) untuk urutan.',
      'Mengucapkan angka belasan (-teen) dan puluhan (-ty) dengan penekanan yang tepat.',
      'Menyebutkan nomor telepon, harga, dan lantai gedung dengan benar.',
    ],
    explanation:
      'Bahasa Inggris membagi angka menjadi dua fungsi utama: Cardinal Numbers (one, two, three) digunakan untuk menghitung jumlah, usia, dan harga; sedangkan Ordinal Numbers (first, second, third, fourth) digunakan untuk menyatakan urutan, peringkat, tanggal, dan lantai gedung.',
    formula: 'Cardinal: 1–19, 20–90 (-ty), 100 (hundred) | Ordinal: 1st, 2nd, 3rd, 4th–nth',
    examples: [
      {
        en: 'My office is on the third floor, room twenty-four.',
        id: 'Kantor saya berada di lantai tiga, ruang dua puluh empat.',
        annotation: 'Ordinal "third" untuk lantai/urutan; Cardinal "twenty-four" untuk nomor ruang.',
      },
      {
        en: 'There are fifteen students in the first session.',
        id: 'Ada lima belas siswa di sesi pertama.',
        annotation: 'fifteen (15) vs. fifty (50) — perhatikan tekanan bunyi akhir.',
      },
    ],
    notes:
      'Untuk membedakan belasan (13–19) dan puluhan (30–90) saat berbicara: angka belasan ditekan pada suku kata akhir (thir-TEEN), sedangkan puluhan ditekan di awal (THIR-ty).',
    commonMistakes: [
      {
        wrong: 'She lives on the three floor.',
        right: 'She lives on the third floor.',
        explanation: 'Urutan lantai gedung wajib menggunakan ordinal number ("third", bukan "three").',
      },
    ],
    quiz: [
      {
        id: 'basic-03-q1',
        type: 'multiple-choice',
        prompt: 'Penulisan ordinal number yang tepat untuk urutan ke-21 adalah:',
        options: [
          { id: 'a', text: '21th (twenty-oneth)' },
          { id: 'b', text: '21st (twenty-first)' },
          { id: 'c', text: '21nd (twenty-second)' },
          { id: 'd', text: '21rd (twenty-third)' },
        ],
        correctOptionId: 'b',
        explanation: 'Angka berakhiran 1 (kecuali 11) selalu memakai akhiran -st ("twenty-first").',
      },
      {
        id: 'basic-03-q2',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang menggunakan angka dengan benar:',
        options: [
          { id: 'a', text: 'This is my two visit to Jakarta.' },
          { id: 'b', text: 'This is my second visit to Jakarta.' },
          { id: 'c', text: 'This is my twoth visit to Jakarta.' },
          { id: 'd', text: 'This is my twice visit to Jakarta.' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan kunjungan kedua menggunakan ordinal number "second".',
      },
    ],
    relatedLessons: ['basic-04', 'basic-05'],
  },
  {
    id: 'basic-04',
    slug: 'days-and-months',
    title: '4. Days and Months (Hari & Bulan)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-03'],
    objectives: [
      'Menyebutkan 7 hari dalam seminggu dan 12 bulan dalam setahun dengan ejaan dan huruf kapital yang benar.',
      'Menggunakan preposisi "on" untuk hari dan "in" untuk bulan.',
    ],
    explanation:
      'Dalam bahasa Inggris, nama hari (Monday–Sunday) dan nama bulan (January–December) selalu diawali huruf kapital di posisi mana pun dalam kalimat. Untuk menyatakan waktu terjadinya suatu kegiatan, gunakan preposisi "on" sebelum nama hari dan "in" sebelum nama bulan.',
    formula: 'on + Day (on Monday) | in + Month (in August)',
    examples: [
      {
        en: 'Our English class meets on Tuesday and Thursday.',
        id: 'Kelas bahasa Inggris kita bertemu pada hari Selasa dan Kamis.',
        annotation: 'Hari selalu diawali huruf kapital dan didahului preposisi "on".',
      },
      {
        en: 'The academic semester starts in September.',
        id: 'Semester akademik dimulai pada bulan September.',
        annotation: 'Bulan tanpa tanggal spesifik menggunakan preposisi "in".',
      },
    ],
    notes:
      'Perhatikan pelafalan "Wednesday" (/ˈwenz.deɪ/) — huruf "d" pertama tidak dilafalkan, dan "February" (/ˈfeb.ru.er.i/).',
    commonMistakes: [
      {
        wrong: 'My birthday is on July, and the party is in Saturday.',
        right: 'My birthday is in July, and the party is on Saturday.',
        explanation: 'Bulan berdiri sendiri memakai "in", sedangkan hari memakai "on".',
      },
    ],
    quiz: [
      {
        id: 'basic-04-q1',
        type: 'multiple-choice',
        prompt: 'Preposisi yang tepat untuk melengkapi kalimat "The workshop begins ___ Friday." adalah:',
        options: [
          { id: 'a', text: 'in' },
          { id: 'b', text: 'at' },
          { id: 'c', text: 'on' },
          { id: 'd', text: 'to' },
        ],
        correctOptionId: 'c',
        explanation: 'Nama hari selalu menggunakan preposisi "on".',
      },
      {
        id: 'basic-04-q2',
        type: 'multiple-choice',
        prompt: 'Manakah penulisan yang benar secara ejaan dan huruf kapital?',
        options: [
          { id: 'a', text: 'We will travel in november.' },
          { id: 'b', text: 'We will travel on November.' },
          { id: 'c', text: 'We will travel in November.' },
          { id: 'd', text: 'We will travel at november.' },
        ],
        correctOptionId: 'c',
        explanation: 'Bulan memakai "in" dan huruf pertama "November" wajib kapital.',
      },
    ],
    relatedLessons: ['basic-03', 'basic-05'],
  },
  {
    id: 'basic-05',
    slug: 'time-and-dates',
    title: '5. Time and Dates (Jam & Tanggal)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 14,
    prerequisites: ['basic-03', 'basic-04'],
    objectives: [
      'Menyatakan waktu dengan sistem digital (07:30 -> seven thirty) maupun analog (past / to).',
      'Memahami penggunaan AM (00:00–11:59) dan PM (12:00–23:59).',
      'Membaca dan menulis tanggal dalam format British dan American English.',
    ],
    explanation:
      'Untuk menanyakan waktu, gunakan "What time is it?". Anda bisa membaca jam secara langsung (8:15 = eight fifteen) atau memakai pola klasik "past" (lewat) dan "to" (menuju jam berikutnya). Untuk tanggal lengkap yang mencantumkan hari/tanggal, gunakan preposisi "on" dan ordinal number.',
    formula: 'at + Exact Time (at 7:30 AM) | on + Full Date (on May 14th)',
    examples: [
      {
        en: 'The morning briefing starts at a quarter past nine (9:15 AM).',
        id: 'Pengarahan pagi dimulai pukul sembilan lewat lima belas menit.',
        annotation: '"a quarter past" = lewat 15 menit; "half past" = lewat 30 menit.',
      },
      {
        en: 'The conference takes place on October 12th, 2026.',
        id: 'Konferensi berlangsung pada tanggal 12 Oktober 2026.',
        annotation: 'Tanggal lengkap diucapkan "October twelfth, twenty twenty-six".',
      },
    ],
    notes:
      'Dalam bahasa Inggris lisan, 12:00 siang disebut "noon" atau "midday", dan 12:00 malam disebut "midnight" agar tidak membingungkan antara AM dan PM.',
    commonMistakes: [
      {
        wrong: 'I wake up in 6 o’clock every morning.',
        right: 'I wake up at 6 o’clock every morning.',
        explanation: 'Jam spesifik selalu menggunakan preposisi "at", bukan "in".',
      },
    ],
    quiz: [
      {
        id: 'basic-05-q1',
        type: 'multiple-choice',
        prompt: 'Bagaimana cara membaca pukul 07:45 dengan sistem "to"?',
        options: [
          { id: 'a', text: 'A quarter past seven' },
          { id: 'b', text: 'A quarter to eight' },
          { id: 'c', text: 'Half past seven' },
          { id: 'd', text: 'Forty-five to seven' },
        ],
        correctOptionId: 'b',
        explanation: '07:45 berarti 15 menit menuju pukul 8, yaitu "a quarter to eight".',
      },
      {
        id: 'basic-05-q2',
        type: 'multiple-choice',
        prompt: 'Preposisi yang tepat untuk "The exam is ___ July 3rd." adalah:',
        options: [
          { id: 'a', text: 'in' },
          { id: 'b', text: 'at' },
          { id: 'c', text: 'on' },
          { id: 'd', text: 'by' },
        ],
        correctOptionId: 'c',
        explanation: 'Meskipun ada nama bulan, kehadiran tanggal spesifik (July 3rd) mengharuskan preposisi "on".',
      },
    ],
    relatedLessons: ['basic-04', 'basic-06'],
  },
  {
    id: 'basic-06',
    slug: 'greetings-and-farewells',
    title: '6. Greetings and Farewells (Sapaan & Salam Perpisahan)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-05'],
    objectives: [
      'Membedakan sapaan formal dan kasual sesuai situasi sosial.',
      'Merespons sapaan "How are you?" dan "How do you do?" secara natural.',
      'Mengucapkan salam perpisahan yang sopan.',
    ],
    explanation:
      'Sapaan dalam bahasa Inggris menyesuaikan tingkat keakraban. Dalam situasi resmi atau profesional, gunakan "Good morning/afternoon/evening" dan "Hello". Dalam situasi santai bersama teman, "Hi", "Hey", atau "How’s it going?" jauh lebih umum. Saat berpisah di malam hari sebelum tidur atau pulang, gunakan "Good night" (bukan untuk menyapa saat baru bertemu).',
    formula: 'Formal: Good morning, [Name] | Casual: Hi, how’s it going? | Farewell: Have a great day!',
    examples: [
      {
        en: 'Good afternoon, Professor. How are you doing today?',
        id: 'Selamat siang, Profesor. Bagaimana kabar Anda hari ini?',
        annotation: 'Sapaan sopan dan hangat untuk dosen, atasan, atau klien.',
      },
      {
        en: 'It was lovely catching up. See you on Monday!',
        id: 'Senang sekali bisa mengobrol lagi. Sampai jumpa hari Senin!',
        annotation: 'Salam perpisahan natural setelah bertemu rekan.',
      },
    ],
    notes:
      'Jangan gunakan "Good night" untuk menyapa seseorang saat baru bertemu di malam hari; gunakan "Good evening". "Good night" hanya dipakai saat berpisah atau hendak tidur.',
    commonMistakes: [
      {
        wrong: 'Good night, welcome to our dinner party!',
        right: 'Good evening, welcome to our dinner party!',
        explanation: 'Untuk menyambut tamu di malam hari, sapaan yang tepat adalah "Good evening".',
      },
    ],
    quiz: [
      {
        id: 'basic-06-q1',
        type: 'multiple-choice',
        prompt: 'Anda tiba di seminar pukul 19:30 dan menyapa pembicara. Kalimat yang tepat adalah:',
        options: [
          { id: 'a', text: 'Good night, Dr. Lin.' },
          { id: 'b', text: 'Good evening, Dr. Lin.' },
          { id: 'c', text: 'Good afternoon, Dr. Lin.' },
          { id: 'd', text: 'Goodbye, Dr. Lin.' },
        ],
        correctOptionId: 'b',
        explanation: '"Good evening" digunakan sebagai sapaan pembuka pada sore menjelang malam hingga malam hari.',
      },
    ],
    relatedLessons: ['basic-07', 'basic-08'],
  },
  {
    id: 'basic-07',
    slug: 'introducing-yourself',
    title: '7. Introducing Yourself (Memperkenalkan Diri)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 12,
    prerequisites: ['basic-06'],
    objectives: [
      'Memperkenalkan nama, asal, pekerjaan atau bidang studi, serta minat secara runtut.',
      'Menggunakan frasa "Nice to meet you" dengan tepat.',
    ],
    explanation:
      'Perkenalan diri yang efektif terdiri dari empat unsur singkat: sapaan + nama ("I’m..."), asal/domisili ("I’m from..." / "I live in..."), profesi atau peran ("I work as..." / "I study..."), dan kalimat penutup ramah ("Nice to meet you").',
    formula: 'Hello, I’m [Name]. I’m from [City]. I work as a/an [Job]. Nice to meet you!',
    examples: [
      {
        en: 'Hi, I’m Raka. I’m from Bandung, and I work as a software engineer.',
        id: 'Hai, saya Raka. Saya berasal dari Bandung, dan saya bekerja sebagai insinyur perangkat lunak.',
        annotation: 'Gunakan artikel "a/an" sebelum nama profesi tunggal.',
      },
      {
        en: 'Nice to meet you! — Nice to meet you too.',
        id: 'Senang bertemu dengan Anda! — Senang bertemu dengan Anda juga.',
        annotation: 'Respons standar yang sopan saat pertama kali berkenalan.',
      },
    ],
    notes:
      'Gunakan "Nice to meet you" hanya saat pertama kali bertemu seseorang. Jika sudah pernah bertemu sebelumnya, gunakan "Nice to see you again".',
    commonMistakes: [
      {
        wrong: 'I am work as teacher.',
        right: 'I work as a teacher.',
        explanation: 'Jangan menggabungkan "am" dengan kata kerja dasar "work", dan tambahkan artikel "a" sebelum profesi.',
      },
    ],
    quiz: [
      {
        id: 'basic-07-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat perkenalan: "Hello, my name is Maya. I ___ from Surabaya."',
        options: [
          { id: 'a', text: 'is' },
          { id: 'b', text: 'am' },
          { id: 'c', text: 'are' },
          { id: 'd', text: 'do' },
        ],
        correctOptionId: 'b',
        explanation: 'Subjek "I" selalu berpasangan dengan to be "am".',
      },
    ],
    relatedLessons: ['basic-08', 'basic-12'],
  },
  {
    id: 'basic-08',
    slug: 'subject-pronouns',
    title: '8. Subject Pronouns (Kata Ganti Subjek)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-07'],
    objectives: [
      'Menguasai 7 kata ganti subjek: I, You, We, They, He, She, It.',
      'Menghindari pengulangan kata benda subjek yang berlebihan.',
    ],
    explanation:
      'Subject Pronouns menggantikan kata benda yang berperan sebagai pelaku (subjek) sebelum kata kerja. "I" (saya, selalu huruf kapital), "You" (kamu/kalian), "We" (kami/kita), "They" (mereka — orang maupun benda jamak), "He" (dia laki-laki), "She" (dia perempuan), dan "It" (benda, hewan, konsep, cuaca, atau waktu tunggal).',
    formula: '[I / You / We / They / He / She / It] + Verb',
    examples: [
      {
        en: 'Sarah is a linguist. She teaches at a university.',
        id: 'Sarah adalah seorang ahli bahasa. Dia mengajar di sebuah universitas.',
        annotation: '"She" menggantikan subjek "Sarah".',
      },
      {
        en: 'These books are useful. They explain grammar clearly.',
        id: 'Buku-buku ini bermanfaat. Buku-buku itu menjelaskan tata bahasa dengan jelas.',
        annotation: 'Untuk benda jamak ("books"), gunakan "They", bukan "It".',
      },
    ],
    notes:
      'Kata ganti "I" wajib ditulis dengan huruf kapital di mana saja letaknya dalam kalimat.',
    commonMistakes: [
      {
        wrong: 'My parents live in Bali. It are very happy there.',
        right: 'My parents live in Bali. They are very happy there.',
        explanation: '"My parents" berjumlah jamak (dua orang), sehingga kata gantinya adalah "They".',
      },
    ],
    quiz: [
      {
        id: 'basic-08-q1',
        type: 'multiple-choice',
        prompt: 'Kata ganti subjek yang tepat untuk menggantikan "The laptop and the charger" adalah:',
        options: [
          { id: 'a', text: 'It' },
          { id: 'b', text: 'He' },
          { id: 'c', text: 'They' },
          { id: 'd', text: 'We' },
        ],
        correctOptionId: 'c',
        explanation: 'Dua benda yang digabungkan ("laptop and charger") bersifat jamak, sehingga memakai "They".',
      },
    ],
    relatedLessons: ['basic-09', 'basic-12'],
  },
  {
    id: 'basic-09',
    slug: 'object-pronouns',
    title: '9. Object Pronouns (Kata Ganti Objek)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-08'],
    objectives: [
      'Membedakan pasangan Subject vs Object Pronouns (I→me, he→him, she→her, we→us, they→them).',
      'Menempatkan Object Pronouns setelah kata kerja atau preposisi.',
    ],
    explanation:
      'Jika Subject Pronouns berdiri di depan kata kerja sebagai pelaku, Object Pronouns (me, you, us, them, him, her, it) berdiri setelah kata kerja (verb) atau setelah preposisi (to, for, with, about) sebagai penerima tindakan.',
    formula: 'Subject + Verb / Preposition + [me / you / us / them / him / her / it]',
    examples: [
      {
        en: 'Can you send the presentation slides to me before noon?',
        id: 'Bisakah kamu mengirimkan salindia presentasinya kepadaku sebelum siang?',
        annotation: '"me" berada setelah preposisi "to".',
      },
      {
        en: 'We invited them to join our study group.',
        id: 'Kami mengundang mereka untuk bergabung dengan kelompok belajar kami.',
        annotation: '"them" menjadi objek langsung kata kerja "invited".',
      },
    ],
    notes:
      'Hanya "you" dan "it" yang memiliki bentuk yang sama baik sebagai subjek maupun objek.',
    commonMistakes: [
      {
        wrong: 'Please call I when you arrive.',
        right: 'Please call me when you arrive.',
        explanation: 'Setelah kata kerja "call", gunakan object pronoun "me", bukan "I".',
      },
    ],
    quiz: [
      {
        id: 'basic-09-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "Mr. Adi is our mentor. We respect ___ very much."',
        options: [
          { id: 'a', text: 'he' },
          { id: 'b', text: 'his' },
          { id: 'c', text: 'him' },
          { id: 'd', text: 'she' },
        ],
        correctOptionId: 'c',
        explanation: 'Sebagai objek dari kata kerja "respect" untuk laki-laki tunggal, gunakan "him".',
      },
    ],
    relatedLessons: ['basic-08', 'basic-10'],
  },
  {
    id: 'basic-10',
    slug: 'possessive-adjectives',
    title: '10. Possessive Adjectives (Kata Sifat Kepemilikan)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-09'],
    objectives: [
      'Menggunakan my, your, our, their, his, her, its untuk menyatakan kepemilikan.',
      'Memahami bahwa Possessive Adjectives wajib diikuti oleh kata benda (noun).',
    ],
    explanation:
      'Possessive Adjectives menunjukkan siapa pemilik suatu benda atau orang. Kata-kata ini (my, your, our, their, his, her, its) selalu berdiri tepat di depan kata benda dan tidak pernah berdiri sendiri.',
    formula: '[my / your / our / their / his / her / its] + Noun',
    examples: [
      {
        en: 'Her pronunciation has improved significantly this month.',
        id: 'Pelafalannya (perempuan) telah meningkat pesat bulan ini.',
        annotation: '"Her" diikuti langsung oleh kata benda "pronunciation".',
      },
      {
        en: 'The company updated its privacy policy yesterday.',
        id: 'Perusahaan tersebut memperbarui kebijakan privasinya kemarin.',
        annotation: '"its" (tanpa apostrof) menunjukkan milik benda/organisasi tunggal.',
      },
    ],
    notes:
      'Jangan tertukar antara "its" (kepemilikan, tanpa tanda petik) dan "it’s" (singkatan dari "it is" atau "it has").',
    commonMistakes: [
      {
        wrong: 'The dog wagged it’s tail happily.',
        right: 'The dog wagged its tail happily.',
        explanation: '"its" adalah possessive adjective, sedangkan "it’s" berarti "it is".',
      },
    ],
    quiz: [
      {
        id: 'basic-10-q1',
        type: 'multiple-choice',
        prompt: 'Pilih kalimat yang tepat untuk kepemilikan:',
        options: [
          { id: 'a', text: 'They forgot they backpacks on the bus.' },
          { id: 'b', text: 'They forgot their backpacks on the bus.' },
          { id: 'c', text: 'They forgot them backpacks on the bus.' },
          { id: 'd', text: 'They forgot theirs backpacks on the bus.' },
        ],
        correctOptionId: 'b',
        explanation: 'Sebelum kata benda "backpacks", bentuk kepemilikan yang benar untuk "they" adalah "their".',
      },
    ],
    relatedLessons: ['basic-11', 'basic-09'],
  },
  {
    id: 'basic-11',
    slug: 'possessive-pronouns',
    title: '11. Possessive Pronouns (Kata Ganti Kepemilikan)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 10,
    prerequisites: ['basic-10'],
    objectives: [
      'Membedakan Possessive Adjectives (my, your) dengan Possessive Pronouns (mine, yours, ours, theirs, his, hers).',
      'Menggunakan Possessive Pronouns secara mandiri tanpa mengulang kata benda.',
    ],
    explanation:
      'Berbeda dengan Possessive Adjectives yang wajib diikuti kata benda, Possessive Pronouns (mine, yours, ours, theirs, his, hers) berdiri sendiri untuk menggantikan frasa "possessive adjective + noun" agar kalimat tidak berulang-ulang.',
    formula: 'This notebook is mine. (= This is my notebook.)',
    examples: [
      {
        en: 'Your laptop is on the desk; mine is still in my bag.',
        id: 'Laptopmu ada di atas meja; milikku masih di dalam tasku.',
        annotation: '"mine" menggantikan "my laptop".',
      },
      {
        en: 'Is this umbrella yours or hers?',
        id: 'Apakah payung ini milikmu atau miliknya (perempuan)?',
        annotation: '"yours" dan "hers" berdiri sendiri tanpa kata benda di belakangnya.',
      },
    ],
    notes:
      'Possessive pronouns tidak pernah memakai tanda apostrof (tulis "yours", "hers", "theirs", bukan "your’s" atau "her’s").',
    commonMistakes: [
      {
        wrong: 'That blue jacket is her’s.',
        right: 'That blue jacket is hers.',
        explanation: 'Possessive pronoun tidak menggunakan apostrof.',
      },
    ],
    quiz: [
      {
        id: 'basic-11-q1',
        type: 'multiple-choice',
        prompt: '"We brought our dictionaries, and they brought ___."',
        options: [
          { id: 'a', text: 'their' },
          { id: 'b', text: 'theirs' },
          { id: 'c', text: 'them' },
          { id: 'd', text: 'their’s' },
        ],
        correctOptionId: 'b',
        explanation: 'Di akhir kalimat tanpa diikuti kata benda, gunakan possessive pronoun "theirs".',
      },
    ],
    relatedLessons: ['basic-10', 'basic-12'],
  },
  {
    id: 'basic-12',
    slug: 'to-be',
    title: '12. Verb "To Be" (Am, Is, Are)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 14,
    prerequisites: ['basic-08'],
    objectives: [
      'Memasangkan subjek dengan bentuk To Be present yang tepat (am, is, are).',
      'Menghubungkan subjek dengan kata benda (identitas), kata sifat (kondisi), dan keterangan tempat.',
      'Membentuk kalimat negatif (not) dan kalimat tanya dengan To Be.',
    ],
    explanation:
      'Dalam bahasa Indonesia, kita sering mengatakan "Saya lapar" atau "Dia guru" tanpa kata penghubung. Dalam bahasa Inggris, setiap kalimat wajib memiliki kata kerja (verb). Jika kalimat tidak menyatakan aktivitas fisik, kita memakai linking verb "to be" (am, is, are) untuk menghubungkan subjek dengan identitas, sifat, atau lokasi.',
    formula: 'I + am | He/She/It + is | You/We/They + are',
    examples: [
      {
        en: 'The library is quiet, and the students are focused.',
        id: 'Perpustakaan itu tenang, dan para siswa sedang fokus.',
        annotation: 'Kalimat nominal memakai "is" (tunggal) dan "are" (jamak) sebelum kata sifat.',
      },
      {
        en: 'Are you ready for the vocabulary review? — Yes, I am.',
        id: 'Apakah kamu siap untuk ulasan kosakata? — Ya, saya siap.',
        annotation: 'Kalimat tanya memindahkan To Be ke depan subjek.',
      },
    ],
    notes:
      'Bentuk lampau (past) dari am/is adalah "was", sedangkan bentuk lampau dari are adalah "were".',
    commonMistakes: [
      {
        wrong: 'She very diligent and smart.',
        right: 'She is very diligent and smart.',
        explanation: 'Kalimat bahasa Inggris tidak boleh kehilangan kata kerja; tambahkan "is" sebelum kata sifat.',
      },
    ],
    quiz: [
      {
        id: 'basic-12-q1',
        type: 'multiple-choice',
        prompt: 'Lengkapi kalimat: "My colleagues ___ in the meeting room right now."',
        options: [
          { id: 'a', text: 'is' },
          { id: 'b', text: 'am' },
          { id: 'c', text: 'are' },
          { id: 'd', text: 'be' },
        ],
        correctOptionId: 'c',
        explanation: '"My colleagues" berbentuk jamak, sehingga menggunakan "are".',
      },
      {
        id: 'basic-12-q2',
        type: 'multiple-choice',
        prompt: 'Bentuk kalimat tanya yang benar dari "He is an architect." adalah:',
        options: [
          { id: 'a', text: 'Does he an architect?' },
          { id: 'b', text: 'Is he an architect?' },
          { id: 'c', text: 'He is an architect?' },
          { id: 'd', text: 'Are he an architect?' },
        ],
        correctOptionId: 'b',
        explanation: 'Untuk kalimat dengan To Be, cukup tukar posisi "Is" ke depan subjek.',
      },
    ],
    relatedLessons: ['basic-13', 'basic-15'],
  },
  {
    id: 'basic-13',
    slug: 'articles-a-an-the',
    title: '13. Articles: A, An, The (Kata Sandang)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 14,
    prerequisites: ['basic-01', 'basic-12'],
    objectives: [
      'Memilih antara "a" dan "an" berdasarkan bunyi awal kata (bukan sekadar huruf tulisan).',
      'Menggunakan "the" untuk benda yang spesifik atau sudah diketahui pendengar.',
    ],
    explanation:
      'Kata sandang tak tentu "a" dan "an" berarti "sebuah/seorang/seekor" untuk benda tunggal yang baru pertama kali disebut atau bersifat umum. Gunakan "a" sebelum bunyi konsonan ("a book", "a university" /juː/), dan "an" sebelum bunyi vokal ("an apple", "an hour" /aʊ/). Gunakan "the" saat benda tersebut sudah spesifik atau sudah disebut sebelumnya.',
    formula: 'a + Consonant Sound | an + Vowel Sound | the + Specific Noun',
    examples: [
      {
        en: 'I need an umbrella and a raincoat before going out.',
        id: 'Saya butuh sebuah payung dan sebuah jas hujan sebelum keluar.',
        annotation: '"umbrella" diawali bunyi vokal /ʌ/ (an); "raincoat" diawali bunyi konsonan /r/ (a).',
      },
      {
        en: 'We stayed at a hotel. The hotel was near the station.',
        id: 'Kami menginap di sebuah hotel. Hotel itu dekat dengan stasiun.',
        annotation: 'Penyebutan pertama memakai "a", penyebutan kedua memakai "the".',
      },
    ],
    notes:
      'Kata benda tunggal yang dapat dihitung tidak boleh dibiarkan telanjang tanpa determiner atau artikel.',
    commonMistakes: [
      {
        wrong: 'It takes a hour to finish an university assignment.',
        right: 'It takes an hour to finish a university assignment.',
        explanation: '"hour" berbunyi vokal (/aʊər/) sehingga memakai "an"; "university" berbunyi konsonan (/juː/) sehingga memakai "a".',
      },
    ],
    quiz: [
      {
        id: 'basic-13-q1',
        type: 'multiple-choice',
        prompt: 'Pilih pasangan artikel yang benar: "She is ___ honest leader with ___ unique vision."',
        options: [
          { id: 'a', text: 'a / an' },
          { id: 'b', text: 'an / a' },
          { id: 'c', text: 'an / an' },
          { id: 'd', text: 'a / a' },
        ],
        correctOptionId: 'b',
        explanation: '"honest" berbunyi /ɒ/ (an); "unique" berbunyi /juː/ (a).',
      },
    ],
    relatedLessons: ['basic-14', 'basic-15'],
  },
  {
    id: 'basic-14',
    slug: 'singular-and-plural-nouns',
    title: '14. Singular and Plural Nouns (Kata Benda Tunggal & Jamak)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 12,
    prerequisites: ['basic-13'],
    objectives: [
      'Mengubah kata benda tunggal menjadi jamak dengan akhiran -s, -es, dan -ies.',
      'Mengenali kata benda jamak tidak beraturan (irregular plurals) seperti child→children, person→people.',
    ],
    explanation:
      'Sebagian besar kata benda bahasa Inggris menjadi jamak dengan menambahkan "-s" (book → books). Kata berakhiran -s, -sh, -ch, -x, atau -z menambah "-es" (box → boxes). Kata berakhiran konsonan + y berubah menjadi "-ies" (city → cities). Namun beberapa kata memiliki bentuk jamak tidak beraturan yang harus dihafal.',
    formula: 'Regular: +s / +es / y→ies | Irregular: man→men, woman→women, child→children, person→people',
    examples: [
      {
        en: 'Two boxes of dictionaries arrived for the new students.',
        id: 'Dua kotak kamus telah tiba untuk para siswa baru.',
        annotation: 'box → boxes (-es) · dictionary → dictionaries (-ies) · student → students (-s)',
      },
      {
        en: 'Several people and three children are waiting in the lobby.',
        id: 'Beberapa orang dan tiga anak sedang menunggu di lobi.',
        annotation: 'Irregular plural: people (dari person) dan children (dari child).',
      },
    ],
    notes:
      'Kata seperti "information", "advice", dan "furniture" bersifat uncountable (tidak bisa dihitung) sehingga tidak pernah ditambah "-s".',
    commonMistakes: [
      {
        wrong: 'There are five childs and many peoples in the park.',
        right: 'There are five children and many people in the park.',
        explanation: '"children" dan "people" sudah berbentuk jamak sehingga tidak perlu ditambah "-s".',
      },
    ],
    quiz: [
      {
        id: 'basic-14-q1',
        type: 'multiple-choice',
        prompt: 'Bentuk jamak (plural) yang tepat dari "knife" dan "city" adalah:',
        options: [
          { id: 'a', text: 'knifes / citys' },
          { id: 'b', text: 'knives / cities' },
          { id: 'c', text: 'knives / citys' },
          { id: 'd', text: 'knifs / cities' },
        ],
        correctOptionId: 'b',
        explanation: 'Akhiran -fe berubah menjadi -ves (knives), dan konsonan + y berubah menjadi -ies (cities).',
      },
    ],
    relatedLessons: ['basic-13', 'basic-15'],
  },
  {
    id: 'basic-15',
    slug: 'basic-sentence-structure',
    title: '15. Basic Sentence Structure (Struktur Kalimat Dasar SVO)',
    category: 'Basic English',
    level: 'Beginner (A1)',
    cefr: 'A1',
    estimatedMinutes: 14,
    prerequisites: ['basic-12', 'basic-14'],
    objectives: [
      'Menyusun kalimat dasar bahasa Inggris dengan pola Subject + Verb + Object (+ Place + Time).',
      'Menghindari kesalahan urutan kata sifat dan kata keterangan.',
    ],
    explanation:
      'Pola inti kalimat pernyataan bahasa Inggris adalah S-V-O (Subject + Verb + Object). Jika terdapat keterangan tempat (Place) dan keterangan waktu (Time), keterangan tempat umumnya diletakkan sebelum keterangan waktu di akhir kalimat.',
    formula: 'Subject + Verb + Object + (Adverb of Place) + (Adverb of Time)',
    examples: [
      {
        en: 'Daniel reads English articles in the library every morning.',
        id: 'Daniel membaca artikel bahasa Inggris di perpustakaan setiap pagi.',
        annotation: 'S (Daniel) + V (reads) + O (English articles) + Place (in the library) + Time (every morning).',
      },
      {
        en: 'We drink warm tea at home after work.',
        id: 'Kami minum teh hangat di rumah setelah bekerja.',
        annotation: 'Kata sifat "warm" mendahului kata benda "tea".',
      },
    ],
    notes:
      'Dalam frasa benda, kata sifat (adjective) selalu diletakkan SEBELUM kata benda ("a red car", bukan "a car red").',
    commonMistakes: [
      {
        wrong: 'I yesterday bought a book new at the bookstore.',
        right: 'I bought a new book at the bookstore yesterday.',
        explanation: '"new" mendahului "book", dan keterangan waktu "yesterday" ditempatkan di akhir kalimat setelah tempat.',
      },
    ],
    quiz: [
      {
        id: 'basic-15-q1',
        type: 'multiple-choice',
        prompt: 'Susunan kalimat yang paling alami dan tepat secara tata bahasa adalah:',
        options: [
          { id: 'a', text: 'She studies English every evening at home.' },
          { id: 'b', text: 'She studies English at home every evening.' },
          { id: 'c', text: 'Every evening she at home studies English.' },
          { id: 'd', text: 'She every evening studies English at home.' },
        ],
        correctOptionId: 'b',
        explanation: 'Urutan standar bahasa Inggris menempatkan Place ("at home") sebelum Time ("every evening").',
      },
    ],
    relatedLessons: ['basic-12', 'gram-pos-nouns'],
  },
];
