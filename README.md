<div align="center">

# Lisan ul Quran Study Hub

<p dir="rtl" lang="ar"><strong>لِسَانُ الْقُرْآن</strong></p>

<p>A study companion for Ustad Amir Sohail's 60-lesson Quranic Arabic course (MILE Rawalpindi, 2025).</p>

<p>
  <a href="https://mateen-mk.github.io/lisan-ul-quran/"><img src="https://img.shields.io/badge/Live_App-Open_Study_Hub-0f5132?style=for-the-badge" alt="Live App" /></a>
  <a href="https://www.youtube.com/playlist?list=PLmcMQH9TZ96Dq_XSUiMY_xKlmeo1FM9JI"><img src="https://img.shields.io/badge/YouTube-60_Lessons-cc0000?style=for-the-badge&amp;logo=youtube&amp;logoColor=white" alt="YouTube Playlist" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Lessons-60-1f6f50?style=flat-square" alt="60 Lessons" />
  <img src="https://img.shields.io/badge/MCQs-759-b8860b?style=flat-square" alt="759 MCQs" />
  <img src="https://img.shields.io/badge/Runtime-45.1_hrs-2d3748?style=flat-square" alt="45.1 hrs" />
  <img src="https://img.shields.io/badge/No_Backend-Static_Site-4a5568?style=flat-square" alt="No Backend" />
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/dashboard-dark-m6.png" />
  <img src="docs/screenshots/dashboard-light-m6.png" alt="Lisan ul Quran Study Hub dashboard with Module 6 selected" width="900" />
</picture>

</div>

## Why this exists

Keeping track of 60 lectures, notes, and revision dates across playlists and notebooks gets messy. This hub puts lesson links, Roman Urdu notes, and practice quizzes in one calm page. It is a companion to the lectures, not a replacement for watching them.

## Features

| Study & Practice | Progress & Usability |
| :--- | :--- |
| 60 lessons across 6 modules with YouTube links | Completion tracking saved locally in your browser |
| Roman Urdu notes with RTL Arabic grammar tables | Spaced review queue (+1, +3, +7, +21 days) |
| Personal notes box inside every lesson modal | JSON backup download, restore, and reset options |
| 604 lesson MCQs (10–12 each) with shuffled options | Light and dark themes with mobile tab layout |
| 6 module capstone exams (155 MCQs, 70% pass) | Inline SVG icons and bundled Arabic/Urdu fonts |

## Screenshots

### Dashboard (1366×650)

<table>
  <tr>
    <th width="50%">Light Mode</th>
    <th width="50%">Dark Mode</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/dashboard-light-m6.png" alt="Dashboard in light mode showing Module 6" /></td>
    <td><img src="docs/screenshots/dashboard-dark-m6.png" alt="Dashboard in dark mode showing Module 6" /></td>
  </tr>
</table>

### Notes & Quiz

<table>
  <tr>
    <th width="34%">Study Notes</th>
    <th width="33%">Quiz Question</th>
    <th width="33%">Result &amp; Mistakes Review</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-notes.png" alt="Lesson 30 notes drawer in dark mode" /></td>
    <td><img src="docs/screenshots/quiz-question.png" alt="Lesson 24 quiz question answered" /></td>
    <td><img src="docs/screenshots/quiz-result.png" alt="Lesson 24 quiz result screen with mistake review" /></td>
  </tr>
</table>

### Mobile (390×844)

<table>
  <tr>
    <th width="50%">Light Mode</th>
    <th width="50%">Dark Mode</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-light.png" alt="Mobile view in light mode" width="260" /></td>
    <td align="center"><img src="docs/screenshots/mobile-dark.png" alt="Mobile view in dark mode" width="260" /></td>
  </tr>
</table>

## How to study

| Step | Action | What to do |
| :---: | :--- | :--- |
| 1 | **Watch** | Open the next YouTube lecture (~40–45 min) |
| 2 | **Notes** | Read the Roman Urdu notes and save personal reminders |
| 3 | **Quiz** | Take the lesson quiz, then mark the lesson Done |
| 4 | **Review** | Clear *Reviews Due* (+1, +3, +7, +21 days) and capstones |

## Course modules

| Module | Lessons | Focus | Lesson MCQs | Capstone |
| :--- | :---: | :--- | :---: | :---: |
| **1. Huroof aur Harakaat** | 1–2 (2) | Arabic alphabet, zabar/zer/pesh, and basic marks | 24 | 20 |
| **2. Ism ke Buniyadi Qawaid** | 3–13 (11) | Kalima types, gender, number, definiteness, and i'raab | 110 | 25 |
| **3. Jumla Ismiyah aur Murakkabaat-e-Naqisa** | 14–27 (14) | Nominal sentences, pronouns, and naqis phrases | 140 | 30 |
| **4. Zor, Nafi, Nida aur Istifham** | 28–33 (6) | Emphasis (inna), negation, vocative, and questions | 60 | 25 |
| **5. Feil Mazi aur Jumla Feiliyah** | 34–42 (9) | Past tense conjugation, subject, object, and emphasis | 90 | 25 |
| **6. Feil Muzarey, Amar/Nahy aur Majhool** | 43–60 (18) | Present/future verbs, abwaab, moods, amar/nahy, passive, kaana | 180 | 30 |
| **Total** | **1–60 (60)** | **60 lessons · 45.1 hrs total** | **604** | **155** |

*Every lesson has 10–12 MCQs (Lesson 1 and 2 have 12; Lessons 3–60 have 10). All 6 capstones require 70% to pass.*

## Using it on your phone & other devices

- **Live link:** Open [mateen-mk.github.io/lisan-ul-quran](https://mateen-mk.github.io/lisan-ul-quran/) in your phone browser.
- **Add to Home screen:**
  - **Android (Chrome):** Menu (⋮) → *Add to Home screen* / *Install app*.
  - **iPhone (Safari):** Share button → *Add to Home Screen*.
- **Progress storage:** All progress, scores, and personal notes are saved **per browser** in `localStorage`. They do **not** sync automatically across devices.
- **Move progress manually:** Click the download icon in the top bar → **Download Backup** (saves a `.json` file), then open the same icon on the other device → **Restore Backup**.
- **Internet notes:** Notes, quizzes, progress, inline SVG icons, and Arabic/Urdu fonts (`hafs`, `lateef`) work from local files. UI fonts (`Inter`, `Amiri`) load from Google Fonts with system fallbacks when offline. Lecture videos always require internet (YouTube).

## Run locally

Double-click `Launch Lisan ul Quran.bat` on Windows, or open `app/index.html` directly in any modern browser.

## Project structure

```text
lisan-ul-quran/
├── app/
│   ├── index.html
│   ├── assets/
│   │   ├── css/styles.css
│   │   ├── fonts/          # Bundled Arabic (hafs) & Urdu (lateef) TTF fonts
│   │   └── js/
│   │       ├── app.js
│   │       └── quiz-engine.js
│   └── data/
│       ├── course.js       # Modules, 60 lesson topics, durations & YouTube URLs
│       └── module-1..6.js  # Notes, lesson quizzes & capstone exams
├── docs/screenshots/       # README images
├── .github/                # GitHub Pages workflow
├── Launch Lisan ul Quran.bat
└── README.md
```

## Full syllabus (60 lessons)

<details>
<summary><strong>Show all 60 lessons (45.1 hrs)</strong></summary>

<br />

| # | Topic | Duration | Video |
| :---: | :--- | :---: | :---: |
| 1 | Arabic Alphabets ka Ta'aruf | 42:59 | [Watch](https://www.youtube.com/watch?v=aHRTa5FCVJk) |
| 2 | Harakaat aur Alamaat | 43:19 | [Watch](https://www.youtube.com/watch?v=_PANuZ8sXSc) |
| 3 | Kalima ki Aqsam (Ism, Feil, Harf) | 44:27 | [Watch](https://www.youtube.com/watch?v=Dljb-QVn78c) |
| 4 | Muzakkar aur Mo'nas (Part 1) | 44:48 | [Watch](https://www.youtube.com/watch?v=6Px-EZf-wXA) |
| 5 | Muzakkar aur Mo'nas (Part 2) | 45:40 | [Watch](https://www.youtube.com/watch?v=Ea572PkFw1c) |
| 6 | Wahid, Tasniya aur Jama | 44:22 | [Watch](https://www.youtube.com/watch?v=BsNcbamKaNY) |
| 7 | Jama ki Aqsam | 43:39 | [Watch](https://www.youtube.com/watch?v=jvHIT478ADY) |
| 8 | Jama Salim Muzakkar aur Mo'nas | 47:35 | [Watch](https://www.youtube.com/watch?v=GVHHx22GRqw) |
| 9 | Ism ki Wus'at (Nakra aur Ma'arfa) | 45:39 | [Watch](https://www.youtube.com/watch?v=aGbHtIHa-zg) |
| 10 | Mu'arraf bil-Laam (ال) aur Huroof-e-Qamari/Shamsi | 40:58 | [Watch](https://www.youtube.com/watch?v=ulhuNeUOZwc) |
| 11 | A'raab (Rafa, Nasab, Jarr) | 42:25 | [Watch](https://www.youtube.com/watch?v=x1WUfzrT-ck) |
| 12 | Jama Mukassar aur Gair-Munsarif ka A'raab | 43:55 | [Watch](https://www.youtube.com/watch?v=uvh3dlwfDXk) |
| 13 | Musanna aur Jama Salim ka A'raab | 43:48 | [Watch](https://www.youtube.com/watch?v=6PaGmiqixFQ) |
| 14 | Jumla Ismiyah ka Ta'aruf | 43:27 | [Watch](https://www.youtube.com/watch?v=ccdamOdC0LY) |
| 15 | Mubtada: Ism Alam aur Mu'arraf bil-Laam | 43:57 | [Watch](https://www.youtube.com/watch?v=c0gLSCdMMMc) |
| 16 | Mubtada: Ism Ishaara | 44:10 | [Watch](https://www.youtube.com/watch?v=l7QU_pSPGZg) |
| 17 | Zamair bataur Mubtada (Munfasil Zamair) | 45:03 | [Watch](https://www.youtube.com/watch?v=qW1oy5UkkxY) |
| 18 | Murakkab Tauseefi (Part 1) | 45:06 | [Watch](https://www.youtube.com/watch?v=3Qb_QAZ2XKE) |
| 19 | Murakkab Tauseefi (Part 2) | 38:32 | [Watch](https://www.youtube.com/watch?v=MT1hTvuA9XE) |
| 20 | Murakkab Ishaari | 46:40 | [Watch](https://www.youtube.com/watch?v=O_cqCv8d1m8) |
| 21 | Murakkab Izaafi (Part 1) | 45:21 | [Watch](https://www.youtube.com/watch?v=PO05Mf-8E1o) |
| 22 | Paichida Murakkab Izaafi | 44:53 | [Watch](https://www.youtube.com/watch?v=K9rC--C0BF0) |
| 23 | Murakkab Izaafi mein Zamair | 45:23 | [Watch](https://www.youtube.com/watch?v=Z2oV8Hy-YXg) |
| 24 | Wahid Muzakkar Ghayab aur Khusoosi Mashq | 47:28 | [Watch](https://www.youtube.com/watch?v=o12_1xnFfms) |
| 25 | Murakkab Jaari (Part 1) | 48:11 | [Watch](https://www.youtube.com/watch?v=29ciEY8kjVw) |
| 26 | Murakkab Jaari (Part 2) | 45:56 | [Watch](https://www.youtube.com/watch?v=VAvNZuhUUTM) |
| 27 | Huroof-e-Jaara aur Zamair | 45:15 | [Watch](https://www.youtube.com/watch?v=lVZo52jq6P4) |
| 28 | Murakkab Taam (Jumla Ismiyah Mashq) | 45:55 | [Watch](https://www.youtube.com/watch?v=Q6MUUOQe0Mk) |
| 29 | Jumla Ismiyah mein Zor (Inna & Laam) | 46:43 | [Watch](https://www.youtube.com/watch?v=whLQYna4CCg) |
| 30 | Surah Al-Asr (Inna aur Zamair ki Mashq) | 44:46 | [Watch](https://www.youtube.com/watch?v=RTjKNM511VI) |
| 31 | Jumla Ismiyah ko Manfi Banana | 54:22 | [Watch](https://www.youtube.com/watch?v=_x-THA59T-0) |
| 32 | Huroof-e-Nida aur La Nafi Jins | 43:29 | [Watch](https://www.youtube.com/watch?v=omt12txVsGc) |
| 33 | Huroof aur Asma-e-Istifham | 51:03 | [Watch](https://www.youtube.com/watch?v=VZAXnPV9T_o) |
| 34 | Feil Mazi aur Jumla Feiliyah (Part 1) | 44:41 | [Watch](https://www.youtube.com/watch?v=ttTmULaHlFI) |
| 35 | Feil Mazi aur Jumla Feiliyah (Part 2) | 47:36 | [Watch](https://www.youtube.com/watch?v=iiG0hY_XGQo) |
| 36 | Feil Mazi ki Gardaan | 46:19 | [Watch](https://www.youtube.com/watch?v=4CLyFj-f4r8) |
| 37 | Jumla Feiliyah mein Maf'ool ka Istimaal | 43:06 | [Watch](https://www.youtube.com/watch?v=SKkTFs3IPgc) |
| 38 | Jumla Feiliyah mein Zamair bataur Maf'ool | 47:57 | [Watch](https://www.youtube.com/watch?v=GKTYzepFw20) |
| 39 | Fa'il, Maf'ool aur Muta'alliq Mashq | 49:04 | [Watch](https://www.youtube.com/watch?v=EY29wRDvR4g) |
| 40 | Jumla Feiliyah mein Murakkabaat-e-Naqisa | 44:03 | [Watch](https://www.youtube.com/watch?v=BCZwnc5p610) |
| 41 | Feil Mazi mein Takeed (Qad / Laqad) | 49:52 | [Watch](https://www.youtube.com/watch?v=Py65vLVQgtI) |
| 42 | Jumla Feiliyah ko Manfi aur Sawaliya Banana | 42:55 | [Watch](https://www.youtube.com/watch?v=Eg8S4n4K5ko) |
| 43 | Feil Muzarey ka Ta'aruf | 46:05 | [Watch](https://www.youtube.com/watch?v=M26m5s_FamQ) |
| 44 | Feil Muzarey mein Fa'il Mo'nas | 44:24 | [Watch](https://www.youtube.com/watch?v=vs5wrM3lq5E) |
| 45 | Feil Muzarey ki Gardaan | 46:19 | [Watch](https://www.youtube.com/watch?v=3z9PAkDfX6Y) |
| 46 | Surah Al-Kafiroon ki Nahwi/Sarfi Mashq | 41:02 | [Watch](https://www.youtube.com/watch?v=TE3F2X5HWWw) |
| 47 | Muzarey mein Takeed aur Abwaab Sulasi Mujarrad | 47:06 | [Watch](https://www.youtube.com/watch?v=0C3K0olDSag) |
| 48 | Feil Muzarey mein Takeed (Noon-e-Saqeela/Khafeefa) | 41:59 | [Watch](https://www.youtube.com/watch?v=C9q-TWg6MuY) |
| 49 | Feil Muzarey Mansoob | 53:10 | [Watch](https://www.youtube.com/watch?v=tpDy0YjADUU) |
| 50 | Muzarey Mansoob: An, Kay aur Laam Kay | 34:19 | [Watch](https://www.youtube.com/watch?v=uyt_UX3niIQ) |
| 51 | Feil Muzarey Majzoom aur Laam-e-Amr (Part 1) | 47:46 | [Watch](https://www.youtube.com/watch?v=fuTjgk95FU8) |
| 52 | Feil Muzarey Majzoom aur Laam-e-Amr (Part 2) | 44:41 | [Watch](https://www.youtube.com/watch?v=d06Jitoe34w) |
| 53 | Feil Amar (Hukmiya Feil) | 44:58 | [Watch](https://www.youtube.com/watch?v=eHY0sDCc9K8) |
| 54 | Feil Nahy (Mana karne wala Feil) | 45:21 | [Watch](https://www.youtube.com/watch?v=OgIgoPRaxrc) |
| 55 | Feil Majhool (Mazi) | 44:06 | [Watch](https://www.youtube.com/watch?v=mwoCsvyJJb4) |
| 56 | Feil Muzarey Majhool | 42:54 | [Watch](https://www.youtube.com/watch?v=1i-XuniqqGc) |
| 57 | Jumla Ismiyah ko Jumla Feiliyah mein Tabdeel Karna | 46:00 | [Watch](https://www.youtube.com/watch?v=D95jigo2eiA) |
| 58 | Marfu'aat: Kaana / Yakunu ka Istimaal | 43:20 | [Watch](https://www.youtube.com/watch?v=lyx31PISgKQ) |
| 59 | Mansuba'at (Part 1) | 47:33 | [Watch](https://www.youtube.com/watch?v=thNDxVIWbBU) |
| 60 | Mansuba'at (Part 2) | 42:35 | [Watch](https://www.youtube.com/watch?v=nlvAYq0nRAY) |

</details>

## Credits & disclaimer

- **Course owner:** All lectures and course content belong to **Ustad Amir Sohail** / **MILE Rawalpindi** ([YouTube Channel](https://www.youtube.com/@lisanulquran) · [Playlist](https://www.youtube.com/playlist?list=PLmcMQH9TZ96Dq_XSUiMY_xKlmeo1FM9JI)). This repository is an unofficial companion and is not affiliated with them.
- **Study aids:** Notes and quizzes are AI-assisted study aids written from the lectures. If anything differs from the lecture, follow Ustad's lecture.
- **Use:** Free to use for personal study. Raw lecture transcripts are not included or linked in this repository.

<div align="center">
  <br />
  <p dir="rtl" lang="ar">رَبِّ يَسِّرْ وَلَا تُعَسِّرْ وَتَمِّمْ بِالْخَيْرِ</p>
</div>
