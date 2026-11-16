import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_QUIZ_XP,
  createDefaultProgressState,
  sanitizeProgressState,
  completeLessonState,
  completeLessonWithMasteryState,
  recordQuizAttemptState,
  recordGuidedCheckpointState,
  selectSpacedReviewUnits,
  isSpacedReviewDue,
  completeSpacedReviewState,
} from '../src/utils/learningStorage.js';
import {
  GUIDED_STEPS,
  CHECKPOINT_QUIZZES,
  GUIDED_FINAL_ASSESSMENT,
  buildSpacedReviewSession,
} from '../src/data/beginnerTrack.js';
import { PRACTICE_QUIZ_ITEMS } from '../src/data/quizzes.js';

test('1 & 2 & 3 & 11. Guided Checkpoints stored separately from individual completedLessons/masteredLessons & Soft Gate', () => {
  let state = createDefaultProgressState();

  // Fail Checkpoint Phase 1 (< 80%): attempts=1, mastered=false, not in completedLessons/masteredLessons
  const failRes = recordGuidedCheckpointState(state, {
    checkpointId: 'checkpoint-phase-1',
    score: 2,
    total: 5, // 40% -> targetXP = 18
    dateKey: '2026-11-17',
  });
  state = failRes.nextState;
  assert.equal(failRes.passed, false);
  assert.equal(failRes.scorePercent, 40);
  assert.equal(state.guidedCheckpoints['checkpoint-phase-1'].mastered, false);
  assert.equal(state.completedLessons.length, 0);
  assert.equal(state.masteredLessons.length, 0);

  // Pass Checkpoint Phase 1 (>= 80%): mastered=true, still not polluting individual lesson stats
  const passRes = recordGuidedCheckpointState(state, {
    checkpointId: 'checkpoint-phase-1',
    score: 4,
    total: 5, // 80% -> targetXP = 26 -> delta = +8
    dateKey: '2026-11-17',
  });
  state = passRes.nextState;
  assert.equal(passRes.passed, true);
  assert.equal(passRes.xpEarned, 8);
  assert.equal(state.guidedCheckpoints['checkpoint-phase-1'].mastered, true);
  assert.equal(state.guidedCheckpoints['checkpoint-phase-1'].attempts, 2);
  assert.equal(state.completedLessons.length, 0);
  assert.equal(state.masteredLessons.length, 0);

  // Checkpoint Phase 2
  const cp2Res = recordGuidedCheckpointState(state, {
    checkpointId: 'checkpoint-phase-2',
    score: 5,
    total: 5,
    dateKey: '2026-11-17',
  });
  state = cp2Res.nextState;
  assert.equal(cp2Res.passed, true);
  assert.equal(state.guidedCheckpoints['checkpoint-phase-2'].mastered, true);
});

test('4. Guided Final Assessment has 12 questions across 4 formats & records separately', () => {
  assert.equal(GUIDED_FINAL_ASSESSMENT.questions.length, 12);
  const types = new Set(GUIDED_FINAL_ASSESSMENT.questions.map((q) => q.type));
  assert.ok(types.has('multiple-choice'));
  assert.ok(types.has('fill-blank'));
  assert.ok(types.has('sentence-builder'));
  assert.ok(types.has('dialogue-comprehension'));

  let state = createDefaultProgressState();
  const res = recordGuidedCheckpointState(state, {
    checkpointId: 'guided-final-assessment',
    score: 10,
    total: 12, // 83%
    dateKey: '2026-11-17',
  });
  assert.equal(res.passed, true);
  assert.equal(res.nextState.guidedCheckpoints['guided-final-assessment'].mastered, true);
  assert.equal(res.nextState.completedLessons.length, 0);
});

test('5 & 6 & 7 & 8. Spaced Repetition: Priority, Fair Rotation, Due Rules & +10 XP/day cap', () => {
  let state = createDefaultProgressState();
  state = completeLessonState(state, { lessonId: 'basic-01', lessonType: 'basic', dateKey: '2026-11-14' });
  state = completeLessonState(state, { lessonId: 'basic-02', lessonType: 'basic', dateKey: '2026-11-14' });
  state = completeLessonState(state, { lessonId: 'basic-03', lessonType: 'basic', dateKey: '2026-11-14' });

  // Due because guidedCompletedCount % 3 === 0 and not reviewed today
  assert.equal(
    isSpacedReviewDue(state, { guidedCompletedCount: 3, todayKey: '2026-11-17' }),
    true
  );

  // All 3 have reviewCount=0 -> Priority 1
  const firstPick = selectSpacedReviewUnits(state, 2);
  assert.deepEqual(firstPick, ['basic-01', 'basic-02']);

  // Complete review with 100% -> +10 XP & updates unitReviewHistory
  const xpBefore = state.totalXP;
  const rev1 = completeSpacedReviewState(state, {
    unitIds: firstPick,
    score: 3,
    total: 3,
    dateKey: '2026-11-17',
  });
  state = rev1.nextState;
  assert.equal(rev1.xpEarned, 10);
  assert.equal(state.totalXP, xpBefore + 10);
  assert.equal(state.unitReviewHistory['basic-01'].reviewCount, 1);
  assert.equal(state.unitReviewHistory['basic-01'].lastScorePercent, 100);

  // Second spaced review on SAME day gives 0 extra XP
  const rev2 = completeSpacedReviewState(state, {
    unitIds: ['basic-03'],
    score: 2,
    total: 3, // 67% -> < 80%
    dateKey: '2026-11-17',
  });
  state = rev2.nextState;
  assert.equal(rev2.xpEarned, 0);
  assert.equal(rev2.alreadyRewardedToday, true);

  // Next selection prioritizes basic-03 (lastScorePercent 67% < 80%) over basic-01/02 (100%)
  const nextPick = selectSpacedReviewUnits(state, 2);
  assert.equal(nextPick[0], 'basic-03');

  // Build actual questions from selected units
  const questions = buildSpacedReviewSession(['basic-01', 'basic-02'], 3);
  assert.equal(questions.length, 3);
});

test('9. XP Anti-Farming: Incremental retakes cap strictly at 30 XP per quizId', () => {
  let state = createDefaultProgressState();

  // Attempt 1: 20% -> targetXP = 10 + round(0.2 * 20) = 14
  const a1 = recordQuizAttemptState(state, {
    quizId: 'quiz-anti-farm',
    category: 'Test',
    totalQuestions: 5,
    correctAnswers: 1,
    dateKey: '2026-11-17',
  });
  state = a1.nextState;
  assert.equal(a1.attemptRecord.xpEarned, 14);

  // Attempt 2: 40% -> targetXP = 10 + 8 = 18 -> delta = +4
  const a2 = recordQuizAttemptState(state, {
    quizId: 'quiz-anti-farm',
    category: 'Test',
    totalQuestions: 5,
    correctAnswers: 2,
    dateKey: '2026-11-17',
  });
  state = a2.nextState;
  assert.equal(a2.attemptRecord.xpEarned, 4);

  // Attempt 3: 100% -> targetXP = 30 -> delta = +12
  const a3 = recordQuizAttemptState(state, {
    quizId: 'quiz-anti-farm',
    category: 'Test',
    totalQuestions: 5,
    correctAnswers: 5,
    dateKey: '2026-11-17',
  });
  state = a3.nextState;
  assert.equal(a3.attemptRecord.xpEarned, 12);
  assert.equal(state.totalXP, MAX_QUIZ_XP);
});

test('10. Legacy Stage 3 XP Protection: >30 XP historical transactions are NEVER reduced', () => {
  const legacyStage3Raw = {
    version: 1,
    completedLessons: ['basic-01'],
    bestQuizScores: { 'practice-grammar-quiz': 100 },
    xpTransactions: [
      { id: 't1', activityKey: 'quiz-first:practice-grammar-quiz', amount: 14, dateKey: '2026-11-16' },
      { id: 't2', activityKey: 'quiz-best:practice-grammar-quiz:40', amount: 5, dateKey: '2026-11-16' },
      { id: 't3', activityKey: 'quiz-best:practice-grammar-quiz:60', amount: 5, dateKey: '2026-11-16' },
      { id: 't4', activityKey: 'quiz-best:practice-grammar-quiz:80', amount: 5, dateKey: '2026-11-16' },
      { id: 't5', activityKey: 'quiz-best:practice-grammar-quiz:100', amount: 5, dateKey: '2026-11-16' },
    ],
    totalXP: 34,
  };

  let state = sanitizeProgressState(legacyStage3Raw);
  assert.equal(state.totalXP, 34); // Preserved!

  // Subsequent attempt on same quizId yields 0 additional XP because 34 >= 30
  const retake = recordQuizAttemptState(state, {
    quizId: 'practice-grammar-quiz',
    category: 'Grammar & Tenses Quiz',
    totalQuestions: 5,
    correctAnswers: 5,
    dateKey: '2026-11-17',
  });
  assert.equal(retake.attemptRecord.xpEarned, 0);
  assert.equal(retake.nextState.totalXP, 34);
});

test('12. Individual Mastered rule (>= 5 questions & >= 80%) and dialogueExcerpt compatibility', () => {
  let state = createDefaultProgressState();
  // 1-2 question unit cannot achieve individual Mastered even at 100%
  state = completeLessonWithMasteryState(state, {
    lessonId: 'basic-01',
    lessonType: 'basic',
    questionCount: 2,
    scorePercent: 100,
    dateKey: '2026-11-17',
  });
  assert.ok(state.completedLessons.includes('basic-01'));
  assert.ok(!state.masteredLessons.includes('basic-01'));

  // 5-question Tense unit with 80% DOES achieve individual Mastered
  state = completeLessonWithMasteryState(state, {
    lessonId: 'present-simple',
    lessonType: 'tense',
    questionCount: 5,
    scorePercent: 80,
    dateKey: '2026-11-17',
  });
  assert.ok(state.masteredLessons.includes('present-simple'));

  // Legacy quizzes have no dialogueExcerpt; Final Assessment dialogue questions have valid excerpt arrays
  assert.equal(PRACTICE_QUIZ_ITEMS.every((q) => q.dialogueExcerpt === undefined), true);
  const dialogueQs = GUIDED_FINAL_ASSESSMENT.questions.filter(
    (q) => Array.isArray(q.dialogueExcerpt) && q.dialogueExcerpt.length > 0
  );
  assert.equal(dialogueQs.length, 2);
});

test('13. Guided Track structure integrity (22 units + 3 checkpoints = 25 steps)', () => {
  assert.equal(GUIDED_STEPS.length, 25);
  assert.equal(CHECKPOINT_QUIZZES['checkpoint-phase-1'].questions.length, 5);
  assert.equal(CHECKPOINT_QUIZZES['checkpoint-phase-2'].questions.length, 5);
});
