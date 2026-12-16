# Learnish — Product Definition

<!-- impeccable:product-schema 1 -->

## Platform

web

## Overview
Learnish is an interactive English lexical acquisition and exam preparation instrument built for Turkish learners across three structured tracks:
1. **MEB Maarif Modeli:** 817 müfredat kelimesi. Müfredat 1–12. sınıf için tanımlı, sınıf seçilebilir (varsayılan 5. sınıf: 8 tematik ünite ve 82 günlük mikro-çalışma paketi, 10 kelime/gün).
2. **YDS & YÖKDİL Akademik:** 8.170 yüksek verimli akademik kelime ve kalıp (2020–2026 ÖSYM sınavları: isimler, fiiller, edatlı fiiller, phrasal verbs, edat alan sözcükler, edatlar, bağlaçlar, eşdizimler ve fiil tamamlama kalıpları).
3. **The Oxford 5000:** 5.888 uluslararası CEFR seviyeli (A1–C1) temel kelime dağarcığı.
*Genel Toplam: 11.000 benzersiz kelime ve kalıp (tekilleştirilmiş birleşik havuz; bir kelime birden fazla rotada yer alabildiği için rota toplamı 11.000'den büyüktür).*

## Core Workflows & Views
- **`#daily` (Günlük Çalışma / Workout):** Structured daily lexical batches with Web Speech API native pronunciation (UK/US, variable speed), phonetic transcription, example context, and mastery state toggles (`Öğrendim`, `Tekrar`, `Favori`).
- **`#flashcard` (Kart Çalışması):** Tactile two-sided lexical inspection cards with keyboard-first navigation (`Space`, `ArrowLeft`, `ArrowRight`, `P`, `1`, `2`).
- **`#quiz` (Sınav & Test Simülatörü):** Multiple-choice, listening, definition-matching, and YDS Cloze tests with `localStorage` session persistence and mandatory pedagogical error review before advancing on incorrect answers.
- **`#directory` (Kelime Havuzu):** Instant search and multi-facet filtering across all 11,000 entries by dataset, POS, CEFR level, and mastery state.
- **`#stats` (Telemetri & Analiz):** Quantitative breakdown of lexical acquisition across themes, CEFR tiers, and academic parts of speech.

## Users
Three audiences with equal priority (confirmed 2026-12-06):
- **Maarif students:** Turkish 5th graders (10–11 yaş) following the MEB English curriculum.
- **YDS/YÖKDİL candidates:** Turkish adults preparing for ÖSYM academic language exams.
- **General learners:** anyone building core English vocabulary via the Oxford 5000 (A1–C1).
Turkish is the interface language for all three; the active module changes tone and content (Maarif copy avoids technical terms such as CEFR, %, or part-of-speech labels).

## Product Purpose
Give Turkish learners one place to learn, practise, and retain English vocabulary (and, from 2026-12, grammar for Maarif 5th and 6th grade) in the exact order and format their school curriculum or exam demands. Success: the learner returns daily, knows what to study next, and sees words move from new → learned → retained.

## Positioning
- **Built by a working teacher** who saw what classroom learners lack and designed for those gaps.
- **One-to-one with the MEB Maarif curriculum:** same themes, same order, 82 daily packs.
- **Fully offline:** single-file build and PWA, no account, no ads, no network calls; data stays on the device.
- **Turkish-speaking on-device Mentor** (Mentor 2.0): coach, teacher, and conversational helper that runs without any server.

## Operating Context
- Runs as `index.html`, an installable PWA (`service-worker.js`), or the single file `Learnish_Tek_Dosya_Web_App.html`; used on phones, tablets, and desktops.
- Progress lives in `localStorage`; users back it up/restore it via export/import and can reset it.
- Pronunciation uses the browser's Web Speech API.
- Sections: Home, Daily, Flashcards, Quiz, Review, Mistakes, Notebooks, Directory, Pronunciation, PDF, Stats, Grammar (Maarif 5. ve 6. sınıf), Mentor.

## Capabilities and Constraints
- Plain client-side JavaScript (ES2017), no dependencies, no bundler; `build.py` produces the single-file build and stamps cache versions.
- No network requests and no external services, ever.
- Grammar content exists for Maarif grades 5 and 6 (61 topics, 305 practice items); grades 9/10 and YDS grammar are planned, and YDS grammar waits for a source book from the author.
- Mentor never adds a word to `learned` on its own; vocabulary SRS, mistakes, grammar progress, and mentor logs are separate stores.

## Evidence on Hand
None yet (pre-launch, confirmed 2026-12-06): no user counts, testimonials, teacher or parent quotes, school pilots, or partner logos. Future work must not fabricate any of these.

## Product Principles
1. **Curriculum first:** content order and wording follow the official source (MEB, ÖSYM); invention only where the source is silent, and labelled.
2. **Offline and private by default:** every feature works without a network and keeps learner data on the device.
3. **Teacher's judgement over gamification:** progress signals must reflect real mastery, never inflate it.
4. **Speak to the learner in their language:** Turkish, age-appropriate per module, with no jargon for children.
5. **Know what to do next:** every screen should make the next study step obvious.

## Accessibility & Inclusion
- Children are a primary audience: touch targets at least 44px, plain Turkish copy, no reliance on color alone for right/wrong.
- WCAG AA contrast in light and dark themes, full keyboard use, `aria-live` feedback, and `prefers-reduced-motion` honoured.
