# Status

## Scheduled blog posts until AdSense re-review (2026-12-29, branch claude/project-thread-1z5rxz)

**Goal:** publish 1-2 quality posts a week (no bursts) until the AdSense Request review, without manual work each week.

**Decision:** option A (coordinator applied the recommended pick 2026-12-29 after the owner asked for the next set of blogs): write all posts now, one review, auto-release. Reason: one review, nothing to merge weekly, Google only sees each post on its date.

**Built:** content/blog-scheduled.ts (7 posts), content/publish.ts (`isLive`: posts and changelog entries dated after the build day, UTC, are left out of the build; `PUBLISH_ALL=1` previews all), changelog entry per post, visuals per post, scripts/due-posts.mjs, .github/workflows/scheduled-publish.yml (00:30 UTC daily: if a post is due, commits a line to .github/publish-log.txt on main so Vercel rebuilds, waits until the URL returns 200, then IndexNow; fails loudly if not live after 15 min).

**Calendar:** Dec 30 image generators; Jan 2 will AI take my job; Jan 6 spot AI content; Jan 9 reinforcement learning; Jan 13 chatbot safety; Jan 16 AGI; Jan 20 vector databases.

**Checked:** type check + build pass; with PUBLISH_ALL all 7 render and all 49 internal links return 200; normal build (Dec 29) hides them everywhere (404, not in sitemap/RSS/llms/new/blog).

**Needs owner:** merge the PR (before Dec 30 00:30 UTC ideally; a later merge still publishes any past-dated post on that deploy). Request AdSense review around Jan 20-27.

## Gradient theme A (2026-12-29, branch claude/project-thread-3nlxjl)

**Goal:** restyle to the user's reference (coral-purple-blue gradient hero, flat illustration, bold sans, pill buttons, solid blue box) and fix the home headline layout shift (CLS 0.149 on slow phones).

**Decision (owner, 2026-12-29):** option A. Morning becomes "gradient day" (white pages, violet-blue ink); night keeps Midnight Ink colours with a deep dusk gradient hero. Reason: closest to the reference while keeping a calm dark mode for bedtime reading. Mockups B (gradient everywhere) and C (hero only) rejected; all in project files ai-in-bed-previews/gradient-theme/.

**Built:** one font, Plus Jakarta Sans via next/font (replaces Figtree, Fraunces, Newsreader); tokens --hero-grad and --feature; "Gradient theme (Dec 2026)" section at the end of app/globals.css; components/HeroScene.tsx (flat SVG, no JS) replaces HeroMoon on home; components/ScrollFlag.tsx sets html[data-scrolled] so the header is transparent over the hero only at the top.

**Checked:** build + tsc pass. Home CLS on throttled phone (4x CPU, 1.6 Mbps): main 0.149 night / 0.014 morning, branch 0.000 / 0.000. Lesson page 0.043 unchanged (known slide-in shift).

**Needs owner:** review and merge the PR.

## Traffic drop check (2026-12-29, branch claude/project-thread-b2j5ko)

**Goal:** find why traffic fell in late December and fix what we can.

**Found:** no deploy since PR #25 (prod 2026-12-08, Vercel success). Likely causes: holiday week; Google December 2026 core update (Dec 2-18); no new pages for 3 weeks; PR #25 noindexed 4 glossary pages that ranked on page 1 in Nov (Bias #1, Augmentation #1, Open-weight model #6, Temperature #10). Home page CLS 0.149 on a throttled phone was fixed by the gradient theme (above).

**Decision (coordinator, 2026-12-29):** write full 400+ word versions of those 4 terms so they are indexed again. Reason: recovers page-1 rankings without adding thin pages before the AdSense re-review.

**Built:** 4 entries in content/glossary-deep.ts (408-488 words each, updated 2026-12-29). Build + type check pass; all 4 are indexable and in the sitemap. Screens in project files ai-in-bed-previews/traffic-dec/.

**Needs owner:** Search Console Compare screenshot (last 28 days vs previous, Pages tab); review + merge PR; then GSC Request indexing for the 4 term pages.

## AdSense "Low value content" fix (2026-12-08, branch claude/project-thread-41yunf)

**Goal:** get AdSense approved after the 2026-12-08 rejection ("Needs attention: Low value content", ads.txt Authorized).

**Cause found (audit of 199 built pages):** 72 glossary term pages had ~40 unique words each (FAQ repeated the short answer and example) and carried ad slots; /compare hub 75 words; no contact page; ~half the site published Nov 26-Dec 7 on a ~2-month-old domain with little traffic.

**Decision (owner, 2026-12-08):** keep the 20 strongest glossary terms and expand them (400+ words each); the other 52 stay on /glossary but their pages are noindex, out of the sitemap and ad-free. Reason: removes thin pages without publishing another big batch.

**Built:** content/glossary-deep.ts (20 terms; adding an entry re-indexes a term), term page renders it + drops duplicate FAQ items; /contact (CONTACT_EMAIL in lib/site.ts, empty for now); footer + About link to Contact; /compare hub shows each pair's answer; /tracks gets "How to choose a track". Screens in project files ai-in-bed-previews/adsense-fix/.

**Needs owner:** merge PR; optionally give a public contact email; wait ~3-4 weeks, publishing 1-2 posts a week, then Request review in AdSense. Keep PR #15 (ad unit IDs) unmerged until approved.

## Home graphics, visual paths, Home jump + mobile shake (2026-12-07, branch claude/project-thread-qdil4o)

**Goal:** fewer walls of text on home; learning paths (level lists, tracks, 30-day plan, home first week) drawn as graphics; fix two bugs.

**Bugs fixed (verified on local build with Playwright):**
- Home click jump: `scroll-behavior: smooth` on html made Next's scroll-to-top animate, so its follow-up check scrolled the page down to "A night on AI in Bed" (~695px on desktop). Fix: `data-scroll-behavior="smooth"` on <html> (Next 16 opt-in). Now jumps straight to top.
- Mobile shake: home hero moon glow (inset -30%, flicker scale 0.99-1.04) poked 12px past the right edge on phones, so page width "breathed". Fix: `.hero { overflow-x: clip }`. Swept 19 pages at 390px: none wider than the screen.

**Decision (owner, 2026-12-07):** paths = mix: A constellation trail on level pages and track pages, C night-sky tiles on the 30-day plan and home first week (compact for 30 nights).

**Built:** components/PathView.tsx (trail/rail/sky; rail unused for now), lesson drawings from lib/lessonMotif.ts (title guess, else first card art). LessonList removed. Home: drawn stats, first week tiles, track cards show 4 lesson drawings, How it works drawings, Everyday/case studies/blog as picture cards (components/ArtTiles.tsx). Owner asked for clickable "A night on AI in Bed" steps: tapping a step jumps the phone loop to that scene (components/HomePreviewSteps.tsx, Web Animations currentTime) + "Try it" links. Home HTML 124 -> 204 KB raw (35 KB gzip); SVG <use> sprite would cut it but Safari/Firefox styling of use clones is unverified, so not done. Screens in project files ai-in-bed-previews/visual-paths/built/.

**Same-page links (2026-12-07):** tapping the logo, a nav link or a tab for the page you're on now glides to the top (components/SameLinkToTop.tsx, one document click listener in the layout; skips # links, new-tab and modifier clicks). Checked 7 nav links desktop + 5 tabs phone + footer logo.

**Popular section (2026-12-07):** home "Popular lessons and guides" is 12 picture cards (PopularGuides `pictures` prop; other pages keep the text list). Home HTML now ~227 KB raw.

**Known small issue:** lesson page has a tiny load shift (CLS 0.04) on the first slide in swipe mode.

## Treg plan + crawler files (2026-12-07, branch claude/project-thread-fo7xde)

**Goal:** pick the 2 best uses of the Treg data connector (SEO/SERP, keywords, backlinks, AI-answer checks, image gen) to improve the site; keep crawler/agent files current.

**Found:** sitemap, robots (15 AI crawlers named), llms.txt, llms-full.txt, per-page .md, RSS, IndexNow key all exist. Gaps: llms-full had no Compare pages; llms.txt didn't link About/editorial, RSS or sitemap. PR #19 put case studies in llms.txt only.

**Done in this branch:** Compare pages in llms-full.txt (compareMarkdown in content/compare.ts); case studies in llms-full.txt (caseMarkdown, with numbered sources); llms.txt gets its own Case studies heading + Interactive demos; Optional links About/editorial, RSS, sitemap. Build passes.

**Treg:** owner chose both plans; research run cost $0.13 (balance $0.87). Notes in project files ai-in-bed-research/treg-2026-12/notes.md. Big find: ChatGPT cites us #1 for "free open-source AI course with quizzes" but flags no licence.

**Owner chose "All six" (2026-12-07); built in PR #20:** LICENSE (MIT code) + LICENSE-CONTENT (CC BY 4.0), licence in schema (WebSite, Course, lessons), footer, About#license, llms.txt, README; /free-ai-courses at-a-glance table (coding/certificate/sign-up); Compare: AI vs ML vs DL (ai-nesting graphic) and agentic vs generative AI (new agent-loop SVG); home "first week" 7 nights from content/plan.ts + "one a night" copy; glossary 15 starter terms (starterTerms in content/glossary-examples.ts) + /glossary/cheat-sheet printable. Changelog entry 2026-12-08. Build passes; screenshots in project files ai-in-bed-previews/treg-round/.

**Decisions:** licence CC BY 4.0 content + MIT code (proposed; owner can change before merge). Re-run the ChatGPT check ~4 weeks after deploy.

**Needs owner:** review + merge PR #20; then GSC Request indexing for the 2 Compare pages and /glossary/cheat-sheet.

## Explain buttons, case studies, demo, home preview (2026-12-07, branch claude/project-thread-q9elsj)

**Goal:** adopt 3 ideas from the LearnML review: ✦ Explain this (pre-written, no live AI), real-company case studies (cited), a tiny in-browser AI demo loaded only on its own page. Plus a home "what to expect" preview.

**Decisions (owner, 2026-12-07):** home preview = A, drawn HTML/CSS phone loop (no video, both themes, reduced-motion safe). Case study layout = D, article with 4 fact tiles first, then problem, systems, timeline, results, limits, sources.

**Built (build + type check pass, screenshots in project files ai-in-bed-previews/explain-cases/):**
- Explain this: components/ExplainThis.tsx (sheet portalled to body, since an ancestor breaks position:fixed); content/explain*.ts covers all 173 cards; content/explain-terms.ts all 73 terms (lesson glossary sheets + term pages). @types/react-dom added for createPortal.
- Home: components/HomePreview.tsx (CSS keyframes, 15 s loop) + 4 case studies section. Home HTML 111 KB -> 124 KB.
- Case studies: content/case-studies.ts (8, [n] citations checked at build by lib/case-studies.ts), /case-studies hub + pages + OG images, sitemap, search, llms.txt, footer, Everyday AI link.
- Demo: /demos/digit-reader, components/DigitReader.tsx, model public/models/digits-mlp.bin (784-128-64-10 MLP, int8, 110.8 KB, 98.5% MNIST test), trained by scripts/train-digits.py.

**Needs owner:** review and merge the PR; GSC Request indexing for /case-studies and /demos/digit-reader after deploy.

**Open to-dos:** case studies read in ~3 min; can lengthen toward 5 min. More demos later (same lazy pattern).
## Night theme: Candlelight -> Midnight Ink (2026-12-07, branch claude/project-thread-r4boox)

**Goal:** replace the brown night theme with dark blue; morning theme unchanged.

**Decision:** owner picked Midnight Ink (navy #0b1426, moon-silver ink, pale gold #e9c77b accent) over Starfield and Deep Ocean on 2026-12-07; keeps the calm bedtime feel and best button contrast. Mock-ups in project files ai-in-bed-previews/night-blue/.

**Done:** night tokens at top of app/globals.css; gradient headline, Next-up card and hero stars no longer hard-code candle colours; browser bar colour, manifest, favicon, app icons, OG images and level-complete share card moved to navy + gold. WCAG AA: ink 12.7:1, muted 6.7:1, accent 8.8:1, button text 11.3:1. Build passes.

**Needs owner:** merge PR. Installed PWA icons may take a day to refresh.

## Impressions drop + next enhancements (2026-12-07, branch claude/project-thread-92bu3d)

**Goal:** explain the 2-day drop in Google web impressions, then ship the next AEO/SEO/blog/security round.

**Diagnosis (live check 2026-12-06):** no site change since PR #14 (11-28); all pages 200, canonical/sitemap/robots fine, ad slots still hidden (PR #15). Likely Search Console lag + weekend dip on small numbers. Dec 2026 core update preannounced, not rolling yet.

**Owner said "go with all updates" (2026-12-07). Built in this branch:**
- Security: enforced CSP (object-src none, base-uri, frame-ancestors, form-action, upgrade-insecure-requests) + full allow-list CSP in Report-Only (AdSense, Vercel, Pyodide); nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP; no X-Powered-By. Next 16.5.0, React 19.3.1. npm audit 0.
- AEO: "By the AI in Bed team" byline on blog posts, /about#editorial standards, Organization publishingPrinciples + correctionsPolicy.
- Blog round 3 (content/blog-new.ts): LLM, MCP, open vs closed models, reasoning models, multimodal AI, AI alignment.
- /compare hub + 8 X-vs-Y pages (content/compare.ts), linked from glossary terms, sitemap, footer, llms.txt, search.
- Speed: home HTML 281 KB -> 111 KB, /learn 242 -> 74 KB (LevelMeter no longer serialises whole lessons); diffusion graphic 700 rects -> 30 paths (lesson page 355 -> 187 KB).

**Decisions:** full CSP report-only first, because a strict CSP can silently break AdSense and the Python runner; enforce after a week with no reports.

**Needs owner:** merge PR; then GSC Request indexing for /compare and the 6 new posts; send the GSC Performance chart.

## AdSense (2026-11-28, branch claude/project-thread-u79a38)

**Goal:** run AdSense on www.aiinbed.com without hurting the reading experience.

**Done:** PR #13 merged 2026-11-28: AdSense script in every page head + /ads.txt; AdSense shows site ownership verified.

**In this branch (PR #14):** `AdSlot` component (components/AdSlot.tsx, IDs in lib/ads.ts): 2 manual slots on blog posts, Everyday AI guides and glossary terms (after the opening part, near the end), with reserved height and an "Advertisement" label; hides when unfilled. /privacy page (AdSense, Vercel Analytics, local storage) linked in footer and sitemap. "No ads" copy changed to "no ads in lessons" (About, FAQ, llms.txt). Build passes; screenshots in project files ai-in-bed-previews/ads/.

**Decisions:** owner picked manual slots with lessons ad-free on 2026-11-28 (calm lessons, swipe cards stay intact). No Auto ads.

**Needs owner:** create 2 display ad units in AdSense (Ads > By ad unit) and share their slot IDs; slots stay hidden until set. Turn on Google's consent message (Privacy & messaging, EEA/UK/CH). Merge PR.

## Earn Google sitelinks (2026-11-26, branch claude/project-thread-aj0cch)

**Goal:** sitelinks under the AI in Bed result. Google only shows them on a #1 brand result, so the real target is ranking #1 for "ai in bed".

**Already in place before this:** Organization (logo, sameAs Instagram + GitHub), WebSite with alternate names, header sections, breadcrumbs on lessons/levels/blog/glossary terms/guides.

**Done in this branch:**
- BreadcrumbList on /tracks, each track, /resources, /glossary, /new (helper `breadcrumbs()` in lib/schema.ts)
- Owner picked full option A on 2026-11-26 (brand-first title + hubs): /learn hub (all levels + every lesson) and Learn nav link pointing to it; level and lesson breadcrumbs now Home > Learn > Level; /about page (AboutPage schema tied to the Organization); home title brand-first ("AI in Bed: Free AI Course in 10-Minute Lessons"); both pages in sitemap and footer
- Build passes; markup checked on a local build

**Needs owner:** merge PR #12.

**Open to-dos (off-site, owner):** link aiinbed.com from Instagram bio and GitHub repo "website" field; backlinks; GSC Request indexing for /learn and /about after deploy.

## Get unindexed pages into Google (2026-11-26)

**Problem:** Search Console lists 11 URLs as "Discovered - currently not indexed" (never crawled).

**Finding:** Nothing blocks them. All return 200, are in the sitemap, have self canonicals and no noindex, and get 5 to 12 internal links each, like many pages Google did index. Google found them and put off crawling them, which is normal for a young domain with few backlinks that tripled in size in a month (164 URLs).

**Done in this branch (claude/project-thread-5hrmat):**
- Honest sitemap `lastmod` and schema `dateModified`: glossary, lesson, level, track and Library pages no longer claim to change on every release (`contentDates` in lib/schema.ts). No URLs added, removed or changed.
- "Keep exploring" links under every lesson (3 related lessons by shared key terms, hand-picked for the everyday-life lessons).
- Fuller question-style answers and FAQs for the glossary pages Classification, Eval and Learning rate.

**Needs the user:**
- OK to merge (it changes sitemap lastmod values).
- After deploy: Search Console steps (resubmit sitemap, Request indexing on the listed URLs).

**Open to-dos:** backlinks (Reddit, HN, awesome lists) remain the biggest lever for crawl priority.

## Images and graphics (2026-11-26, branch claude/project-thread-klfd2l)

Owner picked Option A (original illustrations) on 2026-11-26. Final version is in the PR; waiting for review and merge.

### Done
- Option A draft: original line illustrations (own SVG, no third-party licences)
  - Blog posts: wide picture under the title, plus an existing explainer diagram after the first section (13 of 16 posts)
  - Blog list and Everyday AI hub: small picture tile on each card
  - Everyday AI guides: wide picture under the title
  - Glossary term pages: small picture above the short answer
  - Alt text on every picture; 6 new motifs (film, envelope, slides, grid, note, pen)
- Checked night + morning themes, desktop + phone; build and type check pass

- Quality pass: hand-picked picture for all 72 glossary terms, magic-wand motif for image tools, softer morning glow

### Needs owner
- Review and merge the PR

### Open to-dos
- Later, if wanted: a few public-domain history photos (Option B)

### Assumptions
- "Open-source images" can include original SVG released with the site
- Lesson pages already have card art and diagrams, so they are left as they are
