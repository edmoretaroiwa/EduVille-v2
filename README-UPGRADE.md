# EduVille professional redesign pack

Target repository: `edmoretaroiwa/EduVille-v2`  
Target branch (manual workflow): `feat/eduville-professional-redesign`

## What this package changes
- Replaces the homepage (`index.html`) with a responsive, professional learning-platform landing page.
- Adds a new homepage design layer at `assets/css/eduville-professional.css`.
- Adds a light/dark theme switch at `assets/js/eduville-professional.js`.
- Keeps the existing navigation, Supabase configuration, homepage statistics, video loading, and authentication scripts connected.
- Keeps existing destination pages and feature URLs; it does not delete or rewrite those pages.

## Important scope note
This is the **homepage + visual foundation release**, not a claim that every internal dashboard, lesson page, PDF workflow, database function, or AI feature has been rebuilt. Those pages are intentionally left intact in this first safe package so their working functionality is not overwritten without page-by-page testing.

## Upload instructions (GitHub website or mobile)
1. Open `https://github.com/edmoretaroiwa/EduVille-v2`.
2. Create a new branch from `main` named `feat/eduville-professional-redesign`. Do not commit to `main`.
3. In that branch, replace the root `index.html` with this package's `index.html`.
4. Upload `assets/css/eduville-professional.css` to `assets/css/eduville-professional.css` (create folders only if they do not already exist).
5. Upload `assets/js/eduville-professional.js` to `assets/js/eduville-professional.js`.
6. Do not delete or replace `assets/js/nav.js`, `assets/js/config.js`, `assets/js/app.js`, `assets/js/auth.js`, `assets/js/library-core.js`, or the existing service worker.
7. Open a pull request from `feat/eduville-professional-redesign` into `main`. Review the preview and test before merging.

## Preserved integration points
The new homepage retains the IDs used by the existing `app.js`:
- `stat-students`
- `stat-courses`
- `stat-lessons`
- `stat-papers`
- `latest-videos`

It also retains `nav.js`'s `.navbar`, `.nav-links`, `.logo`, and footer hooks, plus `.btn-login` for `auth.js`.

## Before publishing
- Test the homepage on a phone and desktop.
- Test the theme switch and page refresh.
- Test the menu drawer and login/logout state.
- Confirm stats and latest videos load from Supabase.
- Test Courses, Past Papers, PDF Library, Practice, AI Tutor, Videos, Signup, Login, Privacy and Terms links.
- Check browser console for errors.
- Confirm `https://eduvillelearning.africa/` and the canonical URL match your hosting setup.

## Research-led design decisions
- Mobile-first layout and compact page structure for lower-bandwidth access.
- Clear typography, visible focus states, skip link, semantic sections and reduced-motion support.
- Light and dark themes.
- Distinctive academic green, warm gold and calm neutral palette.
- No new paid service, framework, database schema or secret key is introduced.
