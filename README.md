# Middle School Learning

A subject learning and revision app for middle-school students. Pick a grade, a term
and a subject, work through the topics, then test yourself on them.

**Live:** https://middle-school-learning.vercel.app

## How it works

Navigation narrows in steps rather than dropping the student into a wall of content:

```
Grade  →  Term  →  Subject  →  Topic  →  Quiz
```

- `GradeSelect` and `TermSelect` scope the syllabus to where the student actually is
- `SubjectList` and `TopicList` present what is available at that level
- `TopicDetail` holds the teaching content for a single topic
- `Quiz` turns the topic into quick self-assessment

The split matters for revision: a student near an exam can jump straight to a topic
and its quiz without walking the whole tree again.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Motion · Lucide · ESLint

## Running locally

**Prerequisites:** Node.js

```bash
npm install
npm run dev
```

| Script | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run preview` | Serve the build |
| `npm run lint` | ESLint |

## Layout

```
src/
  components/   grade, term, subject, topic and quiz views
  types/        syllabus and quiz types
  utils/
  styles/
```

---

Built by [Mark Odhiambo Musumba](https://github.com/okiyomark01).
