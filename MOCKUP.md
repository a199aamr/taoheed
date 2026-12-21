# Mockup: منارة المعرفة (Manarat Al-Ma'rifah)

## Idea
A modern, responsive Arabic (RTL) Islamic knowledge web platform inspired by IslamWeb, uniting Quran Uthmani reading, categorized Fatwas with a local question-ticket workflow, editorial Articles, and interactive Morning/Evening Azkar under a calm parchment, deep emerald, and champagne gold identity.

## Question
Does a parchment-and-emerald Arabic RTL editorial platform make moving between Quran reading, Fatwa lookup, Articles, and Azkar feel calm and trustworthy?

## Verdict
**holds** — The Amiri Quranic reader, live Cairo prayer strip, dark mode contrast, and interactive Azkar/Fatwa flows all render cleanly with 0 broken elements across desktop and mobile.

## Run Command
```
start index.html
```
(Or `open index.html` on macOS/Linux; `vercel.json` is also included for static Vercel deployment.)

## Three Things to Check
1. Open **القرآن الكريم**, click **سورة الفاتحة**, test `أ+` / `أ-` font scaling and **حفظ السورة**, then toggle Dark Mode (`☾` / `☀`).
2. Open **مركز الفتوى**, filter by category or search, expand a labeled sample fatwa, and submit a question in **أرسل سؤالك** to verify local ticket confirmation.
3. Open **الأذكار**, click the counter buttons until a card turns gold (`تم ✓`) and updates the progress bar, and test the global search bar in the header.

## What Is Fake
- **Fatwa library**: 12 seeded sample entries clearly labeled `نموذج تجريبي — مرجع توضيحي`; no live scholarly database.
- **Ask a Question**: Saves locally to `localStorage` and generates a client-side ticket ID (`FTW-2026-XXXX`) without backend delivery.
- **Articles**: 6 hard-coded editorial articles in `index.html`.
- **Prayer location**: Defaults to Cairo via Aladhan API with hard-coded fallback timings (no geolocation picker yet).
- **Routing**: Single-file `index.html` client-side router with `vercel.json` rewrites rather than a full Next.js SSR build.

## Replace Before Building Properly
- **Fonts**: `Amiri` and `Cairo` are loaded from Google Fonts (`https://fonts.googleapis.com`). Self-host via `next/font/google` or local WOFF2 bundles in the production build.
- **Public APIs**: `https://api.alquran.cloud/v1/surah/{number}` and `https://api.aladhan.com/v1/timingsByCity` are called directly from the browser; proxy and cache them in production.
- **Art**: All geometric patterns and the brand emblem are original inline SVGs (no borrowed logos or third-party artwork).

## Build It Properly Prompt
```
100x Build منارة المعرفة, a production Next.js App Router + Tailwind CSS Arabic (RTL) Islamic knowledge platform inspired by IslamWeb for Vercel deployment. Preserve the deep emerald (#064e3b), champagne gold (#d4af37), soft parchment (#faf8f5), and dark mode palette with self-hosted Amiri and Cairo fonts, top global search, and a cached Aladhan prayer-times strip with city selector. Implement server-rendered /quran (114 Surahs with Uthmani text caching, tafsir toggle, font controls, and persistent bookmarks), /fatwa (searchable categorized Fatwa center with verified editorial workflow and backend ticket submission that never auto-generates rulings with AI), /articles (MDX/CMS editorial articles), and /azkar (interactive morning/evening counters with daily persistence), verified across mobile and desktop with full accessibility and zero broken links.
```
