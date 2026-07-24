import React, { useState } from 'react';
import { Child, Lesson, Language, Badge, AvatarItem } from '../types';
import { t } from '../lib/i18n';
import { Lock, Unlock, Play, Sparkles, Award, ShoppingBag, CheckCircle2, Dumbbell } from 'lucide-react';

interface ChildDashboardProps {
  child: Child;
  lessons: Lesson[];
  badges: Badge[];
  avatarItems: AvatarItem[];
  language: Language;
  onOpenBadantarbiya: () => void;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenShop: () => void;
}

export const ChildDashboard: React.FC<ChildDashboardProps> = ({
  child,
  lessons,
  badges,
  avatarItems,
  language,
  onOpenBadantarbiya,
  onOpenLesson,
  onOpenShop
}) => {
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<'all' | '0-2' | '2-3' | '3-5'>('all');

  // Find equipped background style
  const equippedBgItem = avatarItems.find(i => i.id === child.equipped_avatar.background);
  const bgGradient = equippedBgItem?.preview_style || 'from-amber-100 via-orange-50 to-emerald-50';

  // Find equipped hat and outfit icons
  const equippedHat = avatarItems.find(i => i.id === child.equipped_avatar.hat)?.icon || '';
  const equippedOutfit = avatarItems.find(i => i.id === child.equipped_avatar.outfit)?.icon || '';

  // Filter lessons
  const filteredLessons = lessons.filter(l => {
    if (l.category === 'physical_fitness') return false; // Handled separately as Badantarbiya Station
    if (selectedAgeFilter !== 'all' && l.age_group !== selectedAgeFilter) return false;
    return true;
  });

  // Find Badantarbiya Warm-up Lesson for child's age or default
  const badantarbiyaLesson = lessons.find(l => l.category === 'physical_fitness') || lessons[0];

  return (
    <div className={`min-h-screen bg-gradient-to-b ${bgGradient} p-4 sm:p-6 space-y-6 pb-20`}>
      {/* Top Banner: Virtual Hero Avatar Card */}
      <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border-2 border-amber-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          {/* Avatar Graphic with equipped items */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-amber-300 to-orange-400 p-1 shadow-md flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-amber-50 flex items-center justify-center text-5xl relative overflow-hidden">
              {child.gender === 'boy' ? '👦' : '👧'}
              {equippedHat && (
                <span className="absolute -top-1 right-2 text-3xl animate-bounce">
                  {equippedHat}
                </span>
              )}
              {equippedOutfit && (
                <span className="absolute bottom-0 text-xl opacity-90">
                  {equippedOutfit}
                </span>
              )}
            </div>
            {/* Status badge */}
            <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white text-xs font-black px-2 py-0.5 rounded-full border-2 border-white shadow-xs">
              Lvl {child.current_level}
            </div>
          </div>

          <div className="text-left space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-800">
                {child.name}
              </h2>
              <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                {child.gender === 'boy' ? 'O\'g\'il bola 👦' : 'Qiz bola 👧'}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-500">
              {t('coins', language)}: <span className="text-amber-600 font-extrabold text-sm">{child.coins} 🪙</span>
            </p>

            {/* Badges unlocked strip */}
            <div className="flex items-center gap-1 mt-2 pt-1 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400 mr-1">
                {t('badges', language)}:
              </span>
              {badges.filter(b => child.unlocked_badges.includes(b.id)).map(b => (
                <span key={b.id} title={b.title[language]} className="text-lg hover:scale-125 transition-transform cursor-pointer">
                  {b.icon}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Avatar Shop Button Callout */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenShop}
            className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-slate-900 font-black text-sm px-5 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-slate-900" />
            <span>{t('shop', language)}</span>
            <Sparkles className="w-4 h-4 text-slate-900 animate-spin" />
          </button>
        </div>
      </div>

      {/* CORE MANDATORY REQUIREMENT BANNER: Physical Warm-Up (Badantarbiya) */}
      <div className="max-w-5xl mx-auto">
        <div className={`p-6 rounded-3xl shadow-lg border-2 transition-all flex flex-col md:flex-row items-center justify-between gap-4 ${
          child.daily_badantarbiya_completed
            ? 'bg-emerald-500/10 border-emerald-300 text-emerald-950'
            : 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white border-amber-300 animate-pulse'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md ${
              child.daily_badantarbiya_completed ? 'bg-emerald-500 text-white' : 'bg-white text-amber-600'
            }`}>
              {child.daily_badantarbiya_completed ? <CheckCircle2 className="w-10 h-10" /> : <Dumbbell className="w-9 h-9" />}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-black/20">
                  {t('category_physical', language)}
                </span>
                {child.daily_badantarbiya_completed && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    ✅ Completed Today
                  </span>
                )}
              </div>
              <h3 className="text-xl font-black mt-1">
                {t('daily_warmup', language)}
              </h3>
              <p className="text-xs font-medium opacity-90 max-w-lg mt-0.5">
                {!child.daily_badantarbiya_completed
                  ? t('warmup_required_notice', language)
                  : "A'lo! Kunlik badantarbiya bajarildi. Barcha intellektual darslar ochilgan!"}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenBadantarbiya}
            className={`font-black text-sm px-6 py-3.5 rounded-2xl shadow-md transition-all flex items-center gap-2 cursor-pointer ${
              child.daily_badantarbiya_completed
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-white hover:bg-amber-50 text-slate-900 shadow-xl scale-105'
            }`}
          >
            <Play className="w-5 h-5 fill-current" />
            <span>
              {child.daily_badantarbiya_completed
                ? t('badantarbiya_completed_today', language)
                : t('start_badantarbiya', language)}
            </span>
          </button>
        </div>
      </div>

      {/* Age Group Filter Pills */}
      <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-3 pt-2">
        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
          <span>🎯 Darslar va Modullar</span>
          <span className="text-xs font-semibold text-slate-500 bg-white/70 px-2.5 py-1 rounded-xl">
            (0–5 Yosh)
          </span>
        </h3>

        <div className="flex items-center gap-1.5 bg-white/80 p-1 rounded-2xl border border-amber-200 text-xs font-bold">
          <button
            onClick={() => setSelectedAgeFilter('all')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              selectedAgeFilter === 'all' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('age_group_all', language)}
          </button>
          <button
            onClick={() => setSelectedAgeFilter('0-2')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              selectedAgeFilter === '0-2' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('age_0_2', language)}
          </button>
          <button
            onClick={() => setSelectedAgeFilter('2-3')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              selectedAgeFilter === '2-3' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('age_2_3', language)}
          </button>
          <button
            onClick={() => setSelectedAgeFilter('3-5')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              selectedAgeFilter === '3-5' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('age_3_5', language)}
          </button>
        </div>
      </div>

      {/* Interactive Module Grid (7 Educational Stations) */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredLessons.map((lesson) => {
          const isCompleted = child.completed_lesson_ids.includes(lesson.lesson_id);
          // Lock logic: If daily badantarbiya is NOT completed OR lesson is locked in schema
          const isLocked = !child.daily_badantarbiya_completed || lesson.is_locked;
          const trans = lesson.translations[language] || lesson.translations['uz'];

          // Category Badge color mapping
          const categoryColors: Record<string, { bg: string; text: string; icon: string }> = {
            mitti_zukko: { bg: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-800', icon: '🧮' },
            odobnoma: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', icon: '🕊️' },
            zehn_diqqat: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', icon: '🧩' },
            gender_masuliyat: { bg: 'bg-pink-50 border-pink-200', text: 'text-pink-800', icon: '🛡️' },
            vatanim: { bg: 'bg-sky-50 border-sky-200', text: 'text-sky-800', icon: '🇺🇿' },
            poliglot: { bg: 'bg-purple-50 border-purple-200', text: 'text-purple-800', icon: '🗣️' }
          };

          const style = categoryColors[lesson.category] || { bg: 'bg-slate-50 border-slate-200', text: 'text-slate-800', icon: '⭐' };

          return (
            <div
              key={lesson.lesson_id}
              className={`relative bg-white rounded-3xl p-5 shadow-md border-2 transition-all flex flex-col justify-between overflow-hidden group ${
                isLocked ? 'opacity-85 border-slate-200 bg-slate-50/80' : 'border-amber-200 hover:border-amber-400 hover:shadow-xl'
              }`}
            >
              {/* Category & Status Row */}
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-extrabold px-3 py-1 rounded-xl border flex items-center gap-1.5 ${style.bg} ${style.text}`}>
                  <span>{style.icon}</span>
                  <span>{t(`category_${lesson.category.split('_')[0]}`, language) || lesson.category}</span>
                </span>

                <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                  <span className="bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    +{lesson.reward_coins} 🪙
                  </span>
                  {isCompleted ? (
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-black">
                      ✅
                    </span>
                  ) : isLocked ? (
                    <Lock className="w-4 h-4 text-slate-400" />
                  ) : (
                    <Unlock className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mb-4 text-left">
                <h4 className="text-base font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                  {trans.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {trans.description}
                </p>
              </div>

              {/* Lock Warning Overlay / Action Button */}
              {isLocked ? (
                <div className="bg-slate-100/90 p-3 rounded-2xl border border-slate-200 text-center space-y-1.5">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-700">
                    <Lock className="w-4 h-4 text-amber-500" />
                    <span>Badantarbiya talab etiladi</span>
                  </div>
                  <button
                    onClick={onOpenBadantarbiya}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Badantarbiya mashqini bajarish 🤸‍♂️
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onOpenLesson(lesson)}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm py-3 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Darsni Boshlash</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
