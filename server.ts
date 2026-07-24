import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { INITIAL_USER, INITIAL_LESSONS, INITIAL_BADGES, AVATAR_SHOP_ITEMS } from './src/data/initialData';
import { User, Lesson } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side State (In-Memory Database)
let currentUserState: User = JSON.parse(JSON.stringify(INITIAL_USER));
let currentLessonsState: Lesson[] = JSON.parse(JSON.stringify(INITIAL_LESSONS));

// Gemini AI Client Setup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not set. Gemini features will return fallback answers.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'DUMMY_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// API ROUTE: Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API ROUTE: Fetch full application state
app.get('/api/data', (req, res) => {
  res.json({
    user: currentUserState,
    lessons: currentLessonsState,
    badges: INITIAL_BADGES,
    avatarItems: AVATAR_SHOP_ITEMS
  });
});

// API ROUTE: Complete Daily Badantarbiya (Physical Warm-up Requirement)
app.post('/api/badantarbiya/complete', (req, res) => {
  const { child_id, confirmed_by } = req.body;
  
  const child = currentUserState.children.find(c => c.child_id === child_id);
  if (!child) {
    return res.status(404).json({ error: 'Child not found' });
  }

  // Complete badantarbiya
  child.daily_badantarbiya_completed = true;
  child.last_badantarbiya_date = new Date().toISOString().split('T')[0];
  child.coins += 15; // Award 15 coins for physical exercise!

  // Award Physical Hero badge if not already unlocked
  if (!child.unlocked_badges.includes('bdg-physical-hero')) {
    child.unlocked_badges.push('bdg-physical-hero');
  }

  res.json({
    success: true,
    message: `Badantarbiya completed and confirmed by ${confirmed_by}!`,
    child
  });
});

// API ROUTE: Complete Lesson
app.post('/api/lessons/complete', (req, res) => {
  const { child_id, lesson_id } = req.body;

  const child = currentUserState.children.find(c => c.child_id === child_id);
  if (!child) {
    return res.status(404).json({ error: 'Child not found' });
  }

  const lesson = currentLessonsState.find(l => l.lesson_id === lesson_id);
  if (!lesson) {
    return res.status(404).json({ error: 'Lesson not found' });
  }

  if (!child.completed_lesson_ids.includes(lesson_id)) {
    child.completed_lesson_ids.push(lesson_id);
    child.coins += lesson.reward_coins || 20;

    if (lesson.reward_badge_id && !child.unlocked_badges.includes(lesson.reward_badge_id)) {
      child.unlocked_badges.push(lesson.reward_badge_id);
    }
  }

  res.json({
    success: true,
    child
  });
});

// API ROUTE: Avatar Shop Purchase & Equip
app.post('/api/avatar/buy', (req, res) => {
  const { child_id, item_id, action } = req.body; // action: 'buy' | 'equip'

  const child = currentUserState.children.find(c => c.child_id === child_id);
  if (!child) return res.status(404).json({ error: 'Child not found' });

  const item = AVATAR_SHOP_ITEMS.find(i => i.id === item_id);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  if (action === 'buy') {
    if (child.coins < item.price_coins) {
      return res.status(400).json({ error: 'Not enough coins' });
    }
    child.coins -= item.price_coins;
    if (!child.unlocked_avatar_items.includes(item_id)) {
      child.unlocked_avatar_items.push(item_id);
    }
  }

  // Equip item
  child.equipped_avatar[item.type] = item_id;

  res.json({
    success: true,
    child
  });
});

// API ROUTE: Update Screen Time Limit
app.post('/api/parent/time-limit', (req, res) => {
  const { minutes } = req.body;
  currentUserState.daily_screen_time_limit_minutes = minutes;
  res.json({ success: true, user: currentUserState });
});

// API ROUTE: Gemini AI Early Childhood Parent Counselor
app.post('/api/gemini/parent-advice', async (req, res) => {
  const { child_name, age, completed_exercises, lang } = req.body;

  const targetLang = lang === 'en' ? 'English' : lang === 'ru' ? 'Russian' : 'Uzbek';

  try {
    const ai = getGeminiClient();
    const prompt = `You are an expert Early Childhood Education & Child Psychology Counselor specializing in ages 0-5. 
Write a warm, actionable, and encouraging 3-bullet advice paragraph for a parent of a ${age}-year-old child named "${child_name}".
The child has completed ${completed_exercises} daily physical warm-ups (badantarbiya) and learning modules today.
Provide practical guidance on maintaining physical activity, emotional wellbeing, and screen-time balance.
IMPORTANT: Respond strictly in ${targetLang}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt
    });

    res.json({ advice: response.text });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('Gemini advice error:', errorMessage);
    const fallbackText = lang === 'en' 
      ? `1. Excellent physical routine! Keep active with 10 mins of daily outdoor play.\n2. Encourage positive habits with praise.\n3. Keep screen time under 30 minutes for healthy eyes.`
      : lang === 'ru'
      ? `1. Отличная зарядка! Продолжайте сбалансированные физические упражнения.\n2. Хвалите ребенка за стремления.\n3. Соблюдайте лимит экрана до 30 минут.`
      : `1. Kunlik badantarbiya mashqi a'lo bajardi! Bolajon bilan ochiq havoda harakatli o'yinlarni davom ettiring.\n2. Yaxshi odat va intilishlari uchun maqtov so'zlarini ayting.\n3. Ekranda o'tkazilgan vaqtni 30 daqiqadan oshirmaslikka e'tibor bering.`;
    
    res.json({ advice: fallbackText });
  }
});

// API ROUTE: Admin CMS Lesson Manager
app.post('/api/admin/lessons', (req, res) => {
  const { lesson } = req.body;
  if (!lesson || !lesson.lesson_id) {
    return res.status(400).json({ error: 'Invalid lesson payload' });
  }

  const existingIdx = currentLessonsState.findIndex(l => l.lesson_id === lesson.lesson_id);
  if (existingIdx >= 0) {
    currentLessonsState[existingIdx] = lesson;
  } else {
    currentLessonsState.push(lesson);
  }

  res.json({ success: true, lessons: currentLessonsState });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
