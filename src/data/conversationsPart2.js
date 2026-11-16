/**
 * CONVERSATIONS PART 2 — Scenarios 11–20
 * 11. Booking a Hotel
 * 12. At the Airport
 * 13. Asking for Help
 * 14. Talking on the Phone
 * 15. Job Interview
 * 16. Office Conversation
 * 17. Business Meeting
 * 18. Talking About Experiences
 * 19. Visiting a Doctor
 * 20. Making Plans
 */

export const CONVERSATIONS_PART_2 = [
  {
    id: 'conv-11',
    slug: 'booking-a-hotel',
    situation: 'Booking a Hotel',
    title: 'Early Check-In Request & Room Amenities',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Melakukan check-in hotel, menanyakan kesiapan kamar lebih awal, dan mengonfirmasi fasilitas kerja & sarapan.',
    duration: '2.5 mins',
    setting: 'Boutique Business Hotel Reception',
    speakers: [
      { id: 'sp-1', name: 'Guest', role: 'Conference Speaker', avatarInitials: 'GU' },
      { id: 'sp-2', name: 'Concierge', role: 'Front Desk Host', avatarInitials: 'CO' },
    ],
    summary: 'Mengurus reservasi hotel, permintaan kamar yang tenang, dan informasi fasilitas.',
    dialogue: [
      {
        speaker: 'Guest',
        en: 'Hello, I have a reservation under the name Santoso. I realize I’m two hours early—is there any chance a room is ready?',
        id: 'Halo, saya memiliki reservasi atas nama Santoso. Saya sadar datang dua jam lebih awal—apakah ada kemungkinan kamar sudah siap?',
      },
      {
        speaker: 'Concierge',
        en: 'Welcome, Mr. Santoso! Let me check housekeeping status. Good news: a quiet corner room on the 7th floor is ready right now.',
        id: 'Selamat datang, Pak Santoso! Biar saya periksa status housekeeping. Kabar baik: kamar sudut yang tenang di lantai 7 sudah siap sekarang.',
      },
      {
        speaker: 'Guest',
        en: 'That’s wonderful, thank you. Does the room include a work desk and high-speed Wi-Fi?',
        id: 'Itu luar biasa, terima kasih. Apakah kamarnya dilengkapi meja kerja dan Wi-Fi berkecepatan tinggi?',
      },
      {
        speaker: 'Concierge',
        en: 'Yes, every room features an ergonomic desk, and the Wi-Fi password is printed inside your keycard sleeve.',
        id: 'Ya, setiap kamar memiliki meja ergonomis, dan kata sandi Wi-Fi tercetak di dalam sampul kartu kunci Anda.',
      },
      {
        speaker: 'Guest',
        en: 'Great. Could you also let me know when breakfast is served?',
        id: 'Bagus. Bisakah Anda juga memberi tahu saya jam berapa sarapan disajikan?',
      },
      {
        speaker: 'Concierge',
        en: 'Breakfast runs from 6:30 to 10:30 AM in the conservatory on the second floor.',
        id: 'Sarapan berlangsung dari pukul 06.30 hingga 10.30 pagi di konservatori di lantai dua.',
      },
    ],
    keyVocabulary: ['reservation', 'housekeeping', 'ergonomic', 'conservatory'],
    keyExpressions: [
      { phrase: 'Under the name [Surname]', meaning: 'Ungkapan standar menyebutkan nama pemesan reservasi.' },
      { phrase: 'Is there any chance...?', meaning: 'Cara diplomatis meminta bantuan ekstra di luar ketentuan standar.' },
    ],
    culturalNotes:
      'Mengakui bahwa Anda datang lebih awal ("I realize I’m two hours early...") membangun simpati staf resepsionis sehingga mereka lebih bersemangat membantu.',
    comprehensionQuiz: [
      {
        id: 'conv-11-q1',
        prompt: 'Where can the guest find the Wi-Fi password?',
        options: [
          { id: 'a', text: 'On the conservatory menu' },
          { id: 'b', text: 'Printed inside the keycard sleeve' },
          { id: 'c', text: 'On the 7th floor elevator' },
        ],
        correctOptionId: 'b',
        explanation: 'Resepsionis menjelaskan kata sandi Wi-Fi tercetak di dalam sampul kartu kunci.',
      },
    ],
  },
  {
    id: 'conv-12',
    slug: 'at-the-airport',
    situation: 'At the Airport',
    title: 'Check-In, Through-Checked Luggage & Tight Connections',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Mengurus bagasi tercatat, memastikan status transit, dan memilih kursi strategis di pesawat.',
    duration: '3 mins',
    setting: 'International Departure Counter',
    speakers: [
      { id: 'sp-1', name: 'Passenger', role: 'Traveler', avatarInitials: 'PA' },
      { id: 'sp-2', name: 'Agent', role: 'Airline Ground Staff', avatarInitials: 'AG' },
    ],
    summary: 'Navigasi proses check-in penerbangan internasional dengan koneksi transit singkat.',
    dialogue: [
      {
        speaker: 'Agent',
        en: 'Good morning. May I see your passport and booking reference, please?',
        id: 'Selamat pagi. Boleh saya lihat paspor dan kode pemesanan Anda?',
      },
      {
        speaker: 'Passenger',
        en: 'Here you go. I’m flying to Amsterdam with a short layover in Doha. Will my checked bag go straight through?',
        id: 'Ini dia. Saya terbang ke Amsterdam dengan transit singkat di Doha. Apakah bagasi tercatat saya langsung dikirim ke tujuan akhir?',
      },
      {
        speaker: 'Agent',
        en: 'Yes, your luggage is tagged all the way to Schiphol—no need to collect it in Doha. Would you prefer an aisle or a window seat?',
        id: 'Ya, bagasi Anda sudah dilabeli langsung sampai Schiphol—tidak perlu diambil di Doha. Apakah Anda lebih memilih kursi lorong atau dekat jendela?',
      },
      {
        speaker: 'Passenger',
        en: 'An aisle seat near the front would be ideal, since my connection time is only fifty minutes.',
        id: 'Kursi lorong di bagian depan akan sangat ideal, karena waktu transit saya hanya lima puluh menit.',
      },
      {
        speaker: 'Agent',
        en: 'I’ve assigned you seat 12C. Boarding starts at Gate B7 at 10:15 AM. Have a pleasant flight!',
        id: 'Saya telah menetapkan kursi 12C untuk Anda. Boarding dimulai di Gerbang B7 pukul 10.15 pagi. Selamat menikmati penerbangan!',
      },
    ],
    keyVocabulary: ['layover', 'checked bag', 'aisle seat', 'boarding'],
    keyExpressions: [
      { phrase: 'Tagged all the way to...', meaning: 'Bagasi langsung dikirim hingga bandara tujuan akhir.' },
      { phrase: 'Aisle or window seat', meaning: 'Kursi di tepi lorong atau kursi dekat jendela.' },
    ],
    culturalNotes:
      'Menyebutkan alasan singkat ("since my connection time is only fifty minutes") membantu petugas memilihkan kursi dekat pintu keluar depan.',
    comprehensionQuiz: [
      {
        id: 'conv-12-q1',
        prompt: 'Why did the passenger request an aisle seat near the front?',
        options: [
          { id: 'a', text: 'To have a better view of the clouds' },
          { id: 'b', text: 'Because the connection time in Doha is only fifty minutes' },
          { id: 'c', text: 'Because Gate B7 is far away' },
        ],
        correctOptionId: 'b',
        explanation: 'Penumpang butuh keluar pesawat lebih cepat karena waktu transitnya hanya 50 menit.',
      },
    ],
  },
  {
    id: 'conv-13',
    slug: 'asking-for-help',
    situation: 'Asking for Help',
    title: 'Requesting Assistance with a Self-Service Ticket Kiosk',
    cefr: 'A2',
    level: 'Beginner (A2)',
    communicationGoal: 'Meminta bantuan kepada petugas atau orang asing secara sopan ketika menghadapi kendala teknis.',
    duration: '2 mins',
    setting: 'Train Station Ticket Hall',
    speakers: [
      { id: 'sp-1', name: 'Commuter', role: 'Traveler', avatarInitials: 'CM' },
      { id: 'sp-2', name: 'Attendant', role: 'Station Staff', avatarInitials: 'AT' },
    ],
    summary: 'Meminta bantuan dengan sopan saat mesin tiket otomatis mengalami kendala.',
    dialogue: [
      {
        speaker: 'Commuter',
        en: 'Excuse me, sorry to bother you. Could you give me a hand with this ticket machine?',
        id: 'Permisi, maaf mengganggu. Bisakah Anda membantu saya dengan mesin tiket ini?',
      },
      {
        speaker: 'Attendant',
        en: 'Of course! What seems to be the trouble?',
        id: 'Tentu saja! Apa kendalanya?',
      },
      {
        speaker: 'Commuter',
        en: 'I’m trying to top up my transit card, but the screen keeps returning to the home menu.',
        id: 'Saya mencoba mengisi ulang kartu transit saya, tetapi layarnya terus kembali ke menu utama.',
      },
      {
        speaker: 'Attendant',
        en: 'Ah, you have to hold the card flat against the blue reader for three seconds until it beeps.',
        id: 'Oh, Anda harus menempelkan kartu rata pada pembaca biru selama tiga detik sampai berbunyi bip.',
      },
      {
        speaker: 'Commuter',
        en: 'Oh, that worked immediately! Thank you so much for your help.',
        id: 'Oh, langsung berhasil! Terima kasih banyak atas bantuan Anda.',
      },
    ],
    keyVocabulary: ['top up', 'transit card', 'reader', 'immediately'],
    keyExpressions: [
      { phrase: 'Sorry to bother you', meaning: 'Pembuka sopan sebelum meminta bantuan orang yang sedang bertugas/sibuk.' },
      { phrase: 'Give me a hand', meaning: 'Membantu saya (ungkapan ramah dan alami).' },
    ],
    culturalNotes:
      'Memulai dengan "Excuse me, sorry to bother you..." langsung menciptakan kesan sopan dan menghargai waktu lawan bicara.',
    comprehensionQuiz: [
      {
        id: 'conv-13-q1',
        prompt: 'What did the commuter need to do differently on the machine?',
        options: [
          { id: 'a', text: 'Insert cash bills twice' },
          { id: 'b', text: 'Hold the card flat against the blue reader for three seconds' },
          { id: 'c', text: 'Use a different ticket counter' },
        ],
        correctOptionId: 'b',
        explanation: 'Petugas menjelaskan kartu perlu ditempelkan rata selama tiga detik hingga berbunyi bip.',
      },
    ],
  },
  {
    id: 'conv-14',
    slug: 'talking-on-the-phone',
    situation: 'Talking on the Phone',
    title: 'Rescheduling a Consultation Call Professionally',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Menjawab telepon profesional, mengklarifikasi koneksi suara, dan menjadwalkan ulang janji.',
    duration: '2.5 mins',
    setting: 'Phone Call — Office & Client',
    speakers: [
      { id: 'sp-1', name: 'Caller', role: 'Client', avatarInitials: 'CL' },
      { id: 'sp-2', name: 'Receptionist', role: 'Studio Coordinator', avatarInitials: 'RC' },
    ],
    summary: 'Etika menelepon untuk menunda jadwal pertemuan dan memastikan konfirmasi ulang.',
    dialogue: [
      {
        speaker: 'Receptionist',
        en: 'Good morning, Horizon Learning Studio, Maya speaking. How may I help you?',
        id: 'Selamat pagi, Horizon Learning Studio, dengan Maya di sini. Ada yang bisa saya bantu?',
      },
      {
        speaker: 'Caller',
        en: 'Hi Maya, this is Kevin calling. I’m scheduled for a curriculum consultation at 2 PM today, but I need to reschedule.',
        id: 'Hai Maya, ini Kevin yang menelepon. Saya terjadwal konsultasi kurikulum pukul 2 siang hari ini, tetapi saya perlu menjadwalkan ulang.',
      },
      {
        speaker: 'Receptionist',
        en: 'No problem at all, Kevin. Let me pull up our calendar. Would Thursday morning at 10 AM work for you?',
        id: 'Tidak masalah sama sekali, Kevin. Biar saya buka kalender kami. Apakah Kamis pagi pukul 10 cocok untuk Anda?',
      },
      {
        speaker: 'Caller',
        en: 'Sorry, you broke up slightly for a second—did you say Thursday at 10 AM?',
        id: 'Maaf, suara Anda sempat putus-putus sebentar—apakah Anda bilang Kamis pukul 10 pagi?',
      },
      {
        speaker: 'Receptionist',
        en: 'Yes, Thursday at 10 AM. I’ll send an updated calendar invite to your email right away.',
        id: 'Ya, Kamis pukul 10 pagi. Saya akan langsung mengirimkan undangan kalender yang diperbarui ke email Anda.',
      },
      {
        speaker: 'Caller',
        en: 'That works great. Thanks for accommodating the change!',
        id: 'Itu sangat cocok. Terima kasih telah mengakomodasi perubahannya!',
      },
    ],
    keyVocabulary: ['reschedule', 'consultation', 'break up', 'calendar invite'],
    keyExpressions: [
      { phrase: 'This is [Name] calling', meaning: 'Cara standar memperkenalkan diri di telepon (bukan "I am [Name]").' },
      { phrase: 'You broke up slightly', meaning: 'Suara Anda sempat terputus-putus karena sinyal.' },
    ],
    culturalNotes:
      'Dalam percakapan telepon bahasa Inggris, katakan "This is Maya speaking" atau "This is Kevin", bukan "I am Kevin".',
    comprehensionQuiz: [
      {
        id: 'conv-14-q1',
        prompt: 'What does "you broke up slightly" mean during a phone call?',
        options: [
          { id: 'a', text: 'The call ended permanently' },
          { id: 'b', text: 'The audio signal cut out briefly' },
          { id: 'c', text: 'The speaker spoke too slowly' },
        ],
        correctOptionId: 'b',
        explanation: '"Break up" dalam konteks telepon berarti sinyal suara terputus-putus.',
      },
    ],
  },
  {
    id: 'conv-15',
    slug: 'job-interview',
    situation: 'Job Interview',
    title: 'Articulating Problem-Solving & Cross-Functional Impact',
    cefr: 'B2–C1',
    level: 'Advanced (B2–C1)',
    communicationGoal: 'Menjawab pertanyaan wawancara berbasis perilaku (STAR Method) dengan kata kerja aksi yang presisi.',
    duration: '3.5 mins',
    setting: 'Executive Video Interview',
    speakers: [
      { id: 'sp-1', name: 'Interviewer', role: 'Hiring Director', avatarInitials: 'HD' },
      { id: 'sp-2', name: 'Candidate', role: 'Applicant', avatarInitials: 'CA' },
    ],
    summary: 'Menjelaskan penanganan perubahan kebutuhan proyek dalam wawancara kerja tingkat lanjut.',
    dialogue: [
      {
        speaker: 'Interviewer',
        en: 'Could you walk me through a complex project where requirements shifted mid-cycle?',
        id: 'Bisakah Anda menceritakan sebuah proyek kompleks di mana kebutuhan berubah di tengah siklus?',
      },
      {
        speaker: 'Candidate',
        en: 'Certainly. At my previous company, we were spearheading an EdTech platform redesign when user testing revealed navigation friction.',
        id: 'Tentu. Di perusahaan sebelumnya, kami sedang memimpin desain ulang platform EdTech ketika pengujian pengguna mengungkap hambatan navigasi.',
      },
      {
        speaker: 'Interviewer',
        en: 'How did you align engineering and design without derailing the launch timeline?',
        id: 'Bagaimana Anda menyelaraskan tim teknik dan desain tanpa menghambat jadwal peluncuran?',
      },
      {
        speaker: 'Candidate',
        en: 'We modularized the rollout into three distinct stages. That allowed us to ship a rock-solid architectural foundation on schedule while iterating on curriculum content separately.',
        id: 'Kami memodularisasi peluncuran menjadi tiga tahap terpisah. Hal itu memungkinkan kami merilis fondasi arsitektur yang kokoh tepat waktu sambil mengiterasi konten kurikulum secara terpisah.',
      },
      {
        speaker: 'Interviewer',
        en: 'What measurable outcome did that phased approach achieve?',
        id: 'Hasil terukur apa yang dicapai oleh pendekatan bertahap tersebut?',
      },
      {
        speaker: 'Candidate',
        en: 'Task completion rates improved by twenty-four percent, and zero critical bugs were reported after launch.',
        id: 'Tingkat penyelesaian tugas meningkat dua puluh empat persen, dan tidak ada bug kritis yang dilaporkan setelah peluncuran.',
      },
    ],
    keyVocabulary: ['spearhead', 'friction', 'modularize', 'measurable outcome'],
    keyExpressions: [
      { phrase: 'Walk me through...', meaning: 'Jelaskan secara bertahap dan terstruktur.' },
      { phrase: 'Without derailing...', meaning: 'Tanpa mengacaukan atau menggagalkan rencana.' },
    ],
    culturalNotes:
      'Menggabungkan "we" (kolaborasi tim) dengan angka hasil terukur ("improved by 24%") menunjukkan kepemimpinan yang matang.',
    comprehensionQuiz: [
      {
        id: 'conv-15-q1',
        prompt: 'How did the candidate’s team handle the shifting requirements?',
        options: [
          { id: 'a', text: 'They canceled the launch indefinitely' },
          { id: 'b', text: 'They modularized the rollout into three distinct stages' },
          { id: 'c', text: 'They skipped user testing' },
        ],
        correctOptionId: 'b',
        explanation: 'Kandidat menjelaskan mereka membagi peluncuran menjadi tiga tahap modular.',
      },
    ],
  },
  {
    id: 'conv-16',
    slug: 'office-conversation',
    situation: 'Office Conversation',
    title: 'Aligning Sprint Priorities & Scope Boundaries',
    cefr: 'B2',
    level: 'Intermediate (B2)',
    communicationGoal: 'Menjaga batasan ruang lingkup proyek secara diplomatis tanpa memicu konflik tim.',
    duration: '2.5 mins',
    setting: 'Weekly Product Sync',
    speakers: [
      { id: 'sp-1', name: 'Elena', role: 'Tech Lead', avatarInitials: 'EL' },
      { id: 'sp-2', name: 'Marcus', role: 'Product Manager', avatarInitials: 'MC' },
    ],
    summary: 'Diskusi tim kantor mengenai prioritas rilis dan kualitas kode.',
    dialogue: [
      {
        speaker: 'Marcus',
        en: 'Before we lock the sprint backlog, should we bundle the LocalStorage engine into Stage 2 as well?',
        id: 'Sebelum kita mengunci backlog sprint, apakah kita sebaiknya menggabungkan mesin LocalStorage ke Tahap 2 juga?',
      },
      {
        speaker: 'Elena',
        en: 'I’d recommend keeping Stage 2 strictly focused on curriculum depth and interactive drills so we don’t compromise content accuracy.',
        id: 'Saya menyarankan agar Tahap 2 tetap fokus ketat pada kedalaman kurikulum dan latihan interaktif supaya kita tidak mengorbankan akurasi materi.',
      },
      {
        speaker: 'Marcus',
        en: 'Fair point. If we keep state modular in React right now, how smooth will the Stage 3 persistence upgrade be?',
        id: 'Poin yang masuk akal. Jika kita menjaga state tetap modular di React sekarang, seberapa mulus pembaruan persistensi Tahap 3 nantinya?',
      },
      {
        speaker: 'Elena',
        en: 'Seamless. Every quiz, bookmark, and streak hook will plug right into our context layer.',
        id: 'Sangat mulus. Setiap kuis, penanda buku, dan kait streak akan langsung terhubung ke lapisan konteks kita.',
      },
    ],
    keyVocabulary: ['backlog', 'compromise', 'modular', 'persistence'],
    keyExpressions: [
      { phrase: 'Fair point', meaning: 'Pengakuan profesional bahwa argumen lawan bicara masuk akal.' },
      { phrase: 'Keep it strictly focused on...', meaning: 'Menjaga agar fokus tidak melebar.' },
    ],
    culturalNotes:
      'Menolak penambahan tugas akan diterima dengan baik jika Anda mengaitkannya dengan kualitas hasil bersama ("so we don’t compromise content accuracy").',
    comprehensionQuiz: [
      {
        id: 'conv-16-q1',
        prompt: 'Why did Elena recommend deferring the persistence engine to Stage 3?',
        options: [
          { id: 'a', text: 'To protect curriculum depth and content accuracy in Stage 2' },
          { id: 'b', text: 'Because React does not support LocalStorage' },
          { id: 'c', text: 'Because the team is on vacation' },
        ],
        correctOptionId: 'a',
        explanation: 'Elena ingin menjaga fokus Tahap 2 pada kedalaman kurikulum dan akurasi materi.',
      },
    ],
  },
  {
    id: 'conv-17',
    slug: 'business-meeting',
    situation: 'Business Meeting',
    title: 'Evaluating Quarterly Metrics & Proposing Action Items',
    cefr: 'B2–C1',
    level: 'Advanced (B2–C1)',
    communicationGoal: 'Memimpin poin agenda rapat bisnis, merangkum temuan, dan menutup rapat dengan action items yang jelas.',
    duration: '3 mins',
    setting: 'Boardroom & Hybrid Video Call',
    speakers: [
      { id: 'sp-1', name: 'Director', role: 'VP of Learning', avatarInitials: 'DR' },
      { id: 'sp-2', name: 'Lead', role: 'Curriculum Lead', avatarInitials: 'LD' },
    ],
    summary: 'Rapat bisnis resmi untuk mengevaluasi retensi pengguna dan rencana kuartal berikutnya.',
    dialogue: [
      {
        speaker: 'Director',
        en: 'Thank you everyone for joining on time. Let’s move to item two on the agenda: Q3 learner retention.',
        id: 'Terima kasih semuanya sudah bergabung tepat waktu. Mari beralih ke poin dua agenda: retensi pembelajar kuartal ketiga.',
      },
      {
        speaker: 'Lead',
        en: 'Looking at the data, learners who complete the placement test are thirty percent more likely to finish their first module.',
        id: 'Melihat datanya, pembelajar yang menyelesaikan tes penempatan tiga puluh persen lebih mungkin menuntaskan modul pertama mereka.',
      },
      {
        speaker: 'Director',
        en: 'That’s a compelling insight. What action items do you propose for next month?',
        id: 'Itu temuan yang sangat kuat. Langkah tindak lanjut apa yang Anda usulkan untuk bulan depan?',
      },
      {
        speaker: 'Lead',
        en: 'First, let’s feature the placement test prominently on the Practice page. Second, we’ll expand audio support to include both US and UK voices.',
        id: 'Pertama, mari tampilkan tes penempatan secara menonjol di halaman Practice. Kedua, kami akan memperluas dukungan audio agar mencakup suara US dan UK.',
      },
      {
        speaker: 'Director',
        en: 'Agreed. Let’s assign owners to both tasks and touch base again next Friday.',
        id: 'Setuju. Mari tetapkan penanggung jawab untuk kedua tugas tersebut dan kita evaluasi lagi Jumat depan.',
      },
    ],
    keyVocabulary: ['retention', 'compelling', 'action items', 'prominently'],
    keyExpressions: [
      { phrase: 'Let’s move to item two on the agenda', meaning: 'Transisi rapat formal ke topik berikutnya.' },
      { phrase: 'Touch base', meaning: 'Berkomunikasi kembali secara singkat untuk meninjau progres.' },
    ],
    culturalNotes:
      'Rapat bisnis yang efektif selalu ditutup dengan penegasan penanggung jawab ("assign owners") dan jadwal tindak lanjut.',
    comprehensionQuiz: [
      {
        id: 'conv-17-q1',
        prompt: 'What correlation did the Curriculum Lead highlight from Q3 data?',
        options: [
          { id: 'a', text: 'Audio speed affects battery life' },
          { id: 'b', text: 'Completing the placement test increases module completion by 30%' },
          { id: 'c', text: 'Friday meetings are shorter' },
        ],
        correctOptionId: 'b',
        explanation: 'Pembelajar yang mengikuti tes penempatan 30% lebih mungkin menuntaskan modul pertama.',
      },
    ],
  },
  {
    id: 'conv-18',
    slug: 'talking-about-experiences',
    situation: 'Talking About Experiences',
    title: 'Reflecting on Studying Abroad & Cultural Adaptation',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Menceritakan pengalaman masa lalu dengan memadukan Present Perfect dan Simple Past secara tepat.',
    duration: '2.5 mins',
    setting: 'Alumni Networking Cafe',
    speakers: [
      { id: 'sp-1', name: 'Farah', role: 'Graduate Fellow', avatarInitials: 'FR' },
      { id: 'sp-2', name: 'Daniel', role: 'Journalist', avatarInitials: 'DN' },
    ],
    summary: 'Berbagi pengalaman tinggal dan belajar di luar negeri menggunakan Present Perfect dan Simple Past.',
    dialogue: [
      {
        speaker: 'Daniel',
        en: 'Have you ever lived abroad for an extended period, Farah?',
        id: 'Apakah kamu pernah tinggal di luar negeri dalam waktu yang lama, Farah?',
      },
      {
        speaker: 'Farah',
        en: 'Yes, I have! I spent a year in Edinburgh in 2024 for my master’s research.',
        id: 'Ya, pernah! Saya menghabiskan satu tahun di Edinburgh pada tahun 2024 untuk riset magister saya.',
      },
      {
        speaker: 'Daniel',
        en: 'Oh, wonderful! What was the most memorable part of that experience?',
        id: 'Oh, luar biasa! Apa bagian paling berkesan dari pengalaman tersebut?',
      },
      {
        speaker: 'Farah',
        en: 'Definitely joining a local bookshop reading group. At first I felt hesitant to speak, but everyone was remarkably welcoming.',
        id: 'Pastinya bergabung dengan kelompok baca di toko buku lokal. Awalnya saya ragu untuk berbicara, tetapi semua orang sangat ramah menyambut.',
      },
      {
        speaker: 'Daniel',
        en: 'Have you stayed in touch with the friends you met there?',
        id: 'Apakah kamu masih menjalin komunikasi dengan teman-teman yang kamu temui di sana?',
      },
      {
        speaker: 'Farah',
        en: 'We’ve kept in touch ever since—in fact, we still host monthly video book discussions.',
        id: 'Kami terus berkomunikasi sejak saat itu—bahkan kami masih mengadakan diskusi buku daring setiap bulan.',
      },
    ],
    keyVocabulary: ['extended period', 'memorable', 'hesitant', 'welcoming'],
    keyExpressions: [
      { phrase: 'Have you ever...?', meaning: 'Menanyakan pengalaman hidup secara umum (Present Perfect).' },
      { phrase: 'Ever since', meaning: 'Sejak saat itu hingga sekarang.' },
    ],
    culturalNotes:
      'Perhatikan perpindahan tense yang alami: mulai dengan Present Perfect ("Have you ever lived...?") lalu pindah ke Simple Past saat menyebut tahun spesifik ("I spent a year in 2024").',
    comprehensionQuiz: [
      {
        id: 'conv-18-q1',
        prompt: 'Why did Farah use Simple Past ("I spent a year in Edinburgh in 2024") after Present Perfect?',
        options: [
          { id: 'a', text: 'Because she mentioned a finished specific year (2024)' },
          { id: 'b', text: 'Because she is still in Edinburgh right now' },
          { id: 'c', text: 'Because Simple Past is only for questions' },
        ],
        correctOptionId: 'a',
        explanation: 'Saat menyebut waktu lampau yang spesifik dan sudah selesai ("in 2024"), bahasa Inggris beralih ke Simple Past.',
      },
    ],
  },
  {
    id: 'conv-19',
    slug: 'visiting-a-doctor',
    situation: 'Visiting a Doctor',
    title: 'Describing Symptoms & Understanding Prescription Dosage',
    cefr: 'B1',
    level: 'Intermediate (B1)',
    communicationGoal: 'Menjelaskan gejala sakit secara akurat beserta durasinya dan memahami instruksi minum obat.',
    duration: '2.5 mins',
    setting: 'General Medical Clinic',
    speakers: [
      { id: 'sp-1', name: 'Doctor', role: 'General Practitioner', avatarInitials: 'MD' },
      { id: 'sp-2', name: 'Patient', role: 'Visitor', avatarInitials: 'PT' },
    ],
    summary: 'Konsultasi medis di klinik mengenai keluhan tenggorokan dan kelelahan.',
    dialogue: [
      {
        speaker: 'Doctor',
        en: 'Good morning. What brings you in to see me today?',
        id: 'Selamat pagi. Apa keluhan yang membawa Anda datang hari ini?',
      },
      {
        speaker: 'Patient',
        en: 'Good morning, Doctor. I’ve had a sore throat and mild fatigue since Tuesday morning.',
        id: 'Selamat pagi, Dokter. Saya mengalami sakit tenggorokan dan kelelahan ringan sejak Selasa pagi.',
      },
      {
        speaker: 'Doctor',
        en: 'I see. Have you had any fever or trouble sleeping?',
        id: 'Begitu. Apakah Anda mengalami demam atau kesulitan tidur?',
      },
      {
        speaker: 'Patient',
        en: 'No fever, thankfully, just a dry cough whenever the air conditioning is cold.',
        id: 'Tidak ada demam, syukurlah, hanya batuk kering setiap kali pendingin ruangan terasa dingin.',
      },
      {
        speaker: 'Doctor',
        en: 'Your throat looks mildly irritated, likely from seasonal dryness. I’ll prescribe throat lozenges and a gentle cough syrup—take one spoonful twice a day after meals.',
        id: 'Tenggorokan Anda tampak sedikit teriritasi, kemungkinan akibat udara kering musiman. Saya akan meresepkan tablet hisap tenggorokan dan sirup batuk ringan—minum satu sendok dua kali sehari setelah makan.',
      },
      {
        speaker: 'Patient',
        en: 'Thank you, Doctor. Should I come back for a follow-up if it doesn’t improve?',
        id: 'Terima kasih, Dokter. Apakah saya perlu kembali untuk kontrol jika belum membaik?',
      },
      {
        speaker: 'Doctor',
        en: 'Yes, please schedule a check-up if symptoms persist beyond five days, and stay well hydrated.',
        id: 'Ya, silakan jadwalkan pemeriksaan ulang jika gejala bertahan lebih dari lima hari, dan jaga tubuh tetap terhidrasi.',
      },
    ],
    keyVocabulary: ['sore throat', 'fatigue', 'prescribe', 'persist'],
    keyExpressions: [
      { phrase: 'What brings you in today?', meaning: 'Pertanyaan standar dokter menanyakan keluhan pasien.' },
      { phrase: 'Twice a day after meals', meaning: 'Dua kali sehari setelah makan (instruksi dosis).' },
    ],
    culturalNotes:
      'Gunakan Present Perfect ("I’ve had a sore throat since Tuesday") untuk menjelaskan gejala yang dimulai beberapa hari lalu dan masih dirasakan sekarang.',
    comprehensionQuiz: [
      {
        id: 'conv-19-q1',
        prompt: 'How often should the patient take the cough syrup?',
        options: [
          { id: 'a', text: 'Once a day before sleep' },
          { id: 'b', text: 'Twice a day after meals' },
          { id: 'c', text: 'Every two hours' },
        ],
        correctOptionId: 'b',
        explanation: 'Dokter menginstruksikan "take one spoonful twice a day after meals."',
      },
    ],
  },
  {
    id: 'conv-20',
    slug: 'making-plans',
    situation: 'Making Plans',
    title: 'Coordinating a Weekend Study Group & Lunch',
    cefr: 'A2–B1',
    level: 'Beginner–Intermediate (A2–B1)',
    communicationGoal: 'Mengajak teman, mengusulkan waktu dan lokasi alternatif, serta mengonfirmasi rencana.',
    duration: '2 mins',
    setting: 'After-Class Hallway Chat',
    speakers: [
      { id: 'sp-1', name: 'Bima', role: 'Classmate', avatarInitials: 'BM' },
      { id: 'sp-2', name: 'Sinta', role: 'Classmate', avatarInitials: 'SN' },
    ],
    summary: 'Menyusun rencana belajar kelompok akhir pekan dengan negosiasi jadwal yang ramah.',
    dialogue: [
      {
        speaker: 'Bima',
        en: 'Hey Sinta, are you free this Saturday morning? A few of us are planning to practice conversation together.',
        id: 'Hai Sinta, apakah kamu luang Sabtu pagi ini? Beberapa dari kami berencana berlatih percakapan bersama.',
      },
      {
        speaker: 'Sinta',
        en: 'I’d love to join, though I have a dentist appointment at 9 AM. What time are you meeting?',
        id: 'Saya senang sekali bergabung, meskipun saya ada janji dokter gigi pukul 9 pagi. Jam berapa kalian bertemu?',
      },
      {
        speaker: 'Bima',
        en: 'We haven’t locked the time yet—how about 11 AM at the quiet study cafe near the park?',
        id: 'Kami belum mengunci waktunya—bagaimana kalau pukul 11 siang di kafe belajar tenang dekat taman?',
      },
      {
        speaker: 'Sinta',
        en: '11 AM works perfectly! Should we grab lunch nearby afterward?',
        id: 'Pukul 11 siang sangat cocok! Bagaimana kalau kita makan siang di dekat situ setelahnya?',
      },
      {
        speaker: 'Bima',
        en: 'Sounds like a plan! I’ll send you the location pin tonight.',
        id: 'Sepakat! Saya akan mengirimkan pin lokasinya malam ini.',
      },
    ],
    keyVocabulary: ['free', 'appointment', 'afterward', 'location pin'],
    keyExpressions: [
      { phrase: 'How about [time/place]?', meaning: 'Cara santai dan ramah untuk mengusulkan opsi jadwal.' },
      { phrase: 'Sounds like a plan!', meaning: 'Kedengarannya rencana yang bagus / sepakat!' },
    ],
    culturalNotes:
      'Ketika tidak bisa di jam yang diusulkan, sampaikan antusiasme dulu ("I’d love to join, though...") lalu beri informasi ketersediaan Anda.',
    comprehensionQuiz: [
      {
        id: 'conv-20-q1',
        prompt: 'What time did Bima and Sinta agree to meet on Saturday?',
        options: [
          { id: 'a', text: '9:00 AM' },
          { id: 'b', text: '11:00 AM' },
          { id: 'c', text: '2:00 PM' },
        ],
        correctOptionId: 'b',
        explanation: 'Karena Sinta ada janji dokter gigi pukul 9 pagi, mereka sepakat bertemu pukul 11 siang.',
      },
    ],
  },
];
