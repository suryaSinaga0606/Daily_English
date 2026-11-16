/**
 * DAILY ENGLISH — STAGE 3 PERSISTENT LEARNING STORAGE & GAMIFICATION ENGINE
 * Pure, deterministic, and crash-safe state management backed by localStorage.
 */

export const STORAGE_KEY = 'daily_english_progress_v1';
export const STORAGE_VERSION = 1;

export const MAX_QUIZ_XP = 30;

export const XP_RULES = {
  basic: 10,
  grammar: 15,
  tense: 20,
  conversation: 15,
  dailyChallenge: 20,
  vocabMaster: 5,
  quizBase: 10,
  spacedReview: 10,
};

export const USER_LEVELS = [
  { level: 1, title: 'Beginner Learner', minXp: 0, maxXp: 99 },
  { level: 2, title: 'Curious Learner', minXp: 100, maxXp: 299 },
  { level: 3, title: 'Consistent Learner', minXp: 300, maxXp: 599 },
  { level: 4, title: 'Confident Learner', minXp: 600, maxXp: 999 },
  { level: 5, title: 'English Explorer', minXp: 1000, maxXp: 1599 },
  { level: 6, title: 'English Master', minXp: 1600, maxXp: Infinity },
];

export const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-lesson',
    title: 'First Step',
    description: 'Selesaikan materi pembelajaran pertama Anda.',
    tier: 'Emerald',
    check: (state) => state.completedLessons.length >= 1,
  },
  {
    id: 'first-quiz',
    title: 'Diagnostic Challenger',
    description: 'Selesaikan percobaan kuis pertama Anda.',
    tier: 'Indigo',
    check: (state) => state.quizHistory.length >= 1,
  },
  {
    id: 'streak-3',
    title: '3-Day Momentum',
    description: 'Capai study streak 3 hari berturut-turut.',
    tier: 'Amber',
    check: (state) => state.streak.longest >= 3,
  },
  {
    id: 'streak-7',
    title: '7-Day Scholar',
    description: 'Pertahankan study streak 7 hari berturut-turut.',
    tier: 'Indigo',
    check: (state) => state.streak.longest >= 7,
  },
  {
    id: 'streak-30',
    title: '30-Day Dedication',
    description: 'Capai study streak 30 hari berturut-turut.',
    tier: 'Rose',
    check: (state) => state.streak.longest >= 30,
  },
  {
    id: 'vocab-25',
    title: 'Lexicon Collector',
    description: 'Kuasai 25 kosakata CEFR.',
    tier: 'Amber',
    check: (state) => state.masteredVocabulary.length >= 25,
  },
  {
    id: 'vocab-100',
    title: 'Lexicon Virtuoso',
    description: 'Kuasai 100 kosakata CEFR.',
    tier: 'Emerald',
    check: (state) => state.masteredVocabulary.length >= 100,
  },
  {
    id: 'lessons-10',
    title: 'Curriculum Architect',
    description: 'Selesaikan 10 materi Basic English, Grammar, Tenses, atau Conversation.',
    tier: 'Indigo',
    check: (state) => state.completedLessons.length >= 10,
  },
];

// ============================================================================
// DATE HELPERS (Local Timezone Safe — YYYY-MM-DD)
// ============================================================================

export function getLocalDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftLocalDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return getLocalDateKey(dt);
}

// ============================================================================
// DEFAULT STATE & SCHEMA VALIDATION / RECOVERY
// ============================================================================

export function createDefaultGuidedCheckpoints() {
  return {
    'checkpoint-phase-1': {
      attempts: 0,
      bestScorePercent: 0,
      mastered: false,
      lastAttemptDate: null,
    },
    'checkpoint-phase-2': {
      attempts: 0,
      bestScorePercent: 0,
      mastered: false,
      lastAttemptDate: null,
    },
    'guided-final-assessment': {
      attempts: 0,
      bestScorePercent: 0,
      mastered: false,
      lastAttemptDate: null,
    },
  };
}

export function createDefaultProgressState() {
  return {
    version: STORAGE_VERSION,
    completedLessons: [],
    inProgressLessons: [],
    masteredLessons: [],
    bookmarkedLessons: [], // Grammar, Tenses, Conversations
    masteredVocabulary: [],
    bookmarkedVocabulary: [],
    quizHistory: [],
    bestQuizScores: {},
    guidedCheckpoints: createDefaultGuidedCheckpoints(),
    unitReviewHistory: {}, // { [unitId]: { lastReviewedAt, reviewCount, lastScorePercent } }
    dailyChallenges: [], // [{ dateKey, challengeId, score, total, xpEarned, completedAt }]
    placementResults: [], // [{ id, date, score, total, percentage, cefr, categoryPerformance }]
    xpTransactions: [], // [{ id, activityKey, amount, reason, dateKey, timestamp }]
    totalXP: 0,
    dailyGoal: 20, // minutes per day
    dailyStudySeconds: {}, // { 'YYYY-MM-DD': seconds }
    dailyActivityCounts: {}, // { 'YYYY-MM-DD': number_of_completed_activities }
    streak: {
      current: 0,
      longest: 0,
      lastActivityDate: null,
    },
    preferences: {
      voiceAccent: 'en-US',
      speechRate: 0.95,
    },
  };
}

function asStringArray(val) {
  if (!Array.isArray(val)) return [];
  return [...new Set(val.filter((item) => typeof item === 'string' && item.trim().length > 0))];
}

function asObject(val) {
  return val && typeof val === 'object' && !Array.isArray(val) ? val : {};
}

export function sanitizeProgressState(raw) {
  const defaults = createDefaultProgressState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return defaults;
  }

  const streakObj = asObject(raw.streak);
  const prefsObj = asObject(raw.preferences);
  const xpTx = Array.isArray(raw.xpTransactions)
    ? raw.xpTransactions.filter(
        (tx) => tx && typeof tx.amount === 'number' && typeof tx.activityKey === 'string'
      )
    : [];

  const computedXpFromTx = xpTx.reduce((sum, tx) => sum + tx.amount, 0);
  const storedTotalXp = typeof raw.totalXP === 'number' && raw.totalXP >= 0 ? raw.totalXP : 0;

  const rawCheckpoints = asObject(raw.guidedCheckpoints);
  const defaultCheckpoints = createDefaultGuidedCheckpoints();
  const mergedCheckpoints = { ...defaultCheckpoints };
  for (const key of Object.keys(defaultCheckpoints)) {
    const entry = asObject(rawCheckpoints[key]);
    mergedCheckpoints[key] = {
      attempts: typeof entry.attempts === 'number' && entry.attempts >= 0 ? entry.attempts : 0,
      bestScorePercent:
        typeof entry.bestScorePercent === 'number' && entry.bestScorePercent >= 0
          ? entry.bestScorePercent
          : 0,
      mastered: Boolean(entry.mastered),
      lastAttemptDate:
        typeof entry.lastAttemptDate === 'string' ? entry.lastAttemptDate : null,
    };
  }

  return {
    version: STORAGE_VERSION,
    completedLessons: asStringArray(raw.completedLessons),
    inProgressLessons: asStringArray(raw.inProgressLessons),
    masteredLessons: asStringArray(raw.masteredLessons),
    bookmarkedLessons: asStringArray(raw.bookmarkedLessons),
    masteredVocabulary: asStringArray(raw.masteredVocabulary),
    bookmarkedVocabulary: asStringArray(raw.bookmarkedVocabulary),
    quizHistory: Array.isArray(raw.quizHistory) ? raw.quizHistory : [],
    bestQuizScores: asObject(raw.bestQuizScores),
    guidedCheckpoints: mergedCheckpoints,
    unitReviewHistory: asObject(raw.unitReviewHistory),
    dailyChallenges: Array.isArray(raw.dailyChallenges) ? raw.dailyChallenges : [],
    placementResults: Array.isArray(raw.placementResults) ? raw.placementResults : [],
    xpTransactions: xpTx,
    totalXP: xpTx.length > 0 ? computedXpFromTx : storedTotalXp,
    dailyGoal:
      typeof raw.dailyGoal === 'number' && raw.dailyGoal >= 5 && raw.dailyGoal <= 180
        ? raw.dailyGoal
        : defaults.dailyGoal,
    dailyStudySeconds: asObject(raw.dailyStudySeconds),
    dailyActivityCounts: asObject(raw.dailyActivityCounts),
    streak: {
      current:
        typeof streakObj.current === 'number' && streakObj.current >= 0
          ? streakObj.current
          : 0,
      longest:
        typeof streakObj.longest === 'number' && streakObj.longest >= 0
          ? streakObj.longest
          : 0,
      lastActivityDate:
        typeof streakObj.lastActivityDate === 'string'
          ? streakObj.lastActivityDate
          : null,
    },
    preferences: {
      voiceAccent: prefsObj.voiceAccent === 'en-GB' ? 'en-GB' : 'en-US',
      speechRate:
        typeof prefsObj.speechRate === 'number' ? prefsObj.speechRate : 0.95,
    },
  };
}

// Safe LocalStorage wrapper with in-memory fallback
let memoryFallbackStore = {};

export function isLocalStorageAvailable() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const testKey = '__de_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadProgressFromStorage(storageAdapter) {
  try {
    let rawText = null;
    if (storageAdapter) {
      rawText = storageAdapter.getItem(STORAGE_KEY);
    } else if (isLocalStorageAvailable()) {
      rawText = window.localStorage.getItem(STORAGE_KEY);
    } else {
      rawText = memoryFallbackStore[STORAGE_KEY] || null;
    }

    if (!rawText) {
      return { state: createDefaultProgressState(), recoveredFromError: false };
    }

    const parsed = JSON.parse(rawText);
    return { state: sanitizeProgressState(parsed), recoveredFromError: false };
  } catch {
    // Do not wipe corrupt raw storage automatically; safely return defaults with flag
    return { state: createDefaultProgressState(), recoveredFromError: true };
  }
}

export function saveProgressToStorage(state, storageAdapter) {
  const sanitized = sanitizeProgressState(state);
  const serialized = JSON.stringify(sanitized);
  try {
    if (storageAdapter) {
      storageAdapter.setItem(STORAGE_KEY, serialized);
    } else if (isLocalStorageAvailable()) {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } else {
      memoryFallbackStore[STORAGE_KEY] = serialized;
    }
    return true;
  } catch {
    memoryFallbackStore[STORAGE_KEY] = serialized;
    return false;
  }
}

export function clearProgressStorage(storageAdapter) {
  try {
    if (storageAdapter) {
      storageAdapter.removeItem(STORAGE_KEY);
    } else if (isLocalStorageAvailable()) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    delete memoryFallbackStore[STORAGE_KEY];
  } catch {
    delete memoryFallbackStore[STORAGE_KEY];
  }
  return createDefaultProgressState();
}

// ============================================================================
// PURE GAMIFICATION & PROGRESSION REDUCERS
// ============================================================================

export function calculateUserLevel(totalXP = 0) {
  const current =
    USER_LEVELS.find((lvl) => totalXP >= lvl.minXp && totalXP <= lvl.maxXp) ||
    USER_LEVELS[0];
  const nextLevel = USER_LEVELS.find((lvl) => lvl.level === current.level + 1) || null;

  if (!nextLevel) {
    return {
      ...current,
      nextLevel: null,
      xpToNextLevel: 0,
      progressPercent: 100,
    };
  }

  const span = nextLevel.minXp - current.minXp;
  const gainedInLevel = totalXP - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gainedInLevel / span) * 100)));

  return {
    ...current,
    nextLevel,
    xpToNextLevel: Math.max(0, nextLevel.minXp - totalXP),
    progressPercent,
  };
}

export function applyValidActivityStreak(streak, activityDateKey) {
  const prevLast = streak?.lastActivityDate;
  const prevCurrent = streak?.current || 0;
  const prevLongest = streak?.longest || 0;

  if (!prevLast) {
    return {
      current: 1,
      longest: Math.max(1, prevLongest),
      lastActivityDate: activityDateKey,
    };
  }

  if (prevLast === activityDateKey) {
    return {
      current: Math.max(1, prevCurrent),
      longest: Math.max(1, prevLongest, prevCurrent),
      lastActivityDate: activityDateKey,
    };
  }

  const expectedNextDay = shiftLocalDateKey(prevLast, 1);
  if (activityDateKey === expectedNextDay) {
    const nextCurrent = prevCurrent + 1;
    return {
      current: nextCurrent,
      longest: Math.max(prevLongest, nextCurrent),
      lastActivityDate: activityDateKey,
    };
  }

  // If activityDateKey is after a gap (or earlier), start streak at 1
  if (activityDateKey > prevLast) {
    return {
      current: 1,
      longest: Math.max(prevLongest, 1),
      lastActivityDate: activityDateKey,
    };
  }

  return streak;
}

export function getEffectiveStreak(streak, todayKey = getLocalDateKey()) {
  if (!streak?.lastActivityDate) {
    return { current: 0, longest: streak?.longest || 0, lastActivityDate: null };
  }
  const yesterdayKey = shiftLocalDateKey(todayKey, -1);
  if (streak.lastActivityDate === todayKey || streak.lastActivityDate === yesterdayKey) {
    return streak;
  }
  // Streak expired because user missed yesterday and hasn't learned today yet
  return {
    current: 0,
    longest: streak.longest || 0,
    lastActivityDate: streak.lastActivityDate,
  };
}

export function awardXpOnce(state, { activityKey, amount, reason, dateKey = getLocalDateKey() }) {
  if (!activityKey || amount <= 0) return state;
  const alreadyRewarded = state.xpTransactions.some(
    (tx) => tx.activityKey === activityKey
  );
  if (alreadyRewarded) return state;

  const newTx = {
    id: `xp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    activityKey,
    amount,
    reason,
    dateKey,
    timestamp: new Date().toISOString(),
  };

  const nextTransactions = [...state.xpTransactions, newTx];
  const nextTotalXP = nextTransactions.reduce((sum, tx) => sum + tx.amount, 0);

  return {
    ...state,
    xpTransactions: nextTransactions,
    totalXP: nextTotalXP,
  };
}

export function recordDailyActivity(state, dateKey = getLocalDateKey()) {
  const nextStreak = applyValidActivityStreak(state.streak, dateKey);
  const currentCount = state.dailyActivityCounts[dateKey] || 0;
  return {
    ...state,
    streak: nextStreak,
    dailyActivityCounts: {
      ...state.dailyActivityCounts,
      [dateKey]: currentCount + 1,
    },
  };
}

export function completeLessonState(state, { lessonId, lessonType = 'grammar', dateKey = getLocalDateKey() }) {
  if (!lessonId) return state;

  const xpAmount =
    lessonType === 'basic'
      ? XP_RULES.basic
      : lessonType === 'tense'
      ? XP_RULES.tense
      : lessonType === 'conversation'
      ? XP_RULES.conversation
      : XP_RULES.grammar;

  const completedLessons = state.completedLessons.includes(lessonId)
    ? state.completedLessons
    : [...state.completedLessons, lessonId];

  const inProgressLessons = state.inProgressLessons.filter((id) => id !== lessonId);

  let next = {
    ...state,
    completedLessons,
    inProgressLessons,
  };

  next = awardXpOnce(next, {
    activityKey: `lesson:${lessonId}`,
    amount: xpAmount,
    reason: `Completed ${lessonType} lesson (${lessonId})`,
    dateKey,
  });

  next = recordDailyActivity(next, dateKey);
  return next;
}

export function markLessonInProgressState(state, lessonId) {
  if (!lessonId || state.completedLessons.includes(lessonId)) return state;
  if (state.inProgressLessons.includes(lessonId)) return state;
  return {
    ...state,
    inProgressLessons: [...state.inProgressLessons, lessonId],
  };
}

export function toggleLessonMasteredState(state, lessonId) {
  if (!lessonId) return state;
  const exists = state.masteredLessons.includes(lessonId);
  return {
    ...state,
    masteredLessons: exists
      ? state.masteredLessons.filter((id) => id !== lessonId)
      : [...state.masteredLessons, lessonId],
  };
}

export function toggleBookmarkLessonState(state, lessonId) {
  if (!lessonId) return state;
  const exists = state.bookmarkedLessons.includes(lessonId);
  return {
    ...state,
    bookmarkedLessons: exists
      ? state.bookmarkedLessons.filter((id) => id !== lessonId)
      : [...state.bookmarkedLessons, lessonId],
  };
}

export function toggleBookmarkVocabState(state, vocabId) {
  if (!vocabId) return state;
  const exists = state.bookmarkedVocabulary.includes(vocabId);
  return {
    ...state,
    bookmarkedVocabulary: exists
      ? state.bookmarkedVocabulary.filter((id) => id !== vocabId)
      : [...state.bookmarkedVocabulary, vocabId],
  };
}

export function toggleMasteredVocabState(state, vocabId, dateKey = getLocalDateKey()) {
  if (!vocabId) return state;
  const exists = state.masteredVocabulary.includes(vocabId);
  let next = {
    ...state,
    masteredVocabulary: exists
      ? state.masteredVocabulary.filter((id) => id !== vocabId)
      : [...state.masteredVocabulary, vocabId],
  };

  if (!exists) {
    next = awardXpOnce(next, {
      activityKey: `vocab-master:${vocabId}`,
      amount: XP_RULES.vocabMaster,
      reason: `Mastered vocabulary (${vocabId})`,
      dateKey,
    });
    next = recordDailyActivity(next, dateKey);
  }

  return next;
}

export function completeLessonWithMasteryState(
  state,
  { lessonId, lessonType = 'grammar', questionCount = 0, scorePercent = 0, dateKey = getLocalDateKey() }
) {
  let next = completeLessonState(state, { lessonId, lessonType, dateKey });
  // Individual Mastered status requires >= 5 questions and >= 80% score
  if (questionCount >= 5 && scorePercent >= 80 && !next.masteredLessons.includes(lessonId)) {
    next = {
      ...next,
      masteredLessons: [...next.masteredLessons, lessonId],
    };
  }
  return next;
}

export function getQuizEarnedXpSoFar(state, quizId) {
  if (!quizId || !Array.isArray(state?.xpTransactions)) return 0;
  const firstKey = `quiz-first:${quizId}`;
  const bestPrefix = `quiz-best:${quizId}:`;
  return state.xpTransactions.reduce((sum, tx) => {
    if (tx.activityKey === firstKey || tx.activityKey?.startsWith(bestPrefix)) {
      return sum + (tx.amount || 0);
    }
    return sum;
  }, 0);
}

export function recordQuizAttemptState(
  state,
  {
    quizId,
    category,
    relatedLessonId = null,
    totalQuestions,
    correctAnswers,
    timeSpentSeconds = 0,
    reviewItems = [],
    dateKey = getLocalDateKey(),
  }
) {
  const safeTotal = Math.max(1, totalQuestions || 1);
  const safeCorrect = Math.min(safeTotal, Math.max(0, correctAnswers || 0));
  const incorrectAnswers = safeTotal - safeCorrect;
  const scorePercentage = Math.round((safeCorrect / safeTotal) * 100);

  // Mathematical 30 XP cap per quizId (protects against incremental score farming)
  const targetXP = Math.min(
    MAX_QUIZ_XP,
    XP_RULES.quizBase + Math.round((scorePercentage / 100) * 20)
  );
  const earnedSoFar = getQuizEarnedXpSoFar(state, quizId);
  const xpDelta = Math.max(0, targetXP - earnedSoFar);
  const previousBest = state.bestQuizScores[quizId] ?? 0;
  const isFirstAttempt = !(quizId in state.bestQuizScores) && earnedSoFar === 0;

  let next = { ...state };

  if (xpDelta > 0) {
    const activityKey = isFirstAttempt
      ? `quiz-first:${quizId}`
      : `quiz-best:${quizId}:${scorePercentage}`;
    next = awardXpOnce(next, {
      activityKey,
      amount: xpDelta,
      reason: isFirstAttempt
        ? `Quiz completed: ${category} (${scorePercentage}%)`
        : `Improved score on ${category} (${scorePercentage}%)`,
      dateKey,
    });
  }

  const attemptRecord = {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    quizId,
    category,
    relatedLessonId,
    totalQuestions: safeTotal,
    correctAnswers: safeCorrect,
    incorrectAnswers,
    scorePercentage,
    timeSpentSeconds,
    xpEarned: xpDelta,
    reviewItems,
    dateKey,
    completedAt: new Date().toISOString(),
  };

  next = {
    ...next,
    quizHistory: [attemptRecord, ...next.quizHistory].slice(0, 100),
    bestQuizScores: {
      ...next.bestQuizScores,
      [quizId]: Math.max(previousBest, scorePercentage),
    },
  };

  next = recordDailyActivity(next, dateKey);
  return { nextState: next, attemptRecord };
}

export function recordGuidedCheckpointState(
  state,
  { checkpointId, score, total, dateKey = getLocalDateKey() }
) {
  const safeTotal = Math.max(1, total || 1);
  const safeScore = Math.min(safeTotal, Math.max(0, score || 0));
  const scorePercent = Math.round((safeScore / safeTotal) * 100);
  const passed = scorePercent >= 80;

  const existing = state.guidedCheckpoints?.[checkpointId] || {
    attempts: 0,
    bestScorePercent: 0,
    mastered: false,
    lastAttemptDate: null,
  };

  const nextBest = Math.max(existing.bestScorePercent, scorePercent);
  const nextMastered = existing.mastered || passed;

  // Award XP with the same MAX_QUIZ_XP (30 XP) cap without touching completedLessons/masteredLessons
  const targetXP = Math.min(
    MAX_QUIZ_XP,
    XP_RULES.quizBase + Math.round((scorePercent / 100) * 20)
  );
  const earnedSoFar = getQuizEarnedXpSoFar(state, checkpointId);
  const xpDelta = Math.max(0, targetXP - earnedSoFar);

  let next = {
    ...state,
    guidedCheckpoints: {
      ...state.guidedCheckpoints,
      [checkpointId]: {
        attempts: existing.attempts + 1,
        bestScorePercent: nextBest,
        mastered: nextMastered,
        lastAttemptDate: dateKey,
      },
    },
  };

  if (xpDelta > 0) {
    const activityKey =
      earnedSoFar === 0
        ? `quiz-first:${checkpointId}`
        : `quiz-best:${checkpointId}:${scorePercent}`;
    next = awardXpOnce(next, {
      activityKey,
      amount: xpDelta,
      reason: `Guided Evaluation (${checkpointId}: ${scorePercent}%)`,
      dateKey,
    });
  }

  next = recordDailyActivity(next, dateKey);
  return {
    nextState: next,
    scorePercent,
    passed,
    xpEarned: xpDelta,
  };
}

export function selectSpacedReviewUnits(state, limit = 2) {
  const candidates = state.completedLessons || [];
  if (!candidates.length) return [];

  const reviewMap = state.unitReviewHistory || {};
  const enriched = candidates.map((unitId) => {
    const meta = reviewMap[unitId] || {
      lastReviewedAt: null,
      reviewCount: 0,
      lastScorePercent: 0,
    };
    const needsReinforcement = meta.reviewCount === 0 || meta.lastScorePercent < 80;
    return {
      unitId,
      needsReinforcement,
      reviewCount: meta.reviewCount || 0,
      lastReviewedAt: meta.lastReviewedAt || '0000-00-00',
      lastScorePercent: meta.lastScorePercent ?? 0,
    };
  });

  enriched.sort((a, b) => {
    // Priority 1: never reviewed or score < 80%
    if (a.needsReinforcement !== b.needsReinforcement) {
      return a.needsReinforcement ? -1 : 1;
    }
    // Priority 2: lowest reviewCount first
    if (a.reviewCount !== b.reviewCount) {
      return a.reviewCount - b.reviewCount;
    }
    // Tie-breaker: oldest lastReviewedAt first
    if (a.lastReviewedAt !== b.lastReviewedAt) {
      return a.lastReviewedAt.localeCompare(b.lastReviewedAt);
    }
    return a.unitId.localeCompare(b.unitId);
  });

  return enriched.slice(0, limit).map((item) => item.unitId);
}

export function isSpacedReviewDue(state, { guidedCompletedCount = 0, todayKey = getLocalDateKey() } = {}) {
  if (!state.completedLessons?.length) return false;
  const activityKey = `spaced-review:${todayKey}`;
  const alreadyDoneToday = state.xpTransactions?.some(
    (tx) => tx.activityKey === activityKey
  );
  if (alreadyDoneToday) return false;

  if (guidedCompletedCount > 0 && guidedCompletedCount % 3 === 0) {
    return true;
  }

  const twoDaysAgoKey = shiftLocalDateKey(todayKey, -2);
  const reviewMap = state.unitReviewHistory || {};
  return state.completedLessons.some((unitId) => {
    const meta = reviewMap[unitId];
    if (!meta || !meta.lastReviewedAt) return true;
    return meta.lastReviewedAt <= twoDaysAgoKey;
  });
}

export function completeSpacedReviewState(
  state,
  { unitIds = [], score, total, dateKey = getLocalDateKey() }
) {
  const safeTotal = Math.max(1, total || 1);
  const safeScore = Math.min(safeTotal, Math.max(0, score || 0));
  const scorePercent = Math.round((safeScore / safeTotal) * 100);

  const nextReviewHistory = { ...(state.unitReviewHistory || {}) };
  for (const unitId of unitIds) {
    const prev = nextReviewHistory[unitId] || {
      lastReviewedAt: null,
      reviewCount: 0,
      lastScorePercent: 100,
    };
    nextReviewHistory[unitId] = {
      lastReviewedAt: dateKey,
      reviewCount: (prev.reviewCount || 0) + 1,
      lastScorePercent: scorePercent,
    };
  }

  const activityKey = `spaced-review:${dateKey}`;
  const alreadyRewardedToday = state.xpTransactions.some(
    (tx) => tx.activityKey === activityKey
  );

  let next = {
    ...state,
    unitReviewHistory: nextReviewHistory,
  };

  let xpEarned = 0;
  if (!alreadyRewardedToday) {
    xpEarned = XP_RULES.spacedReview;
    next = awardXpOnce(next, {
      activityKey,
      amount: xpEarned,
      reason: `Spaced Review completed (${dateKey})`,
      dateKey,
    });
  }

  next = recordDailyActivity(next, dateKey);
  return { nextState: next, scorePercent, xpEarned, alreadyRewardedToday };
}

export function completeDailyChallengeState(
  state,
  { challengeId, score, total, dateKey = getLocalDateKey() }
) {
  const alreadyDoneToday = state.dailyChallenges.some(
    (dc) => dc.dateKey === dateKey
  );
  if (alreadyDoneToday) {
    return { nextState: state, alreadyCompleted: true };
  }

  const xpEarned = XP_RULES.dailyChallenge + score * 5;
  let next = awardXpOnce(state, {
    activityKey: `daily-challenge:${dateKey}`,
    amount: xpEarned,
    reason: `Daily Challenge (${dateKey})`,
    dateKey,
  });

  const record = {
    id: `dc-${dateKey}`,
    challengeId,
    dateKey,
    score,
    total,
    percentage: total > 0 ? Math.round((score / total) * 100) : 0,
    xpEarned,
    completedAt: new Date().toISOString(),
  };

  next = {
    ...next,
    dailyChallenges: [record, ...next.dailyChallenges],
  };

  next = recordDailyActivity(next, dateKey);
  return { nextState: next, alreadyCompleted: false, record };
}

export function recordPlacementResultState(
  state,
  { score, total, cefr, categoryPerformance = {}, dateKey = getLocalDateKey() }
) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const record = {
    id: `pt-${Date.now()}`,
    dateKey,
    date: new Date().toISOString(),
    score,
    total,
    percentage,
    cefr,
    categoryPerformance,
  };

  let next = {
    ...state,
    placementResults: [record, ...state.placementResults].slice(0, 20),
  };

  next = awardXpOnce(next, {
    activityKey: `placement:${dateKey}`,
    amount: 15,
    reason: `CEFR Placement Test (${cefr})`,
    dateKey,
  });

  next = recordDailyActivity(next, dateKey);
  return next;
}

export function addActiveStudySecondsState(state, secondsToAdd = 0, dateKey = getLocalDateKey()) {
  if (!secondsToAdd || secondsToAdd <= 0) return state;
  const current = state.dailyStudySeconds[dateKey] || 0;
  return {
    ...state,
    dailyStudySeconds: {
      ...state.dailyStudySeconds,
      [dateKey]: current + secondsToAdd,
    },
  };
}

export function exportProgressJson(state) {
  const payload = {
    app: 'Daily English',
    schemaVersion: STORAGE_VERSION,
    exportedAt: new Date().toISOString(),
    data: sanitizeProgressState(state),
  };
  return JSON.stringify(payload, null, 2);
}

export function validateAndImportProgressJson(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Format file JSON tidak valid.' };
    }
    const candidateData = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!Array.isArray(candidateData.completedLessons) || typeof candidateData.totalXP !== 'number') {
      return {
        ok: false,
        error: 'Struktur progres Daily English tidak ditemukan atau tidak lengkap.',
      };
    }
    const sanitized = sanitizeProgressState(candidateData);
    return { ok: true, state: sanitized };
  } catch {
    return { ok: false, error: 'Gagal membaca file JSON. Pastikan berkas tidak rusak.' };
  }
}
