import React, { useState } from 'react';
import { Lesson, Language, ModuleCategory, AgeGroup, GenderTarget } from '../types';
import { t } from '../lib/i18n';
import { Settings, Plus, Save, Trash2, Globe, Lock, Unlock } from 'lucide-react';

interface AdminCMSPanelProps {
  lessons: Lesson[];
  language: Language;
  onSaveLesson: (lesson: Lesson) => void;
}

export const AdminCMSPanel: React.FC<AdminCMSPanelProps> = ({
  lessons,
  language,
  onSaveLesson
}) => {
  const [editingLesson, setEditingLesson] = useState<Partial<Lesson> | null>(null);
  const [activeTabLang, setActiveTabLang] = useState<'uz' | 'en' | 'ru'>('uz');

  const handleStartCreate = () => {
    const newId = `les-custom-${Date.now()}`;
    setEditingLesson({
      lesson_id: newId,
      category: 'mitti_zukko',
      age_group: '3-5',
      gender_target: 'all',
      order_index: lessons.length + 1,
      reward_coins: 20,
      is_locked: false,
      translations: {
        uz: { title: "Yangi Dars (Uzbek)", description: "Dars tavsifi" },
        en: { title: "New Lesson (English)", description: "Lesson description" },
        ru: { title: "Новый Урок (Russian)", description: "Описание урока" }
      },
      steps: [
        {
          id: 'step-1',
          type: 'choice',
          prompt: { uz: "Savol?", en: "Question?", ru: "Вопрос?" }
        }
      ]
    });
  };

  const handleSaveForm = () => {
    if (editingLesson && editingLesson.lesson_id) {
      onSaveLesson(editingLesson as Lesson);
      setEditingLesson(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 space-y-6 pb-20">
      {/* CMS Header */}
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-3xl shadow-sm border border-rose-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-2xl">
            <Settings className="w-7 h-7" />
          </div>
          <div className="text-left">
            <h2 className="text-xl font-black text-slate-800">
              {t('cms_title', language)}
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              Darslarni tahrirlash va 3 tilda [UZ], [EN], [RU] kontent kiritish paneli
            </p>
          </div>
        </div>

        <button
          onClick={handleStartCreate}
          className="bg-rose-600 hover:bg-rose-700 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>{t('add_lesson', language)}</span>
        </button>
      </div>

      {/* Editor Modal / Inline Form */}
      {editingLesson && (
        <div className="max-w-5xl mx-auto bg-white p-6 rounded-3xl shadow-lg border-2 border-rose-300 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-black text-slate-800">
              Darsni Tahrirlash: {editingLesson.lesson_id}
            </h3>
            <button
              onClick={() => setEditingLesson(null)}
              className="text-xs font-extrabold text-slate-400 hover:text-slate-600"
            >
              Bekor qilish
            </button>
          </div>

          {/* Form Settings Row */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-bold">
            <div>
              <label className="block text-slate-500 mb-1">Kategoriya:</label>
              <select
                value={editingLesson.category}
                onChange={(e) => setEditingLesson({ ...editingLesson, category: e.target.value as ModuleCategory })}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-extrabold"
              >
                <option value="physical_fitness">0. Badantarbiya</option>
                <option value="mitti_zukko">1. Mitti Zukko</option>
                <option value="odobnoma">2. Odobnoma</option>
                <option value="zehn_diqqat">3. Zehn va Diqqat</option>
                <option value="gender_masuliyat">4. Gender va Mas'uliyat</option>
                <option value="vatanim">5. Mening Vatanim</option>
                <option value="poliglot">6. Poliglot</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 mb-1">Yosh Guruhi:</label>
              <select
                value={editingLesson.age_group}
                onChange={(e) => setEditingLesson({ ...editingLesson, age_group: e.target.value as AgeGroup })}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-extrabold"
              >
                <option value="0-2">0–2 Yosh</option>
                <option value="2-3">2–3 Yosh</option>
                <option value="3-5">3–5 Yosh</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 mb-1">Gender Nishi:</label>
              <select
                value={editingLesson.gender_target}
                onChange={(e) => setEditingLesson({ ...editingLesson, gender_target: e.target.value as GenderTarget })}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-extrabold"
              >
                <option value="all">Barchasi (O'g'il & Qiz)</option>
                <option value="boy">Faqat O'g'il bolalar</option>
                <option value="girl">Faqat Qiz bolalar</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 mb-1">Tanga Mukofoti:</label>
              <input
                type="number"
                value={editingLesson.reward_coins || 20}
                onChange={(e) => setEditingLesson({ ...editingLesson, reward_coins: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 p-2 rounded-xl font-extrabold"
              />
            </div>
          </div>

          {/* Multilingual Tabs */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-2 border-b border-slate-200 pb-2">
              <button
                onClick={() => setActiveTabLang('uz')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeTabLang === 'uz' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t('uz_tab', language)}
              </button>
              <button
                onClick={() => setActiveTabLang('en')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeTabLang === 'en' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t('en_tab', language)}
              </button>
              <button
                onClick={() => setActiveTabLang('ru')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeTabLang === 'ru' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t('ru_tab', language)}
              </button>
            </div>

            {/* Translation Input Fields */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Dars Sarlavhasi [{activeTabLang.toUpperCase()}]:</label>
                <input
                  type="text"
                  value={editingLesson.translations?.[activeTabLang]?.title || ''}
                  onChange={(e) => {
                    const trans = editingLesson.translations || { uz: { title: '', description: '' }, en: { title: '', description: '' }, ru: { title: '', description: '' } };
                    trans[activeTabLang] = { ...trans[activeTabLang], title: e.target.value };
                    setEditingLesson({ ...editingLesson, translations: trans });
                  }}
                  className="w-full bg-white border border-slate-200 p-2.5 rounded-xl font-extrabold text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Dars Tavsifi [{activeTabLang.toUpperCase()}]:</label>
                <textarea
                  value={editingLesson.translations?.[activeTabLang]?.description || ''}
                  onChange={(e) => {
                    const trans = editingLesson.translations || { uz: { title: '', description: '' }, en: { title: '', description: '' }, ru: { title: '', description: '' } };
                    trans[activeTabLang] = { ...trans[activeTabLang], description: e.target.value };
                    setEditingLesson({ ...editingLesson, translations: trans });
                  }}
                  className="w-full bg-white border border-slate-200 p-2.5 rounded-xl font-medium text-xs h-20"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveForm}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-sm py-3 rounded-2xl shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Darsni Saqlash</span>
          </button>
        </div>
      )}

      {/* Lesson List Table */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
        {lessons.map((lesson) => {
          const trans = lesson.translations[language] || lesson.translations['uz'];
          return (
            <div key={lesson.lesson_id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="text-left space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 uppercase">
                    {lesson.category}
                  </span>
                  <span className="text-xs font-extrabold text-slate-500">
                    {lesson.age_group} yosh
                  </span>
                </div>
                <h4 className="text-sm font-black text-slate-800">{trans.title}</h4>
              </div>

              <button
                onClick={() => setEditingLesson(lesson)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Tahrirlash
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
