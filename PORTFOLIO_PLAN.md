# Portfolio plan

Source of truth for the portfolio redesign. Update with every change.

## Phase 1 — Setup
- [x] Point git remote to `Jhasmitha-D/portfolio` (2026-12-18)
- [x] Install `gsap`, `@gsap/react`, `lenis` (2026-12-18)
- [x] Push original project to GitHub (2026-12-18)
- [ ] Connect `Jhasmitha-D/portfolio` in Vercel (Project → Settings → Git) so every push deploys
- [ ] Confirm a push shows up on the live site

## Phase 2 — Content
- [x] Replace `public/Jhasmitha_D_CV.pdf` with the new one-page CV (2026-12-18)
- [x] 48-second muted OD-Pass demo clip, `public/od-pass-demo.mp4` (2026-12-18)
- [ ] Check the OD-Pass clip: the appeal sender's email is visible — blur or cut if it is a real person's
- [x] All content in one file, `src/data/portfolio.js` (2026-12-18)
- [x] Projects from both GitHub accounts, plus OD-Pass, Recruitment system, Clock Multiplier, ShieldLink (2026-12-18)
- [x] Rename FullStack_1 to "Internship Application Portal" on the site only (2026-12-18)
- [x] Fix Profile Manager link (was `JhasmithaD/Internship`, now `Jhasmitha-D/Profile-Manager`) (2026-12-18)
- [x] Skills updated to match the CV and repos, including Zoho Creator (2026-12-18)
- [ ] Optional: a more relaxed photo on a plain background for the About arch
- [ ] Update RAG blurb and remove "In progress" once retrieval and answering are done

## Phase 3 — Design and animations
- [x] Single scrolling page, navy / silver / orange / purple theme, Monoton for the name (2026-12-18)
- [x] Lenis smooth scrolling (2026-12-18)
- [x] Hero: disco lines draw in, name drops in letter by letter, spreads and fades on scroll (2026-12-18)
- [x] About: photo arch opens upward and goes from tint to colour, summary lights up word by word (2026-12-18)
- [x] Experience: timeline line grows, roles slide in (2026-12-18)
- [x] Featured work: pinned section, cards scroll sideways with parallax (stacked on mobile) (2026-12-18)
- [x] More work: tabs per category, cards rise in a wave (2026-12-18)
- [x] Skills and achievements: staggered reveals (2026-12-18)
- [x] Contact: lines sweep in and meet, heading rises in (2026-12-18)
- [x] Nav hides on scroll down, reading-progress bar (2026-12-18)
- [x] CV pop-up preview with Open and Download, before downloading (2026-12-18)
- [x] Reduced-motion users get a still page (2026-12-18)
- [x] Decided: no background music (2026-12-18)
- [ ] Check on the real site: Monoton width, phone layout, PDF preview on phones

## Phase 4 — Clean-up and security
- [ ] Change the MongoDB URI and JWT secret leaked in `Profile-Manager/.env`, then remove the file from the repo
- [ ] Change the Supabase keys leaked in `notes-sharing-system/.env`, then remove the file from the repo
- [ ] Delete old unused files: `src/pages/*`, `src/components/{Contact,Skills,ProjectCard}.jsx`, `src/data/projects.js`, `src/App.css`, `src/index.css`
- [ ] Delete `.git/portfolio.bundle` and `.git/libs.tgz` (temporary copies)
- [ ] Remove unused packages `framer-motion` and `react-router-dom`

## Testing notes
- 2026-12-18: built with esbuild and checked in headless Chrome at 1440×900 and 390×844. No JS errors. Animations, pinned section, tabs and CV pop-up work. Monoton could not load in the test (no internet), so the real name width still needs a look. A full `vite build` has not been run.
