import React from 'react';
import { User, Child, Language } from '../types';
import { t } from '../lib/i18n';
import { Tv, Dumbbell, Users, CheckCircle2, Award } from 'lucide-react';

interface TeacherPanelProps {
  user: User;
  childrenList: Child[];
  language: Language;
  onLaunchGroupBadantarbiya: () => void;
  onMarkGroupBadantarbiyaDone: () => void;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  user,
  childrenList,
  language,
  onLaunchGroupBadantarbiya,
  onMarkGroupBadantarbiyaDone
}) => {
  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 space-y-6 pb-20">
      {/* Title Header */}
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-3xl shadow-sm border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center text-2xl">
            <Tv className="w-7 h-7" />
          </div>
          <div className="text-left">
            <h2 className="text-xl font-black text-slate-800">
              {t('mode_teacher', language)} — MTM / Bog'cha Paneli
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              Smart TV va Planshet uchun Moslashtirilgan Guruh Rejimi
            </p>
          </div>
        </div>

        <button
          onClick={onLaunchGroupBadantarbiya}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-md transition-all cursor-pointer flex items-center gap-2"
        >
          <Dumbbell className="w-4 h-4" />
          <span>Guruhli Badantarbiya Yoqish 🤸‍♂️</span>
        </button>
      </div>

      {/* Group Badantarbiya Bulk Control */}
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-teal-600 to-emerald-700 p-6 rounded-3xl text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-left space-y-1">
          <span className="bg-teal-900/40 text-teal-100 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
            Guruh Chigal-Yozdi Mashqi
          </span>
          <h3 className="text-lg font-black">
            Barcha Bolalar Bilan Birgalikda Kunlik Badantarbiya
          </h3>
          <p className="text-xs text-teal-100">
            Smart TV ekranida badantarbiya musiqasini va animatsiyasini qo'ying!
          </p>
        </div>

        <button
          onClick={onMarkGroupBadantarbiyaDone}
          className="bg-white hover:bg-teal-50 text-teal-900 font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md transition-colors cursor-pointer flex items-center gap-2 shrink-0"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{t('mark_all_warmup', language)}</span>
        </button>
      </div>

      {/* Classroom Roster Table */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-600" />
            <h3 className="text-base font-black text-slate-800">
              {t('group_attendance', language)} (Guruh bolalari ro'yxati)
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-400">
            Jami: {childrenList.length} bola
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {childrenList.map((child) => (
            <div key={child.child_id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                  {child.gender === 'boy' ? '👦' : '👧'}
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-black text-slate-800">{child.name}</h4>
                  <span className="text-xs text-slate-400 font-medium">
                    Tangalar: {child.coins} 🪙 | Darslar: {child.completed_lesson_ids.length}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-xs font-black px-3 py-1 rounded-xl ${
                  child.daily_badantarbiya_completed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {child.daily_badantarbiya_completed ? 'Badantarbiya: Bajarildi ✅' : 'Badantarbiya: Bajarilmadi ❌'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
