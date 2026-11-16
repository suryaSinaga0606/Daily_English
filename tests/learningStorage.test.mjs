import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  createDefaultProgressState,
  loadProgressFromStorage,
  saveProgressToStorage,
  clearProgressStorage,
  completeLessonState,
  calculateUserLevel,
  applyValidActivityStreak,
  getEffectiveStreak,
  recordQuizAttemptState,
  toggleBookmarkVocabState,
  toggleBookmarkLessonState,
  toggleMasteredVocabState,
  completeDailyChallengeState,
  addActiveStudySecondsState,
  exportProgressJson,
  validateAndImportProgressJson,
  getLocalDateKey,
  shiftLocalDateKey,
} from '../src/utils/learningStorage.js';

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
    _dump: () => ({ ...store }),
  };
}

test('1. Storage read/write round-trip', () => {
  const mockStorage = createMockStorage();
  const state = completeLessonState(createDefaultProgressState(), {
    lessonId: 'basic-01',
    lessonType: 'basic',
    dateKey: '2026-11-17',
  });
  saveProgressToStorage(state, mockStorage);
  const loaded = loadProgressFromStorage(mockStorage);
  assert.equal(loaded.recoveredFromError, false);
  assert.deepEqual(loaded.state.completedLessons, ['basic-01']);
  assert.equal(loaded.state.totalXP, 10);
});

test('2. Storage recovery on corrupt JSON and incomplete legacy data', () => {
  const corruptStorage = createMockStorage({ [STORAGE_KEY]: '{invalid-json:::' });
  const recovered = loadProgressFromStorage(corruptStorage);
  assert.equal(recovered.recoveredFromError, true);
  assert.equal(recovered.state.totalXP, 0);
  // Ensure corrupt raw data was not wiped automatically
  assert.equal(corruptStorage.getItem(STORAGE_KEY), '{invalid-json:::');

  const partialStorage = createMockStorage({
    [STORAGE_KEY]: JSON.stringify({ completedLessons: ['basic-01', 123] }),
  });
  const migrated = loadProgressFromStorage(partialStorage);
  assert.equal(migrated.recoveredFromError, false);
  assert.deepEqual(migrated.state.completedLessons, ['basic-01']);
  assert.equal(migrated.state.dailyGoal, 20);
});

test('3 & 4 & 5. Lesson completion, XP rules, Level calculation, and Duplicate reward prevention', () => {
  let state = createDefaultProgressState();
  state = completeLessonState(state, { lessonId: 'basic-01', lessonType: 'basic', dateKey: '2026-11-17' });
  assert.equal(state.totalXP, 10);

  // Duplicate completion of same lesson must NOT award XP twice
  state = completeLessonState(state, { lessonId: 'basic-01', lessonType: 'basic', dateKey: '2026-11-17' });
  assert.equal(state.totalXP, 10);

  state = completeLessonState(state, { lessonId: 'gram-pos-nouns', lessonType: 'grammar', dateKey: '2026-11-17' });
  state = completeLessonState(state, { lessonId: 'present-simple', lessonType: 'tense', dateKey: '2026-11-17' });
  state = completeLessonState(state, { lessonId: 'conv-01', lessonType: 'conversation', dateKey: '2026-11-17' });
  // 10 + 15 + 20 + 15 = 60 XP -> Level 1 (Beginner Learner)
  assert.equal(state.totalXP, 60);
  const lvl1 = calculateUserLevel(state.totalXP);
  assert.equal(lvl1.level, 1);
  assert.equal(lvl1.title, 'Beginner Learner');
  assert.equal(lvl1.xpToNextLevel, 40);

  const lvl2 = calculateUserLevel(120);
  assert.equal(lvl2.level, 2);
  assert.equal(lvl2.title, 'Curious Learner');
});

test('6. Deterministic Study Streak calculation across local calendar days', () => {
  const day1 = '2026-11-10';
  const day2 = shiftLocalDateKey(day1, 1);
  const day3 = shiftLocalDateKey(day1, 2);
  const day6 = shiftLocalDateKey(day1, 5);

  let streak = { current: 0, longest: 0, lastActivityDate: null };
  streak = applyValidActivityStreak(streak, day1);
  assert.deepEqual(streak, { current: 1, longest: 1, lastActivityDate: day1 });

  // Multiple activities on same day stay at 1
  streak = applyValidActivityStreak(streak, day1);
  assert.equal(streak.current, 1);

  // Consecutive days increment streak
  streak = applyValidActivityStreak(streak, day2);
  streak = applyValidActivityStreak(streak, day3);
  assert.deepEqual(streak, { current: 3, longest: 3, lastActivityDate: day3 });

  // Gap breaks current streak back to 1, while preserving longest = 3
  streak = applyValidActivityStreak(streak, day6);
  assert.deepEqual(streak, { current: 1, longest: 3, lastActivityDate: day6 });

  // Effective streak expires if today is 2 days after lastActivityDate
  const expired = getEffectiveStreak(streak, shiftLocalDateKey(day6, 2));
  assert.equal(expired.current, 0);
  assert.equal(expired.longest, 3);
});

test('7. Daily goal and active study time accumulation', () => {
  let state = createDefaultProgressState();
  state = addActiveStudySecondsState(state, 300, '2026-11-17');
  state = addActiveStudySecondsState(state, 300, '2026-11-17');
  assert.equal(state.dailyStudySeconds['2026-11-17'], 600);
  assert.equal(Math.floor(state.dailyStudySeconds['2026-11-17'] / 60), 10);
});

test('8 & 9. Quiz score calculation, best score bonus, and quiz history', () => {
  let state = createDefaultProgressState();
  const first = recordQuizAttemptState(state, {
    quizId: 'practice-grammar-quiz',
    category: 'Grammar & Tenses Quiz',
    totalQuestions: 5,
    correctAnswers: 3, // 60% -> 10 + 12 = 22 XP
    dateKey: '2026-11-17',
  });
  state = first.nextState;
  assert.equal(first.attemptRecord.scorePercentage, 60);
  assert.equal(first.attemptRecord.xpEarned, 22);
  assert.equal(state.quizHistory.length, 1);

  // Retake with lower score -> 0 extra XP
  const lower = recordQuizAttemptState(state, {
    quizId: 'practice-grammar-quiz',
    category: 'Grammar & Tenses Quiz',
    totalQuestions: 5,
    correctAnswers: 2, // 40%
    dateKey: '2026-11-17',
  });
  state = lower.nextState;
  assert.equal(lower.attemptRecord.xpEarned, 0);
  assert.equal(state.bestQuizScores['practice-grammar-quiz'], 60);

  // Retake with higher score -> improvement XP
  const better = recordQuizAttemptState(state, {
    quizId: 'practice-grammar-quiz',
    category: 'Grammar & Tenses Quiz',
    totalQuestions: 5,
    correctAnswers: 5, // 100%
    dateKey: '2026-11-17',
  });
  state = better.nextState;
  assert.ok(better.attemptRecord.xpEarned > 0);
  assert.equal(state.bestQuizScores['practice-grammar-quiz'], 100);
  assert.equal(state.quizHistory.length, 3);
});

test('10 & 11. Bookmark persistence & Vocabulary mastery', () => {
  let state = createDefaultProgressState();
  state = toggleBookmarkVocabState(state, 'v-001');
  state = toggleBookmarkLessonState(state, 'present-simple');
  assert.deepEqual(state.bookmarkedVocabulary, ['v-001']);
  assert.deepEqual(state.bookmarkedLessons, ['present-simple']);

  state = toggleMasteredVocabState(state, 'v-001', '2026-11-17');
  assert.deepEqual(state.masteredVocabulary, ['v-001']);
  assert.equal(state.totalXP, 5);

  // Unmark and re-mark must NOT grant duplicate XP
  state = toggleMasteredVocabState(state, 'v-001', '2026-11-17');
  state = toggleMasteredVocabState(state, 'v-001', '2026-11-17');
  assert.equal(state.totalXP, 5);
});

test('12. Daily Challenge single-reward-per-day enforcement', () => {
  let state = createDefaultProgressState();
  const res1 = completeDailyChallengeState(state, {
    challengeId: 'dc-1',
    score: 3,
    total: 3,
    dateKey: '2026-11-17',
  });
  assert.equal(res1.alreadyCompleted, false);
  assert.equal(res1.record.xpEarned, 35); // 20 + 3*5
  state = res1.nextState;

  const res2 = completeDailyChallengeState(state, {
    challengeId: 'dc-1',
    score: 3,
    total: 3,
    dateKey: '2026-11-17',
  });
  assert.equal(res2.alreadyCompleted, true);
  assert.equal(res2.nextState.totalXP, 35);
});

test('13 & 14. Reset progress and Export/Import JSON validation', () => {
  const mockStorage = createMockStorage({ other_app_key: 'keep-me' });
  let state = completeLessonState(createDefaultProgressState(), {
    lessonId: 'basic-01',
    lessonType: 'basic',
    dateKey: '2026-11-17',
  });
  saveProgressToStorage(state, mockStorage);

  const exported = exportProgressJson(state);
  const imported = validateAndImportProgressJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(imported.state.totalXP, 10);

  const badImport = validateAndImportProgressJson('{"foo": "bar"}');
  assert.equal(badImport.ok, false);

  clearProgressStorage(mockStorage);
  assert.equal(mockStorage.getItem(STORAGE_KEY), null);
  assert.equal(mockStorage.getItem('other_app_key'), 'keep-me');
});

test('LocalDateKey produces YYYY-MM-DD format', () => {
  const key = getLocalDateKey(new Date(2026, 10, 17));
  assert.equal(key, '2026-11-17');
});
