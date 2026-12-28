import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverPage } from './components/CoverPage';
import { DashboardPage } from './components/DashboardPage';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ExplanationPage } from './components/ExplanationPage';
import { ResultsPage } from './components/ResultsPage';
import { ALL_QUESTIONS, STIMULUS_GROUPS } from './data/examData';
import type { AppScreen, ExamProgressState, OptionKey } from './types/exam';
import { evaluateTryOutIRT } from './utils/irt';
import { narrator, type NarrationStatus } from './utils/narration';
import {
  DEFAULT_TRYOUT_SECONDS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<ExamProgressState>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'DASHBOARD';
    }
    return 'COVER';
  });
  const [focusedQuestionNum, setFocusedQuestionNum] = useState<number>(1);
  const [returnScreenAfterExplanation, setReturnScreenAfterExplanation] =
    useState<AppScreen>('PRACTICE');
  const [showResetModal, setShowResetModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Narration state
  const [narrationSupported] = useState(() => narrator.isSupported());
  const [narrationStatus, setNarrationStatus] = useState<NarrationStatus>(
    narrator.isSupported() ? 'idle' : 'unsupported'
  );
  const [narrationActiveId, setNarrationActiveId] = useState('');

  useEffect(() => {
    const unsubscribe = narrator.subscribe((status, id) => {
      setNarrationStatus(status);
      setNarrationActiveId(id);
    });
    return () => {
      unsubscribe();
      narrator.stop();
    };
  }, []);

  // Persist progress to localStorage whenever state updates
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan jika browser membatasi Fullscreen API di iframe tertentu
    }
  }, []);

  // Stop speech when leaving workspace/explanation
  const navigateTo = useCallback((next: AppScreen) => {
    narrator.stop();
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Memoized IRT evaluation based on current answers
  const evaluation = useMemo(
    () => evaluateTryOutIRT(STIMULUS_GROUPS, progress.answers),
    [progress.answers]
  );

  // Finalize try out and record attempt in history
  const finalizeTryOut = useCallback(() => {
    narrator.stop();
    setShowFinishModal(false);

    setProgress((prev) => {
      const currentEval = evaluateTryOutIRT(STIMULUS_GROUPS, prev.answers);
      const durationSeconds = Math.max(
        0,
        DEFAULT_TRYOUT_SECONDS - prev.tryoutRemainingSeconds
      );
      const entry = {
        id: `to-${Date.now()}`,
        completedAt: new Date().toISOString(),
        durationSeconds,
        score: currentEval.score,
        theta: currentEval.theta,
        correctCount: currentEval.correctCount,
        wrongCount: currentEval.wrongCount,
        unansweredCount: currentEval.unansweredCount,
        accuracyPercent: currentEval.accuracyPercent,
        category: currentEval.category,
      };
      return {
        ...prev,
        tryoutCompleted: true,
        tryoutStarted: false,
        history: [...prev.history.slice(-14), entry],
      };
    });

    setScreen('RESULTS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Countdown timer strictly in Try Out screen
  useEffect(() => {
    if (screen !== 'TRYOUT') return;
    if (progress.tryoutRemainingSeconds <= 0) {
      finalizeTryOut();
      return;
    }

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutRemainingSeconds <= 1) {
          return { ...prev, tryoutRemainingSeconds: 0 };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, progress.tryoutRemainingSeconds, finalizeTryOut]);

  const handleStartPractice = (slideIndex?: number) => {
    setProgress((prev) => ({
      ...prev,
      lastMode: 'PRACTICE',
      currentSlideIndex:
        typeof slideIndex === 'number' ? slideIndex : prev.currentSlideIndex,
    }));
    navigateTo('PRACTICE');
  };

  const handleStartTryOut = (fresh = false) => {
    setProgress((prev) => {
      const shouldResetSession = fresh || prev.tryoutCompleted || !prev.tryoutStarted;
      if (shouldResetSession) {
        return {
          ...prev,
          answers: {},
          flagged: [],
          revealedExplanations: [],
          currentSlideIndex: 0,
          tryoutRemainingSeconds: DEFAULT_TRYOUT_SECONDS,
          lastMode: 'TRYOUT',
          tryoutStarted: true,
          tryoutCompleted: false,
        };
      }
      return {
        ...prev,
        lastMode: 'TRYOUT',
      };
    });
    navigateTo('TRYOUT');
  };

  const handleSelectAnswer = (questionNumber: number, option: OptionKey) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionNumber]: option,
      },
    }));
  };

  const handleClearQuestionAnswer = (questionNumber: number) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[questionNumber];
      return {
        ...prev,
        answers: nextAnswers,
        revealedExplanations: prev.revealedExplanations.filter(
          (n) => n !== questionNumber
        ),
      };
    });
  };

  const handleToggleFlag = (questionNumber: number) => {
    setProgress((prev) => {
      const exists = prev.flagged.includes(questionNumber);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((n) => n !== questionNumber)
          : [...prev.flagged, questionNumber],
      };
    });
  };

  const handleToggleExplanation = (questionNumber: number) => {
    setProgress((prev) => {
      const exists = prev.revealedExplanations.includes(questionNumber);
      return {
        ...prev,
        revealedExplanations: exists
          ? prev.revealedExplanations.filter((n) => n !== questionNumber)
          : [...prev.revealedExplanations, questionNumber],
      };
    });
  };

  const handleOpenFullExplanation = (questionNumber: number, from: AppScreen) => {
    setFocusedQuestionNum(questionNumber);
    setReturnScreenAfterExplanation(from);
    navigateTo('EXPLANATION');
  };

  const handleChangeSlide = (index: number) => {
    const safeIdx = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, index));
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      currentSlideIndex: safeIdx,
    }));
  };

  const handleConfirmReset = () => {
    narrator.stop();
    const fresh = clearProgress();
    setProgress(fresh);
    setShowResetModal(false);
    setScreen('DASHBOARD');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPracticeReview = () => {
    // Reveal all explanations so user can review everything smoothly after Try Out
    setProgress((prev) => ({
      ...prev,
      lastMode: 'PRACTICE',
      currentSlideIndex: 0,
      revealedExplanations: ALL_QUESTIONS.map((q) => q.number),
    }));
    navigateTo('PRACTICE');
  };

  const unansweredTryOut = Math.max(
    0,
    ALL_QUESTIONS.length - Object.keys(progress.answers).length
  );

  return (
    <>
      {screen === 'COVER' && (
        <CoverPage
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStartPractice={() => handleStartPractice(0)}
          onStartTryOut={() => handleStartTryOut(false)}
          onOpenDashboard={() => navigateTo('DASHBOARD')}
        />
      )}

      {screen === 'DASHBOARD' && (
        <DashboardPage
          progress={progress}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onGoCover={() => navigateTo('COVER')}
          onStartPractice={handleStartPractice}
          onStartTryOut={() => handleStartTryOut(false)}
          onOpenResults={() => navigateTo('RESULTS')}
          onRequestReset={() => setShowResetModal(true)}
        />
      )}

      {(screen === 'PRACTICE' || screen === 'TRYOUT') && (
        <ExamWorkspace
          mode={screen}
          currentSlideIndex={progress.currentSlideIndex}
          answers={progress.answers}
          flagged={progress.flagged}
          revealedExplanations={progress.revealedExplanations}
          remainingSeconds={progress.tryoutRemainingSeconds}
          isFullscreen={isFullscreen}
          narrationActiveId={narrationActiveId}
          narrationStatus={narrationStatus}
          narrationSupported={narrationSupported}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onToggleExplanation={handleToggleExplanation}
          onOpenFullExplanation={(qNum) => handleOpenFullExplanation(qNum, screen)}
          onClearQuestionAnswer={handleClearQuestionAnswer}
          onChangeSlide={handleChangeSlide}
          onBackDashboard={() => navigateTo('DASHBOARD')}
          onFinishTryOut={() => setShowFinishModal(true)}
          onToggleFullscreen={toggleFullscreen}
          onRequestReset={() => setShowResetModal(true)}
          onNarrate={(text, id) => narrator.play(text, id)}
          onPauseNarration={() => narrator.pause()}
          onResumeNarration={() => narrator.resume()}
          onStopNarration={() => narrator.stop()}
          onRepeatNarration={() => narrator.repeat()}
        />
      )}

      {screen === 'EXPLANATION' && (
        <ExplanationPage
          questionNumber={focusedQuestionNum}
          answers={progress.answers}
          isFullscreen={isFullscreen}
          narrationActiveId={narrationActiveId}
          narrationStatus={narrationStatus}
          narrationSupported={narrationSupported}
          onChangeQuestion={setFocusedQuestionNum}
          onBack={() => navigateTo(returnScreenAfterExplanation)}
          onToggleFullscreen={toggleFullscreen}
          onNarrate={(text, id) => narrator.play(text, id)}
          onPauseNarration={() => narrator.pause()}
          onResumeNarration={() => narrator.resume()}
          onStopNarration={() => narrator.stop()}
          onRepeatNarration={() => narrator.repeat()}
        />
      )}

      {screen === 'RESULTS' && (
        <ResultsPage
          evaluation={evaluation}
          history={progress.history}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onBackDashboard={() => navigateTo('DASHBOARD')}
          onRetryTryOut={() => handleStartTryOut(true)}
          onReviewQuestion={(qNum) => handleOpenFullExplanation(qNum, 'RESULTS')}
          onOpenPracticeReview={handleOpenPracticeReview}
        />
      )}

      {/* Modal Konfirmasi Reset Progres */}
      <ConfirmModal
        open={showResetModal}
        tone="danger"
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus seluruh progres latihan dan memulai kembali dari awal?"
        cancelLabel="BATAL"
        confirmLabel="YA, RESET SEKARANG"
        onCancel={() => setShowResetModal(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Modal Konfirmasi Selesai Try Out */}
      <ConfirmModal
        open={showFinishModal}
        tone="primary"
        title="Selesaikan Try Out SNBT 2027?"
        message={
          unansweredTryOut > 0
            ? `Anda masih memiliki ${unansweredTryOut} soal yang belum dijawab. Yakin ingin mengakhiri try out sekarang dan melihat hasil estimasi skor IRT Anda?`
            : 'Seluruh 30 soal sudah terjawab. Yakin ingin mengakhiri try out sekarang dan melihat hasil evaluasi IRT Anda?'
        }
        cancelLabel="BATAL"
        confirmLabel="YA, SELESAIKAN"
        onCancel={() => setShowFinishModal(false)}
        onConfirm={finalizeTryOut}
      />
    </>
  );
}
