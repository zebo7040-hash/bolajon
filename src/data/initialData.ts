import { Lesson, Badge, AvatarItem, User } from '../types';

export const INITIAL_USER: User = {
  user_id: 'usr-parent-001',
  role: 'parent',
  language_preference: 'uz',
  daily_screen_time_limit_minutes: 30,
  children: [
    {
      child_id: 'chd-001',
      name: 'Jasur',
      birth_date: '2022-05-15',
      gender: 'boy',
      current_level: 1,
      coins: 45,
      streak_days: 3,
      unlocked_badges: ['bdg-physical-hero', 'bdg-first-step'],
      unlocked_avatar_items: ['bg-sunny', 'hat-cap'],
      equipped_avatar: {
        hat: 'hat-cap',
        outfit: 'outfit-vest',
        background: 'bg-sunny'
      },
      daily_badantarbiya_completed: false, // Locked state at start of day!
      completed_lesson_ids: ['les-badantarbiya-01'],
      time_spent_today_minutes: 12
    },
    {
      child_id: 'chd-002',
      name: 'Madina',
      birth_date: '2023-09-10',
      gender: 'girl',
      current_level: 1,
      coins: 30,
      streak_days: 2,
      unlocked_badges: ['bdg-first-step'],
      unlocked_avatar_items: ['bg-sunny'],
      equipped_avatar: {
        hat: 'hat-flower',
        background: 'bg-sunny'
      },
      daily_badantarbiya_completed: false,
      completed_lesson_ids: [],
      time_spent_today_minutes: 5
    }
  ]
};

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'bdg-physical-hero',
    title: { uz: "Badantarbiya Qahramoni", en: 'Warm-up Hero', ru: 'Герой Зарядки' },
    description: { uz: "Kunlik badantarbiya mashqini muvaffaqiyatli bajardi!", en: 'Completed daily physical warm-up exercise!', ru: 'Успешно выполнил ежедневную зарядку!' },
    icon: '🤸‍♂️',
    category: 'physical_fitness'
  },
  {
    id: 'bdg-first-step',
    title: { uz: 'Ilk Zukko', en: 'Little Genius', ru: 'Маленький Гений' },
    description: { uz: "Birinchi darsni muvaffaqiyatli yakunladi!", en: 'Completed the first lesson!', ru: 'Завершил свой первый урок!' },
    icon: '🌟',
    category: 'mitti_zukko'
  },
  {
    id: 'bdg-odob-ustosi',
    title: { uz: 'Odobli Bola', en: 'Polite Child', ru: 'Вежливый Ребенок' },
    description: { uz: "Kattalarga hurmat va halollik darsini bajardi", en: 'Learned respect and honesty', ru: 'Усвоил урок уважения и честности' },
    icon: '🕊️',
    category: 'odobnoma'
  },
  {
    id: 'bdg-focus-master',
    title: { uz: 'Zehnli Diqqat', en: 'Focus Master', ru: 'Мастер Внимания' },
    description: { uz: "Xotira va diqqat topshirig'ini a'lo bajardi", en: 'Mastered the memory puzzle', ru: 'Превосходно выполнил задание на память' },
    icon: '🧩',
    category: 'zehn_diqqat'
  },
  {
    id: 'bdg-vatanparvar',
    title: { uz: 'Vatan Qalqoni', en: 'Patriot Badge', ru: 'Патриот' },
    description: { uz: "O'zbekiston xaritasi va qadriyatlarini o'rgandi", en: 'Learned Uzbekistan values and geography', ru: 'Изучил географию и ценности Узбекистана' },
    icon: '🇺🇿',
    category: 'vatanim'
  },
  {
    id: 'bdg-poliglot-star',
    title: { uz: '3 Til Bilagoni', en: 'Tri-Lingual Star', ru: 'Звезда Полиглот' },
    description: { uz: "O'zbek, ingli va rus tillarida so'zlarni yodladi", en: 'Learned words in 3 languages', ru: 'Выучил слова на 3 языках' },
    icon: '🗣️',
    category: 'poliglot'
  }
];

export const AVATAR_SHOP_ITEMS: AvatarItem[] = [
  {
    id: 'hat-cap',
    name: { uz: 'Zukko Kepka', en: 'Smart Cap', ru: 'Умная Кепка' },
    type: 'hat',
    price_coins: 15,
    icon: '🧢',
    preview_style: 'bg-blue-100 text-blue-600'
  },
  {
    id: 'hat-crown',
    name: { uz: 'Oltin Toj', en: 'Golden Crown', ru: 'Золотая Корона' },
    type: 'hat',
    price_coins: 40,
    icon: '👑',
    preview_style: 'bg-amber-100 text-amber-600'
  },
  {
    id: 'hat-flower',
    name: { uz: 'Gul Bandoq', en: 'Flower Ribbon', ru: 'Цветочный Венок' },
    type: 'hat',
    price_coins: 20,
    icon: '🌸',
    preview_style: 'bg-pink-100 text-pink-600'
  },
  {
    id: 'hat-doppi',
    name: { uz: "Milliy Do'ppi", en: 'National Tubeteika', ru: 'Национальная Тюбетейка' },
    type: 'hat',
    price_coins: 25,
    icon: '🕌',
    preview_style: 'bg-emerald-100 text-emerald-700'
  },
  {
    id: 'outfit-vest',
    name: { uz: 'Qahramon Libosi', en: 'Hero Suit', ru: 'Костюм Героя' },
    type: 'outfit',
    price_coins: 30,
    icon: '🥋',
    preview_style: 'bg-indigo-100 text-indigo-600'
  },
  {
    id: 'outfit-chapan',
    name: { uz: 'Zardozi Zarchapon', en: 'Traditional Gold Coat', ru: 'Золотой Халат' },
    type: 'outfit',
    price_coins: 50,
    icon: '🧥',
    preview_style: 'bg-yellow-100 text-yellow-700'
  },
  {
    id: 'bg-sunny',
    name: { uz: 'Quyoshli Bog\'', en: 'Sunny Garden', ru: 'Солнечный Сад' },
    type: 'background',
    price_coins: 10,
    icon: '🌻',
    preview_style: 'from-amber-100 to-emerald-100'
  },
  {
    id: 'bg-rainbow',
    name: { uz: 'Kamalak Osmom', en: 'Rainbow Sky', ru: 'Радужное Небо' },
    type: 'background',
    price_coins: 35,
    icon: '🌈',
    preview_style: 'from-sky-100 via-purple-100 to-pink-100'
  }
];

export const INITIAL_LESSONS: Lesson[] = [
  // 0. BADANTARBIYA (0-2 YOSH)
  {
    lesson_id: 'les-badantarbiya-01',
    category: 'physical_fitness',
    age_group: '0-2',
    gender_target: 'all',
    order_index: 0,
    translations: {
      uz: {
        title: "0–2 Yosh: Yengil Chigal-Yozdi va Massaj",
        description: "Ota-ona yordamida qo'l va oyoqlarni harakatlantirish mashqlari.",
        instructions: "Bolajonning qo'llarini sekin yuqoriga ko'taring va 'Shabada esdi' deb qitiqlang!",
        audio_text: "Qani, qo'llarni yuqoriga ko'taramiz! Chars-chars qarsak chalamiz!"
      },
      en: {
        title: "0–2 Years: Gentle Massage & Warm-Up",
        description: "Parent-assisted arm and leg stretch exercises.",
        instructions: "Gently lift your baby's arms up and wave them like a breeze!",
        audio_text: "Let's raise our hands up up up! Clap clap clap!"
      },
      ru: {
        title: "0–2 Года: Легкая Разминка и Массаж",
        description: "Упражнения для рук и ног с помощью родителей.",
        instructions: "Плавно поднимите ручки малыша вверх и помашите ими!",
        audio_text: "Давай поднимем ручки вверх! Хлоп-хлоп в ладоши!"
      }
    },
    is_locked: false,
    reward_coins: 10,
    reward_badge_id: 'bdg-physical-hero',
    steps: [
      {
        id: 'step-1',
        type: 'exercise',
        exercise_duration_sec: 15,
        exercise_animation: 'stretching',
        prompt: {
          uz: "1-Mashq: Qo'llarni tebratamiz (15 soniya)",
          en: "Exercise 1: Wave arms gently (15 sec)",
          ru: "Упражнение 1: Машем ручками (15 сек)"
        }
      },
      {
        id: 'step-2',
        type: 'exercise',
        exercise_duration_sec: 15,
        exercise_animation: 'jumping',
        prompt: {
          uz: "2-Mashq: Mitingi qitiqlab, oyoqchalarni velosipeddek aylantiramiz",
          en: "Exercise 2: Bicycle legs movement with tickles",
          ru: "Упражнение 2: Движение ногами «Велосипед»"
        }
      }
    ]
  },

  // 0. BADANTARBIYA (2-3 YOSH)
  {
    lesson_id: 'les-badantarbiya-02',
    category: 'physical_fitness',
    age_group: '2-3',
    gender_target: 'all',
    order_index: 0,
    translations: {
      uz: {
        title: "2–3 Yosh: Quyoncha va Ayiqcha Yurishi",
        description: "Hayvonlar harakatini taqlid qilish orqali epchillikni oshirish.",
        instructions: "Quyoncha bo'lib sakraymiz va ayiqcha bo'lib polga bosamiz!",
        audio_text: "Hop-hop quyoncha! Sakraymiz! Endi polvonday ayiqcha bo'lib qadam tashlaymiz!"
      },
      en: {
        title: "2–3 Years: Bunny Hops & Bear Walk",
        description: "Fun animal imitation movements for agility.",
        instructions: "Hop like a little bunny and stomp like a big cozy bear!",
        audio_text: "Hop hop hop like a bunny! Now stomp stomp like a big bear!"
      },
      ru: {
        title: "2–3 Года: Прыжки Зайчика и Походка Медведя",
        description: "Имитация движений животных для развития ловкости.",
        instructions: "Прыгаем как зайка и топаем как мишка!",
        audio_text: "Прыг-скок зайка! А теперь топаем как мишка!"
      }
    },
    is_locked: false,
    reward_coins: 10,
    reward_badge_id: 'bdg-physical-hero',
    steps: [
      {
        id: 'step-1',
        type: 'exercise',
        exercise_duration_sec: 20,
        exercise_animation: 'jumping',
        prompt: {
          uz: "Quyoncha bo'lib 5 marta sakraymiz!",
          en: "Hop 5 times like a bunny!",
          ru: "Прыгаем 5 раз как зайка!"
        }
      },
      {
        id: 'step-2',
        type: 'exercise',
        exercise_duration_sec: 20,
        exercise_animation: 'bear_walk',
        prompt: {
          uz: "Ayiqcha bo'lib quvnoq qadam tashlaymiz!",
          en: "Stomp around like a friendly bear!",
          ru: "Топаем как добрый мишка!"
        }
      }
    ]
  },

  // 0. BADANTARBIYA (3-5 YOSH)
  {
    lesson_id: 'les-badantarbiya-03',
    category: 'physical_fitness',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 0,
    translations: {
      uz: {
        title: "3–5 Yosh: Ritmik va Muvozanat Mashqlari",
        description: "Musiqiy ritm va muvozanatni saqlash badantarbiya dasturi.",
        instructions: "Chiroyli qo'shiqlarga mos ravishda turnaday bir oyoqda turamiz va burilamiz!",
        audio_text: "Diqqat, bir oyoqda turnaday muvozanat saqlaymiz! Bir, ikki, uch!"
      },
      en: {
        title: "3–5 Years: Rhythmic Balance & Stretch Routine",
        description: "Music-based rhythm and balance development.",
        instructions: "Stand on one leg like a graceful flamingo and spin gently!",
        audio_text: "Balance on one foot like a heron! One, two, three!"
      },
      ru: {
        title: "3–5 Лет: Ритмика и Зарядка на Баланс",
        description: "Зарядка с музыкой для развития ритма и равновесия.",
        instructions: "Держим равновесие на одной ноге и вращаемся под музыку!",
        audio_text: "Держим баланс на одной ножке! Раз, два, три!"
      }
    },
    is_locked: false,
    reward_coins: 15,
    reward_badge_id: 'bdg-physical-hero',
    steps: [
      {
        id: 'step-1',
        type: 'exercise',
        exercise_duration_sec: 25,
        exercise_animation: 'rhythm',
        prompt: {
          uz: "Qo'llarni yoyib, kapalakdek chiroyli tebranamiz",
          en: "Spread arms wide and sway like a butterfly",
          ru: "Расправь руки и пари как бабочка"
        }
      },
      {
        id: 'step-2',
        type: 'exercise',
        exercise_duration_sec: 25,
        exercise_animation: 'stretching',
        prompt: {
          uz: "Turnaday 5 soniya bir oyoqda muvozanat saqlang!",
          en: "Balance on one foot for 5 seconds!",
          ru: "Держи баланс на одной ноге 5 секунд!"
        }
      }
    ]
  },

  // 1. MITTI ZUKKO (1-DARS)
  {
    lesson_id: 'les-zukko-01',
    category: 'mitti_zukko',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 1,
    translations: {
      uz: {
        title: "Mitti Zukko: Harf va Shakllarni Saralash",
        description: "Barmoq bilan chizish va shakllarni sanash mashg'uloti.",
        instructions: "Barmoq bilan 'A' harfini chizing va olma bilan uchburchakni guruhlang!",
        audio_text: "Barakalla! Keling, 'A' harfini va 3 ta qizil olmani birgalikda sanaymiz!"
      },
      en: {
        title: "Little Genius: Letter 'A' & Shape Sorting",
        description: "Finger tracing and shape counting interactive lesson.",
        instructions: "Trace the letter 'A' with your finger and count the apples!",
        audio_text: "Great job! Let's trace letter A and count 3 red apples!"
      },
      ru: {
        title: "Маленький Гений: Буква «А» и Сортировка Фигур",
        description: "Рисование пальчиком и счет предметов.",
        instructions: "Проведи пальчиком по букве «А» и посчитай яблоки!",
        audio_text: "Отлично! Давай нарисуем букву А и посчитаем 3 яблока!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 20,
    reward_badge_id: 'bdg-first-step',
    steps: [
      {
        id: 'step-trace-A',
        type: 'tracing',
        trace_character: 'A',
        prompt: {
          uz: "Ekrandagi 'A' harfini barmog'ingiz bilan chizing!",
          en: "Trace the letter 'A' on the screen!",
          ru: "Проведи пальчиком по букве «А»!"
        }
      },
      {
        id: 'step-count-apples',
        type: 'choice',
        prompt: {
          uz: "Savol: Suratda nechta qizil olma bor? 🍎🍎🍎",
          en: "Question: How many red apples are here? 🍎🍎🍎",
          ru: "Вопрос: Сколько красных яблок на картинке? 🍎🍎🍎"
        },
        options: [
          {
            id: 'opt-2',
            label: { uz: '2 ta', en: '2', ru: '2' },
            is_correct: false,
            feedback_text: { uz: "Sanoqni qaytadan tekshirib ko'ring! 1, 2, 3...", en: "Try again! 1, 2, 3...", ru: "Попробуй еще раз! 1, 2, 3..." }
          },
          {
            id: 'opt-3',
            label: { uz: "3 ta (To'g'ri!)", en: '3 (Correct!)', ru: '3 (Верно!)' },
            is_correct: true,
            feedback_text: { uz: "A'lo! 3 ta mazali qizil olma bor!", en: "Awesome! There are 3 delicious red apples!", ru: "Отлично! На картинке 3 яблока!" }
          },
          {
            id: 'opt-5',
            label: { uz: '5 ta', en: '5', ru: '5' },
            is_correct: false,
            feedback_text: { uz: "Birmuncha ko'p aytib yubordingiz 😊", en: "A bit too many 😊", ru: "Многовато 😊" }
          }
        ]
      }
    ]
  },

  // 2. ODOBNOMA (2-DARS)
  {
    lesson_id: 'les-odob-01',
    category: 'odobnoma',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 2,
    translations: {
      uz: {
        title: "Odobnoma: Kattalarga Hurmat va Halollik",
        description: "Salomlashish, kattalarga joy berish va rostgo'ylik odobi.",
        instructions: "Beshikdagi va ko'chadagi voqealardan to'g mezonni tanlang.",
        audio_text: "Bobojon xonaga kirganida nima qilish kerak? Assalomu alaykum deyish kerak!"
      },
      en: {
        title: "Ethics: Respecting Elders & Honesty",
        description: "Greeting elders, sharing, and telling the truth.",
        instructions: "Choose the polite choice when grandfather enters the room.",
        audio_text: "What should we do when grandfather enters? Greet him with a smile!"
      },
      ru: {
        title: "Уроки Этики: Уважение к Старшим и Честность",
        description: "Приветствия, уважение к бабушке и дедушке и честность.",
        instructions: "Выбери вежливый вариант, когда в комнату входит дедушка.",
        audio_text: "Что нужно сделать, когда входит дедушка? Поздороваться и уступить место!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 20,
    reward_badge_id: 'bdg-odob-ustosi',
    steps: [
      {
        id: 'step-story-1',
        type: 'choice',
        prompt: {
          uz: "Hikoya: Uyga buvijoningiz va bobojoningiz kirib kelishdi. Siz nima qilasiz?",
          en: "Story: Grandfather and grandmother entered the room. What do you do?",
          ru: "История: В комнату вошли бабушка и дедушка. Что ты сделаешь?"
        },
        options: [
          {
            id: 'opt-greet',
            label: { uz: "Tabassum bilan ko'rishib, 'Assalomu alaykum' deyman!", en: "Say hello respectfully and offer a seat!", ru: "Поздороваюсь «Ассалому алайкум» и уступлю место!" },
            is_correct: true,
            feedback_text: { uz: "Aql va odobingizga balli! Siz odobli bolajonsiz!", en: "Wonderful polite behavior!", ru: "Молодец! Очень вежливый поступок!" }
          },
          {
            id: 'opt-ignore',
            label: { uz: "Televizor ko'rib o'tiroraveraman", en: "Keep ignoring them and watch TV", ru: "Продолжу смотреть телевизор" },
            is_correct: false,
            feedback_text: { uz: "Yo'q, kattalarga har doim birinchi salom berish va joy bo'shatish kerak!", en: "No, always greet elders warmly!", ru: "Нет, всегда нужно приветствовать старших!" }
          }
        ]
      }
    ]
  },

  // 3. ZEHN VA DIQQAT (3-DARS)
  {
    lesson_id: 'les-zehn-01',
    category: 'zehn_diqqat',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 3,
    translations: {
      uz: {
        title: "Zehn va Diqqat: Montessori Xotira O'yini",
        description: "Juft rasmlarni topish va diqqatni jamlash mashg'uloti.",
        instructions: "Kartalarni ochib, bir xil jonajon rasmlarni moslang!",
        audio_text: "Barakalla! Diqqat bilan xotirangizni sinab ko'ring va juft kartalarni toping!"
      },
      en: {
        title: "Focus & Memory: Montessori Matching Game",
        description: "Matching pairs and improving child focus span.",
        instructions: "Flip the cards to find matching pairs of sweet icons!",
        audio_text: "Concentrate and test your memory to pair up the matching cards!"
      },
      ru: {
        title: "Внимание и Память: Карточки Монтессори",
        description: "Поиск парных картинок и тренировка фокуса.",
        instructions: "Открывай карточки и находи одинаковые картинки!",
        audio_text: "Будь внимателен и найди все парные карточки!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 25,
    reward_badge_id: 'bdg-focus-master',
    steps: [
      {
        id: 'step-memory-cards',
        type: 'memory',
        prompt: {
          uz: "4 ta kartochka ichidan bir xil juftliklarni toping!",
          en: "Find the matching pairs among the 4 cards!",
          ru: "Найди совпадающие пары среди 4 карточек!"
        },
        memory_cards: [
          { id: 'm1', content: 'Olma', pair_id: 'pair-apple', icon: '🍎' },
          { id: 'm2', content: 'Ayiqcha', pair_id: 'pair-bear', icon: '🧸' },
          { id: 'm3', content: 'Olma', pair_id: 'pair-apple', icon: '🍎' },
          { id: 'm4', content: 'Ayiqcha', pair_id: 'pair-bear', icon: '🧸' }
        ]
      }
    ]
  },

  // 4. GENDER VA MAS'ULIYAT (4-DARS)
  {
    lesson_id: 'les-gender-01',
    category: 'gender_masuliyat',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 4,
    translations: {
      uz: {
        title: "Gender va Mas'uliyat: O'yinchoqlarni Yig'ish",
        description: "O'g'il bolalarga mardlik va mas'uliyat, qiz bolalarga sarishtalik va ozodalik.",
        instructions: "Xonani tartibga keltirish uchun o'yinchoqlarni savatga joylang!",
        audio_text: "O'yinimiz tugadi! Keling, o'yinchoqlarimizni va kitoblarimizni qutisiga joylaymiz!"
      },
      en: {
        title: "Responsibility: Tidying Up Toys",
        description: "Building tidiness, responsibility, and caring for items.",
        instructions: "Put all toys into the toy box to keep the room clean and neat!",
        audio_text: "Playtime is finished! Let's put all toys back in their places!"
      },
      ru: {
        title: "Ответственность: Уборка Игрушек",
        description: "Воспитание аккуратности, самостоятельности и порядка.",
        instructions: "Сложи все игрушки в корзину, чтобы в комнате был порядок!",
        audio_text: "Игра окончена! Давай аккуратно за собой уберем игрушки!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 20,
    steps: [
      {
        id: 'step-sort-toys',
        type: 'sort',
        prompt: {
          uz: "O'yinchoqlarni Savatga guruhlang!",
          en: "Sort toys into the Toy Box!",
          ru: "Сложи игрушки в Корзину!"
        },
        sort_items: [
          { id: 'item-car', name: { uz: 'Mashina', en: 'Car', ru: 'Машинка' }, category: 'toybox', icon: '🚗' },
          { id: 'item-doll', name: { uz: "Qo'g'irchoq", en: 'Doll', ru: 'Кукла' }, category: 'toybox', icon: '🪆' },
          { id: 'item-book', name: { uz: 'Kitobcha', en: 'Book', ru: 'Книжка' }, category: 'toybox', icon: '📚' }
        ]
      }
    ]
  },

  // 5. MENING VATANIM (5-DARS)
  {
    lesson_id: 'les-vatan-01',
    category: 'vatanim',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 5,
    translations: {
      uz: {
        title: "Mening Vatanim: O'zbekiston Sayohati",
        description: "O'zbekiston shaharlari, bayrog'i va oila qadriyatlari.",
        instructions: "Xaritadagi Toshkent, Samarqand va Buxoro shaharlarini bosing!",
        audio_text: "Bizning go'zal Vatanimiz — O'zbekiston! Toshkent — poytaxtimiz, Samarqand — tarixiy shahar!"
      },
      en: {
        title: "My Homeland: Uzbekistan Journey",
        description: "Exploring cities, flag, and cultural traditions.",
        instructions: "Click on Tashkent, Samarkand, and Bukhara on the map!",
        audio_text: "Our beautiful homeland is Uzbekistan! Tashkent is our capital!"
      },
      ru: {
        title: "Моя Родина: Путешествие по Узбекистану",
        description: "Знакомство с городами, флагом и традициями.",
        instructions: "Нажми на Ташкент, Самарканд и Бухару на карте!",
        audio_text: "Наша прекрасная Родина — Узбекистан! Ташкент — наша столица!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 20,
    reward_badge_id: 'bdg-vatanparvar',
    steps: [
      {
        id: 'step-map-explore',
        type: 'map_explore',
        prompt: {
          uz: "Xaritadagi joylarni bosing va Vatanimiz tarixi bilan tanishing! 🇺🇿",
          en: "Explore hotspots on the interactive map of Uzbekistan! 🇺🇿",
          ru: "Нажимай на точки на интерактивной карте Узбекистана! 🇺🇿"
        },
        map_hotspots: [
          {
            id: 'spot-tashkent',
            region: 'Toshkent',
            emoji: '🏛️',
            title: { uz: 'Toshkent — Go\'zal Poytaxt', en: 'Tashkent — Capital City', ru: 'Ташкент — Столица' },
            detail: { uz: 'Baland teleminoramiz va poytaxt bog\'larimiz bor!', en: 'Home to the famous TV tower and vibrant parks!', ru: 'Дом знаменитой телебашни и парков!' }
          },
          {
            id: 'spot-samarkand',
            region: 'Samarqand',
            emoji: '🕌',
            title: { uz: 'Samarqand — Registon Maydoni', en: 'Samarkand — Registan Square', ru: 'Самарканд — Площадь Регистан' },
            detail: { uz: 'Moviy gumbazlar va Registon maydoni dunyoga mashhur!', en: 'World famous turquoise domes and historic madrassas!', ru: 'Бирюзовые купола и величественные площади!' }
          },
          {
            id: 'spot-bukhara',
            region: 'Buxoro',
            emoji: '✨',
            title: { uz: 'Buxoro — Somoniylar Qasri', en: 'Bukhara — Ancient Citadel', ru: 'Бухара — Древняя Цитадель' },
            detail: { uz: 'Ko\'hna Buxoroyi sharifda Buyuk Ipak Yo\'li o\'tgan!', en: 'Heart of the ancient Silk Road trading route!', ru: 'Сердце Великого Шелкового Пути!' }
          }
        ]
      }
    ]
  },

  // 6. POLIGLOT (6-DARS)
  {
    lesson_id: 'les-poliglot-01',
    category: 'poliglot',
    age_group: '3-5',
    gender_target: 'all',
    order_index: 6,
    translations: {
      uz: {
        title: "Poliglot: 3 Tilda Ilk So'zlar (O'zbek / English / Русский)",
        description: "Meva va hayvonlar nomlarini 3 tilda talaffuz qilish.",
        instructions: "Kartani bosing va so'zlarni audio orqali qaytaring!",
        audio_text: "Olma! Apple! Яблоко! Uch tilda so'zlarni birga o'rganamiz!"
      },
      en: {
        title: "Polyglot: First Words in 3 Languages",
        description: "Learning fruits and animals in Uzbek, English, and Russian.",
        instructions: "Tap cards to listen and repeat words in 3 languages!",
        audio_text: "Olma! Apple! Yabloko! Let's learn words together in 3 languages!"
      },
      ru: {
        title: "Полиглот: Первые Слова на 3 Языках",
        description: "Изучение фруктов и животных на узбекском, английском и русском.",
        instructions: "Нажимай на карточки и повторяй произношение!",
        audio_text: "Олма! Apple! Яблоко! Учим слова сразу на трех языках!"
      }
    },
    prerequisite_lesson_id: 'les-badantarbiya-03',
    is_locked: false,
    reward_coins: 20,
    reward_badge_id: 'bdg-poliglot-star',
    steps: [
      {
        id: 'step-flash-1',
        type: 'flashcard',
        prompt: {
          uz: "Audio tugmani bosib, 3 tilda aytilishini eshiting!",
          en: "Tap audio buttons to hear pronunciation in 3 languages!",
          ru: "Нажимай на кнопки, чтобы услышать произношение на 3 языках!"
        },
        flashcard: {
          word_uz: "Olma 🍎",
          word_en: "Apple 🍎",
          word_ru: "Яблоко 🍎",
          image_emoji: "🍎"
        }
      },
      {
        id: 'step-flash-2',
        type: 'flashcard',
        prompt: {
          uz: "Quvonchli Ayiqcha!",
          en: "Friendly Bear!",
          ru: "Дружелюбный Мишка!"
        },
        flashcard: {
          word_uz: "Ayiq 🧸",
          word_en: "Bear 🧸",
          word_ru: "Медведь 🧸",
          image_emoji: "🧸"
        }
      }
    ]
  }
];
