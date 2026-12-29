# Mandarin · Chinese practice

Study a lesson, work through exercises and return to difficult items for review. AI-assisted practice is an optional path for trying new prompts.

## Follow a learning session

[Lesson view](components/LessonView.tsx) → [Exercise engine](components/ExerciseEngine.tsx) → [AI practice](components/AIPracticeView.tsx)

The [Gemini integration](services/geminiService.ts) handles model requests. Review generated answers before using them as teaching material.

## Local development

Use Node.js and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the production bundle locally.

The original AI Studio setup uses `GEMINI_API_KEY` in an untracked `.env.local`. Treat values bundled into a browser app as public. Use a server-side gateway for deployed AI requests and keep credentials out of Git.
