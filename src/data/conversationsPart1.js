/**
 * CONVERSATIONS PART 1 — Scenarios 1–10
 * 1. Introducing Yourself
 * 2. Meeting New People
 * 3. Daily Small Talk
 * 4. Talking About Hobbies
 * 5. Talking About Daily Routines
 * 6. Asking for Directions
 * 7. At the Restaurant
 * 8. Ordering Coffee
 * 9. Shopping
 * 10. At the Supermarket
 */

export const CONVERSATIONS_PART_1 = [
  {
    id: 'conv-01',
    slug: 'introducing-yourself',
    situation: 'Introducing Yourself',
    title: 'First Day at an International Language Workshop',
    cefr: 'A1',
    level: 'Beginner (A1)',
    communicationGoal: 'Memperkenalkan nama, asal kota, profesi/studi, dan tujuan belajar dengan percaya diri.',
    duration: '2 mins',
    setting: 'Orientation Lounge, 09:00 AM',
    speakers: [
      { id: 'sp-1', name: 'Raka', role: 'Participant', avatarInitials: 'RK' },
      { id: 'sp-2', name: 'Hannah', role: 'Program Coordinator', avatarInitials: 'HN' },
    ],
    summary: 'Memperkenalkan diri secara runtut dan ramah pada hari pertama orientasi.',
    dialogue: [
      {
        speaker: 'Hannah',
        en: 'Good morning! Welcome to the orientation lounge. I’m Hannah, the program coordinator.',
        id: 'Selamat pagi! Selamat datang di ruang orientasi. Saya Hannah, koordinator program.',
      },
      {
        speaker: 'Raka',
        en: 'Good morning, Hannah! Nice to meet you. My name is Raka Pratama.',
        id: 'Selamat pagi, Hannah! Senang bertemu dengan Anda. Nama saya Raka Pratama.',
      },
      {
        speaker: 'Hannah',
        en: 'Nice to meet you too, Raka. Where are you from, and what do you do?',
        id: 'Senang bertemu denganmu juga, Raka. Dari mana asalmu, dan apa pekerjaanmu?',
      },
      {
        speaker: 'Raka',
        en: 'I’m from Bandung, Indonesia. I work as a junior product designer, and I’m here to improve my spoken English.',
        id: 'Saya dari Bandung, Indonesia. Saya bekerja sebagai desainer produk junior, dan saya di sini untuk meningkatkan kemampuan berbicara bahasa Inggris saya.',
      },
      {
        speaker: 'Hannah',
        en: 'That’s wonderful! Feel free to grab a seat near the front—the first session starts in ten minutes.',
        id: 'Luar biasa! Silakan ambil tempat duduk di dekat depan—sesi pertama dimulai dalam sepuluh menit.',
      },
      {
        speaker: 'Raka',
        en: 'Thank you very much! I’m really looking forward to it.',
        id: 'Terima kasih banyak! Saya sangat menantikannya.',
      },
    ],
    keyVocabulary: ['coordinator', 'orientation', 'improve', 'session'],
    keyExpressions: [
      { phrase: 'Nice to meet you', meaning: 'Senang bertemu dengan Anda (dipakai saat pertemuan pertama).' },
      { phrase: 'I work as a...', meaning: 'Pola standar untuk menyebutkan profesi (jangan lupa artikel a/an).' },
      { phrase: 'Feel free to...', meaning: 'Silakan / jangan sungkan untuk...' },
    ],
    culturalNotes:
      'Menyebutkan nama panggilan singkat atau nama depan disertai sedikit konteks tujuan Anda membantu lawan bicara lebih mudah melanjutkan percakapan.',
    comprehensionQuiz: [
      {
        id: 'conv-01-q1',
        prompt: 'What is Raka’s main goal for attending the workshop?',
        options: [
          { id: 'a', text: 'To coordinate the orientation lounge' },
          { id: 'b', text: 'To improve his spoken English' },
          { id: 'c', text: 'To apply for a coordinator job' },
        ],
        correctOptionId: 'b',
        explanation: 'Raka menyebutkan: "I’m here to improve my spoken English."',
      },
      {
        id: 'conv-01-q2',
        prompt: 'When does the first session begin?',
        options: [
          { id: 'a', text: 'In ten minutes' },
          { id: 'b', text: 'In one hour' },
          { id: 'c', text: 'Tomorrow morning' },
        ],
        correctOptionId: 'a',
        explanation: 'Hannah mengatakan "the first session starts in ten minutes."',
      },
    ],
  },
  {
    id: 'conv-02',
    slug: 'meeting-new-people',
    situation: 'Meeting New People',
    title: 'Connecting at an Academic Conference Reception',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Membuka percakapan dengan kenalan baru berdasarkan minat bersama dan bertukar kontak profesional.',
    duration: '2.5 mins',
    setting: 'Conference Reception Hall',
    speakers: [
      { id: 'sp-1', name: 'Sora', role: 'EdTech Architect', avatarInitials: 'SR' },
      { id: 'sp-2', name: 'Dr. Miller', role: 'Keynote Speaker', avatarInitials: 'DM' },
    ],
    summary: 'Memperkenalkan diri di acara profesional, merujuk topik diskusi, dan menjaga koneksi.',
    dialogue: [
      {
        speaker: 'Sora',
        en: 'Excuse me, Dr. Miller? I really enjoyed your talk on cognitive load in digital learning. I’m Sora, by the way.',
        id: 'Permisi, Dr. Miller? Saya sangat menikmati paparan Anda tentang beban kognitif dalam pembelajaran digital. Ngomong-ngomong, saya Sora.',
      },
      {
        speaker: 'Dr. Miller',
        en: 'Pleasure to meet you, Sora! Thank you for attending. What part of the research resonated most with your work?',
        id: 'Senang bertemu denganmu, Sora! Terima kasih sudah hadir. Bagian mana dari riset tersebut yang paling relevan dengan pekerjaanmu?',
      },
      {
        speaker: 'Sora',
        en: 'Your point about how warm alabaster backgrounds and generous whitespace reduce visual fatigue during long study sessions.',
        id: 'Poin Anda tentang bagaimana latar belakang warm alabaster dan ruang kosong yang lega mengurangi kelelahan visual selama sesi belajar panjang.',
      },
      {
        speaker: 'Dr. Miller',
        en: 'I’m glad that stood out! Most teams overlook typography and contrast when building study apps.',
        id: 'Saya senang hal itu menonjol! Sebagian besar tim mengabaikan tipografi dan kontras saat membangun aplikasi belajar.',
      },
      {
        speaker: 'Sora',
        en: 'We actually applied that principle to our new English platform. Would you mind if we stayed in touch on LinkedIn?',
        id: 'Kami bahkan menerapkan prinsip itu pada platform bahasa Inggris baru kami. Bolehkan kita tetap terhubung di LinkedIn?',
      },
      {
        speaker: 'Dr. Miller',
        en: 'Not at all—please send me a connection request anytime!',
        id: 'Tentu saja tidak keberatan—silakan kirimkan permintaan koneksi kapan saja!',
      },
    ],
    keyVocabulary: ['cognitive load', 'resonate', 'fatigue', 'overlook'],
    keyExpressions: [
      { phrase: 'What resonated most with...', meaning: 'Bagian mana yang paling berkesan atau relevan dengan...' },
      { phrase: 'Would you mind if we...?', meaning: 'Permintaan izin yang sangat sopan ("Apakah Anda keberatan jika kita...?").' },
    ],
    culturalNotes:
      'Merujuk satu poin spesifik dari presentasi seseorang adalah pembuka percakapan yang jauh lebih berkesan daripada sekadar bertanya "What do you do?".',
    comprehensionQuiz: [
      {
        id: 'conv-02-q1',
        prompt: 'Why did Sora approach Dr. Miller?',
        options: [
          { id: 'a', text: 'To ask for directions to the exit' },
          { id: 'b', text: 'To share appreciation for his talk on cognitive load' },
          { id: 'c', text: 'To order refreshments' },
        ],
        correctOptionId: 'b',
        explanation: 'Sora membuka obrolan dengan mengapresiasi paparan Dr. Miller mengenai beban kognitif.',
      },
    ],
  },
  {
    id: 'conv-03',
    slug: 'daily-small-talk',
    situation: 'Daily Small Talk',
    title: 'Warming Up Before a Morning Design Sprint',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Melakukan basa-basi hangat tentang cuaca, perjalanan pagi, dan kesiapan kerja.',
    duration: '2 mins',
    setting: 'Co-working Lounge, 08:45 AM',
    speakers: [
      { id: 'sp-1', name: 'Clara', role: 'UX Researcher', avatarInitials: 'CL' },
      { id: 'sp-2', name: 'Adrian', role: 'Product Designer', avatarInitials: 'AD' },
    ],
    summary: 'Obrolan ringan pagi hari sebelum memulai sesi kerja tim.',
    dialogue: [
      {
        speaker: 'Clara',
        en: 'Morning, Adrian! How was your commute today? The rain looked quite heavy earlier.',
        id: 'Pagi, Adrian! Bagaimana perjalananmu hari ini? Hujannya terlihat cukup deras tadi.',
      },
      {
        speaker: 'Adrian',
        en: 'Morning, Clara! It took a bit longer than usual, so I hopped on the metro instead. How about you?',
        id: 'Pagi, Clara! Memakan waktu sedikit lebih lama dari biasanya, jadi saya naik metro saja. Bagaimana denganmu?',
      },
      {
        speaker: 'Clara',
        en: 'I arrived twenty minutes early just to grab a flat white downstairs. Have you had a good week so far?',
        id: 'Saya tiba dua puluh menit lebih awal hanya untuk membeli flat white di lantai bawah. Bagaimana minggumu sejauh ini?',
      },
      {
        speaker: 'Adrian',
        en: 'Pretty busy, honestly, but in a good way. Ready for the design sprint?',
        id: 'Cukup sibuk, jujur saja, tapi dalam arti yang baik. Siap untuk design sprint?',
      },
      {
        speaker: 'Clara',
        en: 'Definitely. Once I finish this cup of coffee, I’ll be at a hundred percent.',
        id: 'Tentu saja. Begitu saya menghabiskan secangkir kopi ini, saya akan siap seratus persen.',
      },
    ],
    keyVocabulary: ['commute', 'metro', 'grab', 'sprint'],
    keyExpressions: [
      { phrase: 'How was your commute?', meaning: 'Bagaimana perjalananmu berangkat kerja tadi?' },
      { phrase: 'Hopped on the metro', meaning: 'Naik kereta bawah tanah (gaya kasual alami).' },
    ],
    culturalNotes:
      'Dalam budaya kerja berbahasa Inggris, basa-basi singkat 1–2 menit sebelum rapat membangun keakraban sebelum masuk ke agenda inti.',
    comprehensionQuiz: [
      {
        id: 'conv-03-q1',
        prompt: 'Why did Adrian take the metro today?',
        options: [
          { id: 'a', text: 'His car broke down' },
          { id: 'b', text: 'The rain made his usual commute take longer' },
          { id: 'c', text: 'He wanted to meet Clara downstairs' },
        ],
        correctOptionId: 'b',
        explanation: 'Adrian menyebut perjalanan lebih lama karena hujan deras tadi, sehingga ia memilih naik metro.',
      },
    ],
  },
  {
    id: 'conv-04',
    slug: 'talking-about-hobbies',
    situation: 'Talking About Hobbies',
    title: 'Sharing Weekend Interests & Creative Pastimes',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Menanyakan dan menceritakan hobi serta frekuensi melakukannya menggunakan Simple Present & Gerund.',
    duration: '2 mins',
    setting: 'Campus Courtyard Bench',
    speakers: [
      { id: 'sp-1', name: 'Nadia', role: 'Literature Student', avatarInitials: 'ND' },
      { id: 'sp-2', name: 'Leo', role: 'Engineering Student', avatarInitials: 'LE' },
    ],
    summary: 'Berdiskusi mengenai aktivitas waktu luang dan hobi akhir pekan.',
    dialogue: [
      {
        speaker: 'Leo',
        en: 'So, Nadia, what do you usually enjoy doing in your free time?',
        id: 'Jadi, Nadia, apa yang biasanya kamu suka lakukan di waktu luangmu?',
      },
      {
        speaker: 'Nadia',
        en: 'I’m really into urban sketching and reading historical essays. How about you?',
        id: 'Saya sangat suka membuat sketsa kota dan membaca esai sejarah. Bagaimana denganmu?',
      },
      {
        speaker: 'Leo',
        en: 'I love cycling on Sunday mornings and experimenting with pour-over coffee.',
        id: 'Saya suka bersepeda pada Minggu pagi dan bereksperimen dengan kopi seduh manual.',
      },
      {
        speaker: 'Nadia',
        en: 'Oh, nice! How often do you go cycling?',
        id: 'Oh, keren! Seberapa sering kamu pergi bersepeda?',
      },
      {
        speaker: 'Leo',
        en: 'Almost every weekend, as long as it doesn’t rain. You should bring your sketchbook to the botanical park sometime!',
        id: 'Hampir setiap akhir pekan, selama tidak hujan. Kapan-kapan kamu harus membawa buku sketsamu ke taman botani!',
      },
      {
        speaker: 'Nadia',
        en: 'That sounds like a wonderful idea. Let’s plan for next Sunday!',
        id: 'Itu terdengar seperti ide yang bagus. Ayo rencanakan untuk hari Minggu depan!',
      },
    ],
    keyVocabulary: ['sketching', 'pastime', 'experiment', 'botanical'],
    keyExpressions: [
      { phrase: 'I’m really into...', meaning: 'Saya sangat menyukai / menggemari... (lebih natural dari sekadar "My hobby is...").' },
      { phrase: 'As long as...', meaning: 'Selama / asalkan syarat tertentu terpenuhi.' },
    ],
    culturalNotes:
      'Penutur asli jarang mengatakan "My hobby is...". Mereka jauh lebih sering memakai "I’m into...", "I enjoy + V-ing", atau "I spend my weekends + V-ing".',
    comprehensionQuiz: [
      {
        id: 'conv-04-q1',
        prompt: 'What are Nadia’s hobbies?',
        options: [
          { id: 'a', text: 'Cycling and brewing coffee' },
          { id: 'b', text: 'Urban sketching and reading historical essays' },
          { id: 'c', text: 'Photography and swimming' },
        ],
        correctOptionId: 'b',
        explanation: 'Nadia menjawab "I’m really into urban sketching and reading historical essays."',
      },
    ],
  },
  {
    id: 'conv-05',
    slug: 'talking-about-daily-routines',
    situation: 'Talking About Daily Routines',
    title: 'Comparing Morning Study Habits & Work Schedules',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Mendeskripsikan jadwal harian menggunakan adverbs of frequency dan penanda waktu.',
    duration: '2 mins',
    setting: 'Breakroom Kitchenette',
    speakers: [
      { id: 'sp-1', name: 'Dina', role: 'Data Analyst', avatarInitials: 'DN' },
      { id: 'sp-2', name: 'Tariq', role: 'Content Strategist', avatarInitials: 'TQ' },
    ],
    summary: 'Membandingkan rutinitas pagi dan cara menyisipkan waktu belajar bahasa Inggris.',
    dialogue: [
      {
        speaker: 'Tariq',
        en: 'You always seem so energized at 8 AM, Dina. What does your morning routine look like?',
        id: 'Kamu selalu terlihat berenergi pukul 8 pagi, Dina. Seperti apa rutinitas pagimu?',
      },
      {
        speaker: 'Dina',
        en: 'I usually wake up at 5:30 AM, go for a brisk twenty-minute walk, and review English flashcards over breakfast.',
        id: 'Saya biasanya bangun pukul 05.30 pagi, jalan cepat selama dua puluh menit, dan meninjau kartu kosakata bahasa Inggris sambil sarapan.',
      },
      {
        speaker: 'Tariq',
        en: 'That’s impressive! Do you study in the evenings too?',
        id: 'Itu mengesankan! Apakah kamu belajar di malam hari juga?',
      },
      {
        speaker: 'Dina',
        en: 'Rarely—by 8 PM I’m usually tired, so I prefer reading a short chapter before bed to unwind.',
        id: 'Jarang—menjelang pukul 8 malam saya biasanya lelah, jadi saya lebih suka membaca satu bab pendek sebelum tidur untuk bersantai.',
      },
      {
        speaker: 'Tariq',
        en: 'Studying in the morning makes sense. I might try setting my alarm twenty minutes earlier tomorrow.',
        id: 'Belajar di pagi hari masuk akal. Saya mungkin akan mencoba menyetel alarm dua puluh menit lebih awal besok.',
      },
    ],
    keyVocabulary: ['energized', 'brisk', 'flashcards', 'unwind'],
    keyExpressions: [
      { phrase: 'What does your routine look like?', meaning: 'Seperti apa gambaran rutinitasmu?' },
      { phrase: 'Makes sense', meaning: 'Masuk akal / logis.' },
    ],
    culturalNotes:
      'Adverbs of frequency ("usually", "rarely", "always") memberi irama alami saat menjelaskan kebiasaan harian.',
    comprehensionQuiz: [
      {
        id: 'conv-05-q1',
        prompt: 'Why does Dina rarely study intensively at night?',
        options: [
          { id: 'a', text: 'Because she works night shifts' },
          { id: 'b', text: 'Because she is usually tired by 8 PM' },
          { id: 'c', text: 'Because she has no internet at home' },
        ],
        correctOptionId: 'b',
        explanation: 'Dina menjelaskan "by 8 PM I’m usually tired".',
      },
    ],
  },
  {
    id: 'conv-06',
    slug: 'asking-for-directions',
    situation: 'Asking for Directions',
    title: 'Finding the Central Library & Metro Entrance',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Menanyakan arah dengan sopan dan memahami petunjuk lokasi berbasis landmark.',
    duration: '2 mins',
    setting: 'Downtown Pedestrian Plaza',
    speakers: [
      { id: 'sp-1', name: 'Traveler', role: 'Visitor', avatarInitials: 'TR' },
      { id: 'sp-2', name: 'Local', role: 'City Resident', avatarInitials: 'LC' },
    ],
    summary: 'Bertanya arah menuju perpustakaan pusat dan stasiun terdekat.',
    dialogue: [
      {
        speaker: 'Traveler',
        en: 'Excuse me, could you tell me how to get to the Central Public Library from here?',
        id: 'Permisi, bisakah Anda memberi tahu saya cara menuju Perpustakaan Umum Pusat dari sini?',
      },
      {
        speaker: 'Local',
        en: 'Sure! Walk straight down this avenue for two blocks until you reach the traffic intersection.',
        id: 'Tentu! Jalan lurus menyusuri jalan raya ini sejauh dua blok sampai Anda mencapai persimpangan lampu lalu lintas.',
      },
      {
        speaker: 'Traveler',
        en: 'Okay, two blocks straight ahead. Do I turn left or right at the intersection?',
        id: 'Baik, dua blok lurus ke depan. Apakah saya belok kiri atau kanan di persimpangan itu?',
      },
      {
        speaker: 'Local',
        en: 'Turn right onto Oak Street. You’ll see a brick clock tower on your left—the library entrance is right across from it.',
        id: 'Belok kanan ke Oak Street. Anda akan melihat menara jam bata di sebelah kiri—pintu masuk perpustakaan tepat di seberangnya.',
      },
      {
        speaker: 'Traveler',
        en: 'Got it. Is it far on foot?',
        id: 'Mengerti. Apakah jauh jika berjalan kaki?',
      },
      {
        speaker: 'Local',
        en: 'Not at all, it’s about a five-minute walk.',
        id: 'Sama sekali tidak, sekitar lima menit berjalan kaki.',
      },
    ],
    keyVocabulary: ['avenue', 'intersection', 'across from', 'on foot'],
    keyExpressions: [
      { phrase: 'Could you tell me how to get to...?', meaning: 'Cara paling sopan menanyakan rute ke suatu tempat.' },
      { phrase: 'Right across from it', meaning: 'Tepat di seberangnya.' },
    ],
    culturalNotes:
      'Mengulang poin kunci petunjuk ("Okay, two blocks straight ahead") memastikan Anda tidak salah jalan dan menunjukkan bahwa Anda menyimak dengan baik.',
    comprehensionQuiz: [
      {
        id: 'conv-06-q1',
        prompt: 'Where is the library entrance located?',
        options: [
          { id: 'a', text: 'Next to the metro station' },
          { id: 'b', text: 'Right across from the brick clock tower' },
          { id: 'c', text: 'Two blocks behind the plaza' },
        ],
        correctOptionId: 'b',
        explanation: 'Warga lokal menjelaskan pintu masuk perpustakaan tepat di seberang menara jam bata.',
      },
    ],
  },
  {
    id: 'conv-07',
    slug: 'at-the-restaurant',
    situation: 'At the Restaurant',
    title: 'Requesting a Table, Dietary Options & the Bill',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Memesan meja, menanyakan bahan makanan terkait alergi, dan meminta tagihan dengan sopan.',
    duration: '3 mins',
    setting: 'Bistro Dining Room, 07:00 PM',
    speakers: [
      { id: 'sp-1', name: 'Server', role: 'Restaurant Host', avatarInitials: 'SV' },
      { id: 'sp-2', name: 'Guest', role: 'Diner', avatarInitials: 'GS' },
    ],
    summary: 'Interaksi lengkap di restoran mulai dari kedatangan hingga pembayaran.',
    dialogue: [
      {
        speaker: 'Server',
        en: 'Good evening! Welcome to Cedar Bistro. Do you have a reservation, or is it just a table for two?',
        id: 'Selamat malam! Selamat datang di Cedar Bistro. Apakah Anda memiliki reservasi, atau meja untuk dua orang?',
      },
      {
        speaker: 'Guest',
        en: 'We didn’t book ahead, actually. Do you have a quiet table for two available?',
        id: 'Kami sebenarnya belum memesan sebelumnya. Apakah ada meja tenang untuk dua orang yang tersedia?',
      },
      {
        speaker: 'Server',
        en: 'Yes, right by the courtyard window. Here are your menus. Would you like to start with some sparkling or still water?',
        id: 'Ya, tepat di dekat jendela halaman. Ini menu Anda. Apakah Anda ingin memulai dengan air soda atau air mineral biasa?',
      },
      {
        speaker: 'Guest',
        en: 'Still water is great, thank you. Also, could you check if the roasted salmon dish contains any nuts? I have a mild allergy.',
        id: 'Air mineral biasa sudah bagus, terima kasih. Selain itu, bisakah Anda memeriksa apakah hidangan salmon panggangnya mengandung kacang? Saya punya alergi ringan.',
      },
      {
        speaker: 'Server',
        en: 'I’ll double-check with the kitchen right away, though our salmon is prepared with lemon, herbs, and olive oil—completely nut-free.',
        id: 'Saya akan segera memastikan ke dapur, meskipun salmon kami dimasak dengan lemon, herba, dan minyak zaitun—sepenuhnya bebas kacang.',
      },
      {
        speaker: 'Guest',
        en: 'Perfect, we’ll order two of those then. Thank you!',
        id: 'Sempurna, kami pesan dua porsi itu kalau begitu. Terima kasih!',
      },
    ],
    keyVocabulary: ['reservation', 'sparkling water', 'still water', 'allergy'],
    keyExpressions: [
      { phrase: 'A table for two', meaning: 'Meja untuk dua orang.' },
      { phrase: 'Completely nut-free', meaning: 'Sepenuhnya bebas kacang.' },
    ],
    culturalNotes:
      'Menyebutkan alergi makanan secara jelas sebelum memesan adalah praktik standar dan sangat dihargai oleh staf restoran.',
    comprehensionQuiz: [
      {
        id: 'conv-07-q1',
        prompt: 'What does "still water" mean in a restaurant?',
        options: [
          { id: 'a', text: 'Sparkling carbonated water' },
          { id: 'b', text: 'Plain non-carbonated drinking water' },
          { id: 'c', text: 'Hot herbal tea' },
        ],
        correctOptionId: 'b',
        explanation: '"Still water" adalah air minum biasa tanpa karbonasi, berlawanan dengan "sparkling water".',
      },
    ],
  },
  {
    id: 'conv-08',
    slug: 'ordering-coffee',
    situation: 'Ordering Coffee',
    title: 'Ordering Specialty Coffee & Customizing Sweetness',
    cefr: 'A1–A2',
    level: 'Beginner (A1–A2)',
    communicationGoal: 'Memesan minuman dan kue dengan preferensi susu, tingkat kemanisan, dan opsi makan di tempat.',
    duration: '2 mins',
    setting: 'Artisanal Roastery & Study Cafe',
    speakers: [
      { id: 'sp-1', name: 'Barista', role: 'Cafe Staff', avatarInitials: 'BR' },
      { id: 'sp-2', name: 'Nadia', role: 'Customer', avatarInitials: 'ND' },
    ],
    summary: 'Memesan kopi spesialti dan penyesuaian pesanan di kafe secara sopan.',
    dialogue: [
      {
        speaker: 'Barista',
        en: 'Hi there! Welcome in. What can I get started for you today?',
        id: 'Halo! Selamat datang. Apa yang bisa saya siapkan untuk Anda hari ini?',
      },
      {
        speaker: 'Nadia',
        en: 'Hi! Could I get an iced oat latte, please? Not too sweet, if possible.',
        id: 'Hai! Bisakah saya pesan iced oat latte? Jangan terlalu manis, jika memungkinkan.',
      },
      {
        speaker: 'Barista',
        en: 'Of course—we can do half a pump of syrup, or unsweetened. Which do you prefer?',
        id: 'Tentu—kami bisa berikan setengah takaran sirup, atau tanpa gula. Mana yang Anda pilih?',
      },
      {
        speaker: 'Nadia',
        en: 'Unsweetened is perfect. And I’ll also have the almond croissant, warmed up.',
        id: 'Tanpa gula sudah sempurna. Dan saya juga mau croissant almond, tolong dihangatkan.',
      },
      {
        speaker: 'Barista',
        en: 'Got it! Would you like that for here or to go?',
        id: 'Baik! Apakah untuk diminum di sini atau dibawa pulang?',
      },
      {
        speaker: 'Nadia',
        en: 'For here, please. I’m going to study at the corner table.',
        id: 'Untuk di sini saja. Saya akan belajar di meja sudut.',
      },
    ],
    keyVocabulary: ['oat latte', 'unsweetened', 'warmed up', 'for here'],
    keyExpressions: [
      { phrase: 'What can I get started for you?', meaning: 'Sapaan standar barista/pelayan saat menerima pesanan.' },
      { phrase: 'For here or to go?', meaning: 'Makan/minum di tempat atau dibawa pulang.' },
    ],
    culturalNotes:
      'Hindari kalimat langsung seperti "Give me a latte". Gunakan "Could I get...", "May I have...", atau "I’ll have..." agar terdengar ramah dan alami.',
    comprehensionQuiz: [
      {
        id: 'conv-08-q1',
        prompt: 'How does Nadia want her iced oat latte prepared?',
        options: [
          { id: 'a', text: 'Extra sweet with double syrup' },
          { id: 'b', text: 'Unsweetened' },
          { id: 'c', text: 'Served hot to go' },
        ],
        correctOptionId: 'b',
        explanation: 'Nadia memilih "Unsweetened is perfect."',
      },
    ],
  },
  {
    id: 'conv-09',
    slug: 'shopping',
    situation: 'Shopping',
    title: 'Inquiring About Sizing, Fabric & Exchange Policy',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Menanyakan ketersediaan ukuran, mencoba pakaian di ruang pas, dan memastikan kebijakan penukaran.',
    duration: '2.5 mins',
    setting: 'Contemporary Apparel Boutique',
    speakers: [
      { id: 'sp-1', name: 'Liam', role: 'Shopper', avatarInitials: 'LM' },
      { id: 'sp-2', name: 'Associate', role: 'Store Specialist', avatarInitials: 'AS' },
    ],
    summary: 'Berbelanja pakaian di butik serta menanyakan kebijakan pengembalian barang.',
    dialogue: [
      {
        speaker: 'Liam',
        en: 'Excuse me, do you happen to have this linen overshirt in a medium?',
        id: 'Permisi, apakah kebetulan Anda memiliki kemeja luar linen ini dalam ukuran medium?',
      },
      {
        speaker: 'Associate',
        en: 'Let me check our stockroom for you. Yes, we have one left in navy and two in sand.',
        id: 'Biar saya periksa gudang kami untuk Anda. Ya, tersisa satu warna biru tua dan dua warna pasir.',
      },
      {
        speaker: 'Liam',
        en: 'The sand color looks great. Mind if I try it on? Also, what is your exchange policy?',
        id: 'Warna pasirnya terlihat bagus. Boleh saya mencobanya? Selain itu, bagaimana kebijakan penukaran barang di sini?',
      },
      {
        speaker: 'Associate',
        en: 'Fitting rooms are right down the hall. You have 14 days for a full refund or exchange with the original receipt.',
        id: 'Ruang ganti ada di ujung lorong. Anda memiliki waktu 14 hari untuk pengembalian dana penuh atau penukaran dengan struk asli.',
      },
      {
        speaker: 'Liam',
        en: 'Awesome, thank you so much for your help!',
        id: 'Keren, terima kasih banyak atas bantuan Anda!',
      },
    ],
    keyVocabulary: ['stockroom', 'fitting room', 'exchange policy', 'receipt'],
    keyExpressions: [
      { phrase: 'Do you happen to have...?', meaning: 'Pertanyaan sangat sopan untuk menanyakan stok barang.' },
      { phrase: 'Try it on', meaning: 'Mencoba pakaian untuk melihat kecocokan ukuran.' },
    ],
    culturalNotes:
      'Frasa "Do you happen to have..." memperhalus pertanyaan agar staf tidak merasa tertekan jika barang sedang habis.',
    comprehensionQuiz: [
      {
        id: 'conv-09-q1',
        prompt: 'What is required for a refund or exchange within 14 days?',
        options: [
          { id: 'a', text: 'A membership card' },
          { id: 'b', text: 'The original receipt' },
          { id: 'c', text: 'Cash payment only' },
        ],
        correctOptionId: 'b',
        explanation: 'Staf toko menjelaskan penukaran/refund berlaku 14 hari dengan struk asli ("with the original receipt").',
      },
    ],
  },
  {
    id: 'conv-10',
    slug: 'at-the-supermarket',
    situation: 'At the Supermarket',
    title: 'Locating Aisle Items & Paying at Checkout',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Menanyakan letak produk di lorong supermarket dan berinteraksi di kasir.',
    duration: '2 mins',
    setting: 'Neighborhood Grocery Market',
    speakers: [
      { id: 'sp-1', name: 'Maya', role: 'Shopper', avatarInitials: 'MY' },
      { id: 'sp-2', name: 'Clerk', role: 'Supermarket Staff', avatarInitials: 'CK' },
    ],
    summary: 'Mencari bahan makanan di lorong rak dan menyelesaikan pembayaran di kasir.',
    dialogue: [
      {
        speaker: 'Maya',
        en: 'Excuse me, could you point me toward the rolled oats and almond milk?',
        id: 'Permisi, bisakah Anda menunjukkan arah ke rak gandum utuh (rolled oats) dan susu almon?',
      },
      {
        speaker: 'Clerk',
        en: 'Sure! Rolled oats are in aisle three on the top shelf, and plant-based milk is in the refrigerated section at the back.',
        id: 'Tentu! Rolled oats ada di lorong tiga rak paling atas, dan susu nabati ada di bagian pendingin di belakang.',
      },
      {
        speaker: 'Maya',
        en: 'Thanks! And at checkout—do you accept contactless card payments?',
        id: 'Terima kasih! Dan di kasir—apakah Anda menerima pembayaran kartu nirsentuh?',
      },
      {
        speaker: 'Clerk',
        en: 'Yes, all lanes accept contactless cards and mobile wallets. Would you like a reusable bag or did you bring your own?',
        id: 'Ya, semua jalur kasir menerima kartu nirsentuh dan dompet digital. Apakah Anda butuh tas belanja guna ulang atau membawa sendiri?',
      },
      {
        speaker: 'Maya',
        en: 'I brought my own tote bag, thanks!',
        id: 'Saya membawa tas jinjing sendiri, terima kasih!',
      },
    ],
    keyVocabulary: ['aisle', 'shelf', 'refrigerated', 'contactless'],
    keyExpressions: [
      { phrase: 'Could you point me toward...?', meaning: 'Bisakah Anda menunjukkan arah menuju...?' },
      { phrase: 'I brought my own...', meaning: 'Saya membawa milik saya sendiri.' },
    ],
    culturalNotes:
      'Di banyak negara, kasir selalu menanyakan apakah Anda membutuhkan tas belanja karena penggunaan kantong plastik sekali pakai dibatasi atau dikenai biaya.',
    comprehensionQuiz: [
      {
        id: 'conv-10-q1',
        prompt: 'Where is the plant-based milk located?',
        options: [
          { id: 'a', text: 'In aisle three on the top shelf' },
          { id: 'b', text: 'In the refrigerated section at the back' },
          { id: 'c', text: 'Right next to the checkout lane' },
        ],
        correctOptionId: 'b',
        explanation: 'Staf menyebutkan susu nabati berada di bagian pendingin di belakang ("refrigerated section at the back").',
      },
    ],
  },
];
