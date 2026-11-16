import React, { useState, useMemo, lazy, Suspense } from 'react';
import {
  CheckCircle2,
  PlayCircle,
  Lock,
  Sparkles,
  ArrowRight,
  Compass,
  Award,
  Layers,
} from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import FilterBar from '../components/common/FilterBar';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import LevelModuleCard from '../components/cards/LevelModuleCard';
import { LEARNING_PATH_ROADMAP } from '../data/learningPath';
import { GUIDED_PHASES, GUIDED_STEPS } from '../data/beginnerTrack';
import { useLearningProgress } from '../hooks/useLearningProgress';

const GuidedLessonModal = lazy(() =>
  import('../components/learning/GuidedLessonModal')
);

const LEVEL_FILTER_OPTIONS = [
  { id: 'All', label: 'Semua Tahap (A1–C2)' },
  { id: 'Beginner', label: 'Pondasi & Sehari-hari (A1–A2)' },
  { id: 'Intermediate', label: 'Mandiri & Kerja (B1–B2)' },
  { id: 'Advanced', label: 'Mahir & Akademik (C1–C2)' },
];

const MODULE_CURRICULUM_MAP = {
  'mod-a1-1': ['basic-01', 'basic-02', 'basic-03', 'basic-04', 'basic-05', 'basic-06', 'basic-07'],
  'mod-a1-2': ['basic-08', 'basic-09', 'basic-10', 'basic-11', 'basic-12', 'basic-13', 'basic-14', 'basic-15'],
  'mod-a2-1': ['present-simple', 'present-continuous', 'past-simple', 'past-continuous'],
  'mod-b1-1': ['present-perfect', 'present-perfect-continuous', 'future-simple', 'future-continuous'],
  'mod-b1-2': ['gram-verbs-modals', 'gram-adv-passive', 'conv-11', 'conv-12', 'conv-16'],
  'mod-b2-1': ['gram-adv-conditionals', 'gram-adv-reported-speech', 'gram-adv-phrasal-verbs', 'past-future-simple'],
  'mod-c1-1': ['gram-adv-participles', 'gram-adv-relative'],
  'mod-c1-2': ['gram-adv-inversion', 'gram-adv-subjunctive'],
  'mod-c2-1': ['past-future-perfect', 'past-future-perfect-continuous', 'conv-15', 'conv-17'],
};

export default function LearningPathPage() {
  const [pathView, setPathView] = useState('guided'); // 'guided' | 'roadmap'
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [guidedModalStep, setGuidedModalStep] = useState(null);

  const {
    state,
    completedLessonsCount,
    totalLessonsAvailable,
    guidedTrack,
    completeLesson,
    getLessonStatus,
  } = useLearningProgress();

  const computedModules = useMemo(() => {
    const statusById = {};
    const flatModules = LEARNING_PATH_ROADMAP.flatMap((t) => t.modules);

    for (const mod of flatModules) {
      const mappedLessons = MODULE_CURRICULUM_MAP[mod.id] || [];
      const doneCount = mappedLessons.filter((id) =>
        state.completedLessons.includes(id)
      ).length;
      const inProgCount = mappedLessons.filter((id) =>
        state.inProgressLessons.includes(id)
      ).length;

      const prereqsMet =
        !mod.prerequisites?.length ||
        mod.prerequisites.every((code) => {
          const parentMod = flatModules.find((m) => m.code.startsWith(code));
          if (!parentMod) return true;
          return statusById[parentMod.id]?.status === 'completed';
        });

      let status = 'locked';
      if (mappedLessons.length > 0 && doneCount === mappedLessons.length) {
        status = 'completed';
      } else if (doneCount > 0 || inProgCount > 0 || prereqsMet) {
        status = 'in-progress';
      }

      const completionPct =
        mappedLessons.length > 0
          ? Math.round((doneCount / mappedLessons.length) * 100)
          : 0;

      statusById[mod.id] = {
        status,
        doneCount,
        totalMapped: mappedLessons.length,
        completionPct,
        nextLessonId:
          mappedLessons.find((id) => !state.completedLessons.includes(id)) || null,
      };
    }

    return statusById;
  }, [state.completedLessons, state.inProgressLessons]);

  const visibleTiers =
    selectedLevel === 'All'
      ? LEARNING_PATH_ROADMAP
      : LEARNING_PATH_ROADMAP.filter((t) => t.levelName === selectedLevel);

  return (
    <div>
      <PageHeader
        eyebrow="Jalur Belajar Terstruktur"
        title="Learning"
        editorialAccent="Path"
        badge={`${guidedTrack.completedStepsCount} / ${guidedTrack.totalSteps} Guided Steps`}
        description="Pilih Mode Jalur Pemula Terpandu (25 langkah berurutan dari nol tanpa kebingungan) atau Roadmap A1–C2 lengkap untuk melihat seluruh kurikulum."
        actions={
          <div className="inline-flex p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs">
            <button
              type="button"
              onClick={() => setPathView('guided')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                pathView === 'guided'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Jalur Pemula (25 Langkah)</span>
            </button>
            <button
              type="button"
              onClick={() => setPathView('roadmap')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                pathView === 'roadmap'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Roadmap A1–C2</span>
            </button>
          </div>
        }
      />

      {/* Next Recommended Step Banner */}
      {guidedTrack.nextGuidedStep && (
        <div className="bg-[#0F172A] text-[#FAF9F5] rounded-2xl p-5 sm:p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#4F46E5] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#10B981] block">
                Langkah Berikutnya yang Disarankan
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Langkah {guidedTrack.nextGuidedStep.stepCode}:{' '}
                {guidedTrack.nextGuidedStep.title}
              </h2>
              <p className="text-xs text-[#CBD5E1] mt-0.5">
                {guidedTrack.completedUnitsCount} dari {guidedTrack.totalUnits} unit pembelajaran selesai · Target Kurikulum A1–A2 (bukan sertifikasi CEFR resmi).
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            icon={ArrowRight}
            className="shrink-0"
            onClick={() => setGuidedModalStep(guidedTrack.nextGuidedStep.stepCode)}
          >
            Buka Langkah {guidedTrack.nextGuidedStep.stepCode}
          </Button>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 1: GUIDED LEARNING TRACK (22 UNITS + 3 CHECKPOINTS = 25) */}
      {/* ================================================================= */}
      {pathView === 'guided' ? (
        <div className="space-y-10">
          {GUIDED_PHASES.map((phase) => {
            const phaseSteps = GUIDED_STEPS.filter((s) => s.phaseId === phase.id);
            const phaseUnits = phaseSteps.filter((s) => s.type === 'unit');
            const doneUnits = phaseUnits.filter((u) =>
              u.lessonIds.every((id) => state.completedLessons.includes(id))
            ).length;
            const phasePct = Math.round((doneUnits / phaseUnits.length) * 100);

            return (
              <section
                key={phase.id}
                className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <Badge tone="indigo" mono>
                        FASE 0{phase.number}
                      </Badge>
                      <span className="text-xs font-medium text-[#475569]">
                        {phase.subtitle}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#0F172A]">{phase.title}</h2>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {phase.description}
                    </p>
                  </div>
                  <div className="w-full lg:w-60 shrink-0">
                    <ProgressBar
                      label="Progres Unit Fase"
                      sublabel={`${doneUnits}/${phaseUnits.length}`}
                      value={phasePct}
                      tone="indigo"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {phaseSteps.map((step) => {
                    const isCheckpoint = step.type !== 'unit';
                    const cpMeta = isCheckpoint
                      ? guidedTrack.checkpoints[step.checkpointId]
                      : null;

                    let statusLabel = 'Not Started';
                    let statusTone = 'slate';

                    if (isCheckpoint) {
                      if (cpMeta?.mastered) {
                        statusLabel = `Mastered (${cpMeta.bestScorePercent}%)`;
                        statusTone = 'emerald';
                      } else if (cpMeta?.attempts > 0) {
                        statusLabel = `Perlu Pengulangan (${cpMeta.bestScorePercent}%)`;
                        statusTone = 'amber';
                      }
                    } else {
                      const statuses = step.lessonIds.map((id) => getLessonStatus(id));
                      if (statuses.every((s) => s === 'mastered')) {
                        statusLabel = 'Mastered';
                        statusTone = 'emerald';
                      } else if (statuses.every((s) => s === 'completed' || s === 'mastered')) {
                        statusLabel = 'Completed';
                        statusTone = 'emerald';
                      } else if (statuses.some((s) => s === 'in-progress' || s === 'completed')) {
                        statusLabel = 'In Progress';
                        statusTone = 'indigo';
                      }
                    }

                    return (
                      <button
                        key={step.stepCode}
                        type="button"
                        onClick={() => setGuidedModalStep(step.stepCode)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer hover:border-[#4F46E5] ${
                          isCheckpoint
                            ? 'bg-[#FAF9F5] border-[#4F46E5]/30'
                            : 'bg-white border-[#E2E8F0]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#0F172A] text-white">
                              Langkah {step.stepCode}
                            </span>
                            <Badge tone={statusTone} size="xs">
                              {isCheckpoint && <Award className="w-3 h-3" />}
                              {statusLabel}
                            </Badge>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
                            {step.title}
                          </h3>
                          <p className="text-xs text-[#475569] leading-relaxed mb-3">
                            {step.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#4F46E5] font-semibold">
                          <span>
                            {isCheckpoint ? 'Buka Evaluasi' : 'Pelajari Langkah Ini'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* =============================================================== */
        /* VIEW 2: FULL A1-C2 ROADMAP (FREE LEARNING OVERVIEW) */
        /* =============================================================== */
        <>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-2xs">
            <FilterBar
              label="Filter Tahap Kurikulum"
              options={LEVEL_FILTER_OPTIONS}
              activeValue={selectedLevel}
              onSelect={setSelectedLevel}
            />
            <div className="text-xs text-[#475569] font-mono">
              {completedLessonsCount} / {totalLessonsAvailable} Unit Individu Selesai
            </div>
          </div>

          <div className="space-y-12">
            {visibleTiers.map((tier, index) => {
              const tierModules = tier.modules;
              const tierAvgPct = Math.round(
                tierModules.reduce(
                  (sum, m) => sum + (computedModules[m.id]?.completionPct || 0),
                  0
                ) / tierModules.length
              );
              const badgeTone =
                tier.levelName === 'Beginner'
                  ? 'emerald'
                  : tier.levelName === 'Intermediate'
                  ? 'indigo'
                  : 'amber';

              return (
                <section
                  key={tier.tierId}
                  className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-[#E2E8F0]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="font-mono text-xs font-bold text-[#475569]">
                          STAGE 0{index + 1}
                        </span>
                        <Badge tone={badgeTone}>{tier.levelName}</Badge>
                        <Badge tone="obsidian" mono>
                          Target CEFR {tier.cefrRange}
                        </Badge>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                        {tier.levelName} Curriculum (Target {tier.cefrRange})
                      </h2>
                      <p className="text-sm text-[#475569] mt-1">{tier.tagline}</p>
                    </div>
                    <div className="w-full lg:w-64 shrink-0">
                      <ProgressBar
                        label="Progres Materi"
                        value={tierAvgPct}
                        tone={badgeTone}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {tier.modules.map((mod) => {
                      const meta = computedModules[mod.id] || {
                        status: 'locked',
                        doneCount: 0,
                        totalMapped: 0,
                        completionPct: 0,
                      };
                      return (
                        <div key={mod.id} className="flex flex-col gap-2">
                          <LevelModuleCard
                            module={{
                              ...mod,
                              lessonsCount: meta.totalMapped || mod.lessonsCount,
                            }}
                            status={meta.status}
                            onCycleStatus={() => {
                              if (meta.nextLessonId) {
                                const type = meta.nextLessonId.startsWith('basic-')
                                  ? 'basic'
                                  : meta.nextLessonId.startsWith('conv-')
                                  ? 'conversation'
                                  : meta.nextLessonId.startsWith('gram-')
                                  ? 'grammar'
                                  : 'tense';
                                completeLesson(meta.nextLessonId, type);
                              }
                            }}
                          />
                          <ProgressBar
                            value={meta.completionPct}
                            sublabel={`${meta.doneCount}/${meta.totalMapped} unit`}
                            tone={badgeTone}
                            size="sm"
                          />
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}

      {/* Guided Lesson Stepper Modal */}
      {guidedModalStep && (
        <Suspense fallback={null}>
          <GuidedLessonModal
            isOpen={Boolean(guidedModalStep)}
            onClose={() => setGuidedModalStep(null)}
            initialStepCode={guidedModalStep}
          />
        </Suspense>
      )}

      <div className="mt-8 p-4 rounded-2xl bg-white border border-[#E2E8F0] flex items-center gap-2 text-xs text-[#475569]">
        <Sparkles className="w-4 h-4 text-[#4F46E5] shrink-0" />
        <span>
          Menyelesaikan jalur pembelajaran menunjukkan ketuntasan materi kurikulum, bukan sertifikasi CEFR resmi.
        </span>
      </div>
    </div>
  );
}
