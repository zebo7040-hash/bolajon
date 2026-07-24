import React, { useState, useEffect } from 'react';
import { Child, Language, Lesson } from '../types';
import { t } from '../lib/i18n';
import { speakText, playSoundEffect } from '../lib/audio';
import confetti from 'canvas-confetti';
import { Activity, Play, CheckCircle2, Volume2, ShieldCheck, Award } from 'lucide-react';

interface BadantarbiyaModalProps {
  child: Child;
  language: Language;
  warmupLesson?: Lesson;
  onClose: () => void;
  onComplete: (confirmedBy: string) => void;
}

export const BadantarbiyaModal: React.FC<BadantarbiyaModalProps> = ({
  child,
  language,
  warmupLesson,
  onClose,
  onComplete
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(15);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const trans = warmupLesson?.translations[language] || {
    title: "Kunlik Badantarbiya Mashqi",
    description: "Kunlik 3-5 daqiqalik chiniqish mashqlari",
    instructions: "Quyoncha bo'lib sakraymiz va qo'llarni tebratamiz!",
    audio_text: "Qani, birgalikda mashqni bajaraylik!"
  };

  const steps = warmupLesson?.steps || [
    {
      id: 'step-1',
      type: 'exercise' as const,
      exercise_duration_sec: 15,
      exercise_animation: 'jumping' as const,
      prompt: {
        uz: "1-Mashq: Sakraymiz va chigal-yozdi qilamiz!",
        en: "Exercise 1: Jumping & stretching warm-up!",
        ru: "Упражнение 1: Прыжки и разминка!"
      }
    }
  ];

  const currentStep = steps[currentStepIndex] || steps[0];

  useEffect(() => {
    // Speak audio instruction when step changes
    const promptText = currentStep.prompt[language] || currentStep.prompt['uz'];
    speakText(promptText, language);
  }, [currentStepIndex, language]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      playSoundEffect('correct');
      if (currentStepIndex < steps.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
        setTimerSeconds(steps[currentStepIndex + 1]?.exercise_duration_sec || 15);
      } else {
        // Exercise steps finished -> open Parent/Teacher Confirmation
        setShowConfirmation(true);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds, currentStepIndex, steps]);

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    playSoundEffect('click');
  };

  const handleConfirmFinish = (confirmedBy: string) => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    playSoundEffect('fanfare');
    onComplete(confirmedBy);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-300 transform transition-all animate-in fade-in zoom-in duration-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner animate-pulse">
              🤸‍♂️
            </div>
            <div>
              <span className="bg-amber-900/30 text-amber-100 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {t('category_physical', language)}
              </span>
              <h2 className="text-xl font-black text-white mt-0.5 leading-tight">
                {trans.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 text-white font-bold flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {!showConfirmation ? (
            <div className="text-center space-y-6">
              {/* Exercise Animation Visual Box */}
              <div className="relative bg-gradient-to-b from-amber-50 to-orange-100 rounded-3xl p-8 border-2 border-amber-200 flex flex-col items-center justify-center min-h-[220px] overflow-hidden">
                <div className="text-7xl mb-4 animate-bounce">
                  {currentStep.exercise_animation === 'jumping' && '🐇'}
                  {currentStep.exercise_animation === 'stretching' && '🧍‍♂️'}
                  {currentStep.exercise_animation === 'bear_walk' && '🧸'}
                  {currentStep.exercise_animation === 'rhythm' && '🦩'}
                  {!currentStep.exercise_animation && '🏃‍♀️'}
                </div>

                <p className="text-lg font-black text-slate-800 max-w-md">
                  {currentStep.prompt[language] || currentStep.prompt['uz']}
                </p>

                {/* Speak button */}
                <button
                  onClick={() => speakText(currentStep.prompt[language] || currentStep.prompt['uz'], language)}
                  className="mt-3 flex items-center gap-1.5 bg-amber-200 hover:bg-amber-300 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t('listen_audio', language)}</span>
                </button>
              </div>

              {/* Progress Indicator & Timer */}
              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Step {currentStepIndex + 1} of {steps.length}
                  </span>
                  <div className="flex gap-1 mt-1">
                    {steps.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-6 h-2 rounded-full transition-all ${
                          idx === currentStepIndex
                            ? 'bg-amber-500 w-10'
                            : idx < currentStepIndex
                            ? 'bg-emerald-500'
                            : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Timer Clock */}
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-black text-amber-600 tracking-tight font-mono">
                    {timerSeconds}s
                  </div>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex gap-3">
                {!isTimerRunning ? (
                  <button
                    onClick={handleStartTimer}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-base py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>Mashqni Boshlash</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setIsTimerRunning(false)}
                    className="flex-1 bg-amber-100 text-amber-800 font-extrabold text-base py-4 rounded-2xl border border-amber-300"
                  >
                    Vaqtincha To'xtatish
                  </button>
                )}

                <button
                  onClick={() => setShowConfirmation(true)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm px-4 rounded-2xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{t('confirm_badantarbiya_parent', language)}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Parent / Teacher Confirmation Screen */
            <div className="text-center py-4 space-y-5">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-4xl mx-auto shadow-inner animate-bounce">
                🎉
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-800">
                  {t('confirm_modal_title', language)}
                </h3>
                <p className="text-sm font-semibold text-slate-600 max-w-sm mx-auto">
                  {t('confirm_modal_desc', language)}
                </p>
              </div>

              {/* Reward Callout */}
              <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 flex items-center justify-center gap-3">
                <Award className="w-8 h-8 text-amber-500" />
                <div className="text-left">
                  <span className="text-xs font-bold text-amber-700 block uppercase">
                    Mukofot:
                  </span>
                  <span className="text-base font-black text-amber-900">
                    +15 Tangalar 🪙 va Badantarbiya Qahramoni Nishoni 🤸‍♂️
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  onClick={() => handleConfirmFinish('Parent / Ota-ona')}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>{t('confirm_yes', language)}</span>
                </button>

                <button
                  onClick={() => handleConfirmFinish('Kindergarten Teacher / Tarbiyachi')}
                  className="w-full bg-teal-100 hover:bg-teal-200 text-teal-800 font-bold text-xs py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  {t('confirm_badantarbiya_teacher', language)}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
