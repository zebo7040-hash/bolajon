import React from 'react';
import { User, Child, Language, UserRole } from '../types';
import { t } from '../lib/i18n';
import { Sparkles, Coins, Flame, UserCheck, Shield, Tv, Settings, Languages } from 'lucide-react';

interface HeaderNavbarProps {
  user: User;
  activeChild: Child;
  activeRole: UserRole;
  language: Language;
  onSelectChild: (childId: string) => void;
  onSelectRole: (role: UserRole) => void;
  onSelectLanguage: (lang: Language) => void;
  onOpenShop: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  user,
  activeChild,
  activeRole,
  language,
  onSelectChild,
  onSelectRole,
  onSelectLanguage,
  onOpenShop
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-amber-100 shadow-sm px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* App Title & Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-400 to-pink-500 flex items-center justify-center text-white font-extrabold text-2xl shadow-md transform hover:rotate-6 transition-transform">
            👶
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-800 leading-none">
              {t('app_title', language)}
            </h1>
            <p className="text-xs font-bold text-amber-600 tracking-wide mt-0.5">
              {t('app_subtitle', language)}
            </p>
          </div>
        </div>

        {/* Role / View Selector Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => onSelectRole('parent')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeRole === 'parent'
                ? 'bg-amber-500 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{t('mode_child', language)}</span>
          </button>

          <button
            onClick={() => onSelectRole('parent_control' as unknown as UserRole)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              (activeRole as string) === 'parent_control'
                ? 'bg-purple-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{t('mode_parent', language)}</span>
          </button>

          <button
            onClick={() => onSelectRole('kindergarten_teacher')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeRole === 'kindergarten_teacher'
                ? 'bg-teal-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>{t('mode_teacher', language)}</span>
          </button>

          <button
            onClick={() => onSelectRole('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeRole === 'admin'
                ? 'bg-rose-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{t('mode_admin', language)}</span>
          </button>
        </div>

        {/* Right Section: Child Selector, Language Switcher & Coins */}
        <div className="flex items-center gap-3">
          {/* Active Child Selector */}
          {user.children.length > 0 && (
            <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
              <span className="text-xs text-amber-700 font-semibold hidden sm:inline">
                {t('select_child', language)}
              </span>
              <select
                value={activeChild.child_id}
                onChange={(e) => onSelectChild(e.target.value)}
                className="bg-transparent text-xs font-extrabold text-amber-900 focus:outline-none cursor-pointer"
              >
                {user.children.map((child) => (
                  <option key={child.child_id} value={child.child_id}>
                    {child.name} ({child.gender === 'boy' ? '👦' : '👧'})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Child Coins & Avatar Shop Trigger */}
          <button
            onClick={onOpenShop}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-black text-xs px-3 py-1.5 rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Coins className="w-4 h-4 text-amber-900 animate-bounce" />
            <span>{activeChild.coins}</span>
            <Sparkles className="w-3 h-3 text-amber-900" />
          </button>

          {/* Streak Indicator */}
          <div className="flex items-center gap-1 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-xl text-xs font-bold text-orange-600">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span>{activeChild.streak_days}d</span>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Languages className="w-3.5 h-3.5 text-slate-500 ml-1 hidden sm:inline" />
            {(['uz', 'en', 'ru'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onSelectLanguage(lang)}
                className={`px-2 py-0.5 text-xs font-black rounded-lg uppercase transition-all ${
                  language === lang
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
