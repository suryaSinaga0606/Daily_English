import { BASIC_ENGLISH_TOPICS } from '../src/data/basicEnglish.js';
import { GRAMMAR_CURRICULUM } from '../src/data/grammar.js';
import { TENSES_CURRICULUM } from '../src/data/tenses.js';
import { VOCABULARY_BANK } from '../src/data/vocabulary.js';
import { CONVERSATIONS_BANK } from '../src/data/conversations.js';
import {
  PRACTICE_QUIZ_ITEMS,
  SENTENCE_BUILDER_ITEMS,
  VOCABULARY_CHALLENGE_ITEMS,
  PLACEMENT_TEST_QUESTIONS,
} from '../src/data/quizzes.js';
import { DAILY_CHALLENGE_SET } from '../src/data/dailyChallenges.js';
import {
  GUIDED_STEPS,
  CHECKPOINT_QUIZZES,
  GUIDED_FINAL_ASSESSMENT,
  findCurriculumItemById,
} from '../src/data/beginnerTrack.js';

const errors = [];

function checkUniqueIds(list, label) {
  const seen = new Set();
  for (const item of list) {
    if (!item.id) {
      errors.push(`[${label}] Missing id on item: ${item.title || item.word || item.name}`);
      continue;
    }
    if (seen.has(item.id)) {
      errors.push(`[${label}] Duplicate id: ${item.id}`);
    }
    seen.add(item.id);
  }
}

// 1. Basic English
if (BASIC_ENGLISH_TOPICS.length !== 15) {
  errors.push(`Expected 15 Basic English topics, got ${BASIC_ENGLISH_TOPICS.length}`);
}
checkUniqueIds(BASIC_ENGLISH_TOPICS, 'BasicEnglish');
for (const topic of BASIC_ENGLISH_TOPICS) {
  if (!topic.explanation || !topic.examples?.length || !topic.quiz?.length) {
    errors.push(`[BasicEnglish] Incomplete content on ${topic.id}`);
  }
}

// 2. Grammar
if (GRAMMAR_CURRICULUM.length < 44) {
  errors.push(`Expected at least 44 Grammar topics, got ${GRAMMAR_CURRICULUM.length}`);
}
checkUniqueIds(GRAMMAR_CURRICULUM, 'Grammar');
for (const topic of GRAMMAR_CURRICULUM) {
  if (!topic.explanation || !topic.examples?.length || !topic.quiz?.length) {
    errors.push(`[Grammar] Incomplete content on ${topic.id}`);
  }
}

// 3. Tenses
if (TENSES_CURRICULUM.length !== 16) {
  errors.push(`Expected exactly 16 tenses, got ${TENSES_CURRICULUM.length}`);
}
checkUniqueIds(TENSES_CURRICULUM, 'Tenses');
for (const t of TENSES_CURRICULUM) {
  if (
    !t.explanation ||
    !t.functions?.length ||
    !t.formulas?.affirmative ||
    !t.formulas?.negative ||
    !t.formulas?.interrogative ||
    !t.examples?.affirmative ||
    !t.examples?.affirmativeId ||
    !t.quiz ||
    t.quiz.length < 5
  ) {
    errors.push(`[Tenses] Incomplete fields or <5 quiz questions on ${t.id}`);
  }
  for (const q of t.quiz || []) {
    const valid = q.options?.some((o) => o.id === q.correctOptionId);
    if (!valid || !q.explanation) {
      errors.push(`[Tenses] Invalid quiz answer key/explanation on ${t.id} (${q.id})`);
    }
  }
}

// 4. Vocabulary
if (VOCABULARY_BANK.length < 300) {
  errors.push(`Expected at least 300 vocabulary items, got ${VOCABULARY_BANK.length}`);
}
checkUniqueIds(VOCABULARY_BANK, 'Vocabulary');
const wordSet = new Set();
for (const v of VOCABULARY_BANK) {
  const key = v.word.trim().toLowerCase();
  if (wordSet.has(key)) {
    errors.push(`[Vocabulary] Duplicate word: ${v.word}`);
  }
  wordSet.add(key);
  if (!v.phonetic || !v.meaningId || !v.example || !v.exampleId || !v.category || !v.cefr) {
    errors.push(`[Vocabulary] Missing required fields on ${v.id} (${v.word})`);
  }
}

// 5. Conversations
if (CONVERSATIONS_BANK.length < 20) {
  errors.push(`Expected at least 20 conversations, got ${CONVERSATIONS_BANK.length}`);
}
checkUniqueIds(CONVERSATIONS_BANK, 'Conversations');
for (const c of CONVERSATIONS_BANK) {
  if (!c.dialogue?.length || !c.keyExpressions?.length || !c.culturalNotes || !c.comprehensionQuiz?.length) {
    errors.push(`[Conversations] Incomplete fields on ${c.id}`);
  }
}

// 6. Quizzes & Placement Test
checkUniqueIds(PRACTICE_QUIZ_ITEMS, 'PracticeQuiz');
checkUniqueIds(SENTENCE_BUILDER_ITEMS, 'SentenceBuilder');
checkUniqueIds(VOCABULARY_CHALLENGE_ITEMS, 'VocabChallenge');
checkUniqueIds(PLACEMENT_TEST_QUESTIONS, 'PlacementTest');
checkUniqueIds(DAILY_CHALLENGE_SET.questions, 'DailyChallenge');

// 7. Guided Track (Stage 4: 22 Learning Units + 3 Evaluations = 25 Steps)
if (GUIDED_STEPS.length !== 25) {
  errors.push(`Expected 25 Guided Steps, got ${GUIDED_STEPS.length}`);
}
const guidedUnits = GUIDED_STEPS.filter((s) => s.type === 'unit');
const guidedEvals = GUIDED_STEPS.filter((s) => s.type !== 'unit');
if (guidedUnits.length !== 22 || guidedEvals.length !== 3) {
  errors.push(`Expected 22 units and 3 evaluations, got ${guidedUnits.length} units and ${guidedEvals.length} evals`);
}
for (const step of guidedUnits) {
  for (const lid of step.lessonIds || []) {
    if (!findCurriculumItemById(lid)) {
      errors.push(`[GuidedTrack] Broken lessonId "${lid}" in step ${step.stepCode}`);
    }
  }
  for (const vid of step.vocabIds || []) {
    if (!VOCABULARY_BANK.some((v) => v.id === vid)) {
      errors.push(`[GuidedTrack] Broken vocabId "${vid}" in step ${step.stepCode}`);
    }
  }
}
for (const cpId of ['checkpoint-phase-1', 'checkpoint-phase-2']) {
  if ((CHECKPOINT_QUIZZES[cpId]?.questions?.length || 0) !== 5) {
    errors.push(`[GuidedTrack] Checkpoint ${cpId} must have 5 questions`);
  }
}
if ((GUIDED_FINAL_ASSESSMENT?.questions?.length || 0) !== 12) {
  errors.push(`[GuidedTrack] Final Assessment must have 12 questions`);
}

if (errors.length > 0) {
  console.error('❌ DATA VALIDATION FAILED:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
} else {
  console.log('✅ DATA VALIDATION PASSED SUCCESSFULLY:');
  console.log(` - Basic English Topics: ${BASIC_ENGLISH_TOPICS.length}`);
  console.log(` - Grammar Topics: ${GRAMMAR_CURRICULUM.length}`);
  console.log(` - Tenses: ${TENSES_CURRICULUM.length} (with ${TENSES_CURRICULUM.reduce((s, t) => s + t.quiz.length, 0)} tense quiz questions)`);
  console.log(` - Vocabulary Items: ${VOCABULARY_BANK.length} unique words across 18 categories`);
  console.log(` - Conversations: ${CONVERSATIONS_BANK.length} complete scenarios`);
  console.log(` - Practice + Placement + Daily Challenge items: ${PRACTICE_QUIZ_ITEMS.length + SENTENCE_BUILDER_ITEMS.length + VOCABULARY_CHALLENGE_ITEMS.length + PLACEMENT_TEST_QUESTIONS.length + DAILY_CHALLENGE_SET.questions.length}`);
  console.log(` - Guided Track Steps: ${GUIDED_STEPS.length} (${guidedUnits.length} units + ${guidedEvals.length} evaluations)`);
}
