/**
 * INTERNAL STAGE 1 DEMONSTRATION DATASET
 * ---------------------------------------------------------------------------
 * Flagged strictly as Stage 1 architectural & UI/UX demonstration data.
 * Full curriculum payloads (complete 16 tenses deep lessons, full grammar bank,
 * 300+ lexicon entries, 20 complete dialogues, and persistent LocalStorage engine)
 * are scheduled for Stage 2 and Stage 3.
 */
export const STAGE_ONE_DATA_META = {
  __isStageOneDemonstrationData: true,
  version: '1.0.0-stage1-preview',
  notice: 'Stage 1 UI/UX Foundation Preview Data — Ready for Stage 2 Curriculum Injection',
};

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
    title: 'Fewer vs. Less in Academic Prose',
    category: 'Parts of Speech',
    cefr: 'B1',
    formula: 'Fewer + Countable Plural Noun | Less + Uncountable Noun',
    summaryId: 'Gunakan "fewer" untuk benda yang dapat dihitung satu per satu, dan "less" untuk kuantitas abstrak atau tak terhitung.',
    correctExample: 'Fewer grammatical errors lead to less ambiguity in formal writing.',
    incorrectExample: 'Less grammatical errors lead to fewer ambiguity.',
  },
};

export const LEARNING_OVERVIEW_TIERS = [
  {
    id: 'beginner',
    level: 'Beginner',
    cefr: 'A1–A2',
    title: 'Foundational Fluency',
    subtitle: 'Build core sentence architecture and essential everyday lexicon.',
    description:
      'Designed for learners establishing core grammatical accuracy, primary present/past timeframes, and practical survival dialogues.',
    modulesCount: 12,
    estimatedHours: '24 hrs',
    accent: 'emerald',
    highlights: [
      'Core Parts of Speech & Sentence Word Order (SVO)',
      'Present & Past Simple Foundations',
      'Essential Daily & Travel Conversations',
    ],
  },
  {
    id: 'intermediate',
    level: 'Intermediate',
    cefr: 'B1–B2',
    title: 'Structural Precision',
    subtitle: 'Transition from basic communication to nuanced, connected discourse.',
    description:
      'Master aspectual distinctions (Perfect & Continuous), modal subtleties, conditionals, and professional workplace interactions.',
    modulesCount: 16,
    estimatedHours: '36 hrs',
    accent: 'indigo',
    highlights: [
      'Complete Aspect System & Active-Passive Transformations',
      'Real & Unreal Conditionals (Types 0–3)',
      'Professional, Office & Interview Scenarios',
    ],
  },
  {
    id: 'advanced',
    level: 'Advanced',
    cefr: 'C1–C2',
    title: 'Academic & Rhetorical Mastery',
    subtitle: 'Command complex syntax, inversion, and idiomatic precision.',
    description:
      'Tailored for advanced learners aiming for near-native stylistic flexibility, subtle register control, and complex clause synthesis.',
    modulesCount: 10,
    estimatedHours: '30 hrs',
    accent: 'amber',
    highlights: [
      'Subjunctive Mood, Mixed Conditionals & Stylistic Inversion',
      'Past Future Perfect Continuous & Narrative Nuance',
      'High-Register Academic & Executive Lexicon',
    ],
  },
];

export const POPULAR_CATEGORIES = [
  {
    id: 'grammar',
    title: 'Grammar Architecture',
    countLabel: '8 Core Pillars',
    path: '/grammar',
    icon: 'BookOpen',
    accent: 'indigo',
    description: 'Systematic rules, syntactic formulas, and common error diagnostics across 8 foundational categories.',
  },
  {
    id: 'tenses',
    title: '16 Tenses Matrix',
    countLabel: '4 Timeframes × 4 Aspects',
    path: '/tenses',
    icon: 'Clock',
    accent: 'emerald',
    description: 'Visual timelines, affirmative/negative/interrogative formulas, and contextual tense comparisons.',
  },
  {
    id: 'vocabulary',
    title: 'CEFR Lexicon & Flashcards',
    countLabel: 'A1–C2 Curated Bank',
    path: '/vocabulary',
    icon: 'Sparkles',
    accent: 'amber',
    description: 'High-utility vocabulary with IPA phonetics, audio pronunciation, and active recall flashcards.',
  },
  {
    id: 'conversation',
    title: 'Situational Dialogues',
    countLabel: '9 Real-World Contexts',
    path: '/conversation',
    icon: 'MessagesSquare',
    accent: 'rose',
    description: 'Natural two-speaker dialogues with bilingual transcripts, key expressions, and cultural pragmatics.',
  },
];

export const LEARNING_PATH_DATA = [
  {
    tierId: 'beginner-tier',
    levelName: 'Beginner',
    cefrRange: 'A1–A2',
    tagline: 'Establish structural confidence and immediate daily communication.',
    totalDuration: '6 Weeks · ~4 hrs/week',
    completionRate: 66,
    modules: [
      {
        id: 'mod-a1-1',
        code: 'MOD 01 · A1',
        title: 'Sentence Core: Nouns, Pronouns & Articles',
        description: 'Understand countable vs. uncountable nouns, definite/indefinite articles, and subject-verb agreement.',
        estimatedTime: '45 mins',
        lessonsCount: 5,
        status: 'completed',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-a1-2',
        code: 'MOD 02 · A1',
        title: 'Present Timeframes & Daily Routines',
        description: 'Contrast Simple Present habits with Present Continuous actions happening right now.',
        estimatedTime: '60 mins',
        lessonsCount: 6,
        status: 'in-progress',
        linkedRoute: '/tenses',
      },
      {
        id: 'mod-a2-1',
        code: 'MOD 03 · A2',
        title: 'Spatial & Temporal Prepositions',
        description: 'Master precision with in, on, at, across physical spaces, schedules, and idiomatic phrases.',
        estimatedTime: '50 mins',
        lessonsCount: 4,
        status: 'locked',
        linkedRoute: '/grammar',
      },
    ],
  },
  {
    tierId: 'intermediate-tier',
    levelName: 'Intermediate',
    cefrRange: 'B1–B2',
    tagline: 'Connect complex ideas, express modality, and navigate professional environments.',
    totalDuration: '8 Weeks · ~4.5 hrs/week',
    completionRate: 25,
    modules: [
      {
        id: 'mod-b1-1',
        code: 'MOD 04 · B1',
        title: 'The Perfect Aspect: Bridging Past & Present',
        description: 'Deconstruct Present Perfect vs. Past Simple using visual temporal anchors and resultative markers.',
        estimatedTime: '75 mins',
        lessonsCount: 6,
        status: 'completed',
        linkedRoute: '/tenses',
      },
      {
        id: 'mod-b1-2',
        code: 'MOD 05 · B1',
        title: 'Modal Verbs of Deduction, Obligation & Politeness',
        description: 'Calibrate certainty and social register using must, should, might, could, and would.',
        estimatedTime: '65 mins',
        lessonsCount: 5,
        status: 'in-progress',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-b2-1',
        code: 'MOD 06 · B2',
        title: 'Conditional Systems & Hypothetical Reasoning',
        description: 'Construct Zero, First, Second, and Third conditionals for analytical and persuasive communication.',
        estimatedTime: '80 mins',
        lessonsCount: 7,
        status: 'locked',
        linkedRoute: '/grammar',
      },
    ],
  },
  {
    tierId: 'advanced-tier',
    levelName: 'Advanced',
    cefrRange: 'C1–C2',
    tagline: 'Refine academic style, syntactic subordination, and pragmatic fluency.',
    totalDuration: '6 Weeks · ~5 hrs/week',
    completionRate: 0,
    modules: [
      {
        id: 'mod-c1-1',
        code: 'MOD 07 · C1',
        title: 'Passive Voice & Impersonal Academic Structures',
        description: 'Deploy agentless passives and reporting structures ("It is widely acknowledged that...") in formal contexts.',
        estimatedTime: '70 mins',
        lessonsCount: 5,
        status: 'locked',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-c1-2',
        code: 'MOD 08 · C1',
        title: 'Relative Clauses, Participle Clauses & Reduction',
        description: 'Condense complex information using defining/non-defining relative clauses and reduced participles.',
        estimatedTime: '85 mins',
        lessonsCount: 6,
        status: 'locked',
        linkedRoute: '/grammar',
      },
      {
        id: 'mod-c2-1',
        code: 'MOD 09 · C2',
        title: 'Past Future Matrix & Narrative Perspective',
        description: 'Master Future-in-the-Past structures ("would have been doing") for sophisticated storytelling and analysis.',
        estimatedTime: '90 mins',
        lessonsCount: 6,
        status: 'locked',
        linkedRoute: '/tenses',
      },
    ],
  },
];

export const GRAMMAR_TOPICS = [
  {
    id: 'gram-pos',
    title: 'Parts of Speech & Syntactic Roles',
    category: 'Parts of Speech',
    level: 'Beginner',
    cefr: 'A1',
    readingTime: '8 min read',
    formula: '[Subject: Noun/Pronoun] + [Predicate: Verb] + [Modifier/Object]',
    summary: 'How lexical categories—nouns, verbs, adjectives, adverbs, and conjunctions—interact to form grammatical clauses.',
    corePrinciple:
      'Every English word performs a specific structural job within a clause. Identifying whether a word functions as a head noun, determiner, or adverbial modifier prevents word-order errors.',
    keyRules: [
      'Adjectives precede the nouns they modify or follow linking verbs (be, seem, become).',
      'Adverbs modify verbs, adjectives, or entire clauses—never standalone nouns.',
      'Countable singular nouns cannot stand alone without a determiner or article.',
    ],
    examples: [
      {
        en: 'The meticulous researcher analyzed the empirical data carefully.',
        id: 'Peneliti yang teliti itu menganalisis data empiris tersebut dengan cermat.',
        annotation: 'Det + Adj + Noun (Subject) + Verb + Det + Adj + Noun (Object) + Adverb',
      },
      {
        en: 'Clear communication remains essential in collaborative teams.',
        id: 'Komunikasi yang jelas tetap penting dalam tim kolaboratif.',
        annotation: 'Adj + Noun + Linking Verb + Predicative Adjective + Prepositional Phrase',
      },
    ],
    commonMistake: {
      wrong: 'She speaks English very fluent.',
      right: 'She speaks English very fluently.',
      explanation: 'Modifying the action verb "speaks" requires the adverb "fluently", not the adjective "fluent".',
    },
  },
  {
    id: 'gram-articles',
    title: 'Definite, Indefinite & Zero Articles',
    category: 'Articles',
    level: 'Beginner',
    cefr: 'A1–A2',
    readingTime: '7 min read',
    formula: 'a/an (Non-specific Singular) | the (Specific/Shared Knowledge) | Ø (General Plural/Uncountable)',
    summary: 'Master when to introduce new noun phrases with a/an, specify known referents with the, or omit articles entirely.',
    corePrinciple:
      'Article selection in English depends on two axes: whether the listener already knows which specific entity is meant (definiteness) and whether the noun is countable.',
    keyRules: [
      'Use "a" before consonant sounds ("a university" /juː/) and "an" before vowel sounds ("an hour" /aʊər/).',
      'Use "the" when the referent is unique, previously mentioned, or defined by a post-modifying phrase.',
      'Use Zero Article (Ø) when making universal generalizations with plural or uncountable nouns.',
    ],
    examples: [
      {
        en: 'I bought a notebook yesterday. The notebook has dotted pages.',
        id: 'Saya membeli sebuah buku catatan kemarin. Buku catatan itu memiliki halaman bertitik.',
        annotation: 'First mention ("a notebook") → Subsequent shared reference ("The notebook")',
      },
      {
        en: 'Ø Information technology is transforming the global economy.',
        id: 'Teknologi informasi sedang mentransformasi ekonomi global.',
        annotation: 'Zero article for abstract uncountable concept ("Information technology")',
      },
    ],
    commonMistake: {
      wrong: 'The honesty is an admirable quality in leadership.',
      right: 'Honesty is an admirable quality in leadership.',
      explanation: 'Abstract uncountable nouns used in a general sense do not take the definite article "the".',
    },
  },
  {
    id: 'gram-prepositions',
    title: 'Prepositions of Time, Space & Logic',
    category: 'Prepositions',
    level: 'Beginner',
    cefr: 'A2',
    readingTime: '9 min read',
    formula: 'AT (Point/Exact) → ON (Surface/Day) → IN (Enclosed Space/Period)',
    summary: 'Navigate spatial geometry and temporal hierarchy from precise points (at) to surfaces (on) and volumes (in).',
    corePrinciple:
      'Prepositions map dimensional relationships: 0D points use "at", 2D surfaces and specific calendar days use "on", and 3D enclosures or longer time spans use "in".',
    keyRules: [
      'Temporal hierarchy: at 09:00 AM → on Monday / on May 14th → in November / in 2026.',
      'Spatial hierarchy: at the intersection → on the desk / on the second floor → in the library.',
      'Dependent prepositions follow specific verbs/adjectives (depend on, interested in, responsible for).',
    ],
    examples: [
      {
        en: 'The seminar starts at 10:00 AM on Wednesday in the main auditorium.',
        id: 'Seminar dimulai pukul 10.00 pagi pada hari Rabu di auditorium utama.',
        annotation: 'Exact time (at) + Day (on) + Enclosed venue (in)',
      },
    ],
    commonMistake: {
      wrong: 'We will discuss about the project proposal on tomorrow morning.',
      right: 'We will discuss the project proposal tomorrow morning.',
      explanation: '"Discuss" is a transitive verb (no "about"), and deictic time words (tomorrow, next, last) omit prepositions.',
    },
  },
  {
    id: 'gram-modals',
    title: 'Modal Verbs: Necessity, Certainty & Register',
    category: 'Modal Verbs',
    level: 'Intermediate',
    cefr: 'B1',
    readingTime: '10 min read',
    formula: 'Subject + Modal [must / should / might / could] + Base Verb (V1)',
    summary: 'Express degrees of logical deduction, obligation, permission, and diplomatic politeness without changing verb inflections.',
    corePrinciple:
      'Pure modal auxiliaries do not take "-s" in the third person, are followed directly by a bare infinitive (or "have + V3" for past reference), and encode speaker attitude.',
    keyRules: [
      'Obligation vs. Prohibition: "must not" prohibits an action; "do not have to" means lack of necessity.',
      'Past Deduction: "must have + V3" indicates strong logical certainty about a past event.',
      'Past Advisability: "should have + V3" critiques an action that did not happen as desired.',
    ],
    examples: [
      {
        en: 'She must have prepared extensively; her presentation was effortless.',
        id: 'Dia pasti telah bersiap secara mendalam; presentasinya sangat lancar.',
        annotation: 'Epistemic deduction about the past (must + have + V3)',
      },
    ],
    commonMistake: {
      wrong: 'He must to finish the report before Friday.',
      right: 'He must finish the report before Friday.',
      explanation: 'Core modal verbs are followed immediately by the bare infinitive (V1), never "to + V1".',
    },
  },
  {
    id: 'gram-passive',
    title: 'Passive Voice & Information Focus',
    category: 'Passive Voice',
    level: 'Intermediate',
    cefr: 'B1–B2',
    readingTime: '11 min read',
    formula: 'Object (Promoted Subject) + BE [conjugated to tense] + Past Participle (V3) [+ by Agent]',
    summary: 'Shift sentence focus from the actor to the receiver or process, a cornerstone of objective and scientific writing.',
    corePrinciple:
      'The passive voice retains the exact tense and aspect of the active clause by conjugating the auxiliary "be" and placing the main lexical verb into its past participle (V3) form.',
    keyRules: [
      'Use the passive when the agent is unknown, obvious, or less important than the action/outcome.',
      'Continuous passives insert "being" (is being reviewed); Perfect passives insert "been" (has been approved).',
      'Intransitive verbs (arrive, happen, occur, sleep) cannot be passivized.',
    ],
    examples: [
      {
        en: 'The new curriculum guidelines are being reviewed by the academic board.',
        id: 'Pedoman kurikulum baru sedang ditinjau oleh dewan akademik.',
        annotation: 'Present Continuous Passive: are + being + V3 (reviewed)',
      },
    ],
    commonMistake: {
      wrong: 'An unexpected technical error was happened during the deployment.',
      right: 'An unexpected technical error happened during the deployment.',
      explanation: '"Happen" is intransitive and has no direct object, so it cannot form a passive clause.',
    },
  },
  {
    id: 'gram-conditionals',
    title: 'Conditional Sentences (Zero, 1st, 2nd, 3rd)',
    category: 'Conditionals',
    level: 'Intermediate',
    cefr: 'B2',
    readingTime: '12 min read',
    formula: 'Type 2: If + Past Simple (were/V2), Subject + would/could + V1 | Type 3: If + had V3, would have V3',
    summary: 'Model cause-and-effect laws, future contingencies, present counterfactuals, and past hypothetical regrets.',
    corePrinciple:
      'English conditionals shift tense backward ("backshifting") not to indicate past time, but to signal psychological distance from reality (unreality).',
    keyRules: [
      'Type 0 (Facts): If + Present Simple, Present Simple.',
      'Type 1 (Real Future): If + Present Simple, will + V1 (never use "will" inside the standard if-clause).',
      'Type 2 (Unreal Present): If + Past Simple, would + V1.',
      'Type 3 (Unreal Past): If + Past Perfect (had + V3), would have + V3.',
    ],
    examples: [
      {
        en: 'If we had documented the architecture earlier, the onboarding would have been faster.',
        id: 'Seandainya kita mendokumentasikan arsitekturnya lebih awal, proses orientasi pasti sudah lebih cepat.',
        annotation: 'Type 3 Counterfactual Past: If + had V3, would have + V3',
      },
    ],
    commonMistake: {
      wrong: 'If the client will approve the draft tomorrow, we will launch on Monday.',
      right: 'If the client approves the draft tomorrow, we will launch on Monday.',
      explanation: 'In First Conditional clauses, the condition uses Present Simple even though the meaning is future.',
    },
  },
  {
    id: 'gram-relative',
    title: 'Defining & Non-Defining Relative Clauses',
    category: 'Relative Clauses',
    level: 'Advanced',
    cefr: 'B2–C1',
    readingTime: '10 min read',
    formula: 'Head Noun + [who / which / that / whose / where] + Relative Clause',
    summary: 'Embed descriptive and identifying clauses smoothly without choppy, repetitive sentences.',
    corePrinciple:
      'Defining clauses restrict the identity of the noun (no commas), whereas non-defining clauses add supplementary commentary (set off by commas and never using "that").',
    keyRules: [
      'Use "who/that" for people, "which/that" for things, and "whose" for possession (both people and things).',
      'Relative pronouns functioning as the object of a defining clause can be omitted entirely.',
      'Never use "that" after a comma in a non-defining relative clause.',
    ],
    examples: [
      {
        en: 'The methodology that we adopted last quarter improved retention by 18%.',
        id: 'Metodologi yang kami adopsi kuartal lalu meningkatkan retensi sebesar 18%.',
        annotation: 'Defining Relative Clause (object pronoun "that" is optional)',
      },
    ],
    commonMistake: {
      wrong: 'Professor Lin, that wrote the textbook, will keynote the symposium.',
      right: 'Professor Lin, who wrote the textbook, will keynote the symposium.',
      explanation: 'Non-defining clauses (between commas) require "who" or "which", never "that".',
    },
  },
  {
    id: 'gram-gerund-inf',
    title: 'Gerunds (V-ing) vs. Infinitives (to + V1)',
    category: 'Gerund & Infinitive',
    level: 'Advanced',
    cefr: 'B2–C1',
    readingTime: '11 min read',
    formula: 'Verb + V-ing (enjoy, avoid, consider) | Verb + to V1 (decide, expect, manage)',
    summary: 'Understand verbal nouns and infinitive complements, including verbs that shift meaning depending on complement choice.',
    corePrinciple:
      'Gerunds often orient toward ongoing, fulfilled, or general experiences, whereas infinitives frequently point toward potential, future, or purposeful actions.',
    keyRules: [
      'Always use a Gerund (V-ing) immediately after a preposition (interested in learning, look forward to meeting).',
      'Use an Infinitive (to + V1) to express purpose ("in order to...") or after adjectives ("easy to understand").',
      'Meaning-shift verbs: "remember/forget/stop + V-ing" vs. "remember/forget/stop + to V1".',
    ],
    examples: [
      {
        en: 'We look forward to collaborating with your research division.',
        id: 'Kami menantikan kerja sama dengan divisi riset Anda.',
        annotation: 'Here "to" is a preposition, so it takes the gerund "collaborating"',
      },
    ],
    commonMistake: {
      wrong: 'She suggested to reschedule the workshop to Thursday.',
      right: 'She suggested rescheduling the workshop to Thursday.',
      explanation: 'The verb "suggest" takes a gerund (V-ing) or a "that"-clause, never a direct infinitive.',
    },
  },
];

/**
 * 16 TENSES ARCHITECTURAL BLUEPRINT
 * Grouped into Present, Past, Future, and Past Future.
 * Stage 1 provides structural formulas, visual timeline coordinates, and representative preview examples
 * ready for Stage 2 deep lesson injection.
 */
export const TENSES_DATA = [
  // PRESENT GROUP
  {
    id: 'present-simple',
    code: 'T-01',
    name: 'Simple Present',
    group: 'Present',
    aspect: 'Simple',
    level: 'Beginner (A1)',
    timelineType: 'habitual',
    summary: 'Expresses timeless truths, scientific facts, scheduled events, and regular habitual routines.',
    formulas: {
      affirmative: 'S + V1 (s/es)',
      negative: 'S + do/does + not + V1',
      interrogative: 'Do/Does + S + V1?',
    },
    timeMarkers: ['every day', 'usually', 'consistently', 'on Mondays'],
    examples: {
      affirmative: 'Water boils at 100 degrees Celsius at standard atmospheric pressure.',
      negative: 'The archive does not open on public holidays.',
      interrogative: 'Does this module cover syntactic inversion?',
    },
  },
  {
    id: 'present-continuous',
    code: 'T-02',
    name: 'Present Continuous',
    group: 'Present',
    aspect: 'Continuous',
    level: 'Beginner (A1)',
    timelineType: 'ongoing-now',
    summary: 'Describes actions actively unfolding at the moment of speech or temporary ongoing trends.',
    formulas: {
      affirmative: 'S + am/is/are + V-ing',
      negative: 'S + am/is/are + not + V-ing',
      interrogative: 'Am/Is/Are + S + V-ing?',
    },
    timeMarkers: ['right now', 'currently', 'at this moment', 'this semester'],
    examples: {
      affirmative: 'Our engineering team is currently refining the responsive layout.',
      negative: 'She is not taking additional courses this quarter.',
      interrogative: 'Are you reviewing the phonetic transcription guide?',
    },
  },
  {
    id: 'present-perfect',
    code: 'T-03',
    name: 'Present Perfect',
    group: 'Present',
    aspect: 'Perfect',
    level: 'Intermediate (B1)',
    timelineType: 'past-to-present',
    summary: 'Connects completed past actions or life experiences to a tangible present result or state.',
    formulas: {
      affirmative: 'S + have/has + V3',
      negative: 'S + have/has + not + V3',
      interrogative: 'Have/Has + S + V3?',
    },
    timeMarkers: ['already', 'yet', 'since 2024', 'so far', 'recently'],
    examples: {
      affirmative: 'Researchers have identified three key variables in language retention.',
      negative: 'We have not finalized the assessment rubric yet.',
      interrogative: 'Have you completed the foundational grammar modules?',
    },
  },
  {
    id: 'present-perfect-continuous',
    code: 'T-04',
    name: 'Present Perfect Continuous',
    group: 'Present',
    aspect: 'Perfect Continuous',
    level: 'Intermediate (B1–B2)',
    timelineType: 'duration-to-present',
    summary: 'Emphasizes the continuous duration of an activity that began in the past and continues up to now.',
    formulas: {
      affirmative: 'S + have/has + been + V-ing',
      negative: 'S + have/has + not + been + V-ing',
      interrogative: 'Have/Has + S + been + V-ing?',
    },
    timeMarkers: ['for three hours', 'since morning', 'all week', 'lately'],
    examples: {
      affirmative: 'She has been practicing shadowing dialogues for forty minutes.',
      negative: 'They have not been waiting at the terminal for long.',
      interrogative: 'How long have you been studying academic English?',
    },
  },

  // PAST GROUP
  {
    id: 'past-simple',
    code: 'T-05',
    name: 'Simple Past',
    group: 'Past',
    aspect: 'Simple',
    level: 'Beginner (A1–A2)',
    timelineType: 'completed-past',
    summary: 'Anchors an action or state wholly within a finished, specific point or period in the past.',
    formulas: {
      affirmative: 'S + V2',
      negative: 'S + did + not + V1',
      interrogative: 'Did + S + V1?',
    },
    timeMarkers: ['yesterday', 'in 2022', 'last week', 'two days ago'],
    examples: {
      affirmative: 'The symposium concluded with a panel on computational linguistics.',
      negative: 'He did not attend the afternoon briefing yesterday.',
      interrogative: 'Did the committee approve the revised syllabus?',
    },
  },
  {
    id: 'past-continuous',
    code: 'T-06',
    name: 'Past Continuous',
    group: 'Past',
    aspect: 'Continuous',
    level: 'Beginner (A2)',
    timelineType: 'ongoing-past',
    summary: 'Portrays an action in progress at a specific past moment, often framing a shorter interrupting event.',
    formulas: {
      affirmative: 'S + was/were + V-ing',
      negative: 'S + was/were + not + V-ing',
      interrogative: 'Was/Were + S + V-ing?',
    },
    timeMarkers: ['while', 'when', 'at 8 PM last night', 'all afternoon'],
    examples: {
      affirmative: 'I was drafting the executive summary when the call connected.',
      negative: 'They were not expecting the flight schedule to change.',
      interrogative: 'What were you discussing before the session started?',
    },
  },
  {
    id: 'past-perfect',
    code: 'T-07',
    name: 'Past Perfect',
    group: 'Past',
    aspect: 'Perfect',
    level: 'Intermediate (B1–B2)',
    timelineType: 'prior-past',
    summary: 'Establishes the "past before the past"—clarifying which of two past events occurred first.',
    formulas: {
      affirmative: 'S + had + V3',
      negative: 'S + had + not + V3',
      interrogative: 'Had + S + V3?',
    },
    timeMarkers: ['by the time', 'before', 'already', 'prior to'],
    examples: {
      affirmative: 'By the time the keynote began, all delegates had registered.',
      negative: 'She had not encountered that idiomatic expression before.',
      interrogative: 'Had they backed up the dataset before the server rebooted?',
    },
  },
  {
    id: 'past-perfect-continuous',
    code: 'T-08',
    name: 'Past Perfect Continuous',
    group: 'Past',
    aspect: 'Perfect Continuous',
    level: 'Intermediate (B2)',
    timelineType: 'duration-before-past',
    summary: 'Highlights the duration of an ongoing activity leading up to another specific past reference point.',
    formulas: {
      affirmative: 'S + had + been + V-ing',
      negative: 'S + had + not + been + V-ing',
      interrogative: 'Had + S + been + V-ing?',
    },
    timeMarkers: ['for two years before', 'since dawn', 'until then'],
    examples: {
      affirmative: 'The team had been iterating on the prototype for months before launch.',
      negative: 'He had not been sleeping well prior to the examination week.',
      interrogative: 'How long had you been working there when you got promoted?',
    },
  },

  // FUTURE GROUP
  {
    id: 'future-simple',
    code: 'T-09',
    name: 'Simple Future',
    group: 'Future',
    aspect: 'Simple',
    level: 'Beginner (A2)',
    timelineType: 'future-point',
    summary: 'Expresses spontaneous decisions, promises, predictions, and future facts.',
    formulas: {
      affirmative: 'S + will + V1',
      negative: 'S + will + not (won’t) + V1',
      interrogative: 'Will + S + V1?',
    },
    timeMarkers: ['tomorrow', 'next month', 'soon', 'in 2027'],
    examples: {
      affirmative: 'We will publish the interactive stage-two modules next cycle.',
      negative: 'The updated layout will not cause horizontal overflow on mobile.',
      interrogative: 'Will the webinar include a live Q&A segment?',
    },
  },
  {
    id: 'future-continuous',
    code: 'T-10',
    name: 'Future Continuous',
    group: 'Future',
    aspect: 'Continuous',
    level: 'Intermediate (B1)',
    timelineType: 'ongoing-future',
    summary: 'Projects an action that will be actively in progress at a specified point in the future.',
    formulas: {
      affirmative: 'S + will + be + V-ing',
      negative: 'S + will + not + be + V-ing',
      interrogative: 'Will + S + be + V-ing?',
    },
    timeMarkers: ['this time tomorrow', 'at 3 PM next Friday', 'all next week'],
    examples: {
      affirmative: 'This time tomorrow, we will be presenting our findings in Tokyo.',
      negative: 'I will not be using the conference room after 4:00 PM.',
      interrogative: 'Will you be attending the editorial workshop on Thursday?',
    },
  },
  {
    id: 'future-perfect',
    code: 'T-11',
    name: 'Future Perfect',
    group: 'Future',
    aspect: 'Perfect',
    level: 'Intermediate (B2)',
    timelineType: 'completed-before-future',
    summary: 'Looks back from a future deadline to an action that will already be completed by then.',
    formulas: {
      affirmative: 'S + will + have + V3',
      negative: 'S + will + not + have + V3',
      interrogative: 'Will + S + have + V3?',
    },
    timeMarkers: ['by Friday', 'by the end of the year', 'by 2030'],
    examples: {
      affirmative: 'By December, you will have mastered over three hundred academic terms.',
      negative: 'They will not have completed the audit before Tuesday.',
      interrogative: 'Will she have graduated by the time the fellowship starts?',
    },
  },
  {
    id: 'future-perfect-continuous',
    code: 'T-12',
    name: 'Future Perfect Continuous',
    group: 'Future',
    aspect: 'Perfect Continuous',
    level: 'Advanced (C1)',
    timelineType: 'duration-to-future',
    summary: 'Measures the cumulative duration of an ongoing action up to a specific future milestone.',
    formulas: {
      affirmative: 'S + will + have + been + V-ing',
      negative: 'S + will + not + have + been + V-ing',
      interrogative: 'Will + S + have + been + V-ing?',
    },
    timeMarkers: ['for ten years by next May', 'by the time we retire'],
    examples: {
      affirmative: 'By next month, Dr. Vance will have been teaching linguistics for twenty years.',
      negative: 'We will not have been living here long enough to qualify.',
      interrogative: 'How long will you have been researching this topic by June?',
    },
  },

  // PAST FUTURE GROUP
  {
    id: 'past-future-simple',
    code: 'T-13',
    name: 'Past Future (Would)',
    group: 'Past Future',
    aspect: 'Simple',
    level: 'Intermediate (B2)',
    timelineType: 'future-from-past',
    summary: 'Expresses an action that was in the future relative to a past viewpoint, or a Type 2 conditional result.',
    formulas: {
      affirmative: 'S + would + V1',
      negative: 'S + would + not + V1',
      interrogative: 'Would + S + V1?',
    },
    timeMarkers: ['the following day', 'if + Past Simple', 'knew that...'],
    examples: {
      affirmative: 'She knew that consistent daily practice would yield measurable fluency.',
      negative: 'He promised he would not miss the editorial deadline.',
      interrogative: 'Would you accept the fellowship if offered?',
    },
  },
  {
    id: 'past-future-continuous',
    code: 'T-14',
    name: 'Past Future Continuous',
    group: 'Past Future',
    aspect: 'Continuous',
    level: 'Advanced (C1)',
    timelineType: 'ongoing-from-past',
    summary: 'Describes an ongoing action projected from a past perspective or a present hypothetical ongoing state.',
    formulas: {
      affirmative: 'S + would + be + V-ing',
      negative: 'S + would + not + be + V-ing',
      interrogative: 'Would + S + be + V-ing?',
    },
    timeMarkers: ['at that time the next day', 'right now (hypothetical)'],
    examples: {
      affirmative: 'They told us they would be traveling through Zurich the following week.',
      negative: 'If the instructions were clearer, users would not be asking for help.',
      interrogative: 'Would the team be working overtime if the scope were smaller?',
    },
  },
  {
    id: 'past-future-perfect',
    code: 'T-15',
    name: 'Past Future Perfect',
    group: 'Past Future',
    aspect: 'Perfect',
    level: 'Advanced (C1)',
    timelineType: 'counterfactual-past',
    summary: 'Captures an unfulfilled past outcome (Type 3 Conditional result) or completion viewed from the past.',
    formulas: {
      affirmative: 'S + would + have + V3',
      negative: 'S + would + not + have + V3',
      interrogative: 'Would + S + have + V3?',
    },
    timeMarkers: ['if + Past Perfect', 'by then (unreal)'],
    examples: {
      affirmative: 'With clearer metrics, we would have identified the trend much sooner.',
      negative: 'She would not have signed the contract without legal review.',
      interrogative: 'Would you have chosen the same methodology in hindsight?',
    },
  },
  {
    id: 'past-future-perfect-continuous',
    code: 'T-16',
    name: 'Past Future Perfect Continuous',
    group: 'Past Future',
    aspect: 'Perfect Continuous',
    level: 'Advanced (C2)',
    timelineType: 'counterfactual-duration',
    summary: 'Quantifies the hypothetical duration of an action up to a past point had conditions been different.',
    formulas: {
      affirmative: 'S + would + have + been + V-ing',
      negative: 'S + would + not + have + been + V-ing',
      interrogative: 'Would + S + have + been + V-ing?',
    },
    timeMarkers: ['for years (if not for...)', 'by last December (unreal)'],
    examples: {
      affirmative: 'Had the project continued, we would have been collaborating for five years.',
      negative: 'He would not have been waiting outside if he had received the passcode.',
      interrogative: 'How long would they have been operating without that grant?',
    },
  },
];

export const VOCABULARY_ITEMS = [
  {
    id: 'voc-01',
    word: 'Resilient',
    phonetic: '/rɪˈzɪl.i.ənt/',
    partOfSpeech: 'Adjective',
    cefr: 'B2',
    level: 'Intermediate',
    category: 'Academic & Intellectual',
    meaningId: 'Tangguh; mampu pulih dengan cepat dari kondisi sulit.',
    definitionEn: 'Able to withstand or recover quickly from difficult conditions or setbacks.',
    example: 'A resilient learning habit adapts smoothly even during busy workweeks.',
    exampleId: 'Kebiasaan belajar yang tangguh dapat beradaptasi dengan lancar bahkan di minggu kerja yang padat.',
    collocations: ['resilient economy', 'remarkably resilient', 'resilient infrastructure'],
  },
  {
    id: 'voc-02',
    word: 'Meticulous',
    phonetic: '/məˈtɪk.jə.ləs/',
    partOfSpeech: 'Adjective',
    cefr: 'C1',
    level: 'Advanced',
    category: 'Academic & Intellectual',
    meaningId: 'Sangat teliti, cermat, dan memperhatikan detail terkecil.',
    definitionEn: 'Showing great attention to detail; very careful and precise.',
    example: 'Her meticulous notes made revising for the proficiency exam effortless.',
    exampleId: 'Catatannya yang sangat teliti membuat persiapan ujian kemahiran menjadi jauh lebih mudah.',
    collocations: ['meticulous research', 'meticulous planning', 'meticulous attention'],
  },
  {
    id: 'voc-03',
    word: 'Commute',
    phonetic: '/kəˈmjuːt/',
    partOfSpeech: 'Verb & Noun',
    cefr: 'A2',
    level: 'Beginner',
    category: 'Daily Life & Routines',
    meaningId: 'Pulang-pergi secara rutin antara rumah dan tempat kerja/belajar.',
    definitionEn: 'To travel some distance between one’s home and place of work on a regular basis.',
    example: 'I usually listen to English podcasts during my morning commute.',
    exampleId: 'Saya biasanya mendengarkan podcast bahasa Inggris selama perjalanan pagi ke tempat kerja.',
    collocations: ['daily commute', 'morning commute', 'commute by train'],
  },
  {
    id: 'voc-04',
    word: 'Pragmatic',
    phonetic: '/præɡˈmæt.ɪk/',
    partOfSpeech: 'Adjective',
    cefr: 'C1',
    level: 'Advanced',
    category: 'Business & Career',
    meaningId: 'Pragmatis; mengutamakan pendekatan praktis dan realistis dibanding teori semata.',
    definitionEn: 'Dealing with things sensibly and realistically in a way that is based on practical considerations.',
    example: 'We took a pragmatic approach to prioritizing the Stage 1 architecture.',
    exampleId: 'Kami mengambil pendekatan pragmatis dalam memprioritaskan arsitektur Tahap 1.',
    collocations: ['pragmatic solution', 'pragmatic decision', 'purely pragmatic'],
  },
  {
    id: 'voc-05',
    word: 'Itinerary',
    phonetic: '/aɪˈtɪn.ər.ər.i/',
    partOfSpeech: 'Noun',
    cefr: 'B1',
    level: 'Intermediate',
    category: 'Travel & Culture',
    meaningId: 'Rencana perjalanan terperinci beserta jadwal dan rute.',
    definitionEn: 'A planned route or journey, including a detailed schedule of events and stops.',
    example: 'Please double-check the flight numbers on your digital itinerary.',
    exampleId: 'Mohon periksa kembali nomor penerbangan pada rencana perjalanan digital Anda.',
    collocations: ['travel itinerary', 'detailed itinerary', 'revise an itinerary'],
  },
  {
    id: 'voc-06',
    word: 'Nuance',
    phonetic: '/ˈnjuː.ɑːns/',
    partOfSpeech: 'Noun',
    cefr: 'C2',
    level: 'Advanced',
    category: 'Communication & Rhetoric',
    meaningId: 'Perbedaan makna, ekspresi, atau nada yang sangat halus namun penting.',
    definitionEn: 'A subtle difference in or shade of meaning, expression, or sound.',
    example: 'Mastering modal verbs allows you to capture every nuance of politeness.',
    exampleId: 'Menguasai modal verbs memungkinkan Anda menangkap setiap nuansa kesopanan.',
    collocations: ['subtle nuance', 'linguistic nuance', 'nuance of meaning'],
  },
  {
    id: 'voc-07',
    word: 'Negotiate',
    phonetic: '/nɪˈɡəʊ.ʃi.eɪt/',
    partOfSpeech: 'Verb',
    cefr: 'B1',
    level: 'Intermediate',
    category: 'Business & Career',
    meaningId: 'Bernegosiasi; mendiskusikan sesuatu untuk mencapai kesepakatan bersama.',
    definitionEn: 'To obtain or bring about by discussion and mutual agreement.',
    example: 'They managed to negotiate a flexible delivery timeline with the vendor.',
    exampleId: 'Mereka berhasil menegosiasikan tenggat pengiriman yang fleksibel dengan vendor.',
    collocations: ['negotiate a contract', 'successfully negotiate', 'negotiate terms'],
  },
  {
    id: 'voc-08',
    word: 'Essential',
    phonetic: '/ɪˈsen.ʃəl/',
    partOfSpeech: 'Adjective',
    cefr: 'A1',
    level: 'Beginner',
    category: 'Daily Life & Routines',
    meaningId: 'Sangat penting, mendasar, dan mutlak diperlukan.',
    definitionEn: 'Absolutely necessary; extremely important.',
    example: 'Consistent daily exposure is essential for natural language acquisition.',
    exampleId: 'Paparan harian yang konsisten sangat penting untuk pemerolehan bahasa secara alami.',
    collocations: ['essential skill', 'absolutely essential', 'essential ingredient'],
  },
];

export const CONVERSATION_SCENARIOS = [
  {
    id: 'conv-small-talk',
    situation: 'Daily Small Talk',
    title: 'Warming Up Before a Morning Workshop',
    level: 'Beginner (A1–A2)',
    duration: '2 mins',
    setting: 'Community Co-working Lounge, 08:45 AM',
    speakers: [
      { id: 'sp-1', name: 'Clara', role: 'UX Researcher', avatarInitials: 'CL' },
      { id: 'sp-2', name: 'Adrian', role: 'Product Designer', avatarInitials: 'AD' },
    ],
    summary: 'Initiate natural, polite small talk about the weather, weekend plans, and morning routines.',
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
        en: 'I arrived twenty minutes early just to grab a flat white downstairs. Ready for the design sprint?',
        id: 'Saya tiba dua puluh menit lebih awal hanya untuk membeli flat white di lantai bawah. Siap untuk design sprint?',
      },
      {
        speaker: 'Adrian',
        en: 'Definitely. Once I finish this cup of coffee, I’ll be at a hundred percent.',
        id: 'Tentu saja. Begitu saya menghabiskan secangkir kopi ini, saya akan siap seratus persen.',
      },
    ],
    keyExpressions: [
      { phrase: 'How was your commute?', meaning: 'Pertanyaan ramah untuk membuka obrolan pagi di lingkungan kerja/kampus.' },
      { phrase: 'Hopped on the metro', meaning: 'Ungkapan kasual-alami untuk "naik kereta/transportasi umum".' },
    ],
    culturalNotes:
      'In English-speaking workplaces, brief small talk (60–90 seconds) before diving into agenda items establishes warmth and psychological safety without being intrusive.',
  },
  {
    id: 'conv-cafe',
    situation: 'At the Cafe',
    title: 'Ordering Specialty Coffee & Dietary Customizations',
    level: 'Beginner (A1–A2)',
    duration: '2 mins',
    setting: 'Artisanal Roastery & Study Cafe',
    speakers: [
      { id: 'sp-1', name: 'Barista', role: 'Cafe Staff', avatarInitials: 'BR' },
      { id: 'sp-2', name: 'Nadia', role: 'Customer', avatarInitials: 'ND' },
    ],
    summary: 'Order beverages and pastries politely using modal requests ("Could I get...", "I’d like...").',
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
        en: 'Of course—we can do half a pump of syrup. Would you like that for here or to go?',
        id: 'Tentu saja—kami bisa berikan setengah takaran sirup. Apakah untuk diminum di sini atau dibawa pulang?',
      },
      {
        speaker: 'Nadia',
        en: 'For here, please. And I’ll also have the almond croissant, warmed up.',
        id: 'Untuk di sini. Dan saya juga mau croissant almond, tolong dihangatkan.',
      },
    ],
    keyExpressions: [
      { phrase: 'What can I get started for you?', meaning: 'Sapaan standar barista/pelayan saat menerima pesanan.' },
      { phrase: 'For here or to go?', meaning: 'Makan/minum di tempat (dine in) atau dibawa pulang (takeaway).' },
    ],
    culturalNotes:
      'Avoid saying "Give me..." when ordering in English. Using "Could I get...", "May I have...", or "I’ll have..." sounds natural and courteous.',
  },
  {
    id: 'conv-shopping',
    situation: 'Shopping',
    title: 'Inquiring About Sizing, Fabric & Return Policies',
    level: 'Beginner (A2)',
    duration: '2.5 mins',
    setting: 'Contemporary Apparel Boutique',
    speakers: [
      { id: 'sp-1', name: 'Liam', role: 'Shopper', avatarInitials: 'LM' },
      { id: 'sp-2', name: 'Associate', role: 'Store Specialist', avatarInitials: 'AS' },
    ],
    summary: 'Ask to try on items, check alternative sizes in stock, and verify exchange rules.',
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
        en: 'Fitting rooms are right down the hall. You have 14 days for a full refund or exchange with the receipt.',
        id: 'Ruang ganti ada di ujung lorong. Anda memiliki waktu 14 hari untuk pengembalian dana penuh atau penukaran dengan struk.',
      },
    ],
    keyExpressions: [
      { phrase: 'Do you happen to have...?', meaning: 'Cara sangat sopan untuk menanyakan ketersediaan barang.' },
      { phrase: 'Fitting rooms', meaning: 'Ruang ganti pakaian di toko ritel.' },
    ],
    culturalNotes:
      'Adding "happen to" ("Do you happen to have...") softens a direct question so the staff member does not feel pressured if the item is out of stock.',
  },
  {
    id: 'conv-airport',
    situation: 'Airport',
    title: 'Navigating Check-In, Gate Changes & Boarding',
    level: 'Intermediate (B1)',
    duration: '3 mins',
    setting: 'International Departure Terminal',
    speakers: [
      { id: 'sp-1', name: 'Passenger', role: 'Traveler', avatarInitials: 'PA' },
      { id: 'sp-2', name: 'Agent', role: 'Airline Ground Staff', avatarInitials: 'AG' },
    ],
    summary: 'Handle luggage drop-off, seat preferences, and tight layover connections calmly.',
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
        en: 'Yes, your luggage is tagged all the way to Schiphol. Would you prefer an aisle or a window seat?',
        id: 'Ya, bagasi Anda sudah dilabeli langsung sampai Schiphol. Apakah Anda lebih memilih kursi lorong atau dekat jendela?',
      },
      {
        speaker: 'Passenger',
        en: 'An aisle seat near the front would be ideal, since my connection time is only fifty minutes.',
        id: 'Kursi lorong di bagian depan akan sangat ideal, karena waktu transit saya hanya lima puluh menit.',
      },
    ],
    keyExpressions: [
      { phrase: 'Go straight through / Tagged all the way', meaning: 'Bagasi langsung dikirim ke bandara tujuan akhir tanpa perlu diambil saat transit.' },
      { phrase: 'Aisle or window seat', meaning: 'Kursi di tepi lorong atau kursi di samping jendela.' },
    ],
    culturalNotes:
      'When dealing with tight connections, mentioning your layover duration politely at check-in often helps agents assign seats closer to the forward exit.',
  },
  {
    id: 'conv-hotel',
    situation: 'Hotel',
    title: 'Early Check-In Request & Workspace Amenities',
    level: 'Intermediate (B1)',
    duration: '2.5 mins',
    setting: 'Boutique Business Hotel Reception',
    speakers: [
      { id: 'sp-1', name: 'Guest', role: 'Conference Speaker', avatarInitials: 'GU' },
      { id: 'sp-2', name: 'Concierge', role: 'Front Desk Host', avatarInitials: 'CO' },
    ],
    summary: 'Check into a hotel, inquire about early room readiness, and confirm breakfast/Wi-Fi details.',
    dialogue: [
      {
        speaker: 'Guest',
        en: 'Hello, I have a reservation under the name Santoso. I realize I’m a couple of hours early—is there any chance a room is ready?',
        id: 'Halo, saya memiliki reservasi atas nama Santoso. Saya sadar saya datang beberapa jam lebih awal—apakah ada kemungkinan kamar sudah siap?',
      },
      {
        speaker: 'Concierge',
        en: 'Welcome, Mr. Santoso! Let me check our housekeeping status. Good news: a quiet corner room on the 7th floor is ready now.',
        id: 'Selamat datang, Pak Santoso! Biar saya periksa status housekeeping kami. Kabar baik: kamar sudut yang tenang di lantai 7 sudah siap sekarang.',
      },
      {
        speaker: 'Guest',
        en: 'That’s wonderful, thank you. Could you also let me know when breakfast is served?',
        id: 'Itu luar biasa, terima kasih. Bisakah Anda juga memberi tahu saya jam berapa sarapan disajikan?',
      },
      {
        speaker: 'Concierge',
        en: 'Breakfast runs from 6:30 to 10:30 AM in the conservatory, and high-speed Wi-Fi details are inside your keycard sleeve.',
        id: 'Sarapan berlangsung pukul 06.30 hingga 10.30 pagi di konservatori, dan detail Wi-Fi kecepatan tinggi ada di dalam sampul kartu kunci Anda.',
      },
    ],
    keyExpressions: [
      { phrase: 'Under the name [Surname]', meaning: 'Ungkapan standar untuk menyebutkan nama pemesan reservasi.' },
      { phrase: 'Is there any chance...?', meaning: 'Frasa diplomatis untuk meminta bantuan ekstra di luar ketentuan standar.' },
    ],
    culturalNotes:
      'Acknowledging that your request is outside standard hours ("I realize I’m a couple of hours early...") creates immediate goodwill with hospitality professionals.',
  },
  {
    id: 'conv-interview',
    situation: 'Job Interview',
    title: 'Articulating Problem-Solving & Cross-Functional Impact',
    level: 'Advanced (B2–C1)',
    duration: '4 mins',
    setting: 'Executive Video Interview — Senior Role',
    speakers: [
      { id: 'sp-1', name: 'Interviewer', role: 'Hiring Director', avatarInitials: 'HD' },
      { id: 'sp-2', name: 'Candidate', role: 'Applicant', avatarInitials: 'CA' },
    ],
    summary: 'Structure a compelling STAR-method response using precise action verbs and measurable outcomes.',
    dialogue: [
      {
        speaker: 'Interviewer',
        en: 'Could you walk me through a complex project where requirements shifted mid-cycle?',
        id: 'Bisakah Anda menceritakan sebuah proyek kompleks di mana kebutuhan berubah di tengah siklus?',
      },
      {
        speaker: 'Candidate',
        en: 'Certainly. At my previous company, we were spearheading an EdTech platform redesign when user testing revealed navigation friction.',
        id: 'Tentu. Di perusahaan saya sebelumnya, kami sedang memimpin desain ulang platform EdTech ketika pengujian pengguna mengungkap hambatan navigasi.',
      },
      {
        speaker: 'Interviewer',
        en: 'How did you align engineering and design without derailing the launch timeline?',
        id: 'Bagaimana Anda menyelaraskan tim engineering dan desain tanpa menghambat jadwal peluncuran?',
      },
      {
        speaker: 'Candidate',
        en: 'We modularized the rollout into three distinct stages. That allowed us to ship a rock-solid architectural foundation on schedule while iterating on content separately.',
        id: 'Kami memodularisasi peluncuran menjadi tiga tahap terpisah. Hal itu memungkinkan kami merilis fondasi arsitektur yang kokoh tepat waktu sambil mengiterasi konten secara terpisah.',
      },
    ],
    keyExpressions: [
      { phrase: 'Walk me through...', meaning: 'Menjelaskan suatu proses atau pengalaman secara bertahap dan terstruktur.' },
      { phrase: 'Spearheading', meaning: 'Memimpin atau mempelopori sebuah inisiatif penting.' },
    ],
    culturalNotes:
      'In international interviews, balancing "we" (team collaboration) with clear ownership of your strategic decisions demonstrates mature leadership.',
  },
  {
    id: 'conv-office',
    situation: 'Office',
    title: 'Aligning Sprint Priorities & Scope Boundaries',
    level: 'Intermediate (B2)',
    duration: '3 mins',
    setting: 'Weekly Product Sync Meeting',
    speakers: [
      { id: 'sp-1', name: 'Elena', role: 'Tech Lead', avatarInitials: 'EL' },
      { id: 'sp-2', name: 'Marcus', role: 'Product Manager', avatarInitials: 'MC' },
    ],
    summary: 'Negotiate deliverables, protect engineering quality, and clarify stage boundaries professionally.',
    dialogue: [
      {
        speaker: 'Marcus',
        en: 'Before we lock the sprint backlog, should we bundle the persistence engine into Stage 1 as well?',
        id: 'Sebelum kita mengunci backlog sprint, apakah kita sebaiknya menggabungkan mesin persistensi ke Tahap 1 juga?',
      },
      {
        speaker: 'Elena',
        en: 'I’d recommend keeping Stage 1 strictly focused on the design system and UI architecture so we don’t compromise visual polish.',
        id: 'Saya menyarankan agar Tahap 1 tetap fokus ketat pada design system dan arsitektur UI supaya kita tidak mengorbankan kualitas visual.',
      },
      {
        speaker: 'Marcus',
        en: 'Fair point. If we prepare clean data hooks now, how smooth will the Stage 2 integration be?',
        id: 'Poin yang masuk akal. Jika kita menyiapkan data hooks yang rapi sekarang, seberapa mulus integrasi Tahap 2 nantinya?',
      },
      {
        speaker: 'Elena',
        en: 'Seamless. All nine views will already have standardized props and state boundaries ready to plug in.',
        id: 'Sangat mulus. Kesembilan halaman sudah akan memiliki props terstandarisasi dan batas state yang siap dihubungkan.',
      },
    ],
    keyExpressions: [
      { phrase: 'Lock the sprint backlog', meaning: 'Menetapkan daftar pekerjaan final untuk siklus kerja berjalan.' },
      { phrase: 'Fair point', meaning: 'Pengakuan profesional bahwa argumen lawan bicara masuk akal.' },
    ],
    culturalNotes:
      'When pushing back on scope creep, frame your objection around shared quality goals ("so we don’t compromise visual polish") rather than personal refusal.',
  },
  {
    id: 'conv-travel',
    situation: 'Travel',
    title: 'Asking Locals for Cultural & Culinary Recommendations',
    level: 'Intermediate (B1)',
    duration: '2.5 mins',
    setting: 'Historic District Bookshop in Edinburgh',
    speakers: [
      { id: 'sp-1', name: 'Traveler', role: 'Visitor', avatarInitials: 'TR' },
      { id: 'sp-2', name: 'Curator', role: 'Local Bookseller', avatarInitials: 'CU' },
    ],
    summary: 'Move beyond tourist traps by asking open-ended local recommendation questions.',
    dialogue: [
      {
        speaker: 'Traveler',
        en: 'Excuse me—this bookshop is lovely. Since you know the neighborhood well, where would you go for a quiet traditional lunch nearby?',
        id: 'Permisi—toko buku ini sangat indah. Karena Anda mengenal lingkungan ini dengan baik, ke mana Anda biasanya pergi untuk makan siang tradisional yang tenang di sekitar sini?',
      },
      {
        speaker: 'Curator',
        en: 'Thank you! Skip the main square—it’s packed with tour buses. Walk two blocks down Victoria Street and look for a green timber door.',
        id: 'Terima kasih! Lewati alun-alun utama—di sana penuh bus wisata. Jalan dua blok menyusuri Victoria Street dan cari pintu kayu berwarna hijau.',
      },
      {
        speaker: 'Traveler',
        en: 'That sounds like a hidden gem. Do I need to book a table in advance?',
        id: 'Itu terdengar seperti permata tersembunyi. Apakah saya perlu memesan meja terlebih dahulu?',
      },
      {
        speaker: 'Curator',
        en: 'If you go before 12:30 PM, you can usually walk right in and grab a seat by the fireplace.',
        id: 'Jika Anda datang sebelum pukul 12.30 siang, Anda biasanya bisa langsung masuk dan mendapatkan kursi di dekat perapian.',
      },
    ],
    keyExpressions: [
      { phrase: 'Hidden gem', meaning: 'Tempat istimewa yang belum banyak diketahui wisatawan umum.' },
      { phrase: 'Walk right in', meaning: 'Langsung masuk tanpa perlu reservasi terlebih dahulu.' },
    ],
    culturalNotes:
      'Asking "Where would you go..." instead of "Where do tourists go..." invites locals to share authentic favorites.',
  },
  {
    id: 'conv-networking',
    situation: 'Meeting New People',
    title: 'Introducing Yourself at an International Symposium',
    level: 'Intermediate (B1–B2)',
    duration: '3 mins',
    setting: 'Academic Conference Reception Hall',
    speakers: [
      { id: 'sp-1', name: 'Sora', role: 'EdTech Architect', avatarInitials: 'SR' },
      { id: 'sp-2', name: 'Dr. Miller', role: 'Keynote Speaker', avatarInitials: 'DM' },
    ],
    summary: 'Introduce yourself memorable, connect over shared professional interests, and exchange contacts gracefully.',
    dialogue: [
      {
        speaker: 'Sora',
        en: 'Dr. Miller, I really enjoyed your session on cognitive load in digital learning environments. I’m Sora, by the way.',
        id: 'Dr. Miller, saya sangat menikmati sesi Anda tentang beban kognitif dalam lingkungan belajar digital. Ngomong-ngomong, saya Sora.',
      },
      {
        speaker: 'Dr. Miller',
        en: 'Pleasure to meet you, Sora. What aspect of the research resonated most with your current work?',
        id: 'Senang bertemu dengan Anda, Sora. Aspek mana dari riset tersebut yang paling relevan dengan pekerjaan Anda saat ini?',
      },
      {
        speaker: 'Sora',
        en: 'Your point on how warm alabaster backgrounds and generous whitespace reduce visual fatigue during long study sessions.',
        id: 'Poin Anda tentang bagaimana latar belakang warm alabaster dan ruang kosong yang lega mengurangi kelelahan visual selama sesi belajar panjang.',
      },
      {
        speaker: 'Dr. Miller',
        en: 'That’s a rare detail for teams to prioritize! Let’s stay in touch—are you on LinkedIn?',
        id: 'Itu detail yang jarang diprioritaskan oleh tim! Mari tetap terhubung—apakah Anda menggunakan LinkedIn?',
      },
    ],
    keyExpressions: [
      { phrase: 'Resonated most with...', meaning: 'Paling terasa relevan, bermakna, atau selaras dengan pengalaman seseorang.' },
      { phrase: 'Let’s stay in touch', meaning: 'Ungkapan hangat untuk menjaga komunikasi setelah pertemuan pertama.' },
    ],
    culturalNotes:
      'Referencing a specific insight from someone’s talk or work is the most effective icebreaker at academic and professional events.',
  },
];

export const PRACTICE_QUIZ_QUESTIONS = [
  {
    id: 'q-gram-1',
    mode: 'quiz',
    category: 'Tenses & Aspect',
    cefr: 'B1',
    prompt: 'By the time the symposium begins tomorrow morning, the editorial team ________ all delegate handbooks.',
    options: [
      { id: 'a', text: 'will print' },
      { id: 'b', text: 'will have printed' },
      { id: 'c', text: 'has been printing' },
      { id: 'd', text: 'had printed' },
    ],
    correctOptionId: 'b',
    explanation:
      'Use the Future Perfect ("will have + V3") with "By the time + Present Simple" to indicate an action that will already be completed prior to a specific future reference point.',
  },
  {
    id: 'q-gram-2',
    mode: 'quiz',
    category: 'Conditionals',
    cefr: 'B2',
    prompt: 'If we ________ the navigation hierarchy earlier, the usability score would have been significantly higher.',
    options: [
      { id: 'a', text: 'simplified' },
      { id: 'b', text: 'would simplify' },
      { id: 'c', text: 'had simplified' },
      { id: 'd', text: 'have simplified' },
    ],
    correctOptionId: 'c',
    explanation:
      'In a Third Conditional (unreal past) sentence where the result clause uses "would have + V3", the if-clause requires the Past Perfect ("had + V3").',
  },
  {
    id: 'q-gram-3',
    mode: 'quiz',
    category: 'Gerund & Infinitive',
    cefr: 'B2',
    prompt: 'Our research division looks forward to ________ the Stage 2 curriculum modules next month.',
    options: [
      { id: 'a', text: 'integrate' },
      { id: 'b', text: 'integrating' },
      { id: 'c', text: 'be integrated' },
      { id: 'd', text: 'integrated' },
    ],
    correctOptionId: 'b',
    explanation:
      'In the phrasal verb "look forward to", the word "to" is a preposition rather than part of an infinitive, so it must be followed by a gerund (V-ing).',
  },
];

export const SENTENCE_BUILDER_ITEMS = [
  {
    id: 'sb-1',
    cefr: 'B1',
    category: 'Present Perfect Continuous',
    translationHint: 'Dia telah berlatih pengucapan bahasa Inggris selama tiga puluh menit.',
    tokens: ['She', 'has', 'been', 'practicing', 'English', 'pronunciation', 'for', 'thirty', 'minutes.'],
    explanation: 'Structure: Subject (She) + has been + V-ing (practicing) + Object (English pronunciation) + Duration (for thirty minutes).',
  },
  {
    id: 'sb-2',
    cefr: 'B2',
    category: 'Passive Voice',
    translationHint: 'Pedoman desain tersebut sedang ditinjau oleh arsitek utama.',
    tokens: ['The', 'design', 'guidelines', 'are', 'being', 'reviewed', 'by', 'the', 'lead', 'architect.'],
    explanation: 'Present Continuous Passive: Subject (The design guidelines) + are being + V3 (reviewed) + by Agent (the lead architect).',
  },
];

export const VOCABULARY_CHALLENGE_ITEMS = [
  {
    id: 'vc-1',
    cefr: 'C1',
    word: 'Meticulous',
    phonetic: '/məˈtɪk.jə.ləs/',
    prompt: 'Select the most accurate definition for "Meticulous" in an academic context:',
    options: [
      { id: 'a', text: 'Showing great attention to detail; very careful and precise.' },
      { id: 'b', text: 'Happening by chance rather than according to a plan.' },
      { id: 'c', text: 'Lasting for only a very short period of time.' },
      { id: 'd', text: 'Reluctant to change one’s opinion despite new evidence.' },
    ],
    correctOptionId: 'a',
    explanation: '"Meticulous" describes work or individuals characterized by extreme care and precision down to the smallest detail.',
  },
  {
    id: 'vc-2',
    cefr: 'B2',
    word: 'Articulate',
    phonetic: '/ɑːˈtɪk.jə.leɪt/',
    prompt: 'Which sentence uses the word "Articulate" accurately?',
    options: [
      { id: 'a', text: 'She was able to articulate complex grammatical rules with remarkable clarity.' },
      { id: 'b', text: 'The train articulate at the platform ten minutes late.' },
      { id: 'c', text: 'Please articulate the window before leaving the office.' },
      { id: 'd', text: 'We bought three articulate notebooks at the campus store.' },
    ],
    correctOptionId: 'a',
    explanation: 'To "articulate" an idea means to express it clearly, fluently, and coherently.',
  },
];

export const PROGRESS_PREVIEW_DATA = {
  isPreviewMode: true,
  storageStatusLabel: 'Stage 1 UI Blueprint — LocalStorage Engine Scheduled for Stage 3',
  metrics: {
    studyStreakDays: 12,
    totalXp: 2480,
    completedLessons: 18,
    totalLessonsAvailable: 48,
    vocabularyMastered: 64,
    vocabularyTarget: 300,
    averageQuizScore: 92,
  },
  weeklyActivity: [
    { day: 'Mon', minutes: 25, active: true },
    { day: 'Tue', minutes: 35, active: true },
    { day: 'Wed', minutes: 20, active: true },
    { day: 'Thu', minutes: 40, active: true },
    { day: 'Fri', minutes: 30, active: true },
    { day: 'Sat', minutes: 15, active: true },
    { day: 'Sun', minutes: 0, active: false },
  ],
  domainMastery: [
    { domain: 'Grammar Architecture', progress: 62, level: 'B1–B2', color: 'indigo' },
    { domain: '16 Tenses Matrix', progress: 50, level: 'B1', color: 'emerald' },
    { domain: 'CEFR Vocabulary', progress: 44, level: 'B2', color: 'amber' },
    { domain: 'Situational Conversation', progress: 70, level: 'B1–B2', color: 'rose' },
  ],
  recentQuizHistory: [
    {
      id: 'qh-1',
      title: 'Present vs. Perfect Aspect Diagnostic',
      mode: 'Grammar & Tenses Quiz',
      date: '2 days ago (Preview)',
      score: '9 / 10',
      accuracy: 90,
      xpEarned: '+120 XP',
    },
    {
      id: 'qh-2',
      title: 'Passive Voice & Clause Synthesis',
      mode: 'Sentence Builder',
      date: '4 days ago (Preview)',
      score: '8 / 8',
      accuracy: 100,
      xpEarned: '+150 XP',
    },
    {
      id: 'qh-3',
      title: 'Academic & Business Core Lexicon (B2)',
      mode: 'Vocabulary Challenge',
      date: '6 days ago (Preview)',
      score: '14 / 15',
      accuracy: 93,
      xpEarned: '+140 XP',
    },
  ],
  achievementBadges: [
    {
      id: 'badge-1',
      title: 'Syntax Architect',
      description: 'Complete all foundational Parts of Speech & Article modules.',
      unlocked: true,
      tier: 'Emerald',
    },
    {
      id: 'badge-2',
      title: 'Temporal Navigator',
      description: 'Explore all 4 timeframe groups in the 16 Tenses Matrix.',
      unlocked: true,
      tier: 'Indigo',
    },
    {
      id: 'badge-3',
      title: 'Lexicon Collector',
      description: 'Bookmark and review 25 CEFR vocabulary flashcards.',
      unlocked: false,
      tier: 'Amber',
    },
    {
      id: 'badge-4',
      title: 'Pragmatic Speaker',
      description: 'Practice all 9 real-world situational conversation scenarios.',
      unlocked: false,
      tier: 'Rose',
    },
  ],
};

export const ABOUT_EDITORIAL_CONTENT = {
  manifestoTitle: 'Designed for Deep, Unhurried Language Mastery.',
  manifestoLead:
    'Daily English replaces noisy gamification with calm academic clarity—combining structural linguistics, visual timelines, and real-world pragmatics.',
  visionPillars: [
    {
      title: 'Cognitive Calm Over Visual Clutter',
      description:
        'Our Warm Alabaster canvas (#FAF9F5), generous whitespace, and editorial typography are engineered to minimize eye strain during extended study sessions.',
    },
    {
      title: 'Structural First Principles',
      description:
        'Instead of memorizing disconnected rules, learners observe how English syntax, aspectual timelines, and register work together as a coherent system.',
    },
    {
      title: 'Active Recall & Contextual Output',
      description:
        'Every concept bridges theory to application—moving from monospace grammar formulas to spoken dialogues and interactive sentence construction.',
    },
  ],
  methodologySteps: [
    {
      step: '01',
      name: 'Deconstruct the Pattern',
      detail: 'Examine the syntactic formula in JetBrains Mono alongside clear bilingual explanations and visual timelines.',
    },
    {
      step: '02',
      name: 'Observe in Real Context',
      detail: 'Hear and read how the structure behaves in authentic cafe, airport, office, and academic dialogues.',
    },
    {
      step: '03',
      name: 'Synthesize & Self-Test',
      detail: 'Verify retention through multi-mode practice: diagnostic quizzes, token-based sentence builders, and active recall flashcards.',
    },
    {
      step: '04',
      name: 'Compound Daily Consistency',
      detail: 'Track incremental mastery across CEFR tiers (A1 to C2) at a sustainable, one-day-at-a-time pace.',
    },
  ],
  faqs: [
    {
      question: 'How is Daily English structured across CEFR levels?',
      answer:
        'The curriculum is organized into three progressive tiers: Beginner (A1–A2) for core sentence architecture, Intermediate (B1–B2) for aspectual precision and workplace fluency, and Advanced (C1–C2) for academic rhetoric and complex subordination.',
    },
    {
      question: 'Should I study Grammar or Tenses first?',
      answer:
        'We recommend starting with the Learning Path roadmap, which interleaves Parts of Speech and Articles with Present and Past timeframes so you build noun and verb mastery simultaneously.',
    },
    {
      question: 'How does audio pronunciation work in the Vocabulary and Conversation pages?',
      answer:
        'Daily English utilizes the browser’s native Web Speech Synthesis engine calibrated to natural English cadence, allowing you to listen to individual vocabulary items or full dialogue lines anytime.',
    },
    {
      question: 'What is included in this Stage 1 release versus upcoming stages?',
      answer:
        'Stage 1 establishes the complete design system, responsive navigation, component architecture, and interactive UI blueprints across all 9 pages. Stage 2 injects the full curriculum database, and Stage 3 activates persistent LocalStorage analytics.',
    },
  ],
};
