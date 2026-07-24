/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Child, Lesson, Badge, AvatarItem, Language, UserRole } from './types';
import { INITIAL_USER, INITIAL_LESSONS, INITIAL_BADGES, AVATAR_SHOP_ITEMS } from './data/initialData';
import { HeaderNavbar } from './components/HeaderNavbar';
import { ChildDashboard } from './components/ChildDashboard';
import { BadantarbiyaModal } from './components/BadantarbiyaModal';
import { InteractiveLessonView } from './components/InteractiveLessonView';
import { AvatarShop } from './components/AvatarShop';
import { ParentPanel } from './components/ParentPanel';
import { TeacherPanel } from './components/TeacherPanel';
import { AdminCMSPanel } from './components/AdminCMSPanel';
import { playSoundEffect } from './lib/audio';

export default function App() {
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [avatarItems, setAvatarItems] = useState<AvatarItem[]>(AVATAR_SHOP_ITEMS);

  const [activeChildId, setActiveChildId] = useState<string>(INITIAL_USER.children[0]?.child_id || 'chd-001');
  const [activeRole, setActiveRole] = useState<UserRole>('parent');
  const [language, setLanguage] = useState<Language>('uz');

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isBadantarbiyaOpen, setIsBadantarbiyaOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);

  // Fetch initial data from server
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user);
        if (data.lessons) setLessons(data.lessons);
        if (data.badges) setBadges(data.badges);
        if (data.avatarItems) setAvatarItems(data.avatarItems);
      })
      .catch(err => {
        console.warn('Failed to fetch from server API, using initial client state.', err);
      });
  }, []);

  const activeChild = user.children.find(c => c.child_id === activeChildId) || user.children[0];

  // Complete Badantarbiya (Physical Warm-up)
  const handleCompleteBadantarbiya = async (confirmedBy: string) => {
    setIsBadantarbiyaOpen(false);

    try {
      const res = await fetch('/api/badantarbiya/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: activeChild.child_id, confirmed_by: confirmedBy })
      });
      const data = await res.json();
      if (data.child) {
        setUser(prev => ({
          ...prev,
          children: prev.children.map(c => c.child_id === data.child.child_id ? data.child : c)
        }));
      }
    } catch (err) {
      // Local fallback state update
      setUser(prev => ({
        ...prev,
        children: prev.children.map(c => {
          if (c.child_id === activeChild.child_id) {
            return {
              ...c,
              daily_badantarbiya_completed: true,
              coins: c.coins + 15,
              unlocked_badges: c.unlocked_badges.includes('bdg-physical-hero') ? c.unlocked_badges : [...c.unlocked_badges, 'bdg-physical-hero']
            };
          }
          return c;
        })
      }));
    }
  };

  // Complete Lesson
  const handleCompleteLesson = async (lessonId: string) => {
    try {
      const res = await fetch('/api/lessons/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: activeChild.child_id, lesson_id: lessonId })
      });
      const data = await res.json();
      if (data.child) {
        setUser(prev => ({
          ...prev,
          children: prev.children.map(c => c.child_id === data.child.child_id ? data.child : c)
        }));
      }
    } catch (err) {
      // Local fallback
      setUser(prev => ({
        ...prev,
        children: prev.children.map(c => {
          if (c.child_id === activeChild.child_id) {
            const completed = c.completed_lesson_ids.includes(lessonId) ? c.completed_lesson_ids : [...c.completed_lesson_ids, lessonId];
            return {
              ...c,
              completed_lesson_ids: completed,
              coins: c.coins + 20
            };
          }
          return c;
        })
      }));
    }
  };

  // Avatar Shop Purchase or Equip
  const handleBuyOrEquipAvatar = async (itemId: string, action: 'buy' | 'equip') => {
    try {
      const res = await fetch('/api/avatar/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: activeChild.child_id, item_id: itemId, action })
      });
      const data = await res.json();
      if (data.child) {
        setUser(prev => ({
          ...prev,
          children: prev.children.map(c => c.child_id === data.child.child_id ? data.child : c)
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Parent Screen Time Limit Update
  const handleUpdateTimeLimit = async (minutes: number) => {
    try {
      const res = await fetch('/api/parent/time-limit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ minutes })
      });
      const data = await res.json();
      if (data.user) setUser(data.user);
    } catch (err) {
      setUser(prev => ({ ...prev, daily_screen_time_limit_minutes: minutes }));
    }
  };

  // Admin CMS Save Lesson
  const handleSaveLessonCMS = async (lesson: Lesson) => {
    try {
      const res = await fetch('/api/admin/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lesson })
      });
      const data = await res.json();
      if (data.lessons) setLessons(data.lessons);
    } catch (err) {
      setLessons(prev => {
        const idx = prev.findIndex(l => l.lesson_id === lesson.lesson_id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = lesson;
          return updated;
        }
        return [...prev, lesson];
      });
    }
  };

  // Teacher Bulk Group Badantarbiya
  const handleMarkGroupBadantarbiyaDone = () => {
    setUser(prev => ({
      ...prev,
      children: prev.children.map(c => ({
        ...c,
        daily_badantarbiya_completed: true,
        coins: c.coins + 15
      }))
    }));
    playSoundEffect('fanfare');
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans antialiased text-slate-800">
      {/* Navigation Header Bar */}
      <HeaderNavbar
        user={user}
        activeChild={activeChild}
        activeRole={activeRole}
        language={language}
        onSelectChild={setActiveChildId}
        onSelectRole={setActiveRole}
        onSelectLanguage={setLanguage}
        onOpenShop={() => setIsShopOpen(true)}
      />

      {/* Main Content Router View */}
      <main>
        {/* VIEW 1: Active Interactive Lesson View */}
        {activeLesson ? (
          <InteractiveLessonView
            lesson={activeLesson}
            language={language}
            child={activeChild}
            onBack={() => setActiveLesson(null)}
            onCompleteLesson={(lessonId) => {
              handleCompleteLesson(lessonId);
            }}
          />
        ) : (activeRole as string) === 'parent_control' ? (
          /* VIEW 2: Parent Control Panel */
          <ParentPanel
            user={user}
            activeChild={activeChild}
            language={language}
            onUpdateTimeLimit={handleUpdateTimeLimit}
            onManualConfirmBadantarbiya={(childId) => handleCompleteBadantarbiya('Parent Control Override')}
          />
        ) : activeRole === 'kindergarten_teacher' ? (
          /* VIEW 3: Kindergarten / MTM Teacher Panel */
          <TeacherPanel
            user={user}
            childrenList={user.children}
            language={language}
            onLaunchGroupBadantarbiya={() => setIsBadantarbiyaOpen(true)}
            onMarkGroupBadantarbiyaDone={handleMarkGroupBadantarbiyaDone}
          />
        ) : activeRole === 'admin' ? (
          /* VIEW 4: Super Admin CMS Panel */
          <AdminCMSPanel
            lessons={lessons}
            language={language}
            onSaveLesson={handleSaveLessonCMS}
          />
        ) : (
          /* VIEW 5: Child Dashboard Map & Educational Stations */
          <ChildDashboard
            child={activeChild}
            lessons={lessons}
            badges={badges}
            avatarItems={avatarItems}
            language={language}
            onOpenBadantarbiya={() => setIsBadantarbiyaOpen(true)}
            onOpenLesson={(lesson) => setActiveLesson(lesson)}
            onOpenShop={() => setIsShopOpen(true)}
          />
        )}
      </main>

      {/* Badantarbiya Warm-Up Modal */}
      {isBadantarbiyaOpen && (
        <BadantarbiyaModal
          child={activeChild}
          language={language}
          warmupLesson={lessons.find(l => l.category === 'physical_fitness')}
          onClose={() => setIsBadantarbiyaOpen(false)}
          onComplete={handleCompleteBadantarbiya}
        />
      )}

      {/* Avatar Customization Shop Modal */}
      {isShopOpen && (
        <AvatarShop
          child={activeChild}
          avatarItems={avatarItems}
          language={language}
          onClose={() => setIsShopOpen(false)}
          onBuyOrEquip={handleBuyOrEquipAvatar}
        />
      )}
    </div>
  );
}
