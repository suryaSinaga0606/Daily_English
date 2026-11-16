/**
 * DAILY HIGHLIGHTS & DAILY CHALLENGES
 * Combines Vocabulary, Grammar, and Tenses into daily bite-sized practice.
 * Structured cleanly for Stage 3 Streak & XP persistence integration.
 */

export const DAILY_HIGHLIGHTS = {
  dateLabel: 'Daily Academic Digest',
  wordOfTheDay: {
    type: 'Word of the Day',
    word: 'Articulate',
    phonetic: '/ɑːˈtɪk.jə.leɪt/',
    partOfSpeech: 'Verb & Adjective',
    cefr: 'B2',
    meaningId: 'Mengungkapkan gagasan secara jelas, fasih, dan terstruktur.',
    definitionEn: 'Having or showing the ability to speak fluently, clearly, and coherently.',
    example: 'She was able to articulate her research findings with remarkable clarity.',
    exampleTranslation: 'Ia mampu menyampaikan temuan risetnya dengan kejelasan yang luar biasa.',
  },
  idiomOfTheDay: {
    type: 'Idiom of the Day',
    phrase: 'Hit the nail on the head',
    phonetic: '/hɪt ðə neɪl ɒn ðə hed/',
    register: 'Conversational & Professional',
    cefr: 'B2',
    meaningId: 'Menyebutkan sesuatu secara tepat sasaran atau menemukan inti permasalahan.',
    definitionEn: 'To describe exactly what is causing a situation or problem.',
    example: 'You hit the nail on the head when you pointed out the workflow bottleneck.',
    exampleTranslation: 'Anda sangat tepat sasaran saat menunjukkan hambatan alur kerja tersebut.',
  },
  quickGrammarTip: {
    type: 'Quick Grammar Tip',
    title: 'Fewer vs. Less dalam Penulisan Formal',
    category: 'Nouns and Articles',
    cefr: 'B1',
    formula: 'Fewer + Countable Plural Noun | Less + Uncountable Noun',
    summaryId:
      'Gunakan "fewer" untuk benda yang dapat dihitung satu per satu (errors, pages), dan "less" untuk kuantitas tak terhitung (time, ambiguity, water).',
    correctExample: 'Fewer grammatical errors lead to less ambiguity in formal writing.',
    incorrectExample: 'Less grammatical errors lead to fewer ambiguity.',
  },
};

export const DAILY_CHALLENGE_SET = {
  id: 'dc-stage2-set-1',
  title: 'Daily Mixed Mastery Challenge',
  subtitle: 'Gabungan 3 soal harian (Vocabulary + Grammar + Tenses) untuk menjaga ketajaman bahasa Anda.',
  xpRewardPerQuestion: 50,
  questions: [
    {
      id: 'dc-q1',
      pillar: 'Vocabulary (B2)',
      cefr: 'B2',
      prompt: 'Pilih kata yang paling tepat: "Her ___ notes made revising for the proficiency exam effortless."',
      options: [
        { id: 'a', text: 'meticulous' },
        { id: 'b', text: 'counterfeit' },
        { id: 'c', text: 'hesitant' },
        { id: 'd', text: 'drought' },
      ],
      correctOptionId: 'a',
      explanation: '"Meticulous" berarti sangat teliti dan memperhatikan detail terkecil.',
    },
    {
      id: 'dc-q2',
      pillar: 'Grammar (B1)',
      cefr: 'B1',
      prompt: 'Manakah kalimat yang tepat setelah preposisi?',
      options: [
        { id: 'a', text: 'Thank you for review the curriculum draft.' },
        { id: 'b', text: 'Thank you for reviewing the curriculum draft.' },
        { id: 'c', text: 'Thank you for to review the curriculum draft.' },
        { id: 'd', text: 'Thank you for reviewed the curriculum draft.' },
      ],
      correctOptionId: 'b',
      explanation: 'Setelah preposisi ("for"), kata kerja wajib berbentuk Gerund / V-ing ("reviewing").',
    },
    {
      id: 'dc-q3',
      pillar: '16 Tenses (B2)',
      cefr: 'B2',
      prompt: 'By the time the train reaches Bandung, we ___ for three hours.',
      options: [
        { id: 'a', text: 'will travel' },
        { id: 'b', text: 'will have been traveling' },
        { id: 'c', text: 'had traveled' },
        { id: 'd', text: 'travel' },
      ],
      correctOptionId: 'b',
      explanation: 'Durasi ("for three hours") hingga titik masa depan ("By the time... reaches") memakai Future Perfect Continuous.',
    },
  ],
};
