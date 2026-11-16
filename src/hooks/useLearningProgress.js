import { useMemo } from 'react';
import { useLearningStorage } from '../context/LearningStorageContext';
import { BASIC_ENGLISH_TOPICS } from '../data/basicEnglish';
import { GRAMMAR_CURRICULUM } from '../data/grammar';
import { TENSES_CURRICULUM } from '../data/tenses';
import { VOCABULARY_BANK } from '../data/vocabulary';
import { CONVERSATIONS_BANK } from '../data/conversations';
import { GUIDED_STEPS } from '../data/beginnerTrack';
import {
  ACHIEVEMENT_DEFINITIONS,
  shiftLocalDateKey,
  selectSpacedReviewUnits,
  isSpacedReviewDue,
} from '../utils/learningStorage';

const DAY_SHORT_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function useLearningProgress() {
  const storage = useLearningStorage();
  const { state, todayKey, effectiveStreak, userLevel } = storage;

  return useMemo(() => {
    const totalLessonsAvailable =
      BASIC_ENGLISH_TOPICS.length +
      GRAMMAR_CURRICULUM.length +
      TENSES_CURRICULUM.length +
      CONVERSATIONS_BANK.length;

    const completedBasicCount = BASIC_ENGLISH_TOPICS.filter((t) =>
      state.completedLessons.includes(t.id)
    ).length;

    const completedGrammarCount = GRAMMAR_CURRICULUM.filter((t) =>
      state.completedLessons.includes(t.id)
    ).length;

    const completedTensesCount = TENSES_CURRICULUM.filter((t) =>
      state.completedLessons.includes(t.id)
    ).length;

    const completedConversationsCount = CONVERSATIONS_BANK.filter((c) =>
      state.completedLessons.includes(c.id)
    ).length;

    const masteredVocabCount = state.masteredVocabulary.length;

    // Daily Goal Calculations
    const todayStudySeconds = state.dailyStudySeconds[todayKey] || 0;
    const todayStudyMinutes = Math.floor(todayStudySeconds / 60);
    const dailyGoalMinutes = state.dailyGoal || 20;
    const dailyGoalPercent = Math.min(
      100,
      Math.round((todayStudyMinutes / dailyGoalMinutes) * 100)
    );
    const remainingGoalMinutes = Math.max(0, dailyGoalMinutes - todayStudyMinutes);

    // Weekly Activity (last 7 local calendar days ending today)
    const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
      const dateKey = shiftLocalDateKey(todayKey, i - 6);
      const [y, m, d] = dateKey.split('-').map(Number);
      const dayLabel = DAY_SHORT_NAMES[new Date(y, m - 1, d).getDay()];
      const seconds = state.dailyStudySeconds[dateKey] || 0;
      const minutes = Math.round(seconds / 60);
      const activities = state.dailyActivityCounts[dateKey] || 0;
      return {
        dateKey,
        day: dayLabel,
        minutes,
        activities,
        active: activities > 0 || minutes > 0,
      };
    });

    // Quiz Performance Stats
    const quizAttempts = state.quizHistory.length;
    const averageQuizScore =
      quizAttempts > 0
        ? Math.round(
            state.quizHistory.reduce((sum, q) => sum + (q.scorePercentage || 0), 0) /
              quizAttempts
          )
        : 0;
    const bestQuizScore =
      quizAttempts > 0
        ? Math.max(...state.quizHistory.map((q) => q.scorePercentage || 0))
        : 0;

    // Total Learning Time across all recorded days
    const totalStudySeconds = Object.values(state.dailyStudySeconds).reduce(
      (sum, s) => sum + (typeof s === 'number' ? s : 0),
      0
    );
    const totalStudyMinutes = Math.round(totalStudySeconds / 60);

    // Domain Breakdown
    const domainBreakdown = [
      {
        id: 'basic',
        domain: 'Basic English',
        completed: completedBasicCount,
        total: BASIC_ENGLISH_TOPICS.length,
        progress: Math.round((completedBasicCount / BASIC_ENGLISH_TOPICS.length) * 100),
        color: 'emerald',
      },
      {
        id: 'grammar',
        domain: 'Grammar',
        completed: completedGrammarCount,
        total: GRAMMAR_CURRICULUM.length,
        progress: Math.round((completedGrammarCount / GRAMMAR_CURRICULUM.length) * 100),
        color: 'indigo',
      },
      {
        id: 'tenses',
        domain: '16 Tenses',
        completed: completedTensesCount,
        total: TENSES_CURRICULUM.length,
        progress: Math.round((completedTensesCount / TENSES_CURRICULUM.length) * 100),
        color: 'amber',
      },
      {
        id: 'vocabulary',
        domain: 'Vocabulary Mastery',
        completed: masteredVocabCount,
        total: VOCABULARY_BANK.length,
        progress: Math.round((masteredVocabCount / VOCABULARY_BANK.length) * 100),
        color: 'rose',
      },
      {
        id: 'conversation',
        domain: 'Conversations',
        completed: completedConversationsCount,
        total: CONVERSATIONS_BANK.length,
        progress: Math.round((completedConversationsCount / CONVERSATIONS_BANK.length) * 100),
        color: 'indigo',
      },
    ];

    // Real Achievements evaluation
    const achievements = ACHIEVEMENT_DEFINITIONS.map((def) => ({
      ...def,
      unlocked: def.check(state),
    }));

    // Daily Challenge status today
    const todayDailyChallenge =
      state.dailyChallenges.find((dc) => dc.dateKey === todayKey) || null;

    // Total Bookmarks across Vocabulary + Lessons
    const totalBookmarks =
      state.bookmarkedVocabulary.length + state.bookmarkedLessons.length;

    // Guided Track Progress (22 Learning Units + 3 Separate Checkpoints)
    const learningUnits = GUIDED_STEPS.filter((s) => s.type === 'unit');
    const isStepDone = (step) => {
      if (step.type === 'unit') {
        return step.lessonIds.every((id) => state.completedLessons.includes(id));
      }
      const cp = state.guidedCheckpoints?.[step.checkpointId];
      return Boolean(cp && cp.attempts > 0);
    };

    const completedGuidedUnitsCount = learningUnits.filter((u) => isStepDone(u)).length;
    const completedGuidedStepsCount = GUIDED_STEPS.filter((s) => isStepDone(s)).length;
    const nextGuidedStep =
      GUIDED_STEPS.find((s) => !isStepDone(s)) || GUIDED_STEPS[0];

    // Spaced Review Scheduling (Fair rotation + priority)
    const spacedReviewDue = isSpacedReviewDue(state, {
      guidedCompletedCount: completedGuidedUnitsCount,
      todayKey,
    });
    const spacedReviewUnitIds = selectSpacedReviewUnits(state, 2);

    return {
      ...storage,
      totalLessonsAvailable,
      completedLessonsCount: state.completedLessons.length,
      masteredLessonsCount: state.masteredLessons.length,
      masteredVocabCount,
      totalVocabCount: VOCABULARY_BANK.length,
      totalBookmarks,
      guidedTrack: {
        totalSteps: GUIDED_STEPS.length,
        totalUnits: learningUnits.length,
        completedUnitsCount: completedGuidedUnitsCount,
        completedStepsCount: completedGuidedStepsCount,
        percent: Math.round((completedGuidedStepsCount / GUIDED_STEPS.length) * 100),
        nextGuidedStep,
        checkpoints: state.guidedCheckpoints || {},
      },
      spacedReview: {
        isDue: spacedReviewDue,
        unitIds: spacedReviewUnitIds,
      },
      dailyGoal: {
        targetMinutes: dailyGoalMinutes,
        actualMinutes: todayStudyMinutes,
        percent: dailyGoalPercent,
        remainingMinutes: remainingGoalMinutes,
      },
      weeklyActivity,
      totalStudyMinutes,
      quizStats: {
        attempts: quizAttempts,
        averageScore: averageQuizScore,
        bestScore: bestQuizScore,
      },
      domainBreakdown,
      achievements,
      todayDailyChallenge,
      effectiveStreak,
      userLevel,
    };
  }, [storage, state, todayKey, effectiveStreak, userLevel]);
}
