import React, { useState } from 'react';
import { User, Child, Language } from '../types';
import { t } from '../lib/i18n';
import { ShieldCheck, Clock, Brain, Dumbbell, Sparkles, Award, Lock, CheckCircle2 } from 'lucide-react';

interface ParentPanelProps {
  user: User;
  activeChild: Child;
  language: Language;
  onUpdateTimeLimit: (minutes: number) => void;
  onManualConfirmBadantarbiya: (childId: string) => void;
}

export const ParentPanel: React.FC<ParentPanelProps> = ({
  user,
  activeChild,
  language,
  onUpdateTimeLimit,
  onManualConfirmBadantarbiya
}) => {
  const [screenTimeInput, setScreenTimeInput] = useState(user.daily_screen_time_limit_minutes || 30);
  const [aiAdviceText, setAiAdviceText] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleSaveTimeLimit = () => {
    onUpdateTimeLimit(screenTimeInput);
  };

  const handleFetchAiAdvice = async () => {
    setIsLoadingAi(true);
    try {
      const res = await fetch('/api/gemini/parent-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          child_name: activeChild.name,
          age: 3,
          completed_exercises: activeChild.daily_badantarbiya_completed ? 1 : 0,
          lang: language
        })
      });
      const data = await res.json();
      setAiAdviceText(data.advice);
    } catch (err) {
      console.error(err);
      setAiAdviceText("Kunlik badantarbiya va darslar muvozanatini saqlang. Ekran vaqtini 30 daqiqadan oshirmaslik va bolajonni maqtash tavsiya etiladi.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 space-y-6 pb-20">
      {/* Title Header */}
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-3xl shadow-sm border border-purple-100 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800">
              {t('mode_parent', language)} — Parental Control
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {activeChild.name}ning jismoniy va intellektual kamolotini kuzatib boring
            </p>
          </div>
        </div>

        <span className="bg-purple-100 text-purple-800 text-xs font-black px-3 py-1 rounded-full">
          Ota-ona Paneli
        </span>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Screen Time Limiter */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-purple-100 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <Clock className="w-6 h-6 text-purple-600" />
            <h3 className="text-base font-black text-slate-800">
              {t('screen_time_limit', language)}
            </h3>
          </div>

          <p className="text-xs text-slate-600 font-medium">
            Bolaning ko'z salomatligini asrash uchun kunlik ekran vaqtini belgilang:
          </p>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Lmit: <span className="text-purple-700 font-black text-sm">{screenTimeInput === 0 ? t('unlimited', language) : `${screenTimeInput} daqiqa`}</span>
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={120}
              step={15}
              value={screenTimeInput}
              onChange={(e) => setScreenTimeInput(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />

            <button
              onClick={handleSaveTimeLimit}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black text-xs py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              {t('save_settings', language)}
            </button>
          </div>
        </div>

        {/* Card 2: Physical Exercise (Badantarbiya) Override */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <Dumbbell className="w-6 h-6 text-amber-500" />
            <h3 className="text-base font-black text-slate-800">
              {t('daily_warmup', language)} — Ota-ona Tasdig'i
            </h3>
          </div>

          <div className={`p-4 rounded-2xl border text-left space-y-2 ${
            activeChild.daily_badantarbiya_completed ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-800">
                Bugungi holat:
              </span>
              <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                activeChild.daily_badantarbiya_completed ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
              }`}>
                {activeChild.daily_badantarbiya_completed ? 'Bajarildi ✅' : 'Kutilmoqda ⏳'}
              </span>
            </div>

            {!activeChild.daily_badantarbiya_completed && (
              <button
                onClick={() => onManualConfirmBadantarbiya(activeChild.child_id)}
                className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-xs py-2.5 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Ota-ona sifatida Tasdiqlash (+15 Tanga)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Gemini AI Parent Counselor Section */}
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-6 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-amber-300 animate-pulse" />
            <h3 className="text-lg font-black">{t('parent_ai_title', language)}</h3>
          </div>

          <button
            onClick={handleFetchAiAdvice}
            disabled={isLoadingAi}
            className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
          >
            {isLoadingAi ? 'Yuklanmoqda...' : t('ask_ai', language)}
          </button>
        </div>

        {aiAdviceText && (
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line text-purple-100">
            {aiAdviceText}
          </div>
        )}
      </div>
    </div>
  );
};
