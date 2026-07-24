export type Language = 'uz' | 'en' | 'ru';

export type UserRole = 'parent' | 'kindergarten_teacher' | 'admin';

export type GenderTarget = 'boy' | 'girl' | 'all';

export type AgeGroup = '0-2' | '2-3' | '3-5';

export type ModuleCategory = 
  | 'physical_fitness' // 0. Badantarbiya
  | 'mitti_zukko'      // 1. Math, letters, shapes
  | 'odobnoma'         // 2. Ethics, respect, honesty
  | 'zehn_diqqat'      // 3. Memory, focus, mazes
  | 'gender_masuliyat' // 4. Role, responsibility, courage/neatness
  | 'vatanim'          // 5. My Homeland Uzbekistan, family, nature
  | 'poliglot';        // 6. Audio flashcards & words (UZ/EN/RU)

export interface Child {
  child_id: string;
  name: string;
  birth_date: string; // YYYY-MM-DD
  gender: 'boy' | 'girl';
  current_level: number;
  coins: number;
  streak_days: number;
  unlocked_badges: string[];
  unlocked_avatar_items: string[];
  equipped_avatar: {
    hat?: string;
    outfit?: string;
    accessory?: string;
    background?: string;
  };
  daily_badantarbiya_completed: boolean; // Pre-lesson requirement for today!
  last_badantarbiya_date?: string;
  completed_lesson_ids: string[];
  time_spent_today_minutes: number; // For parental time controls
}

export interface User {
  user_id: string;
  role: UserRole;
  language_preference: Language;
  children: Child[];
  kindergarten_group_name?: string;
  daily_screen_time_limit_minutes?: number; // 0 = unlimited
}

export interface TranslationContent {
  title: string;
  description: string;
  instructions?: string;
  audio_text?: string;
  audio_url?: string;
  video_url?: string;
}

export interface InteractiveStep {
  id: string;
  prompt: {
    uz: string;
    en: string;
    ru: string;
  };
  type: 'tracing' | 'choice' | 'sort' | 'memory' | 'exercise' | 'flashcard' | 'map_explore';
  options?: {
    id: string;
    label: { uz: string; en: string; ru: string };
    icon?: string;
    is_correct?: boolean;
    feedback_text?: { uz: string; en: string; ru: string };
  }[];
  trace_character?: string; // e.g. "A", "1", "●"
  memory_cards?: { id: string; content: string; pair_id: string; icon: string }[];
  sort_items?: { id: string; name: { uz: string; en: string; ru: string }; category: string; icon: string }[];
  flashcard?: { word_uz: string; word_en: string; word_ru: string; image_emoji: string };
  map_hotspots?: { id: string; region: string; title: { uz: string; en: string; ru: string }; detail: { uz: string; en: string; ru: string }; emoji: string }[];
  exercise_duration_sec?: number;
  exercise_animation?: 'jumping' | 'stretching' | 'bear_walk' | 'butterfly' | 'rhythm';
}

export interface Lesson {
  lesson_id: string;
  category: ModuleCategory;
  age_group: AgeGroup;
  gender_target: GenderTarget;
  order_index: number;
  translations: {
    uz: TranslationContent;
    en: TranslationContent;
    ru: TranslationContent;
  };
  prerequisite_lesson_id?: string;
  is_locked: boolean;
  reward_coins: number;
  reward_badge_id?: string;
  steps: InteractiveStep[];
}

export interface Badge {
  id: string;
  title: { uz: string; en: string; ru: string };
  description: { uz: string; en: string; ru: string };
  icon: string;
  category: ModuleCategory;
}

export interface AvatarItem {
  id: string;
  name: { uz: string; en: string; ru: string };
  type: 'hat' | 'outfit' | 'accessory' | 'background';
  price_coins: number;
  icon: string;
  preview_style: string;
}
