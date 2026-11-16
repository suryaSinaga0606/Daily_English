import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  loadProgressFromStorage,
  saveProgressToStorage,
  clearProgressStorage,
  completeLessonState,
  completeLessonWithMasteryState,
  markLessonInProgressState,
  toggleLessonMasteredState,
  toggleBookmarkLessonState,
  toggleBookmarkVocabState,
  toggleMasteredVocabState,
  recordQuizAttemptState,
  recordGuidedCheckpointState,
  completeSpacedReviewState,
  completeDailyChallengeState,
  recordPlacementResultState,
  addActiveStudySecondsState,
  getLocalDateKey,
  getEffectiveStreak,
  calculateUserLevel,
} from '../utils/learningStorage';

const LearningStorageContext = createContext(null);

export function LearningStorageProvider({ children }) {
  const [{ state, recoveredFromError }, setStorageBundle] = useState(() =>
    loadProgressFromStorage()
  );

  // Sync every state update safely to localStorage
  useEffect(() => {
    saveProgressToStorage(state);
  }, [state]);

  // Active Learning Time Tracker (only counts when tab is visible)
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    let lastTick = Date.now();

    const flushElapsed = () => {
      if (document.visibilityState !== 'visible') {
        lastTick = Date.now();
        return;
      }
      const now = Date.now();
      const deltaSec = Math.floor((now - lastTick) / 1000);
      if (deltaSec >= 5 && deltaSec <= 60) {
        lastTick = now;
        setStorageBundle((prev) => ({
          ...prev,
          state: addActiveStudySecondsState(prev.state, deltaSec, getLocalDateKey()),
        }));
      } else if (deltaSec > 60) {
        // Guard against system sleep / suspension inflating study time
        lastTick = now;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushElapsed();
      } else {
        lastTick = Date.now();
      }
    };

    const intervalId = window.setInterval(flushElapsed, 10000);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', flushElapsed);

    return () => {
      flushElapsed();
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', flushElapsed);
    };
  }, []);

  const completeLesson = useCallback((lessonId, lessonType = 'grammar') => {
    setStorageBundle((prev) => ({
      ...prev,
      state: completeLessonState(prev.state, { lessonId, lessonType }),
    }));
  }, []);

  const completeLessonWithMastery = useCallback(
    ({ lessonId, lessonType = 'grammar', questionCount = 0, scorePercent = 0 }) => {
      setStorageBundle((prev) => ({
        ...prev,
        state: completeLessonWithMasteryState(prev.state, {
          lessonId,
          lessonType,
          questionCount,
          scorePercent,
        }),
      }));
    },
    []
  );

  const markLessonInProgress = useCallback((lessonId) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: markLessonInProgressState(prev.state, lessonId),
    }));
  }, []);

  const toggleLessonMastered = useCallback((lessonId) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: toggleLessonMasteredState(prev.state, lessonId),
    }));
  }, []);

  const toggleBookmarkLesson = useCallback((lessonId) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: toggleBookmarkLessonState(prev.state, lessonId),
    }));
  }, []);

  const toggleBookmarkVocab = useCallback((vocabId) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: toggleBookmarkVocabState(prev.state, vocabId),
    }));
  }, []);

  const toggleMasteredVocab = useCallback((vocabId) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: toggleMasteredVocabState(prev.state, vocabId),
    }));
  }, []);

  const recordQuizAttempt = useCallback((payload) => {
    let recorded = null;
    setStorageBundle((prev) => {
      const { nextState, attemptRecord } = recordQuizAttemptState(prev.state, payload);
      recorded = attemptRecord;
      return { ...prev, state: nextState };
    });
    return recorded;
  }, []);

  const recordGuidedCheckpoint = useCallback((payload) => {
    let outcome = null;
    setStorageBundle((prev) => {
      const res = recordGuidedCheckpointState(prev.state, payload);
      outcome = res;
      return { ...prev, state: res.nextState };
    });
    return outcome;
  }, []);

  const completeSpacedReview = useCallback((payload) => {
    let outcome = null;
    setStorageBundle((prev) => {
      const res = completeSpacedReviewState(prev.state, payload);
      outcome = res;
      return { ...prev, state: res.nextState };
    });
    return outcome;
  }, []);

  const getLessonStatus = useCallback(
    (lessonId) => {
      if (!lessonId) return 'not-started';
      if (state.masteredLessons.includes(lessonId)) return 'mastered';
      if (state.completedLessons.includes(lessonId)) return 'completed';
      if (state.inProgressLessons.includes(lessonId)) return 'in-progress';
      return 'not-started';
    },
    [state.masteredLessons, state.completedLessons, state.inProgressLessons]
  );

  const completeDailyChallenge = useCallback((payload) => {
    let outcome = null;
    setStorageBundle((prev) => {
      const res = completeDailyChallengeState(prev.state, payload);
      outcome = res;
      return { ...prev, state: res.nextState };
    });
    return outcome;
  }, []);

  const recordPlacementResult = useCallback((payload) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: recordPlacementResultState(prev.state, payload),
    }));
  }, []);

  const setDailyGoal = useCallback((minutes) => {
    const safeMinutes = Math.min(180, Math.max(5, Number(minutes) || 20));
    setStorageBundle((prev) => ({
      ...prev,
      state: { ...prev.state, dailyGoal: safeMinutes },
    }));
  }, []);

  const updatePreferences = useCallback((prefs) => {
    setStorageBundle((prev) => ({
      ...prev,
      state: {
        ...prev.state,
        preferences: { ...prev.state.preferences, ...prefs },
      },
    }));
  }, []);

  const importProgressState = useCallback((newState) => {
    setStorageBundle({ state: newState, recoveredFromError: false });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = clearProgressStorage();
    setStorageBundle({ state: fresh, recoveredFromError: false });
  }, []);

  const todayKey = getLocalDateKey();
  const effectiveStreak = useMemo(
    () => getEffectiveStreak(state.streak, todayKey),
    [state.streak, todayKey]
  );
  const userLevel = useMemo(() => calculateUserLevel(state.totalXP), [state.totalXP]);

  const value = useMemo(
    () => ({
      state,
      recoveredFromError,
      todayKey,
      effectiveStreak,
      userLevel,
      completeLesson,
      completeLessonWithMastery,
      markLessonInProgress,
      toggleLessonMastered,
      toggleBookmarkLesson,
      toggleBookmarkVocab,
      toggleMasteredVocab,
      recordQuizAttempt,
      recordGuidedCheckpoint,
      completeSpacedReview,
      getLessonStatus,
      completeDailyChallenge,
      recordPlacementResult,
      setDailyGoal,
      updatePreferences,
      importProgressState,
      resetAllProgress,
    }),
    [
      state,
      recoveredFromError,
      todayKey,
      effectiveStreak,
      userLevel,
      completeLesson,
      completeLessonWithMastery,
      markLessonInProgress,
      toggleLessonMastered,
      toggleBookmarkLesson,
      toggleBookmarkVocab,
      toggleMasteredVocab,
      recordQuizAttempt,
      recordGuidedCheckpoint,
      completeSpacedReview,
      getLessonStatus,
      completeDailyChallenge,
      recordPlacementResult,
      setDailyGoal,
      updatePreferences,
      importProgressState,
      resetAllProgress,
    ]
  );

  return (
    <LearningStorageContext.Provider value={value}>
      {children}
    </LearningStorageContext.Provider>
  );
}

export function useLearningStorage() {
  const ctx = useContext(LearningStorageContext);
  if (!ctx) {
    throw new Error('useLearningStorage must be used within a LearningStorageProvider');
  }
  return ctx;
}
