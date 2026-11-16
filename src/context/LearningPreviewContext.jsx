import React, { createContext, useContext, useState, useMemo } from 'react';
import { PROGRESS_PREVIEW_DATA } from '../data/mockStageOneData';

const LearningPreviewContext = createContext(null);

export function LearningPreviewProvider({ children }) {
  // In-memory React state for Stage 2 interactive testing
  // (Final LocalStorage persistence engine is reserved for Stage 3)
  const [bookmarkedVocabIds, setBookmarkedVocabIds] = useState(['v-220', 'v-266']);
  const [masteredVocabIds, setMasteredVocabIds] = useState(['v-001', 'v-017']);
  const [completedLessonIds, setCompletedLessonIds] = useState(['basic-01']);
  const [moduleStatuses, setModuleStatuses] = useState({
    'mod-a1-1': 'completed',
    'mod-a1-2': 'in-progress',
    'mod-a2-1': 'locked',
    'mod-b1-1': 'completed',
    'mod-b1-2': 'in-progress',
    'mod-b2-1': 'locked',
    'mod-c1-1': 'locked',
    'mod-c1-2': 'locked',
    'mod-c2-1': 'locked',
  });
  const [previewXpBonus, setPreviewXpBonus] = useState(0);

  const toggleBookmark = (vocabId) => {
    setBookmarkedVocabIds((prev) =>
      prev.includes(vocabId) ? prev.filter((id) => id !== vocabId) : [...prev, vocabId]
    );
  };

  const toggleMasteredVocab = (vocabId) => {
    setMasteredVocabIds((prev) =>
      prev.includes(vocabId) ? prev.filter((id) => id !== vocabId) : [...prev, vocabId]
    );
  };

  const markLessonCompleted = (lessonId) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId) ? prev : [...prev, lessonId]
    );
  };

  const cycleModuleStatus = (moduleId) => {
    const order = ['locked', 'in-progress', 'completed'];
    setModuleStatuses((prev) => {
      const current = prev[moduleId] || 'locked';
      const next = order[(order.indexOf(current) + 1) % order.length];
      return { ...prev, [moduleId]: next };
    });
  };

  const addSessionXpPreview = (xpAmount) => {
    setPreviewXpBonus((prev) => prev + xpAmount);
  };

  const value = useMemo(
    () => ({
      bookmarkedVocabIds,
      toggleBookmark,
      masteredVocabIds,
      toggleMasteredVocab,
      completedLessonIds,
      markLessonCompleted,
      moduleStatuses,
      cycleModuleStatus,
      previewXpBonus,
      addSessionXpPreview,
      progressPreview: {
        ...PROGRESS_PREVIEW_DATA,
        metrics: {
          ...PROGRESS_PREVIEW_DATA.metrics,
          totalXp: PROGRESS_PREVIEW_DATA.metrics.totalXp + previewXpBonus,
          completedLessons:
            PROGRESS_PREVIEW_DATA.metrics.completedLessons +
            Math.max(0, completedLessonIds.length - 1),
          vocabularyMastered:
            PROGRESS_PREVIEW_DATA.metrics.vocabularyMastered +
            Math.max(0, masteredVocabIds.length - 2),
        },
      },
    }),
    [bookmarkedVocabIds, masteredVocabIds, completedLessonIds, moduleStatuses, previewXpBonus]
  );

  return (
    <LearningPreviewContext.Provider value={value}>
      {children}
    </LearningPreviewContext.Provider>
  );
}

export function useLearningPreview() {
  const context = useContext(LearningPreviewContext);
  if (!context) {
    throw new Error('useLearningPreview must be used within a LearningPreviewProvider');
  }
  return context;
}
