# Bhav Bhakti — Project Context

*Condensed 2026-11-28 (eleventh pass, ~146k → ~61k characters). **"archive §N" in this file = `CLAUDE_ARCHIVE_2026-11-28_full-history.md` §N** — the complete text before this pass, word for word (copies in `D:\bhav_bhakti\`, `D:\bhav_bhakti_Claude_docs\` and both repos; never edited). Older passes (up to 2026-11-15): `CLAUDE_ARCHIVE_2026-07-29_full-history.md`. Every section number is kept; finished work is reduced to what it is, where the code lives and the rule it left. Facts in §147–§159 were checked against git when written; branches, migrations and models rechecked 2026-11-28.*

*Where things stand (2026-11-28):*
- **Backend `main` = `95c5eb9`** (deploy `c09fbdd8`, 2026-11-28 03:37 IST): the morning block (§159) on top of `d2201bb` (Rashifal ad gate backend, §156), `5b57ebb` (cron alert rule, §154), `7a1b707` (catalogue story rows, §152). `develop` is ahead with CLAUDE.md commits and dev-run scripts only (`add-still-thumbnails.js`, `update-video-paths.js`).
- **Frontend `production` = `master` = `356e58f`**: still images show their portrait thumbnail (§158). OTA group **`a983472d-70bf-4697-ba64-69ee950ebac7`**, runtime 1.2.0, 100%. **Rollback target:** group **`30bd4a74-b27b-4799-abe9-bdd56a2243dc`** (the Rashifal gate OTA, code `9686100`, tag `v12-rashifal`).
- **Play:** v12 live (version and OTA runtime 1.2.0, versionCode 12, tag `v12` = `adeeee0`); v9–v11 phones stay on runtime **1.1.0**, last code `1a1c274` (tag `runtime-1.1.0-final`, §152). `.dev` app = versionCode 7.
- **Live on production:** the morning block + `show_from` + 0.5 `good_morning` weight (§159); Rashifal ad gate (`RASHIFAL_AD_GATE_ENABLED` ON, §157); wallpaper/ringtone ad gate (`AD_UNLOCK_ENABLED` ON, §130); Stories with ad-lock and Home cards (`STORY_LOCK_ENABLED`, `STORIES_HOME_ENABLED` ON, §147); guest login ON (§139); soft update prompt to 12 ON, `minSupportedBuild` 11 (§126, §152); Home pin (`deferredLinkPinEnabled` ON, §134); AdMob → BigQuery sync (§143).
- **Content:** ~240 active feeds; Stories Hanuman (csv 201–209), Geeta (300–335), Karna (400–413); thoughts csv 501–507; good-morning wallpapers csv 601–607 (dated 28 Nov–4 Dec); all 88 old PNG wallpapers have 720×1280 WebP thumbnails.
- **Daily jobs (IST):** Rashifal cron hourly 00:15–05:15 (§154); `db_backup` 03:00 (§99); `admob_sync` 08:00 (§143); Rashifal push `rashifal_daily_w1` 08:00 (§157).

*Still open:*
- **Guest erasure (§162):** delete the two production backup files in `bhav-bhakti-be/archive/` (`production-guest-erasure-backup-user1002-…`, `…-user782-…`) on 26 Dec 2026; the dev one (`development-guest-erasure-backup-user75-…`) is also due 26 Dec.
- **Morning block (§159):** refresh the deep-link catalogue on 29 Nov and again after Fri 4 Dec (only csv 601 is listed until the others' dates pass); Hindi spelling check of the 7 titles; Gemini watermark / licence check of the images; optional seed-time OTA (4 am / noon scroll gap); no good-morning images yet for Sai Baba, Shani, Santoshi Mata, Krishna, Kali, Saraswati, Rama; each image leads only 4 weeks (Hanuman 601 last on 19 Dec). Remove `FEED_CLOCK_OVERRIDE_IST` from Railway dev after any `.dev` test.
- **Rashifal (§153–§157):** register Firebase custom definitions (`campaign`, `target`, `app_state`, `push_campaign`, `access`; user property `notif_permission`); read week 1 of the 8 AM push from BigQuery; delete the 48 TEST readings on dev (SQL in §153).
- **Stories (§147):** Geeta tags (none on production); hard update to 12 (`ANDROID_MIN_BUILD` 12) only once v12 is at 100% on Play; story page links in ads only after that; the Ad-Lock plan's §18 cleanup of the Stories Home switch; `storyLinkLandingEnabled` flag unused (removal candidate, §152); archive dev test rows 9001/9002.
- **§87 — `isPremium` is permanently `false`** (`GET /subscription/status` never wired in the app) — HIGH PRIORITY for the next Premium session; keep `PREMIUM_GATING_ENABLED` off until real checkout exists (§123). The premium screens must include the C4 polling steps and the MANDATORY Gap B refresh (§161).
- **Download cost (§149/§150):** delete the replaced video/audio originals still live in Storage (due 2–4 weeks after 17 Nov); other audio over 3 MB (csv 25, 21, 32, 33, 22, 29, 37, 28, 26) if downloads justify it; day-stable signed URLs; the CDN question.
- **Media:** native crash-symbol upload not done (§125).
- **Security audit:** complete except App Check (skipped) and the Expo SDK 54→57 upgrade (parked, §114); deferred findings §100. `Bhav_Bhakti_Security_Audit_Plan.md` is authoritative.
- **Content:** never re-import the stale import sheet (§110); the Feed TEMPLATE CSV's example row points at deleted files; `Content Upload Sheet - Deities.csv` is out of step — never run `create-deities-from-csv.js` on a live database (§118).
- **Product decisions pending:** audio "views" vs "plays" (§113); content-management tooling (§3); link-up vs delete for 3 orphan screens (§10).
- **Docker (§128):** `.dockerignore` excludes `package-lock.json`; the API `Dockerfile`'s `HEALTHCHECK` calls `/health`, which 404s — noted only.
- **Privacy policy text** (draft in the Phase 3 plan doc, §139). v8 keeps cut-off Hindi update labels (no v8 OTA).
- Smaller: seek bar has no drag (§13); lock-screen artwork test (§38); overnight ExoPlayer stall (§69); "Welcome Back" hardcoded, no reset-to-Home after a long background (§84); per-user language never sent (§9); search alias laxmi → Maa Lakshmi, cancelled shares counted, English-only Status caption (§118); a downloaded wallpaper won't open (Handoff item 10); no production admin account (§97).

*Standing rules (the ones someone breaks by accident):*
- **OTA:** Claude never runs an OTA, dev or production — the founder runs every one (§111). Commands, rollout % and rollback: §158. No device or emulator testing unless explicitly asked (§113).
- **Branches (§85):** frontend `dev` → `production` (only tested `git cherry-pick -x`) → `master` (fast-forward once live). Backend `develop` → `main` by `cherry-pick -x` only, **never a wholesale merge**. CLAUDE.md commits: frontend `dev` only, backend `develop` only (`main`'s copy stopped at §121). Re-confirm with the founder before every commit and push.
- **Two OTA runtimes (§152):** `production` (1.2.0) reaches v12 only; a fix for v9–v11 (1.1.0) needs a branch off `1a1c274`, never `v11-final`, and must contain guest login (§139).
- **Production changes, always in this order:** (1) backup — founder's "Run now" on `db_backup`, wait for `[db-backup] SUCCESS`; (2) migrations **one file at a time** from a checkout of `main`: `$env:RAILWAY_TOKEN = $env:RAILWAY_TOKEN_PROD`, then `railway run --service MySQL -- node scripts/migrate-production.js --to <file>`, type `PRODUCTION`, **close the PowerShell window afterwards**; a read-only check after each; (3) push the code (migrate BEFORE code that reads a new column — the models select every column); (4) imports last, from `main`: `$env:RAILWAY_TOKEN = $env:RAILWAY_TOKEN_PROD`, then `railway run --service MySQL -- node scripts/import-feeds-production.js "<sheet.csv>"`, type `PRODUCTION`, close the PowerShell window afterwards (it refreshes the deep-link catalogue, §141). Never run migrations from `develop` against production.
- **Data changes:** a JSON backup in `bhav-bhakti-be/archive/` and an undo SQL before every write; typed-confirmation scripts; the target is decided by `DB_HOST` (`metro` = dev, `shinkansen` = production), never `NODE_ENV` (§97). Production writes need the founder's explicit go-ahead; read-only checks with `RAILWAY_TOKEN_PROD` are allowed (§112). Never use `railway variables`; never print secrets.
- **Storage:** uploads are **create-only** (`ifGenerationMatch: 0`; stop if the path exists), no Firebase download tokens, `Cache-Control: public, max-age=31536000`. A path describes the file and **never contains a date or batch**; **never rename or reuse a path** — use a new name (`… v2.mp4`) and keep the old file 2–4 weeks (§149). The bucket is shared by dev and production.
- **Dev-only switches, never on production:** `RASHIFAL_GATE_MIN_BUILD` (§153), `FEED_CLOCK_OVERRIDE_IST` (§159; ignored there anyway).
- **Never raise `ANDROID_MIN_BUILD`** before that build is at 100% on Play (§126). **Never change `deities.name`** (§118). **Match feeds across databases by `csv_id`**, never id (§111). Every new Devanagari `Button` needs the §71 `textStyle`.

## 1. Project overview

Bhav Bhakti is a devotional content app: wallpapers, ringtones, aartis/bhajans/mantras, stories, daily horoscopes (Rashifal), and a Home feed.

Two sibling repos under `D:\bhav_bhakti` (**not itself a git repo**):
- `bhav-bhakti-fe` — Expo / React Native (Expo SDK 54, Expo Router, TypeScript, Zustand; `expo-audio` for audio, `expo-av` plus (v12) `expo-video`/`expo-image`). GitHub `orivori/bhav-bhakti-fe`. Branches `dev` / `production` / `master` (§85).
- `bhav-bhakti-be` — Express / Sequelize (MySQL). GitHub `orivori/bhav-bhakti-be`. Branches `develop` (Railway dev) / `main` (production).

CLAUDE.md exists in four identical copies: `D:\bhav_bhakti\`, both repos (Windows line endings) and `D:\bhav_bhakti_Claude_docs\` (read by the Claude app). Keep all four in sync; the archive files are never edited.

**Founder context:** solo, non-technical founder; all implementation goes through Claude Code. Explain trade-offs in plain language before the founder chooses; short, plain answers.

## 2. Backend infrastructure

**Database:** MySQL on Railway, production and a separate development environment (§96). **Local `.env` points at Railway dev** (`metro.proxy.rlwy.net`); production is `shinkansen.proxy.rlwy.net`. Writing scripts check the host via `scripts/confirm-db-target.js` (§97). Railway builds the API from `Dockerfile` (backup: `Dockerfile.backup`, §99; AdMob sync: `Dockerfile.admob`, §143); `docker-compose*.yml` and the old AWS guide are unused.
- **21** Sequelize models (same on `develop` and `main`): AdUnlock, DailyHoroscope, Deity, Feed, FeedDownload, FeedLike, FeedShare, FeedTag, HoroscopeFeedback, HoroscopeReadHistory, LoginHistory, OTPLog, Payment, RashifalUnlock, StoryUnlock, Subscription, SubscriptionEvent, Tag, User, UserProfile, UserZodiac. Plain-SQL tables without a model: `feed_weight_config`, `feed_campaign_overrides` (§111), `deity_day_schedule`, `deity_day_overrides` (§159).
- **67** migration files on `develop` (all run on the dev database), **63** on `main` (all run on production). The four only on `develop`: `20261208000001` (OTP test, dev only, never production) and the rollout three `20261221000001`, `20261222000001`, `20261227000001` (§161). Newest: `20261227000001-restrict-deletes-of-payment-records`. Railway deploys never run migrations: production via `scripts/migrate-production.js` (production-only, typed `PRODUCTION`, mandatory `--to`, refuses without a real terminal); dev via `scripts/migrate-development.js`.
- **Production services:** `MySQL`, `bhav-bhakti-be` (API, deploys from `main`), `Daily_Horroscope` (cron), `db_backup` (cron, auto-deploy off), `admob_sync` (cron). Check deploys with `railway deployment list -s bhav-bhakti-be -e development|production`.

**Media storage:** Firebase Cloud Storage, bucket `bhav-bhakti.firebasestorage.app`, shared by `.dev` and production. Feeds store Storage **paths**; every feed response returns V4 signed URLs valid **72 hours** (`SIGNED_URL_TTL_MS`, `src/utils/feedMedia.util.js`, §108). `storage.rules`: deny by default except `get` on `FCMImages/`; `backups/` private; the founder publishes rules in the Console. Service account key `src/config/firebase-service-account.json` is gitignored (Railway gets it as base64, §128).

**Auth:** silent guest login on first open (§136/§137) plus Firebase Phone Auth (§43); the backend issues its own JWT (10 days).

## 3. Content ingestion

**No admin panel or CMS.** Content goes in with the CSV importer (`scripts/import-feeds-from-csv.js`; template `bhav-bhakti-be/Content Upload Sheet - Feed TEMPLATE.csv`):
- **Dev:** `npm run import:feeds -- "<sheet.csv>"`, type `DEVELOPMENT`. **Production:** from `main`, `$env:RAILWAY_TOKEN = $env:RAILWAY_TOKEN_PROD`, then `railway run --service MySQL -- node scripts/import-feeds-production.js "<sheet.csv>"`, type `PRODUCTION` (maps Railway's MySQL variables onto `DB_*`; without it `railway run` would fall back to `.env` = dev). It then refreshes the deep-link catalogue (§141).
- **Rules (both branches):** find-or-update on `csv_id`; `id` and `url` required; Firebase URLs become Storage paths; **counters are never written when updating an existing feed**; a row whose feed is `archived`/`deleted` is skipped, never reactivated (§135); rows missing from the sheet are never touched; series rows import first and need a cover; story shape can't change on re-import; optional columns `free_episodes`, `ad_gated` (§144) and `show_from` (§159; blank clears it); a sheet without an optional column leaves it untouched.
- **Validate before importing** (the importer won't): it commits every good row even if others fail; a bad tag, missing file or type change drops a row silently; an unknown `type` becomes `general`; a title-less row is skipped without an error; files are not checked. So: dry-parse with the importer's own functions, check ids are free, deities/tags exist and every Storage path exists (exact match).
- Side effects: feeds owned by user 2 (`DEFAULT_USER_ID`); a Cache-Control pass on referenced files.
- `POST /upload/media` and `POST /feed` exist but are admin-only and unused. Content tooling (better importer / admin form / Directus) is undecided — don't assume one was built.

## 4. Frontend display — content screens

Real Feed data: Home (`index.tsx`, `AutoplayFeedCard`, §30); Audio hub (`ringtones.tsx`: Ringtones/Aartis/Bhajans); Wallpaper hub (`daily-status.tsx`: Status / Thought / Wallpapers); Mantra Explorer (`mantras.tsx`); Stories (`stories.tsx`, `story-series.tsx`); Search (`search-results.tsx`); full player (`audio-player.tsx`). `wallpapers.tsx` is an orphan on mock data. `Feed.title`/`subtitle` are bilingual `{en, hi}`; resolve `title[language] || title.en`. Field reads via `src/utils/feedFields.ts`.

## 5. Horoscope engine

`scripts/generate-daily-horoscopes-gemini.js` (model `gemini-3.5-flash-lite`): English at `temperature: 1.4` (§90), then a Hindi translation of that exact text (§55). Production service `Daily_Horroscope`, Railway cron with **`TZ=Asia/Kolkata`**, schedule **`45 18-23 * * *` UTC = hourly 00:15–05:15 IST** (§154). A push to `main` redeploys it but does **not** start a run. Each run fills only missing readings (no API call when all 24 exist), retries 408/429/5xx/timeouts up to 4 times, validates answers, never overwrites, forced exit at 25 min. **Exit 1 (the alert email) only for a hard fault or for missing readings in a run that starts at/after 05:05 IST** (`HOROSCOPE_ALERT_FROM_IST`, §154). Dev-only switches `GEMINI_BASE_URL`/`HOROSCOPE_TEST_DELAY_SCALE` are refused outside dev. `astrology.service.js` computes the western sign; Vedic details are stubbed.

## 6. Known resolved issues — history only (archive §6).

## 7. Session state — resolved 2026-07-22.

## 8. Working style / preferences

- Explain *why*, not just *what*, whenever the founder must decide.
- Flag security- and cost-relevant issues promptly; don't block work on low-priority cleanup.
- Before committing, confirm keys, `.env` and `firebase-service-account.json` are gitignored; stage files by name.
- **Simple data lookups** (a table's contents, does a row exist): suggest HeidiSQL. Use Claude Code for joins, logic or scripting.
- **WiFi IP changes** break device testing: update `bhav-bhakti-fe/.env`'s `EXPO_PUBLIC_DEV_API_HOST` from `ipconfig`, then fully restart Metro.

## 9. Localization / i18n

react-i18next with `useI18nStore` (persisted) as the source of truth; English and Hindi only (Gujarati/Bengali hidden via `SELECTABLE_LANGUAGES`). **Per-user language is backend-ready but never sent by the app.**

## 10. Navigation map

21 screen files plus `app/+native-intent.tsx`. 5 bottom tabs: Home, Mantra, Audio (`ringtones.tsx`), Wallpapers (`daily-status.tsx`), Stories (`stories.tsx`); Rashifal (`horoscope.tsx`) is reached from Home. Navigation is `router.push`/`navigate`/`replace` plus the notification allow-list (§95). **Unreachable:** `wallpapers.tsx`, `spiritual.tsx`, `zodiac-selection.tsx` (link-up vs delete undecided). `choose-start.tsx` is live.

## 11. Audio pre-work checklist — use the "Audio Content Pre-Work Scoping Checklist" (archive) before any new audio content type.

## 12. Aarti/Bhajan foundation — `'aarti'`/`'bhajan'` type ENUMs and `is_repeatable`. The shared `FEED_TYPES` constant (`src/constant/index.js`) is on both `develop` and `main`.

## 13. Seek bar — still tap-only (no `Gesture.Pan()` drag).

## 14. react-native-track-player rejected

**Decision: `expo-audio`.** Free v4.1.2 fails to compile with SDK 54 + New Architecture; v5 is paid. `expo-audio` has no queue — queues are hand-built.

## 15. USB dev builds — after a reconnect: `adb reverse tcp:3000 tcp:3000` and `adb reverse tcp:8081 tcp:8081`.

## 16. expo-audio — **use setter methods (`setPlaybackRate()` etc.), never property assignment** (silently no-ops).

## 17. Global playback coordinator

`src/store/playbackStore.ts` (not persisted): slots `ephemeral` (ringtones) and `persistent` (mantra, aarti/bhajan, stories). A ringtone preempting persistent content pauses it; persistent preempting a ringtone stops it. `MiniPlayer` reads only `persistent`.

## 18. Lock-screen controls — `interruptionMode` stays `duckOthers`; iOS out of scope (no `ios/`).

## 19. Emulator regression — resolved (archive §19).

## 20. isDevice fix — resolved (archive §20).

## 21. Audio hub — **any cleanup touching an `expo-audio` player needs a try/catch.**

## 22. Deity filter — `DeityFilterRow` (hub-level filter, "Others" is a real Deity row) is the standard for filterable content.

## 23. Wallpaper Hub — `WallpaperFeedCard`'s `variant` prop is temporary scaffolding.

## 24. Cache-Control on imported media — history (archive §24).

## 25. First bulk import — history (archive §25).

## 26. Connection-pool fix — **load-bearing:** `expo-audio`'s `AudioModule.kt` is patched (`maxRequestsPerHost` 5→20) via `patch-package` (`patches/expo-audio+1.1.1.patch`), compiled from source (§36).

## 27. `returnTo`/`returnParams` — the back-navigation convention every entry point passes.

## 28. Aarti/Bhajan queue — history (archive §28).

## 29. Autoplay scoping — history (archive §29).

## 30. Home viewport-autoplay

Home only: the card ≥60% visible autoplays, one at a time; `AutoplayFeedCard` has its own player, a 30 s audio cap, muted-by-default video (persisted unmute); backgrounding stops it via `AppState`.

## 31. In §30.

## 32. Snap-scroll Reels feed abandoned (archive §32).

## 33. Wallpaper Hub video + Viewing Window — tap opens the Viewing Window (`Modal`, Like/Share/Download via `useWallpaperActions`).

## 34. Sharing — `react-native-share` via `shareContent(feed)` (captions §116).

## 35. Superseded by §36.

## 36. Lock-screen skip fix — **keep `expo.autolinking.android.buildFromSource: ["expo-audio"]`** in `package.json`, or every native patch silently stops applying.

## 37. Skip-vanish fix — history (archive §37).

## 38. Lock-screen metadata: PARTIAL — title fixed; artwork not (embedded ID3 art wins). Untested: a real thumbnail vs embedded art.

## 39. Branding — "Bhav Bhakti", package `com.orivori.bhavbhakti`; adaptive icons need a safe-zone margin.

## 40. Rashifal MVP — **use the shared `getLocalDateString`, never `toISOString().split('T')[0]`** (UTC/IST off-by-one).

## 41. Trending 7-day window removed (archive §41).

## 42. Rashifal today-only; `isPremiumUser` stubs on `usePremiumStore` (archive §42).

## 43. Firebase Phone Auth — the backend verifies the Firebase ID token, then issues its own session. `google-services.json` is untracked.

## 44. Dependency drift fixed (archive §44).

## 45. OTPless and the master OTP deleted; SMS auto-fill not pursued (`READ_SMS` risks Play rejection).

## 46. UI design-system foundation (§47–§53 merged here)

Background in `goldenTempleTheme.ts`, Noto Sans Devanagari, every `Text` via the shared atom; local SVG icons (focus colour `#FF6B00`); `HEADER_ROW_HEIGHT`; `csv_id` dedupe; `AUDIO_CONTENT_HEIGHT_RATIO` 0.75; `useScrollToTopOnTabPress`. Detail: archive §46–§53.

## 47. In §46.

## 48. In §46.

## 49. In §46.

## 50. In §46.

## 51. In §46.

## 52. In §46.

## 53. In §46.

## 54. i18n — react-i18next namespaces `translation` and `player`.

## 55. Horoscope Hindi is a translation of the stored English (retry-safe).

## 56. Mantra Explorer — `DeityFilterRow` + `useMantraFeed`; mood tiles play a random match (`sortBy: random`, `tags=`).

## 57. Aarti/Bhajan and Mantra players — current look (archive §57).

## 58. In §57.

## 59. Search — matches bilingual title, deity name and type label (word-split OR, ranked by match count).

## 60. Hub, Rashifal and Profile UI overhauls — current look (archive §60). The notification-settings deep link was never confirmed.

## 61. In §60.

## 62. In §60.

## 63. In §60.

## 64. Hosting — backend + MySQL on Railway; EAS Build connected.

## 65. EAS Update — **database dumps: `--result-file`/`SOURCE`, never a PowerShell pipe** (it corrupted Devanagari).

## 66. After an OTA, close and reopen the app twice.

## 67. Hardware back respects `returnTo` via `BackHandler`.

## 68. Route params — `useLocalSearchParams()` decodes params; every entry into `audio-player.tsx` passes `encodeURIComponent()`.

## 69. Player investigation — **unresolved:** the overnight ExoPlayer stall (needs a native `onPlayerError` listener).

## 70. Release-keystore SHAs registered in Firebase; `eas.json` production profile has its update channel.

## 71. Hindi text truncation — the reusable fix

Android's text self-measurement fails with the Devanagari font. Fix with explicit `minWidth`/`lineHeight`/`minHeight` floors. For a `Button` label: `textStyle` with `flex: 1`, centred, a lineHeight/minHeight floor — **every new Devanagari `Button` needs it** (§132).

## 72. Chant counter attention bubble (3×/day, 7 s).

## 73. Two apps (§74–§76 merged here)

`com.orivori.bhavbhakti` and `.dev`, each with its own Firebase registration and keystore. `users.is_test_account` + unique `(firebase_uid, is_test_account)` keep `.dev` and production logins separate. `eas update` ignores `eas.json` env blocks, so the safety script pins `--environment production`.

## 74. In §73.

## 75. In §73.

## 76. In §73.

## 77. Premium pipeline backend (Razorpay; §78–§79 merged)

Tables `subscriptions`/`subscription_events`/`payments`; `isPremiumNow`; webhook `POST /api/v1/webhooks/razorpay` (HMAC on `req.rawBody`, idempotent on `X-Razorpay-Event-Id`); `/subscription` create/status/cancel; reconcile: §161 Phase E (`scripts/reconcile-report.js`, `scripts/reconcile-apply.js`; the old `reconcile-subscriptions.js` was removed in `ce6963b`). Frontend never built (§87).

## 78. In §77.

## 79. In §77.

## 80. `new-upload-key.jks` is EAS's production signing credential.

## 81. Phone-auth bug — fixed by also watching `onIdTokenChanged`. **Test numbers can't validate real-number auth.**

## 82. See §84.

## 83. See §84.

## 84. Legal documents (WebView), Support ID, account deletion. Open: no reset to Home after a long background; "Welcome Back" hardcoded.

## 85. PERMANENT BRANCHING WORKFLOW

**Why:** `eas update` ships the working directory regardless of git (untested work reached production on 2026-09-09).
- **`dev`** — everyday branch; tested on `.dev` (`preview` channel).
- **`production`** — ONLY `git cherry-pick -x` from `dev` once tested; real OTAs only from here (`scripts/confirm-production-update.js` refuses another branch or a dirty tree).
- **`master`** — fast-forwarded from `production` once live; GitHub's default.
- Backend: `develop` (Railway dev) → `main` (production) by cherry-pick only.

## 86. v4 to Closed Testing — history (archive §86).

## 87. Session expiry; isPremium

The app reads the JWT's own `exp`; `jwt.util.js`: expired/invalid → 401. **Open, HIGH PRIORITY:** `isPremium` is always `false`; `setSubscription()` never called.

## 88. Rashifal hardware back (archive §88).

## 89. SMS auto-verify banner (archive §89).

## 90. Rashifal variety — `temperature: 1.4` (English only), no anchoring examples.

## 91. Resolved (see §87).

## 92. Custom domain — Jio blocked `*.up.railway.app`; production uses `api.orivori.com` (dev `api-dev.orivori.com`) with a Railway fallback.

## 93. See §94.

## 94. Observability — Crashlytics with the Support ID; custom keys `ota_update`, `ota_update_id`; backend uncaught-exception handler; root error boundary.

## 95. Push notifications + Analytics

One all-users topic; deep links through a validated route allow-list (`src/utils/notifications/pushAttribution.ts`; invalid → Home); sent from Firebase Console. The permission dialog is asked once after a first qualifying action (§137).

## 96. Railway dev environment — own MySQL, deploys from `develop`; TLS to the database, HSTS, `ResponseHandler.errorSafe()`.

## 97. Access control

`requireAdmin` on all upload routes; Facebook OAuth and the forgeable admin middleware removed. **`scripts/confirm-db-target.js`** labels the target PRODUCTION/DEVELOPMENT/LOCAL/UNKNOWN from `DB_HOST` and requires typing the label — **update its host map (and §141's `KNOWN_DB_HOSTS`) if Railway regenerates a proxy host.** No production admin account (deliberate).

## 98. Rate limiting

`src/middlewares/rateLimit.middleware.js`: login 20/min and 75/hour per IP; one shared 300/min per-IP content budget; `/profile/*` 20 writes/15 min; every 429 logs `[rate-limit]`. **`trust proxy` is `2`** (`src/app.js`) — change it if a CDN/proxy is ever put in front of `api.orivori.com`. Counts are in memory (reset on deploy).

## 99. Backups

`db_backup` (production only, auto-deploy off) runs `scripts/backup-database.js` daily 03:00 IST: `mysqldump` → gzip → Storage `backups/YYYY-MM-DD-HHmm.sql.gz`, keeps ≤~11 files; one `[db-backup] SUCCESS …` or `FAILED stage=…` line. Before a production change the founder uses "Run now". `Dockerfile.backup` is on `mysql:9.4` (**bump if Railway's MySQL is upgraded**) and copies a hand-picked file list — **any new `require` in `firebase.config.js` must be added to it.** Restore verified on dev.

## 100. Deferred audit findings

(1) A Firebase ID token can be reused within its hour to open new sessions — fix: reject tokens with an old `auth_time`; (2) Razorpay webhook replay with a new event-ID header — fix: dedupe on a body hash. Dev's `RAZORPAY_WEBHOOK_SECRET` differs from `.env`'s.

## 101. Mantra quiz removed (backup `archive/mantra-quiz-content-backup-2026-09-25.json`).

## 102. See §104.

## 103. See §104.

## 104. Feeds schema

**`D:\bhav_bhakti_Claude_docs\Bhav_Bhakti_Feeds_Schema_Redesign_Plan.md` is the source of truth for feeds, tags and the importer.** `label` replaced by `tags`/`feed_tags` (filters `tags=` / `excludeTagGroup=`; the Wallpapers tab sends `excludeTagGroup=occasion`; a request sending `label` gets 400); `feed_media` merged into `feeds`. Tag keys live in `tags.key`, groups in `tags.group`.

## 105. History (archive §105).

## 106. Access gate + 401 handling (§107 merged)

Backend `checkMediaAccess`/`requireMediaAccess`, frontend `authorizeMediaAction` before every download/share/view (decided by `AD_UNLOCK_ENABLED` since §130; `PREMIUM_GATING_ENABLED` off). `authenticate` on every feed endpoint (`/feed*` → 401 without login; `/deities`, `/api/v1/health` public; bare `/health` 404). The app handles every 401 once centrally (`apiClient` → `sessionExpiry.ts`), renewing a guest session (§137).

## 107. In §106.

## 108. Signed URLs — V4, 72 hours, minted at listing time; `serializeFeed` is async. The ~208 permanent Firebase download tokens were not rotated (accepted). Day-stable signed URLs postponed.

## 109. Meta SDK — `react-native-fbsdk-next`, production package only; events client-side, no PII (§134). Plan: `Bhav_Bhakti_Meta_SDK_Plan.md`.

## 110. Storage layout

- `Audio/<kind>/<Deity or miscellaneous>/` (`aartis`, `bhajans`, `mantras`, `mantras-extended`, `chalisa`, `ringtones`; capital `A`); `Wallpapers/Static wallpapers/…`, `Wallpapers/Video wallpapers/…`, `Wallpapers/Good Morning/<Deity>/…` (§159); `Thoughts/`; `Stories/<series>/`; thumbnails under `Thumbnails/<same path>.webp|.jpg`. Sheet paths must match exactly (Hindi names included).
- Khatu Shyam = deity 22; Others = 21 (both databases).
- **Never re-import the old import sheet** (2026-09); regenerate from production. That era's export: `D:\bhav_bhakti_Claude_docs\archive\2026-09-29-content-migration\production-feeds-export-2026-09-30.csv`.

## 111. Weighted feed ranking

- **Dev feed ids ≠ production's — match by `csv_id`.**
- **Tables** (plain SQL, `src/services/feedRanking.service.js`): `feed_weight_config` (`factor` `media_type` | `deity` | `tag`, `target_key`, `weight`; media_type audio 1 / image 2 / video 3; deity by `deities.name`: ganesha, shiva, hanuman, rama, krishna 2, durga 1.5, else 1; tag `good_morning` 0.5, §159) and `feed_campaign_overrides` (`name`, `target_type` deity/media_type/type/tag, `target_key`, `multiplier`, `start_at`/`end_at`, `active` default 0). Campaign windows are **IST wall-clock**, compared with `getFeedNowIst()` (never MySQL `NOW()`); start inclusive, end exclusive; overlaps multiply; invalid rows count as neutral and log `[feed-ranking]`.
- **`GET /feed?sortBy=weighted&seed=…`** (seed 1–64 of letters/digits/`-`/`_`; none → one per user per IST day): Efraimidis–Spirakis `u^(1/weight)`, weight = media type × deity × tag weights × campaigns (`buildFactors()`); `mixRuns()` keeps ≤2 in a row of the same media type or deity; signed URLs only for the returned page. The app sends one seed per scroll session (`src/utils/feedSeed.ts`). `GET /feed/trending` serves only Mantra Explorer's "All" and old installs.
- **Tuning in HeidiSQL, effective next request:** edit `feed_weight_config.weight`, or add a campaign: `INSERT INTO feed_campaign_overrides (name, target_type, target_key, multiplier, start_at, end_at, active) VALUES ('Janmashtami', 'deity', 'krishna', 5, '2026-09-04 00:00:00', '2026-09-06 00:00:00', 1);` (a typo silently counts as 1×). Loads the whole library per request — revisit in the thousands.
- Special placements: Home's first-10 guarantee (§119), stories on Home (§145), the Status morning block (§159).

## 112. Home fixes; Storage rules; access

- **Drive expo-av video imperatively (`pauseAsync()`/`playAsync()` via a ref), never through `shouldPlay`** — the global `staysActiveInBackground: true` (leave it) disables expo-av's own pause.
- **Storage rules locked:** deny by default except `get` on `FCMImages/`; signed/tokened links and the Admin SDK still work. Test rules in the Storage emulator (`npx firebase-tools emulators:exec`, Java 21 from `D:\Android Studio\jbr`). App Check skipped.
- **Access:** Claude may run read-only production checks with `RAILWAY_TOKEN_PROD` (`railway run --service MySQL`, a SELECT-only script that refuses outside production and sets the session READ ONLY). Production writes need typed-confirmation scripts and an explicit go-ahead.

## 113. Player rules; no default device testing

- Every autoplay entry sends a fresh `playRequestId`; the player acts once per request.
- **Never `dismiss()` a `@gorhom/bottom-sheet` BottomSheetModal that may never have been presented** (5.2.14 sticks in DISMISSING).
- **Pending decision — "views" vs "plays":** audio views count up to 3× per tap; `plays_count` exists but is barely used.
- **Founder rule: no default device testing** — emulator/device only when explicitly asked. Never write the Firebase test number into docs or commits.

## 114. Dependencies

Backend `firebase-admin` 14.5 / `@google-cloud/storage` 8.2 (**needs Node ≥ 22**), `sharp` 0.35.5. **Expo SDK 54→57 parked** (`expo-av` gone in 55, the `expo-audio` patch to re-port, a store build needed). `.npmrc`: `legacy-peer-deps=true`. **Before any frontend OTA, diff the lockfile for native packages.** Admin routes on dev: temporarily make dev user 30 admin, mint a 10-minute JWT inside `railway run -s bhav-bhakti-be -e development` (never print `JWT_SECRET`), then restore `role = 'user'`.

## 115. Downloads album; tab navigation

Wallpapers save to `Pictures/Bhav Bhakti/` as `bhav_bhakti_<feedId>.<ext>` (`src/utils/saveFeedToGallery.ts`). **Inside `(main)`'s Tabs, never `router.replace` to a different tab — use `router.navigate`.**

## 116. Shares — `shareContent()`: audio types send a caption + the thumbnail (never the audio); wallpaper/thought/video send the file with "Shared via Bhav Bhakti — {link}" (`PLAY_STORE_URL`).

## 117. Maintenance-mode kill switch; About tag

- **On:** Railway → environment → `bhav-bhakti-be` → Variables → `MAINTENANCE_MODE` = `true` (optional `MAINTENANCE_MESSAGE` ≤300 chars). Redeploys. **Verify** `https://api.orivori.com/api/v1/feature-flags` shows `"maintenanceMode":true` (dev: `api-dev.orivori.com`). **Off:** delete it or set `false`, re-check.
- The app checks on cold start and on foreground (≤ every 5 min); `MaintenanceScreen` replaces the navigator; failed checks fail open.
- **About:** `Bhav Bhakti v<version> (xxxxP)` = last 4 chars of the OTA update id + channel letter (`P` production, `D` preview/.dev).

## 118. Co-founder feedback pass

- Display names via `scripts/update-deity-display-names.js`. **Never change `deities.name`** — ranking, campaigns, the morning-block schedule, analytics and chips key on it.
- `GET /deities?hasContent=true` (5-min cache): chips only for deities with content.
- Ringtones save to `Music/Ringtones/` (`saveRingtoneToDevice.ts`). Open: search alias, cancelled shares counted, English-only Status caption.

## 119. Home first-10 guarantee

For `GET /feed?sortBy=weighted` with **no filters** (`isHomeRequest`, `feed.service.js`): the first 10 include the best-ranked ringtone, aarti, mantra, bhajan, wallpaper, thought and story (`HOME_TOP_TYPES`; types with none skipped); ≤7 of one media type or deity in the 10 (`splitGuaranteedTop()`, `mixRunsExact()`), `mixRuns(…, alreadyPlaced)` for the rest. Any new unfiltered weighted caller gets this too.

## 120. Stories — data model and screens (live, §147)

Plans: `Bhav_Bhakti_Stories_Plan.md`, `Bhav_Bhakti_Stories_Ad_Lock_Plan_2026-11-15.md`.
- **Data:** stories are `feeds` rows, type `stories`. A series row has no audio (cover in the thumbnails); episodes carry `series_id` + `episode_number`; single stories have neither. `listableFeedWhere()` (active, type rule, never an episode, `show_from` visible) is on every list path; `GET /feed?seriesId=` returns episodes in order (limit up to 300), only for an active series; series rows get `episodeCount`. `HOME_FEED_TYPES` excludes stories (they join Home only via §145).
- **App:** the Stories tab replaces Rashifal in the bar; one story page (`story-series.tsx`, always opened with `openStoryPage()`); story player with Next/Previous, auto-advance, Up Next, speed. Shared `src/utils/openAudioPlayer.ts`.
- **Numbering lesson (§148):** with an intro episode, check the app's episode numbers against the audio file names before building the sheet.

## 121. Auto-advance fix — a "finish already handled" flag (Android keeps `didJustFinish` true while ended).

## 122. Play rejection fix (v8) — media read permissions removed, `blockedPermissions`; wallpapers use a write-only request on Android 13+.

## 123. `.dev` splash hang; Premium popup

**Any native module added to the shared `package.json` must be tested on a `.dev` build first** (an eager `react-native-fbsdk-next` import hung `.dev`). `PREMIUM_PURCHASE_AVAILABLE = false` in `PremiumPaywall.tsx`. Railway: health check `/api/v1/health`; usage alert $20, hard limit $50.

## 124. v8 on Play; Meta app published. Numbers: Play Console, Firebase `first_open`, Meta Events Manager, the database.

## 125. Video-memory fix

Hub grids mount a video player only while a tile is ≥50% visible, ≤4 playing (`useVisibleVideoTiles.ts`); Home mounts the active card ±1; `windowSize` 5. `.dev` has a "Test crash" button (Profile → Debug). Native crash symbols not uploaded. Reference: `Bhav_Bhakti_Media_Memory_Investigation_2026-10-14.md`.

## 126. Update-available prompt

Soft (dismissible) prompt below the latest build; full-screen `UpdateRequiredScreen` below the minimum. **Flags** on `bhav-bhakti-be`: `UPDATE_PROMPT_ENABLED` (`true`), `ANDROID_LATEST_BUILD`, `ANDROID_MIN_BUILD` (min ignored unless ≤ latest); each edit redeploys — check the flags URL. The installed build comes from `expo-application`'s `nativeBuildVersion` — **never `Constants.expoConfig.android.versionCode`** (it comes from the OTA). **Never raise `ANDROID_MIN_BUILD` until the new build is at 100% on Play.** Rules: "UPDATE PROMPT" in `Bhav_Bhakti_Handoff.md`.

## 127. A hidden-tab screen reading `returnTo` needs a `useFocusEffect` BackHandler.

## 128. Secrets rotation (2026-10-23)

Map: `Railway_Credential_Rotation_Map_2026-10-22.md`. One Firebase service-account key (ID starts `6b6312ba`) for the APIs, backup and laptop. **The API and the horoscope service hold hand-copied `DB_PASSWORD` values — rotate all together with `MYSQL_ROOT_PASSWORD`.**

## 129. A1 — chant counter default 11 (chips 11/27/108); counter and screenshot events; Android back closes the topmost player sheet (`useSheetBackStack.ts`).

## 130. Wallpaper/ringtone ad gate (backend, live and ON)

- **`ad_unlocks`** (user, feed, kind `view`/`download`/`share`/`set_status`, source `reward`/`no_fill`, expires_at, client_build). **`POST /ad-unlocks`** `{feedId, kind, source}`: 30-minute window (`AD_UNLOCK_WINDOW_MINUTES`), 100 grants per user per IST day (`AD_UNLOCK_DAILY_CAP`), log `[ad-unlock] …`. **no_fill is never a reward** — count rewards with `WHERE source = 'reward'`.
- **Gate** (`mediaAccess.service.js`): `AD_UNLOCK_ENABLED` (master, ON) and `AD_VIEW_GATE_ENABLED` (enlarged view, apparently off). Without `X-Ads-Capable: 1` → allow (old builds never stuck); active unlock → allow; else 403 `PREMIUM_REQUIRED` + `unlock: 'ad'`. Every morgan line ends `user=<id>`.

## 131. Ads Kotlin metadata fix

Config plugin `plugins/withAdsKotlinMetadataSkip.js` adds `-Xskip-metadata-version-check` to `react-native-google-mobile-ads`' Kotlin compile (16.5.0 pins a Kotlin-2.3 SDK; RN 0.81.5 compiles with 2.1.20). **Remove it on library 17+ or Kotlin 2.3+.** **Test a new native module with a real `compileReleaseKotlin`**; edit Gradle files with `sed` (PowerShell adds a BOM).

## 132. AdMob app engine (in every build from v9)

`src/features/ads/` (lazy module, `rewardedAd.ts`, `adUnlockFlow.ts`, `pauseMediaForAd.ts`); opt-in card `AdUnlockSheet`; `apiClient` sends `X-App-Build` and, once the ads module loaded, `X-Ads-Capable: 1`. Real ids only in the production app (`ADMOB_PRODUCTION_ANDROID_APP_ID` in `app.config.js`, unit ids in `adsModule.ts`); every other variant uses Google's test unit. **Never cherry-pick `.dev` debug commits (`d846442`, `898e2c0`) or CLAUDE.md commits to `production`.** Test the gate on `.dev` with `AD_UNLOCK_ENABLED` on Railway dev; check Profile → About ends in `D`.

## 133. Deep-link safety

**A `bhavbhakti://` link never opens a screen by itself.** `app/+native-intent.tsx` stores a valid link (`open/<type>/<id>` or `story/<id>`, §151) as the pending link (7-day expiry, read once) and returns `/`; never build a route or param from a link; the id reaches the API only through `feedIdForApi()`. The deferred-link probe (`deferredAppLink.ts`) runs on the production app only. Tests: `node --test src/utils/deepLinks/*.test.mjs`.

## 134. Events and the Home pin

- **Every analytics event uses the action words download | share | view | set_ringtone | listen** (a ringtone download is `set_ringtone`; `listen` = a story unlocked or started). No ids, titles or personal data. **Meta events fire only in the production app** — check them in Meta Events Manager.
- **Home pin** (`useHomePin.ts`, rules `homePin.ts`): needs the code constant `DEFERRED_LINK_PIN_ENABLED` and the backend flag `deferredLinkPinEnabled` (both ON); the pinned item is card 1, dropped on refresh. A network error keeps the pending link; a definitive result removes it.
- **Deferred-link tests:** after a reinstall run `adb shell pm clear com.orivori.bhavbhakti` before the first open (auto-backup restores old data).

## 135. Importer never reactivates retired feeds

A row whose feed is `archived`/`deleted` is skipped (summary `Retired feeds skipped`); re-activating is a manual step. Feed 106 (Kali Wallpaper 7) is archived on production. The app keeps a loaded list until pull-to-refresh.

## 136. Guest login, backend

Spec: `Bhav_Bhakti_Guest_Login_Build_Spec_2026-11-05.md`. `POST /auth/guest` `{installId, isTestAccount}` (`guestAuth.service.js`): known guest → 200 + token (even with the switch off); new → 201 or 403 `GUEST_DISABLED`/429; **never 401** (the app reads 401 as "start a guest"). Guest rows: `auth_provider` `guest`, `firebase_uid` NULL, `guest_install_hash` (SHA-256 of the install id), `support_id` `G` + 6 chars. Switches `GUEST_LOGIN_ENABLED` (ON both), `GUEST_DAILY_CAP` (5,000/IST day). `POST /subscription/create` refuses guests. **Migrate before the code deploys.**

## 137. Guest login, app

`guestSession.ts` (`startGuestSession()`), `installId.ts` (AsyncStorage, survives `clearAll()`), `guestStartRules.ts`; `app/index.tsx` decides spinner / start / Retry / Home. **No guest may start before storage has been read.** Any 401 starts or renews a guest session and repeats the request once. Logout removed on production. `pm clear` wipes the OTA too — a true first open needs a build containing the code.

## 138. Birthdate fix — `profile.validator.js` accepts every rashi in `RASHI_TO_ZODIAC`. `.dev` builds: the `preview` profile sets `APP_VARIANT=development`.

## 139. Guest login release (§140 merged)

Plan with commands: `Bhav_Bhakti_Guest_Login_Phase3_Production_Plan_2026-11-06.md`. **Never publish an OTA to runtime 1.1.0 from a branch without guest login.** No v8 OTA (founder). A leftover lowercase `sequelizemeta` table on production is harmless. Play App access and Data safety updated; privacy policy text still open.

## 140. In §139.

## 141. Deep-link catalogue

`deeplink_catalog.csv` lists every active, visible aarti, bhajan, mantra, ringtone, wallpaper, thought and story (series and single) on production for Meta ads: columns `id, type, title_en, title_hi, storage_path, deep_link, pin_link, page_link` (UTF-8 BOM); written to `D:\bhav_bhakti_Claude_docs\`. **Refresh** (from `bhav-bhakti-be`): `$env:RAILWAY_TOKEN = $env:RAILWAY_TOKEN_PROD`, then `railway run --service MySQL -- npm run export:deeplinks`, then close the window. The production importer refreshes it after each import. Rows not yet visible (`show_from`) are left out until a later refresh. **Never use the sheet's `id` as a deep-link id** — the catalogue reads the real id. Co-founder instructions: `Bhav_Bhakti_Deeplink_Lookup_Instructions_2026-11-07.md`.

## 142. v11 live; soft prompt ON; deferred deep link tested end to end (Meta's install-ad Deep link field accepts `bhavbhakti://`).

## 143. AdMob → BigQuery daily sync

Reference: `Bhav_Bhakti_AdMob_BigQuery_Reporting_2026-11-14.md`. Railway `admob_sync` (`Dockerfile.admob`, cron `30 2 * * *` UTC = 08:00 IST) runs `scripts/sync-admob-to-bigquery.js`: last 7 days (+ the previous month on the 5th) in USD into `admob.network_report_daily` (dataset in `asia-south1`), one `sync_runs` row, one `[admob-sync] SUCCESS|FAILED` line. **Use the view `admob.daily_summary`; never sum/average AdMob's rate columns.** Credential files live in `D:\bhav_bhakti\` — never print, commit or copy them. **Any new `require` in the sync script or util must be added to `Dockerfile.admob`** (a test enforces it). Rewarded completions come from the Firebase export.

## 144. Stories ad-lock (live, ON)

- **Schema:** `story_unlocks` (user, feed, source `reward`|`no_fill`, UNIQUE (user, feed); every row permanent); `feeds.free_episodes` (series; NULL = 1) and `feeds.ad_gated` (NULL = follow the series, 0 = free, 1 = always an ad).
- **States** (`storyLock.util.js`): `free` / `unlocked` / `next` / `locked` by position. **One lock step** (`applyStoryLocks()` inside `serializeFeeds()`) on every feed response: `next`/`locked` get `url: null`; fail-closed. Leak test `feed.service.storyLock.test.js`.
- **`POST /api/v1/story-unlocks`** `{feedId, source}`: only the current `next` (else 409 `PREVIOUS_EPISODE_FIRST`); reward and no_fill both permanent; cap `STORY_UNLOCK_DAILY_CAP` (100/IST day); log `[story-unlock] …`. Switch `STORY_LOCK_ENABLED`.
- **App** (`src/features/stories/`): `storyLock.ts`, `storyUnlockFlow.ts` (no ad → one retry → `no_fill` + a notice), story messages are one centred notice (`storyNoticeStore.ts`). Story ad unit `ca-app-pub-2045583960519339/9002604968` (placement `'story'`). Premium users not exempt on production; on `develop` (E1, §161) a premium user gets every story without ads. No SSV.

## 145. Stories on Home (live, ON)

Home's own request adds series rows (≥1 active episode) and single stories with audio only with header **`X-Stories-Capable: 1`** AND `STORIES_HOME_ENABLED`; otherwise identical responses. Those rows (and `GET /feed/:id` for them) carry `preview` = the first free episode `{feedId, episodeNumber, url, duration}` or `null`. `'stories'` is in `HOME_TOP_TYPES`; a series row has no media-type factor. A tag campaign can boost one series.

## 146. Story page + Home story card (live)

`storyKind()` (`src/features/stories/storyLock.ts`) is THE series / single / episode rule (never a missing url). Home card `StoryHomeCard` = `AutoplayFeedCard` with the `story` option (the preview episode id is the cache key; no Share/Like). Listen → player on the previewed episode with the whole series as the queue. Events (Firebase only): `story_home_card_shown`, `story_home_card_tapped`, `story_page_opened`, `story_episode_started {entry}`.

## 147. Stories release (2026-11-15/16)

Backend `main` `db07183`..`5a81e77`; migrations `20261006000001`, `20261115000001`; frontend OTA group `31175792-6ac7-4d0c-8fdd-1bc5c3e092e4`. Content: Hanuman Immortal csv 201–209 (`free_episodes` 2, tag `strength`), Geeta csv 300–335 (`free_episodes` 5). Sheets in `D:\bhav_bhakti_Claude_docs\stories_project\`. **Why migrate first:** the Feed model selects the new columns; stories imported before the code would have flooded the old Home. Full detail: archive §147.

## 148. Karna Suryaputra — series csv 400, episodes 401–413 (401 = intro), `free_episodes` 2, deity Others (21); Storage `Stories/Karna Suryaputra/`. Full detail: archive §148.

## 149. Download cost: video wallpapers (2026-11-17)

Cloud Storage egress cost ₹4,000+ in early November; audit logs showed looping video tiles ≈73% of bytes (repeats). The 27 videos were re-encoded (134 → 36 MB) as `… v2.mp4` with first-frame JPEG thumbnails; videos now **play once** with a replay button. `scripts/update-video-paths.js` (`develop` only; `--kind video|audio`, dry run default, typed confirmation, backup + `--restore`) swapped the paths. Production backup (untracked, laptop only): `archive/production-video-paths-backup-2026-11-17T11-38-09-104Z.json`. **Lesson: check the audit-log data before guessing** (`storage_read_report.py` in Cloud Shell). Full detail: archive §149.

## 150. Download cost: audio; Stories ad unit + PG (2026-11-17)

8 audio files re-encoded to MP3 128 kbps stereo as `… v2.mp3` (182.8 → 73.4 MB), **tags and cover art spliced back byte for byte** (ffmpeg's own tag copy alters them); only `feeds.url` changed; backup `archive/production-audio-paths-backup-2026-11-17T13-43-51-435Z.json`. `maxAdContentRating` PG. Full detail: archive §150.

## 151. Story links (in v12)

Two forms: **pin** `bhavbhakti://open/stories/<id>` (story first on Home; needs `deferredLinkPinEnabled`) and **page** `bhavbhakti://story/<id>` (opens the story page; no flag). Links opened while the app runs are not handled. Event `story_link_landed {kind, result}`. Phone checks on `.dev` with `adb shell am start -a android.intent.action.VIEW -d "bhavbhakti://story/<id>"` after `pm clear`. Full detail: archive §151.

## 152. v12 and the two OTA runtimes

v12 (1.2.0, versionCode 12, tag `v12` = `adeeee0`) contains §151 plus video/image caching (expo-image, expo-video, `FeedImage`, `FeedVideo`, `imageCacheKey`).
- `production` (1.2.0) OTAs reach **v12 phones only**.
- v9–v11 run **1.1.0**, newest code **`1a1c274`** (tag `runtime-1.1.0-final`). An emergency fix for them: branch off `1a1c274`, publish to runtime 1.1.0 (its own founder decision; the safety script only allows `production`). **Never branch off `v11-final`** (`f6a99bd`, six commits older). Nothing needing expo-image/expo-video may go to 1.1.0.
- `storyLinkLandingEnabled` is served but read by no app build (removal candidate).

## 153. Rashifal ad gate (live, ON)

One rewarded ad unlocks **one zodiac sign for the rest of the IST day**; all signs gated; no ad = unlocked silently as `no_fill`.
- **Backend:** `rashifal_unlocks` (UNIQUE user + reading_date + sign). The gate applies only when `AD_UNLOCK_ENABLED` **and** `RASHIFAL_AD_GATE_ENABLED` **and** headers `X-Ads-Capable: 1`, `X-Rashifal-Unlock: 1` and `X-App-Build` ≥ 12 (`RASHIFAL_GATE_MIN_BUILD` lowers it — **dev only, 7**). The reading endpoints gate only after the reading is found (missing = 404); locked → 403 `PREMIUM_REQUIRED` + `scope: 'rashifal'`. `POST /api/v1/rashifal-unlocks`, `GET /api/v1/rashifal-unlocks/today`. Rules `rashifalLock.util.js`; logs `[rashifal-gate]`, `[rashifal-unlock]`.
- **App** (`src/features/rashifal/`): `useRashifalOpener.ts` (prompt only for a locked sign that has a reading; gate off or a failed status = open as before), lock icons on the grid.
- **Dev leftovers:** 48 TEST readings: `DELETE FROM daily_horoscopes WHERE overall_prediction LIKE 'TEST %' AND source = 'manual' AND date IN ('2026-11-19', '2026-11-20');` Railway dev has `AD_UNLOCK_ENABLED`, `RASHIFAL_AD_GATE_ENABLED`, `RASHIFAL_GATE_MIN_BUILD=7`.
- Not touched (founder): `horoscope.controller.js` reads `req.user.userId` (unused logged-in routes broken); `/horoscope/all-signs` public.

## 154. Rashifal cron alert rule

Gemini 503s left 21/24 readings on 13 and 19 Nov. Now hourly 00:15–05:15 IST and the exit code follows the run's IST start: missing before 05:05 → `STILL MISSING … will retry`, exit 0; from 05:05 → exit 1 (the one alert). Helpers tested in `scripts/__tests__/generate-daily-horoscopes-gemini.test.js`.

## 155. Push tracking (Firebase only, live)

`notification_opened {campaign, target, app_state}` before navigating (rules `pushAttribution.ts`); "opened from push" is kept in memory 30 minutes and adds `push_campaign` to the Rashifal events; `rashifal_reading_shown {access}` (backend field `rashifalAccess`); user property `notif_permission`. Push setup: custom data `screen = /(main)/horoscope`, `campaign = rashifal_daily`. DebugView: `adb shell setprop debug.firebase.analytics.app com.orivori.bhavbhakti.dev`.

## 156. Rashifal backend release (2026-11-19) — `main` `8ad1063`..`d2201bb`, migration `20261120000001`, deploy `a8e03c65`. Full detail: archive §156.

## 157. Rashifal frontend release (2026-11-20)

`production` cherry-picks → `9686100` (tag `v12-rashifal`), OTA group `30bd4a74-b27b-4799-abe9-bdd56a2243dc` (runtime 1.2.0, 100%, About `3432P`) — **now the rollback target for §158**. `RASHIFAL_AD_GATE_ENABLED=true` since 2026-11-20 00:08 IST; only v12 phones on this code are gated. Daily push `rashifal_daily_w1`, Hindi, 08:00 IST.

## 158. OTA commands; thoughts batch 1; still thumbnails in the app

- **OTA commands** (the founder runs every one). Runbook: `claude/Bhav_Bhakti_OTA_Rollout_Runbook.md` (the founder's copy; these lines are the one Claude can read):
  - **Dev** (`.dev`, channel `preview`), from a clean, pushed `dev`: `$env:APP_VARIANT = "development"; npx eas-cli@latest update --channel preview --message "..."; Remove-Item Env:APP_VARIANT`. About must end in `D`.
  - **Production**, from a clean `production` that matches GitHub: `npm run update:production` (refuses another branch or a dirty tree; pins `--environment production`; starts at **10%**).
  - **Group id:** `npx eas-cli@latest update:list --branch production --limit 3 --json --non-interactive` (fields `group`, `runtimeVersion`, `rolloutPercentage`).
  - **Raise the rollout** (only up): `npx eas-cli@latest update:edit <groupId> --rollout-percentage 50`. **To 100%:** `npm run update:production:complete-rollout` (acts on the newest group on the branch).
  - **Rollback:** `npx eas-cli@latest update:republish --group <previous groupId>` (check channel `production` and the runtime). After 100%: fast-forward `master` from `production` and push.
- **Thoughts batch 1:** ids 5 and 7 (same on both databases) changed thought → wallpaper (undo `UPDATE feeds SET type = 'thought' WHERE id IN (5, 7) AND type = 'wallpaper';`, backup `archive/production-thought-retype-backup-2026-11-27T17-32-24-286Z.json`). 7 thoughts csv 501–507 (production ids 241–247): `Thoughts/<name>.jpg` + `Thumbnails/Thoughts/<name>.webp` (720×1280). Undo: `UPDATE feeds SET status = 'archived' WHERE csv_id BETWEEN 501 AND 507;`
- **Still images use thumbnails** (`dev` `7f69deb` → `production` `356e58f`, OTA `a983472d-70bf-4697-ba64-69ee950ebac7`, 100%; rollback `30bd4a74-…`). Rules in `src/utils/media/stillPreviewImage.ts` (+ `useStillPreviewImage.ts`, tests): a still shows `thumbnailPortraitUrl` in hub tiles, Home cards (incl. the pin) and Search; the full `url` when there is none or it fails to load; a square-only thumbnail is ignored. **Viewing Window:** full file, thumbnail as placeholder. **Share, Set as Status, download and save always use `feed.url`** (a test checks). Thumbnail and full file cache under separate keys. `thumbnail_portrait_url` is 9:16 in practice (the column comment says 4:5; nothing crops it).

## 159. Thumbnails for old stills; the morning block (live 2026-11-28)

**Thumbnails — the 720 px rule:** a still's `thumbnail_portrait_url` is a WebP inside **720×1280** (never enlarged), target ≤150 KB. `scripts/add-still-thumbnails.js` (`develop` only; run from `develop`): makes `Thumbnails/<original path without extension>.webp` for every active still without one (quality 82 down to a floor of 60), uploads create-only, sets only that column in one transaction and checks nothing else changed; dry run by default, `--target` must match the host, `--apply` with typed confirmation, ends with **SAFE TO APPLY / DO NOT APPLY**. Done on dev and production: 88 rows, 10.8 MB instead of 222 MB; 8 files above 150 KB (largest 206 KB). Undo backups (laptop only): `archive/development-still-thumbs-backup-2026-11-27T18-50-24-055Z.json`, `archive/production-still-thumbs-backup-2026-11-27T19-05-30-472Z.json` (each holds `UPDATE feeds SET thumbnail_portrait_url = NULL WHERE id IN (…) AND thumbnail_portrait_url LIKE 'Thumbnails/%';`).

**The morning block** (backend only; every app version gets it):
- **Where:** only the Status tab's own request (type `wallpaper`, no deity chip, tag, tag group or creator filter), from **04:00 to before 12:00 IST**.
- **What:** today's deities' `good_morning` wallpapers first, newest first (same moment → the deity's order in today's list, then the higher id), then the normal ranked list (block items skip the mix rule; runs are counted across the join).
- **Which items:** tagged `good_morning`, deity in today's list, dated within the last **28 days** and not in the future (date = `show_from`, else `created_at`). **Weekday rule:** an item **with** `show_from` qualifies only on the weekday of that date (a "Shubh Mangalwar" image leads only on Tuesdays, weekly for 4 weeks); an item without `show_from` on any day its deity is listed. A deity with nothing is skipped; nothing at all = no block.
- **Code:** rules `src/utils/morningBlock.util.js` (pure, time passed in; tests `morningBlock.util.test.js`); `src/services/morningBlock.service.js` (no query outside the window; a database error = no block + `[morning-block]` log; an unknown `deity_name` logged once per name and day).
- **Today's deities:** **`deity_day_schedule`** (weekday 1 = Monday … 7 = Sunday, `deity_name` = `deities.name`, `sort_order`; 20 rows: Mon shiva, durga / Tue hanuman, durga, kali / Wed ganesha, krishna, saraswati / Thu vishnu, krishna, sai_baba / Fri lakshmi, durga, santoshi_mata / Sat hanuman, shani, kali / Sun surya, rama, vishnu). **`deity_day_overrides`** (`date`, `deity_name`, `sort_order`, `note`; empty): rows for a date replace that day's list (festivals); the weekday rule still applies. Edit both in HeidiSQL; read on every Status request in the window.
- **Deities 23 Sai Baba, 24 Shani Dev, 25 Santoshi Mata** (`sai_baba`, `shani`, `santoshi_mata`; same ids on both databases). Chips show them once they have content.
- **`feeds.show_from`** (DATETIME, NULL = always): IST wall-clock digits, compared with a validated IST literal (never MySQL `NOW()`). Before that moment the feed is invisible **everywhere** through one rule, `src/utils/feedVisibility.util.js` (lists, search, liked, Home, `GET /feed/:id`, like/share/download/view/play, ad and story unlocks, media access, deity content counts, the catalogue); never sent to the app. Leak test `src/services/__tests__/feed.visibility.test.js` also scans the source for feed queries outside a reviewed list. Importer column `show_from` (India date or date + time).
- **Half weight:** `feed_weight_config` `tag` / `good_morning` / **0.5** — outside the block, good-morning items rank at half weight in every weighted list: the Status tab (also with a deity chip) **and Home**. (The Wallpapers tab excludes the `occasion` group, so never shows them.) Off switches: weight → 1 (half weight), empty `deity_day_schedule` (block).
- **Clock:** `src/utils/feedClock.util.js` `getFeedNowIst()` is the one "now" for the block, `show_from`, campaigns and the daily seed. **`FEED_CLOCK_OVERRIDE_IST`** (`YYYY-MM-DD HH:MM`) freezes it, honoured **only on Railway development** (or the laptop with the dev `DB_HOST`); elsewhere ignored with a loud `[feed-clock] … IGNORED` line. While set on dev, `show_from` and campaigns act as if it were that time — **delete it after testing**. Laptop alternative (dev, read-only): `node scripts/print-status-page.js --at "2026-12-01 08:00"`.
- **Known gap:** one seed per scroll session, so a scroll crossing 04:00 or 12:00 can repeat or skip items; pull-to-refresh fixes it (optional seed-time OTA).

**Production release, 2026-11-28 — order: column → code → import last:** backup `backups/2026-11-28-0257.sql.gz` → `main` cherry-picks `832f4d1`, `52414f0`, **`95c5eb9`** (from `develop` `6912f31`, `9a5104c`, `6a65fd5`) → migrations `20261128000001` (deities), `…002` (`show_from`), `…003` (schedule, overrides, weight) one at a time → push, deploy **`c09fbdd8`** → import. Why: the Feed model reads `show_from` (code before the column = every feed request fails), and an import before the code would drop `show_from` and show every dated item at once.
- **Content:** csv 601–607 (production ids 248–254, dev 263–269), wallpaper/image, tag `good_morning`, `show_from` 00:00 IST: 601 Hanuman (6) Sat 28 Nov, 602 Surya (16) Sun 29 Nov, 603 Shiva (2) Mon 30 Nov, 604 Durga (7) Tue 1 Dec, 605 Ganesha (1) Wed 2 Dec, 606 Vishnu (3) Thu 3 Dec, 607 Lakshmi (8) Fri 4 Dec. Sheets: `D:\bhav_bhakti_Claude_docs\wallapaper pipeline creatives\week 1\good_morning_import_sheet_{DEV,PRODUCTION}_2026-11-28.csv`.
- **Undo, newest first:** (1) `UPDATE feeds SET status = 'archived' WHERE csv_id BETWEEN 601 AND 607;` (2) revert `832f4d1`, `52414f0`, `95c5eb9` on `main` and push — **before** dropping the column; (3) `DELETE FROM feed_weight_config WHERE factor = 'tag' AND target_key = 'good_morning'; DROP TABLE deity_day_overrides; DROP TABLE deity_day_schedule;` + its `SequelizeMeta` row; (4) only once no row has a `show_from` value: `ALTER TABLE feeds DROP COLUMN show_from;` + its `SequelizeMeta` row; (5) only while no feed uses them: `DELETE FROM deities WHERE id IN (23, 24, 25);` + its `SequelizeMeta` row. Steps 3–5 are optional (the old code ignores them).

**Content rules:** a Storage path describes the file and never contains a date or batch; never rename or reuse a path. Good morning: `Wallpapers/Good Morning/<Deity>/<deity>_good_morning_NN.jpg` (1080×1920 JPG, under 500 KB) and `Thumbnails/Wallpapers/Good Morning/<Deity>/<deity>_good_morning_NN.webp` (720×1280); the date the image is for goes only into `show_from`. Each image leads its weekday's block for **4 weeks**, so a deity needs a new image every month. No images yet for Sai Baba, Shani, Santoshi Mata, Krishna, Kali, Saraswati, Rama.

**Open:** catalogue refresh on 29 Nov and after Fri 4 Dec (§141); Hindi spelling check; Gemini watermark / licence check; optional seed-time OTA; **Ganesha Wallpaper 1 (csv 1) keeps its `good_morning` tag on purpose** (half weight; older than 28 days, so never in the block).

## 160. MSG91 phone OTP dev test (2026-12-08)

- **Dev only.** Backend `develop` (`98d1254`, `9f927bc`, `1385582`; migration `20261208000001` run on the dev database only): `POST /api/v1/phone-otp-test/start` `{phoneNumber}` and `/verify` `{requestId, code}`, login required, **404 unless `PHONE_OTP_TEST_ENABLED=true`** (set on Railway dev only). App: one row in Profile > Debug (`.dev` only, frontend `dev` `d254ef9`). Success only says "verified"; no users row changes. **Nothing OTP-related is on `main`, `production` or the production database.**
- **MSG91 widget settings needed for calls from our server:** Web integration **ON** (off → HTTP 200 "Web requests are not allowed for this widget", observed in the founder-run probe output); countries **"allow all countries"** (India only → HTTP 403 "Invalid request": Railway's servers are outside India); widget token **enabled**. Adding an authkey header does not fix a 403; check the settings above.
- **Auth** (`src/services/otpProvider/msg91.js`, the only file that knows MSG91): Send and Verify OTP send `widgetId` + `tokenAuth` (the widget token) in the body on `api.msg91.com`, **no `authkey` header**. Verify Access Token sends `authkey` + `access-token` in the body on `control.msg91.com`; verify fails unless the number it confirms equals the pending row's.
- **Limits are counted in `otp_logs`, never in memory:** per number 1/min, 5/hour, 10/IST day; per user 5/day; per `req.ip` 30/hour; `PHONE_OTP_DAILY_CAP` (default 50); 5 verify tries per request. The number stays server-side; codes and tokens are never stored or logged (`[phone-otp]` lines: masked number, `vendor_http`, sanitised `vendor_msg`).
- **Never accept a fixed code or special number** in our backend (§45).
- **Secrets:** `MSG91_AUTH_KEY`, `MSG91_WIDGET_ID`, `MSG91_WIDGET_TOKEN` live only in the password manager and the Railway dev variables — never in chat, docs or git.
- `scripts/msg91-widget-probe.js` (backend): committed on `develop` only (dev-only debug script; sends at most one real SMS, stops at the first success). Runs only with `railway run -s bhav-bhakti-be -e development`.

## 161. Sessions and renewal (live 2026-12-19)

- **Subscription work starts here.** Plan and decision log, read first: `D:\bhav_bhakti_Claude_docs\Bhav_Bhakti_Subscription_Master_Plan_2026-12-16.md` (D12, D13). It is the source of truth for OTP, trial, Razorpay and premium work.
- **Session record = `login_history`:** `last_used_at` (written at most once an hour), `revoked_at`, `revoke_reason`; `session_id` unique and NOT NULL. `authenticate` loads the user and the session in one query and refuses a revoked session (401 `SESSION_REVOKED`); `POST /auth/logout` and `/auth/logout-all` revoke.
- **`POST /auth/renew`:** valid token only, at most once a day, same session id, no new row.
- **Settings:** `SESSION_ENFORCE_STRICT` (off), `GUEST_JWT_EXPIRES_IN`, `SESSION_RENEW_MIN_AGE_SECONDS`, `FIREBASE_LOGIN_MAX_AGE_SECONDS` (a stale Firebase sign-in is refused, audit §100(1)).
- **On production `main`:** `2944e2e`, `79b43b7` (1a-1), `203e8e9`, `9025a52` (1a-2). Strict is off and `JWT_EXPIRES_IN` is still `10d`. Planned after clean logs (about 22 Dec): strict on, then `90d`.
- **1a-3 subscription table (live on production 2026-12-20):** `subscriptions` keeps history; one live row per user via the VIRTUAL generated column `live_user_id` (UNIQUE; user_id only while created/trialing/active/pending); plain index `subscriptions_user_id`; `trial_days`, `last_synced_at` added. `main` `ff4d00f` (`develop` `9fcb3f0`), migration `20261220000001-subscriptions-history-live-user.js`. Every premium reader uses the one rule `pickCurrentSubscription` (`src/utils/subscriptionSelection.util.js`); never `findOne` by userId. Detail: master plan.
- **1a-4 subscription rules + payment-path audit fixes (develop only, Railway dev; NOT on production; no migrations):** `71ec91a` (rules), `452104d` (refund of an unrecorded payment, e.g. the ₹5 mandate verification charge, is accepted), `938613e` (`refund.failed` warning). **Phase A `0d615cb`:** a confirmed charge (`charged` with a payment, not stale) always moves `current_period_end` forward, even after `cancelled`/`completed` (status kept); `activated` and reconcile's `active` change the status only; unmatched or malformed webhook events are stored, answered 200 and log one id-free `[subscription-sync] WARNING`; a refund never moves back from `refunded`. **Phase B `1977583`:** grace `GRACE_DAYS` (unset = 3, 0 = none, invalid = 3 + one `[grace-days]` line), applied only inside `computeIsPremiumNow` to trialing/active/pending; cancelled gets no grace; the revoked marker (A2, below) is checked first there.
- **Phase A2/A3 and follow-ups (2026-12-21; `develop` only, live on Railway dev; NOTHING of this or of 1a-4 is on production):** `499e140` (A2/A3), `800cdd2` (customer fix), `12d3d77` (trial start), `59e761e` (revoke warnings, notes). **Production needs migration `20261221000001-subscriptions-revoked-at.js` run FIRST, before any of this code** (the model selects `revoked_at`; it has run on dev only).
  - **Cancel is always immediate at Razorpay** (created, trialing, active, pending, halted); the user keeps access until `current_period_end`, no grace. "Cancelled" is only said once Razorpay confirms; otherwise 503 try again / 409 refused. **Never use cancel at cycle end:** Razorpay refuses it during a trial ("no billing cycle is going on"), and in a paid month it is accepted but invisible (no event, API and dashboard still show the next charge).
  - **halted** keeps premium until the period end, no grace.
  - **`revoked_at` beats every status and date.** Set only by `scripts/revoke-subscription.js` (`--support-id` / `--user-id`; support only, no route): cancels at Razorpay first, then marks ALL the user's rows; premium goes off at once and a late charge is saved with one WARNING but gives no access. Run it only after a refund that should end access, **never for a double charge** (refund that one payment only; a refund alone never changes access). It lists payments and refund status **from our database** and warns, but does not block: check the dashboard too. No undo command: clearing `revoked_at` by hand gives access back until the period end, but the Razorpay cancel cannot be undone (never tested).
  - **Lost-payment fix:** a charge on an old row while another row is live is saved (status kept, WARNING); an event counts as a duplicate only if its id is really stored.
  - **Start again:** Subscribe on a halted, fully over or revoked subscription cancels the old one at Razorpay first, then creates a new PAID one (no trial). Cancel fails → nothing is created.
  - **Customer fix:** `fail_existing` must be the TEXT `'0'` (the number 0 is ignored → 400 "Customer already exists"); a saved customer id is reused. Name and email are left out when missing (phone-only users work). A failed create answers 503 `SUBSCRIBE_TRY_AGAIN` / 409 `SUBSCRIBE_REFUSED`, never a generic 500.
  - **A trial runs its full length from the approval:** trial end = approval time + `trial_days`, never after Razorpay's first charge; `start_at` has a 30-minute margin (`TRIAL_APPROVAL_MARGIN_SECONDS`); an unfinished checkout older than 10 minutes (`CREATED_REUSE_FOR_MS`) is cancelled and replaced, trial kept if still eligible. Known gap: a Checkout left open past the margin gives a shorter trial, so the app screen should close Checkout after 15–20 minutes.
  - **Razorpay `notes`** on new subscriptions: `support_id`, `environment` (`dev`/`production`). For people only: **no code may read notes** to find a user or give access (a test enforces it); users are found only by the Razorpay subscription id (refunds: payment id) on our own rows.
  - **For the app screens:** ignore `trialDays` when the create answer has `alreadyPremium: true` (it is the old row's value).
- **Final dev test pass (2026-12-21, test mode, test users 96–100):** passed with real Razorpay events: cancel in trial, in a paid month and while pending; failed charges to halted; start again in one tap, then ₹199 paid and premium back; phone-only Checkout; full trial from approval; replacement of an old checkout; revoke of a cancelled and of a live subscription. **Signed (hand-made) events only, so still on the live-test list: every ₹199 refund (partial and full; the dashboard refuses refunds in test mode) and the late charge after a revoke.** Not seen yet: a trial turning into a paid month by itself (user 18 on 23 Dec ~18:02 IST, user 98 on 24 Dec 21:52; do not touch either), premium ending on time after a cancel (user 100, 24 Dec 23:03), a second-month renewal, the notes in the dashboard. Suite: 1,585 tests.
- **Phase C (guards) is COMPLETE on dev: C1 + C2 `11aa599`, C3 `b51cffb`, C4 `56ee681`, C5 `bd16357`, C6 `640037d` (`develop`; no migrations; NOT on production). C1 + C2:** C1: any failure in the webhook handler answers 500 (Razorpay sends it again) and can no longer end the API process. C2: every Razorpay call goes through `callRazorpay` (`src/utils/razorpayCall.util.js`): 20 s total, id-free errors that keep the cause, one retry after 1 s (timeout, no answer, 429) for cancel and fetch only, **never on a create**; `razorpay` pinned to exactly 2.9.8 (the time limit uses an internal part of the SDK). **C3 `b51cffb` (`develop`, 2026-12-21):** Subscribe takes at most 45 s in total, starts no Razorpay step with less than 20 s left, and at most 4 run at once per server (one more gets `SUBSCRIBE_TRY_AGAIN`).
  - **C4 `56ee681` (`develop`, 2026-12-21), key-mode guard** (`src/utils/razorpayKeyMode.util.js`): production accepts only a `rzp_live_` key, dev (and a laptop on the dev or a local database) only `rzp_test_`, anywhere else none. A wrong or missing key refuses every Razorpay call (Subscribe and Cancel: 503 `SUBSCRIPTIONS_UNAVAILABLE`) and **never stops the server**; one `[razorpay-key]` line at each start; webhooks, renewals and access keep working. It cannot see the mode of the plan id or the webhook secret: **at launch change all four together** (key id, key secret, webhook secret, plan id).
  - **C5 `bd16357`, rate limits** (per logged-in user, in memory, so per server and reset on deploy): Subscribe 20 an hour, Cancel 10 an hour, separate counters, 429 with code `RATE_LIMITED`; Status has no 429 limit (C4 throttles its own Razorpay checks instead, below); **the Razorpay webhook has no limit, on purpose** (renewals come in bursts).
  - **C6 `640037d`, safe logs:** never print an error object (it can hold SQL, a request body or keys); use `describeError(error)` (`src/utils/describeError.util.js`): one masked line with name, codes, message and place. The reconcile script shows positions (`2/7`), no ids.
  - **C2 must not go to production without C3, C4 and C5:** they go together. About C3: alone, a slow Razorpay could hold a Subscribe's row lock and database connection (1 of 10) for about 143 s.
  - **For the app screens:** Subscribe and Cancel need an app wait of about **60 seconds** and **no automatic resend**. Today `apiClient` gives up after 10 s and sends the request again to the fallback address, so a slow success can look like "Network error".
- **Phase D (privacy of stored Razorpay data), D1 to D3 `76f0242` (`develop`, 2026-12-22; NOT on production):** **production needs migration `20261222000001-payments-payer-details-and-redacted-events.js` run BEFORE this code** (after `20261221000001`; both have run on dev only). Should be live before the live Razorpay webhook is switched on.
  - **`payments`** has `payer_email`, `payer_contact`, `bank_reference` (RRN), `upi_transaction_id`, filled from the payment itself (`src/utils/payerDetails.util.js`), all optional. **Never log them, never put them in an app answer, never use them to find a user** (a test lists the only files that may name them). UPI handle, card and bank account details are never stored.
  - **`subscription_events.raw_payload`** is a redacted copy built from a KEEP list (`src/utils/webhookRedaction.util.js`, marker `redaction: 1`); new Razorpay fields are dropped by default. Processing still uses the full event. If code starts reading a new event field, add it to the list. Never delete an event row: its event id stops duplicates.
  - **D4 done on dev 2026-12-22** (`bf567df`, `scripts/clean-webhook-payloads.js`; development only, dry run by default, `--apply` asks for the typed word; safe to run twice): 5 payments filled, 91 of 96 events redacted, checked read-only. Production not done: first count its events (with the founder's OK; there may be none).
  - **Still to clear on dev:** (1) the 5 events of users 18 and 98, left out by `HELD_USERS` in the script: once their trial tests are over (23 and 24 Dec) and the founder says so, empty that list and run it again; (2) two backups with personal data, `archive/development-webhook-payloads-backup-2026-12-21T19-00-29-288Z.json` and `…T19-11-21-667Z.json`: delete from 29 Dec, **only when the founder says so**. Backups go in `archive/`, git-ignored since `680b7e9`.
  - **D5 (emptying payloads older than 90 days) was DROPPED on 22 Dec:** stored events keep their redacted copy.
- **Two known problems, not fixed yet (found 2026-12-22):**
  - **For Phase E:** `payment.failed` may not be recorded. Our code finds the row by a `subscription_id` on the payment, but none of the 16 real payment parts we have stored carries one. Unproven: no real `payment.failed` event has been seen. `pending` and `halted` do work.
  - **For the account-deletion task:** FIXED on dev by the RESTRICT migration (below, `e09983d`); on production deleting a `users` row still deletes that user's `payments` and `subscriptions` rows (CASCADE) until that migration runs there with the rollout. Guest deletion: §162.
- **Phase E, E1 to E3 (`develop` only, 2026-12-26; NOT on production; no migrations):**
  - **E1 `009edce`, Stories premium (1a-5):** `applyStoryLocks` and `getStoryState` ask `getSubscriptionStatusForUser` (so `computeIsPremiumNow` decides); a premium user (guest or phone) gets every episode and single story unlocked with its audio, and `POST /story-unlocks` answers `already_playable` and writes no row. Only `isPremium === true` counts; a failed check = not premium (one masked `[story-lock]` line). Everyone else unchanged; the Home preview unchanged.
  - **E2 `bc545c7`, `scripts/reconcile-report.js`** (`npm run reconcile:report -- --target DEVELOPMENT`): READ ONLY (own MySQL connection with `SET SESSION TRANSACTION READ ONLY`, no payer columns read), Razorpay only fetched (`fetchSubscription`, `fetchAllInvoicesForSubscription` (every page, 100 a page, page cap), `fetchPayment`) through `callRazorpay` and the key guard. Each row by its own Razorpay id; live and halted rows every run, ended rows (cancelled, completed, expired) for 90 days after they ended (later of cancelled_at and the period end, else updated_at), at most weekly (`last_synced_at`). Findings: STATUS_DIFFERS, RAZORPAY_LIVE_WE_CLOSED, PAUSED, ACTIVE_NO_PERIOD_END, PAID_INVOICE_NO_DATES / _NO_PAYMENT, MISSED_PAYMENT (with refund status), CHARGE_ON_REVOKED_ROW / _ON_REPLACED_ROW / _AFTER_CANCEL, PAYMENT_ON_OTHER_ROW / _USER, PERIOD_END_BEHIND, TRIAL_OVERDUE (trialing + Razorpay authenticated, trial end over 30 min ago), INVOICE_UNPAID (our row or Razorpay active, the latest started invoice not paid), FOREIGN_INVOICE, TWO_LIVE_ROWS, DOUBLE_PAYMENT_PERIOD, PAID_NO_ACCESS. Positions and our user ids only. Dev leaves out 18, 98, 82-94; `--include-test-users` brings back 18 and 98 only (dev only). Rules `src/utils/reconcileReport.util.js`.
  - **E3 `d65fd2a`, `scripts/reconcile-apply.js`** (`npm run reconcile:apply`): the same report plus `> would write:` lines; writes only with `--apply` + the typed environment name; **production refused, even a dry run**. Writes ONLY: (a) a missed payment on the row it was paid on (payer details via `payerDetailsFrom`, refund status copied, billing period from the invoice, paid time = the payment's own time, then the invoice's, then the run's) and the period end FORWARD to what was paid on that row (also for a payment we already have); never on a revoked row (payment saved, warning, no access); a cancelled or replaced row stays closed, gets the paid period, one warning; (b) status forward only: created -> expired, trialing/active -> pending, trialing -> active only with a payment saved in the same run; (c) `last_synced_at`. **Report only:** halted/cancelled/completed mismatches, paused, created -> trialing/active, a row we closed that Razorpay can still charge, INVOICE_UNPAID, TRIAL_OVERDUE, two live rows, double payments. Safety: no triggers on the two tables; backup + undo SQL in `archive/` before any write; one transaction per row (row locked and re-read, the payment looked up again in case a webhook saved it); every statement exactly 1 row; after-checks re-read and re-analyse. **The stamp alone keeps `updated_at`; real changes move it.** Rules `src/utils/reconcileApply.util.js`. `reconcile-apply.js` is on the D2 guard list (its one INSERT saves the payer details).
  - **Dev proof (2026-12-26):** apply wrote 16 rows, 0 skipped, after-checks 16/16: users 6 and 14 created -> expired (unfinished checkouts Razorpay had expired, `updated_at` moved); the other 14 rows stamp only, `updated_at` unchanged; premium unchanged for all (on: 29, 81, 95). User 29's one payment was backed up, deleted (with `last_synced_at` reset) and restored by E3: every field identical except the new id, created/updated time and the paid time (14 s, the invoice's; fixed since to the payment's own time). Period end still 21 Jan 00:00 IST, premium on, 16 payment rows. Then a dry run planned nothing real.
  - **Dev findings left as they are (report only):** user 81 INVOICE_UNPAID (Razorpay moved the trial to active but never collected the first Rs 199; premium only through grace, to about 27 Dec 19:04 IST); users 18 and 98 TRIAL_OVERDUE (Razorpay still in trial and made no invoice: test mode does not charge after a trial, so "a trial turns into a paid month" stays on the live-test list).
  - **`scripts/reconcile-subscriptions.js` removed in `ce6963b`** (with its test and npm script).
- **E4 (failed payments, `payment_failures` + daily matching) is DEFERRED (26 Dec)** until the live test shows a real `payment.failed`. The webhook already stores every signed `payment.failed` in full (redacted D3 copy, answered 200, no status change), so nothing is lost meanwhile; dev has never received one (test mode created no failed payment; the pending/halted events carry no payment). The plan is agreed (table with RESTRICT keys, match by invoice then a one-user customer, erase script `payment_failures: 'refuse'`, migration `20261226000001-create-payment-failures.js`). **Production rollout list:** the live webhook has `payment.failed` ticked, and the handler keeps storing it.
- **E5 (= D5) DROPPED.**
- **E6 `8bed0e3`, the daily job `subscription_jobs` (`develop` only; NOT on production):** Railway cron service on dev, created by the founder on 26 Dec; `Dockerfile.subscription` (selected with `RAILWAY_DOCKERFILE_PATH=Dockerfile.subscription`; hand-picked files, a test fails when a new `require` is missing), cron `0 1 * * *` UTC = **06:30 IST**; the service has the same database, Razorpay (dev: test key) and `FIREBASE_SERVICE_ACCOUNT_JSON` variables as the API, plus `SUBSCRIPTION_JOBS_MODE` and `SUBSCRIPTION_JOBS_APPLY_KINDS`. `scripts/subscription-jobs.js` (rules `src/utils/subscriptionJobs.util.js`) runs the E2/E3 reconcile; Razorpay is only read.
  - **Modes:** `SUBSCRIPTION_JOBS_MODE` unset or `report` = read only (the default, not even the stamp); **exactly `apply`** = writes; anything else = `FAILED stage=config`. In apply mode only the kinds named in `SUBSCRIPTION_JOBS_APPLY_KINDS` are written (`MISSED_PAYMENT`, `PERIOD_END_BEHIND`, `EXPIRE_CHECKOUT`, `MOVE_TO_PENDING`, `TRIAL_TO_ACTIVE`, comma list); **unset or empty = nothing written**; an unknown name fails the run, never widens it. **Founder decision: it stays report-only until the founder changes it, and not before a week of clean report runs.**
  - **One run at a time:** MySQL `GET_LOCK('bhav_subscription_reconcile')`, shared with `reconcile-apply.js --apply` (held = one SKIPPED line, exit 0).
  - **Pace and caps:** rows never checked first, then the oldest stamp; rows checked in the last 20 h wait; at most 2,500 rows; at most 4 Razorpay calls a second (a 429 waits 30 s and halves the pace; 3 in a row stop the run); no new row after 25 min; the process ends at 40 min (`FAILED stage=timeout`).
  - **Exit 1 (Railway's failure email) only** for a real failure (`FAILED stage=config | razorpay-key | run | timeout`) or the five findings `PAID_NO_ACCESS`, `TWO_LIVE_ROWS`, `DOUBLE_PAYMENT_PERIOD`, `CHARGE_ON_REVOKED_ROW`, `RAZORPAY_LIVE_WE_CLOSED` (ATTENTION; worked out again after any writes). `INVOICE_UNPAID`, `TRIAL_OVERDUE` and `PAUSED` are counts only. One summary line, no ids.
  - **Backups (apply mode):** create-only to private Storage `backups/subscription-jobs/<environment>/`, read back before any write, no payer details.
  - **Production refused in the code** (`PRODUCTION_ALLOWED = false`); dev always leaves out users 18, 98 and 82–94.
  - **Done on dev (26 Dec, founder):** first run SUCCESS with checked=0 (every row inside the 20-hour window); the deliberate failure test (a typo in the mode) gave `FAILED stage=config` and **Railway's failure email arrived**; typo removed, SUCCESS again. **Still due:** the proof run that really reads Razorpay on Railway, "Run now" once after **27 Dec 11:20 IST** (expect `SUCCESS mode=report`, checked=1, `INVOICE_UNPAID` 1, user 81).
- **C4 `df82cc6`, status asks Razorpay about an unfinished checkout (1a-5; `develop` only; NOT on production; no migration):** `GET /subscription/status` asks Razorpay **only** when the user's current row is `created` or `active` with no period end (open item 48), never for a revoked row; everyone else gets the old answer with no Razorpay call. Reads only (the subscription; for an `active` one its invoices and the one payment) through `callRazorpay` and the key guard.
  - **Access only from a confirmed charge or a trial start;** Razorpay `active` alone never gives premium. Every change is saved through the **webhook's own handlers** in one transaction (row lock, forward only, never shortened): a confirmed first charge as `subscription.charged`, the rest via `syncFromFetchedSubscription`. Revoked rows stay without access; cancelled or expired rows are never reopened.
  - **Limits:** at most once per row every **10 s** and **20 times per user per hour** (in memory, reset on deploy); **4 s in total** for the Razorpay part; **never 429 and never a 500 because of Razorpay**: on a timeout, 5xx, refused key, not found or a database error it answers 200 from our records, nothing changed, one masked `[subscription-status]` line. No ids, payer details or notes in answers or logs.
  - **Fields:** `checkout` (`open` | `confirming` | `confirmed` | `expired` | `not_found` | `null`) and `checkoutChecked` (Razorpay asked on this call); the old fields unchanged. Files `src/utils/checkoutStatus.util.js`, `src/services/checkoutStatus.service.js`. The daily job reports the same gap as `ACTIVE_NO_PERIOD_END` (+ `MISSED_PAYMENT` and `PAID_NO_ACCESS` when it was paid).
  - **For the app screens (not built):** when Checkout closes, save the pending checkout on the phone; check status every ~3 s for about 60 s (safe: the 10 s throttle answers the other polls from our records); stop on `confirmed` (premium), `expired` or `not_found`; keep going on `open` / `confirming`; after about 60 s show a calm "still confirming, this will update by itself" message and carry on by itself; while a checkout is pending, check once when the app opens or returns to the front; clear it after a final answer or after 24 hours; access only from `isPremium`, never from `checkout`. **No "Check again" button.** Status answers within about 5 s, so the usual 10 s app timeout and resend are fine here (unlike Subscribe and Cancel).
  - **Founder wording rule:** "you weren't charged" **only** for `expired`; for `not_found` neutral wording ("we couldn't find this checkout"): we only state what Razorpay confirmed.
- **RESTRICT migration `e09983d` (`20261227000001-restrict-deletes-of-payment-records.js`; run on dev 26 Dec; NOT on production):** `payments.user_id`, `payments.subscription_id`, `subscriptions.user_id` and `feeds.user_id` are now `ON DELETE RESTRICT` (`ON UPDATE CASCADE` kept; new names `fk_payments_user_id`, `fk_payments_subscription_id`, `fk_subscriptions_user_id`, `fk_feeds_user_id`): deleting a user or a subscription row can no longer remove payment records, and deleting user 2 can no longer remove the content library. MySQL refuses such a delete; deal with the rows on purpose first. No code deletes users, subscriptions or payments (a feed "delete" only sets `status`), so nothing in the code changes; the other user tables stay CASCADE. The migration reads the real names first, checks all four before changing anything, can be run again after a stop; down restores CASCADE.
  - **Production (read-only look, 26 Dec):** the four are CASCADE with names `payments_ibfk_1`, `payments_ibfk_2`, `subscriptions_ibfk_1`, `feeds_ibfk_1`; `feeds` also has `deity_id` (SET NULL) and `series_id` (RESTRICT, `fk_feeds_series_id`), which the migration ignores (dev has the same six). Production later, with the rollout: a successful `db_backup` first, `cherry-pick -x` to `main`, `migrate-production.js --to 20261227000001-restrict-deletes-of-payment-records.js` (no model reads it, so before or after any code).
  - **Quirk:** `migrate-development.js` prints "Using environment production". That is only sequelize-cli's settings block (the script sets `NODE_ENV=production` on purpose to use Railway's values and TLS); **trust the `Target:` line with the host `metro.proxy.rlwy.net`, never the label.** The script refuses anything but Railway development on that host.
  - **Production rollout migrations, in order, now three:** `20261221000001-subscriptions-revoked-at`, `20261222000001-payments-payer-details-and-redacted-events`, `20261227000001-restrict-deletes-of-payment-records` (`20261208000001`, the OTP test, is dev only and never goes to production).
- **Ad gates and premium (checked 26 Dec):** only rewarded ads exist (no interstitials, banners or app-open ads); an ad loads only after the server says "locked" for that action; every gate asks the one rule (`getSubscriptionStatusForUser` -> `computeIsPremiumNow`, grace included) on each request; the app's own `isPremium` is never used to skip or show an ad. Wallpaper/ringtone download, share, view: OK. Rashifal: OK (status at most 15 s old).
  - **Gap A:** Stories on production ignore premium (premium users still get story ads) until E1 (`009edce`) goes to production with the subscription code. Backend only. **Must be live before the first real subscriber.**
  - **Gap B (MANDATORY, founder: "a big one"):** app OTA with the premium screens: whenever the status answer flips premium either way, refresh the Stories lists (`invalidateQueries(['stories'])`) and the Rashifal status (`invalidateRashifalStatus`); also on app return while a checkout is pending. Without it a just-premium user with a loaded Stories list is offered a needless ad, and a loaded list keeps working links after premium ends until a refresh.
- **Test finding (26 Dec):** "Charge this now" in the Razorpay test dashboard **failed** on user 18's six-day-old mandate (test card tokens last about 3 days). No more investigation on that mandate. A possible later retry: a charge test on a fresh test subscription within 3 days of its approval. **Stay on the live-test list:** a trial turning into a paid month by itself, a second-month renewal, a real refund, a real `payment.failed`.
- **Standing facts:** Railway emails the founder on a failed cron run (exit 1): seen for Rashifal and confirmed for `subscription_jobs`; there is no email code of our own. The read-only production foreign-key look is `D:\bhav_bhakti_Claude_docs\prod-fk-look.js` (one SELECT on `information_schema` after setting the session read only; refuses anything but production; prints names and rules only; run from `bhav-bhakti-be`). **The dated later-checks list lives in `D:\bhav_bhakti_Claude_docs\Bhav_Bhakti_Phase_E_Progress_And_Later_Checks_2026-12-26.md`** (read it there; not copied here). Suite: **2,274 tests**.
- **Not built yet, in order:** E4 when a real `payment.failed` is seen; F (optional). Audit and live-test ledger: `D:\bhav_bhakti_Claude_docs\Bhav_Bhakti_Payment_Review_Open_Items_2026-12-20.md` (§8, §10) — **nothing counts as tested if it was only checked with hand-built events.**
- **Payment rules:** Razorpay is the source of truth; never give access without a confirmed charge or a trial start; premium is decided only in `computeIsPremiumNow` (design rule F5, keeps the door open for credits); the founder runs every deploy, migration, OTA and build.
- **Rules:** never write `last_used_at` (or anything per request) on `users`: its update trigger copies the row into `user_history`. Never log tokens, session ids or the session SQL. `JWT_EXPIRES_IN` must be typed like `90d`, never a bare number (read as milliseconds). §2's "10-day expiry" is being replaced by this work.


## 162. Guest account deletion (live 2026-12-24)

- **Tool:** `scripts/erase-guest-account.js` (`develop` `040ad7a`; nothing on `main`: it runs from the laptop, nothing deploys). Plain SQL, no models (develop's models read dev-only columns), so it runs on production from a `develop` checkout. One guest per run, by Support ID.
  - Dev: `node scripts/erase-guest-account.js --target DEVELOPMENT --support-id G…` (`--apply`, optionally `--confirm DEVELOPMENT`).
  - Production: `db_backup` "Run now" first, then `$env:RAILWAY_TOKEN = $env:RAILWAY_TOKEN_PROD`, `railway run --service MySQL -- node scripts/erase-guest-account.js --target PRODUCTION --support-id G…` (dry run), then the same with `--apply` (type `PRODUCTION`), close the window. The founder runs every apply.
- **What it does (one transaction):** deletes the activity and profile rows (`feed_likes`, `feed_downloads`, `feed_shares`, `ad_unlocks`, `story_unlocks`, `rashifal_unlocks`, `horoscope_read_history`, `horoscope_feedback`, `user_profiles`, `user_zodiacs`, `otp_logs`); revokes every session (`revoke_reason` `account_erased`; an earlier logout keeps its own) and blanks its IP, user agent, location and device type; clears the users row's personal fields **and `guest_install_hash`** and sets `is_active = 0`; deletes `user_history` **last** (the users update trigger writes one more copy). The row, its id and its Support ID stay. **Never delete the users row** (the delete trigger copies the row into `user_history`; on production `feeds.user_id`, `subscriptions` and `payments` still CASCADE until the RESTRICT migration runs there; on dev MySQL refuses such a delete, §161).
- **Guards:** refuses non-guests, a phone number or `firebase_uid`, role other than `user`, user 2 (dev also 18 and 82–100), and anyone with rows in `subscriptions`, `payments`, `subscription_events` (through their Razorpay subscription ids) or `feeds`, which it never touches. Reads the real structure first: an unknown table or foreign key referring to users, or any trigger besides the three on `users`, refuses; a known table missing on the target is skipped and listed. Dry run by default (ends with SAFE TO APPLY / DO NOT APPLY); `--apply` re-reads with the rows locked, stops if anything changed since the dry run, writes the backup with undo SQL to `archive/<target>-guest-erasure-backup-user<id>-<time>.json` (git-ignored, never overwritten), checks each write's row count and re-checks after the commit (8 checks). A second run says "Already erased" and writes nothing. Tests `scripts/__tests__/erase-guest-account.test.js` (42, including a fake database with the users trigger; 25 mutations killed).
- **Why sessions are revoked, not deleted, and the fingerprint is cleared in the same transaction:** with `SESSION_ENFORCE_STRICT` off, a token whose session row is missing still passes; a revoked one always gets 401 `SESSION_REVOKED`, before the inactive check. On that 401 every app build that can hold a guest token (`1a1c274`, `adeeee0`, `production`) silently starts a guest with the same install id; with the fingerprint cleared it gets a NEW guest row and Support ID (201) and the erased row is left alone. A kept fingerprint would give 403 `GUEST_INACTIVE` and leave the app on the Retry screen. Name, email, birth date, likes and unlocks come from the server, so the new guest sees none of them (only in-memory lists until a refresh or restart). Needs `GUEST_LOGIN_ENABLED` ON.
- **Done on production, 24 Dec 2026, `db_backup` taken first, 8 of 8 checks OK each:** GKUVC6L (user 1002) about 20:00 IST: 22 ad unlocks, 35 shares, 1 Rashifal unlock, 1 profile, 4 history copies, 3 sessions; GR565S4 (user 782) about 20:03 IST: 3 history copies, 2 sessions. The applies deleted 5 and 4 `user_history` rows, one more than the dry runs showed (the users update writes one more copy, which is then deleted too); every other count matched. Dev test: scratch guest 75 (`GWLSR33`). The two request emails are kept as the record of the request.
- **Founder decisions (24 Dec):** Support ID kept on the erased row; activity rows deleted; payments, subscriptions, subscription_events and feeds never touched; **nothing done for Google Analytics, the BigQuery export, Crashlytics, AdMob/Meta advertising IDs, Railway or Storage logs, or database backups** (no backup period is promised to users, so no restore list is kept); the script's backup files in `archive/` hold personal data and are deleted 2 days after a run (the production ones on 26 Dec 2026); **paid users are never erased with this tool**: manual, by email, after cancelling at Razorpay.
- **Not done yet:** the real-phone `.dev` test (erase a fresh `.dev` guest, then check the phone silently becomes a new guest: warm, cold start, reinstall, once with strict on). The payments RESTRICT migration is built and run on dev (§161, `e09983d`); production with the rollout.
