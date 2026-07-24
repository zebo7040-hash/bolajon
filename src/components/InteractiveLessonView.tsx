import React, { useState, useEffect, useRef } from 'react';
import { Lesson, Language, Child } from '../types';
import { t } from '../lib/i18n';
import { speakText, playSoundEffect } from '../lib/audio';
import confetti from 'canvas-confetti';
import { Volume2, CheckCircle2, ArrowLeft, RefreshCw, Award, Sparkles, MapPin } from 'lucide-react';

interface InteractiveLessonViewProps {
  lesson: Lesson;
  language: Language;
  child: Child;
  onBack: () => void;
  onCompleteLesson: (lessonId: string) => void;
}

export const InteractiveLessonView: React.FC<InteractiveLessonViewProps> = ({
  lesson,
  language,
  child,
  onBack,
  onCompleteLesson
}) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [memoryFlipped, setMemoryFlipped] = useState<string[]>([]);
  const [memoryMatched, setMemoryMatched] = useState<string[]>([]);
  const [sortedItems, setSortedItems] = useState<string[]>([]);
  const [exploredHotspots, setExploredHotspots] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  // Canvas ref for tracing step
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const steps = lesson.steps || [];
  const currentStep = steps[currentStepIdx] || steps[0];
  const trans = lesson.translations[language] || lesson.translations['uz'];

  useEffect(() => {
    // Speak step prompt on load
    if (currentStep) {
      const promptText = currentStep.prompt[language] || currentStep.prompt['uz'];
      speakText(promptText, language);
    }
  }, [currentStepIdx, language]);

  // Setup tracing canvas when step is tracing
  useEffect(() => {
    if (currentStep?.type === 'tracing' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw background guide character
        ctx.font = 'bold 160px sans-serif';
        ctx.fillStyle = '#f3f4f6';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(currentStep.trace_character || 'A', canvas.width / 2, canvas.height / 2);

        // Dashed outline
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.strokeText(currentStep.trace_character || 'A', canvas.width / 2, canvas.height / 2);
        ctx.setLineDash([]);
      }
    }
  }, [currentStep, currentStepIdx]);

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#d97706'; // Amber trace color
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      // Redraw background guide
      ctx.font = 'bold 160px sans-serif';
      ctx.fillStyle = '#f3f4f6';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(currentStep.trace_character || 'A', canvas.width / 2, canvas.height / 2);
    }
  };

  const handleChoiceOption = (opt: NonNullable<typeof currentStep.options>[0]) => {
    setSelectedOptionId(opt.id);
    const isCorrect = !!opt.is_correct;
    const feedbackMsg = opt.feedback_text?.[language] || opt.feedback_text?.['uz'] || (isCorrect ? 'Barakalla!' : 'Qayta urinib ko\'ring!');

    setFeedback({ isCorrect, text: feedbackMsg });
    speakText(feedbackMsg, language);

    if (isCorrect) {
      playSoundEffect('correct');
    }
  };

  const handleMemoryCardClick = (cardId: string, pairId: string) => {
    if (memoryFlipped.includes(cardId) || memoryMatched.includes(cardId)) return;

    playSoundEffect('click');
    const newFlipped = [...memoryFlipped, cardId];
    setMemoryFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const firstCardId = newFlipped[0];
      const secondCardId = newFlipped[1];
      const cards = currentStep.memory_cards || [];
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = cards.find(c => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.pair_id === secondCard.pair_id) {
        playSoundEffect('coin');
        setMemoryMatched(prev => [...prev, firstCardId, secondCardId]);
        setMemoryFlipped([]);
      } else {
        setTimeout(() => {
          setMemoryFlipped([]);
        }, 1000);
      }
    }
  };

  const handleSortItem = (itemId: string) => {
    playSoundEffect('click');
    if (!sortedItems.includes(itemId)) {
      setSortedItems(prev => [...prev, itemId]);
    }
  };

  const handleHotspotClick = (spotId: string, title: string) => {
    playSoundEffect('coin');
    speakText(title, language);
    if (!exploredHotspots.includes(spotId)) {
      setExploredHotspots(prev => [...prev, spotId]);
    }
  };

  const handleNextStep = () => {
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
      setSelectedOptionId(null);
      setFeedback(null);
    } else {
      // Lesson complete!
      setIsCompleted(true);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      playSoundEffect('fanfare');
      onCompleteLesson(lesson.lesson_id);
    }
  };

  return (
    <div className="min-h-screen bg-amber-50/60 p-4 sm:p-6 flex flex-col items-center justify-start pb-20">
      {/* Top Header Navigation */}
      <div className="w-full max-w-3xl flex items-center justify-between bg-white p-4 rounded-3xl shadow-sm border border-amber-200 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-700 hover:text-amber-600 font-extrabold text-sm px-3 py-1.5 rounded-xl hover:bg-amber-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('back_to_map', language)}</span>
        </button>

        <div className="text-center">
          <span className="text-xs font-black text-amber-700 uppercase tracking-wide">
            {lesson.category} • {lesson.age_group} yosh
          </span>
          <h2 className="text-base font-black text-slate-900 leading-tight">
            {trans.title}
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black">
          +{lesson.reward_coins} 🪙
        </div>
      </div>

      {!isCompleted ? (
        <div className="w-full max-w-3xl bg-white rounded-3xl p-6 shadow-xl border-2 border-amber-200 space-y-6 text-center">
          {/* Step Prompt Card */}
          <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-amber-200 p-5 rounded-2xl border border-amber-300 relative flex items-center justify-between gap-4">
            <div className="text-left space-y-1">
              <span className="text-xs font-black text-amber-800 uppercase">
                Bosqich {currentStepIdx + 1} / {steps.length}
              </span>
              <p className="text-lg font-black text-slate-900">
                {currentStep.prompt[language] || currentStep.prompt['uz']}
              </p>
            </div>

            <button
              onClick={() => speakText(currentStep.prompt[language] || currentStep.prompt['uz'], language)}
              className="w-11 h-11 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>

          {/* STEP TYPE 1: TRACING */}
          {currentStep.type === 'tracing' && (
            <div className="flex flex-col items-center gap-4">
              <div className="relative bg-amber-50 rounded-3xl p-4 border-2 border-amber-300 shadow-inner">
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={240}
                  onMouseDown={startDrawing}
                  onMouseUp={stopDrawing}
                  onMouseMove={draw}
                  onTouchStart={startDrawing}
                  onTouchEnd={stopDrawing}
                  onTouchMove={draw}
                  className="bg-white rounded-2xl shadow-sm cursor-crosshair touch-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Qaytadan chizish</span>
                </button>

                <button
                  onClick={handleNextStep}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-sm px-6 py-2 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Barakalla! Keyingisi ✨
                </button>
              </div>
            </div>
          )}

          {/* STEP TYPE 2: MULTIPLE CHOICE */}
          {currentStep.type === 'choice' && currentStep.options && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStep.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  const label = opt.label[language] || opt.label['uz'];
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleChoiceOption(opt)}
                      className={`p-4 rounded-2xl border-2 font-black text-sm text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? opt.is_correct
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-md'
                            : 'bg-rose-50 border-rose-400 text-rose-900'
                          : 'bg-slate-50 border-slate-200 hover:border-amber-400 text-slate-800'
                      }`}
                    >
                      <span>{label}</span>
                      {isSelected && (opt.is_correct ? '✅' : '❌')}
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <div className={`p-4 rounded-2xl font-black text-sm text-center ${
                  feedback.isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                }`}>
                  {feedback.text}
                </div>
              )}

              {feedback?.isCorrect && (
                <button
                  onClick={handleNextStep}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-base px-8 py-3 rounded-2xl shadow-lg transition-all cursor-pointer animate-bounce mt-4"
                >
                  Keyingi Qadam ➔
                </button>
              )}
            </div>
          )}

          {/* STEP TYPE 3: MONTESSORI MEMORY CARDS */}
          {currentStep.type === 'memory' && currentStep.memory_cards && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mx-auto">
                {currentStep.memory_cards.map((card) => {
                  const isFlipped = memoryFlipped.includes(card.id) || memoryMatched.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      onClick={() => handleMemoryCardClick(card.id, card.pair_id)}
                      className={`h-24 rounded-2xl border-2 font-black text-3xl flex items-center justify-center transition-all cursor-pointer transform ${
                        isFlipped
                          ? 'bg-amber-100 border-amber-400 text-slate-900 rotate-0'
                          : 'bg-gradient-to-tr from-amber-400 to-orange-400 border-amber-300 text-white hover:scale-105'
                      }`}
                    >
                      {isFlipped ? card.icon : '❓'}
                    </button>
                  );
                })}
              </div>

              {memoryMatched.length === currentStep.memory_cards.length && (
                <button
                  onClick={handleNextStep}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-base px-8 py-3 rounded-2xl shadow-lg transition-all cursor-pointer animate-bounce mt-4"
                >
                  Hammasi Topildi! Keyingisi ➔
                </button>
              )}
            </div>
          )}

          {/* STEP TYPE 4: SORTING / CLEANUP */}
          {currentStep.type === 'sort' && currentStep.sort_items && (
            <div className="space-y-6">
              <div className="flex justify-center gap-4 flex-wrap">
                {currentStep.sort_items.map((item) => {
                  const isSorted = sortedItems.includes(item.id);
                  const itemName = item.name[language] || item.name['uz'];
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSortItem(item.id)}
                      className={`p-4 rounded-2xl border-2 font-extrabold text-sm flex flex-col items-center gap-2 transition-all cursor-pointer ${
                        isSorted
                          ? 'bg-emerald-100 border-emerald-400 opacity-50 scale-95'
                          : 'bg-white border-amber-200 hover:border-amber-400 hover:scale-105'
                      }`}
                    >
                      <span className="text-4xl">{item.icon}</span>
                      <span>{itemName}</span>
                    </button>
                  );
                })}
              </div>

              {/* Toy Box Bucket Visual */}
              <div className="bg-amber-100 border-4 border-dashed border-amber-400 rounded-3xl p-6 max-w-sm mx-auto text-center space-y-2">
                <span className="text-3xl">🧺</span>
                <p className="text-xs font-black text-amber-900 uppercase">
                  O'yinchoqlar Savati ({sortedItems.length} / {currentStep.sort_items.length})
                </p>
              </div>

              {sortedItems.length === currentStep.sort_items.length && (
                <button
                  onClick={handleNextStep}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-base px-8 py-3 rounded-2xl shadow-lg transition-all cursor-pointer animate-bounce"
                >
                  Barakalla! Keyingisi ➔
                </button>
              )}
            </div>
          )}

          {/* STEP TYPE 5: INTERACTIVE UZBEKISTAN MAP */}
          {currentStep.type === 'map_explore' && currentStep.map_hotspots && (
            <div className="space-y-5">
              <div className="relative bg-sky-100 rounded-3xl p-6 border-2 border-sky-300 min-h-[220px] flex items-center justify-center flex-wrap gap-4">
                {currentStep.map_hotspots.map((spot) => {
                  const isVisited = exploredHotspots.includes(spot.id);
                  const title = spot.title[language] || spot.title['uz'];
                  const detail = spot.detail[language] || spot.detail['uz'];

                  return (
                    <div
                      key={spot.id}
                      onClick={() => handleHotspotClick(spot.id, `${title}. ${detail}`)}
                      className={`p-4 rounded-2xl border-2 font-black text-xs text-left cursor-pointer transition-all max-w-xs ${
                        isVisited ? 'bg-amber-100 border-amber-400 shadow-sm' : 'bg-white border-sky-200 hover:scale-105'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{spot.emoji}</span>
                        <MapPin className="w-4 h-4 text-rose-500" />
                        <span className="text-sm font-black text-slate-900">{spot.region}</span>
                      </div>
                      <p className="font-extrabold text-amber-900">{title}</p>
                      <p className="text-slate-600 font-medium text-[11px] mt-1">{detail}</p>
                    </div>
                  );
                })}
              </div>

              {exploredHotspots.length > 0 && (
                <button
                  onClick={handleNextStep}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-base px-8 py-3 rounded-2xl shadow-lg transition-all cursor-pointer"
                >
                  Sayohat Yakunlandi ✨
                </button>
              )}
            </div>
          )}

          {/* STEP TYPE 6: MULTI-LANGUAGE AUDIO FLASHCARDS */}
          {currentStep.type === 'flashcard' && currentStep.flashcard && (
            <div className="space-y-6 max-w-md mx-auto">
              <div className="bg-gradient-to-b from-amber-100 to-orange-100 rounded-3xl p-8 border-2 border-amber-300 text-center space-y-4">
                <span className="text-7xl block animate-bounce">{currentStep.flashcard.image_emoji}</span>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => speakText(currentStep.flashcard!.word_uz, 'uz')}
                    className="bg-white hover:bg-amber-200 p-3 rounded-2xl border border-amber-300 font-black text-xs text-slate-800 shadow-sm transition-colors cursor-pointer"
                  >
                    <span className="block text-slate-400 text-[10px]">🇺🇿 O'zbekcha</span>
                    {currentStep.flashcard.word_uz}
                  </button>

                  <button
                    onClick={() => speakText(currentStep.flashcard!.word_en, 'en')}
                    className="bg-white hover:bg-amber-200 p-3 rounded-2xl border border-amber-300 font-black text-xs text-slate-800 shadow-sm transition-colors cursor-pointer"
                  >
                    <span className="block text-slate-400 text-[10px]">🇬🇧 English</span>
                    {currentStep.flashcard.word_en}
                  </button>

                  <button
                    onClick={() => speakText(currentStep.flashcard!.word_ru, 'ru')}
                    className="bg-white hover:bg-amber-200 p-3 rounded-2xl border border-amber-300 font-black text-xs text-slate-800 shadow-sm transition-colors cursor-pointer"
                  >
                    <span className="block text-slate-400 text-[10px]">🇷🇺 Русский</span>
                    {currentStep.flashcard.word_ru}
                  </button>
                </div>
              </div>

              <button
                onClick={handleNextStep}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-base px-8 py-3 rounded-2xl shadow-lg transition-all cursor-pointer"
              >
                Keyingi So'z ➔
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Completion Victory Screen */
        <div className="w-full max-w-xl bg-white rounded-3xl p-8 shadow-2xl border-4 border-amber-300 text-center space-y-6 my-auto">
          <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white text-5xl mx-auto shadow-lg animate-bounce">
            🌟
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900">
              Barakalla, {child.name}!
            </h2>
            <p className="text-sm font-semibold text-slate-600">
              Darsni muvaffaqiyatli yakunladingiz va yangi bilimlarga ega bo'ldingiz!
            </p>
          </div>

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center justify-center gap-4">
            <Award className="w-8 h-8 text-amber-500" />
            <div className="text-left">
              <span className="text-xs font-black text-amber-700 block uppercase">
                Mukofot Tangalari:
              </span>
              <span className="text-xl font-black text-amber-900">
                +{lesson.reward_coins} Tangalar 🪙
              </span>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base py-4 rounded-2xl shadow-lg transition-all cursor-pointer"
          >
            Xaritaga qaytish ✨
          </button>
        </div>
      )}
    </div>
  );
};
