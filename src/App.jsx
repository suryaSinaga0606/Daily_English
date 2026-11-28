import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LearningStorageProvider } from './context/LearningStorageContext';
import AppLayout from './components/layout/AppLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const LearningPathPage = lazy(() => import('./pages/LearningPathPage'));
const GuidedStepPage = lazy(() => import('./pages/GuidedStepPage'));
const GrammarPage = lazy(() => import('./pages/GrammarPage'));
const GrammarDetailPage = lazy(() => import('./pages/GrammarDetailPage'));
const TensesPage = lazy(() => import('./pages/TensesPage'));
const TenseDetailPage = lazy(() => import('./pages/TenseDetailPage'));
const VocabularyPage = lazy(() => import('./pages/VocabularyPage'));
const VocabularyFlashcardsPage = lazy(() => import('./pages/VocabularyFlashcardsPage'));
const ConversationPage = lazy(() => import('./pages/ConversationPage'));
const ConversationDetailPage = lazy(() => import('./pages/ConversationDetailPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const PracticeArenaPage = lazy(() => import('./pages/PracticeArenaPage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

function PageLoader() {
  return (
    <div className="min-h-[45vh] flex flex-col items-center justify-center gap-3 text-xs text-[#475569]">
      <div className="w-7 h-7 rounded-full border-2 border-[#E2E8F0] border-t-[#4F46E5] animate-spin" />
      <span className="font-mono">Loading Daily English module...</span>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LearningStorageProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/learning-path" element={<LearningPathPage />} />
                <Route path="/learning-path/step/:stepId" element={<GuidedStepPage />} />
                <Route path="/grammar" element={<GrammarPage />} />
                <Route path="/grammar/:topicId" element={<GrammarDetailPage />} />
                <Route path="/tenses" element={<TensesPage />} />
                <Route path="/tenses/:tenseId" element={<TenseDetailPage />} />
                <Route path="/vocabulary" element={<VocabularyPage />} />
                <Route path="/vocabulary/flashcards" element={<VocabularyFlashcardsPage />} />
                <Route path="/conversation" element={<ConversationPage />} />
                <Route path="/conversation/:conversationId" element={<ConversationDetailPage />} />
                <Route path="/practice" element={<PracticePage />} />
                <Route path="/practice/:modeId" element={<PracticeArenaPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LearningStorageProvider>
    </MotionConfig>
  );
}
