# Cee Writing: Clusters 3 and 4 Master Brief for Antigravity
## Cluster 3 "PhD and Postgraduate Research: The Hard Stages" (8 posts) · Cluster 4 "Remote Work From Nigeria" (4 posts now, 8 later)

Prepared: 14 December 2026 · Site: https://ceewriting.com
Follows the same system as `CLUSTER-2-MASTER-BRIEF.md` (master prompt, master template, image rules, QA checklist).
Where this file is silent, Cluster 2's PART A rules apply unchanged.

---

## WHY THESE TWO CLUSTERS, AND IN THIS ORDER (read first)

The site is now visible, but most of the people who find it are **providers** (writers, analysts, publishers),
because much of our content speaks to them: job alerts, the publishing-collaboration page, the researcher community.
Students who need to pay for help search differently: they search for the exact problem they are stuck on.

- **Cluster 3 comes first.** Every post targets a PhD or postgraduate problem that people search for when they are
  stuck and close to paying for help (poor SEM model fit, HTMT too high, ARDL vs Johansen, supervisor corrections,
  viva questions). Each post teaches properly, then hands the reader to the matching help page we just built
  (`/help/...` and `/services/data-analysis/...`). These lead to our highest-value services: PhD (₦300,000 –
  ₦500,000), MSc (₦120,000 – ₦200,000) and data analysis (₦25,000 – ₦70,000).
- **Cluster 4 comes second.** It is built from the founder's own remote-work story (see PART E). It brings a
  large, different audience (job seekers), so it does **not** bring PhD clients. It still earns its place: it feeds
  the CV (₦15,000 – ₦30,000), LinkedIn (₦25,000 – ₦45,000) and cover-letter services, and the Job Alerts channel.
  It also extends the career articles already live (`nigerian-cv-rejected`, `your-nysc-is-ending-...`).

**Publishing pace:** one Cluster 3 post per week first, then alternate one Cluster 3 and one Cluster 4 post.

---

## HOW TO USE THIS FILE (for you, the human)

1. In Antigravity, open this repository (or a project folder holding this file and `ceewriting_customer_survey.csv`).
2. Paste **Cluster 2's PART A master prompt**, then paste **PART A below (the changes for Clusters 3 and 4)**.
3. Say: *"Write Cluster 3, Post 1 now."* Review it, then ask for the next one. One post per run.
4. Before publishing, fill every `[FILL IN]` and check every `[VERIFY]`. The agent must never invent these.
5. Publish through the writers portal as before. Save each post's folder under `/posts/<slug>/` (same output format
   as Cluster 2: post.md, schema.json, images/, image-prompts.md, qa-report.md).

---

# PART A: CHANGES TO THE MASTER PROMPT FOR CLUSTERS 3 AND 4 (paste after Cluster 2's PART A)

```text
These rules replace or extend the Cluster 2 rules for Clusters 3 and 4.

SOURCE OF TRUTH
Use CLUSTER-3-4-MASTER-BRIEF.md as the single source of truth. Cluster 2 rules apply where this file is silent.
Also follow docs/cee-writing-editorial-standards-part3.md (the "what most beginners don't know" layer, the
"experienced researcher would tell you" test and the premium article formula).

AUDIENCE
Cluster 3: PhD candidates and master's students in Nigeria, Africa and the diaspora, usually 1-3 years into the
work, often stuck at one technical or procedural step with a deadline. They know the basics; do not over-explain.
Cluster 4: beginners and early-career Nigerians looking for remote work. Plain language, practical, honest.

DATA AND NUMBERS
- Cluster 3, Posts 1-3 (SEM): use the shared practice dataset ceewriting_customer_survey.csv. Its constructs are
  service quality (sq1-sq5), price fairness (pf1-pf3) and satisfaction (sat1-sat4). Fit the models with code you run
  (Python: semopy; or R: seminr for PLS-SEM, lavaan for CFA). Paste only real output. If a package is missing,
  install it; if a model will not run, STOP and report rather than inventing numbers.
- Cluster 3, Post 4 (ARDL vs Johansen): download real Nigerian annual series from the World Bank World Development
  Indicators (state the exact indicator codes and years used in the post), run the tests in Python (statsmodels)
  and state that the same steps work in EViews (give EViews menu paths). Never type numbers you did not compute.
- Cluster 3, Post 5 (thematic analysis): do NOT use real participant data. Write 3 short fictional interview
  excerpts, clearly labelled "fictional example written for teaching".
- Cluster 4: no statistics unless from a PART F source. The founder's experience comes only from PART E.

EXPERIENCE (E-E-A-T)
- Cluster 3: keep the "From our consulting desk" box as a [FILL IN] placeholder. Never invent client stories.
- Cluster 4: the author is the founder, writing in the first person ("From my experience working remotely as a
  copywriter..."). Use ONLY the experiences and opinions in PART E. Present the founder's observation about some
  employers' attitudes to Nigerian applicants as a personal observation, never as a fact about all employers. Do
  not say the founder used any platform unless PART E says so.

SERVICE LINKS (CTA and one mid-article soft link; use the exact paths)
- Each Cluster 3 post names its help page in the brief (e.g. /services/data-analysis/smartpls or
  /help/supervisor-corrections). Link it in the mid-article soft CTA and the final CTA.
- Cluster 4 links /services/cv-resume-writing, /services/linkedin-optimization, /services/cover-letter-writing
  and /job-alerts as the brief says.

INTEGRITY (non-negotiable, this protects the business)
- We teach, analyse, review, edit and coach. Never write that we will "write your thesis for you", "do your
  assignment" or "bypass" Turnitin or AI detectors.
- Never suggest deleting cases or items, or changing data, to make a result significant. Where items are dropped
  for measurement reasons, say every change must be reported.

IMAGES
Same rules as Cluster 2 PART A and PART G (style guide, WebP, alt text, no AI image for anything with numbers).
Model diagrams and charts in Cluster 3 must be drawn from real output with code (matplotlib, graphviz or semopy's
plot), not with an image generator. Cluster 4 has no charts; use the featured image plus one supporting
illustration, and one simple table rendered as HTML.

TITLES
No year in titles unless the brief gives one. SEO title 50-60 characters, meta description 140-155 characters,
exactly as given in the briefs (they have been counted).
```

---

# PART B: TEMPLATES

**Cluster 3 analysis posts (Posts 1-4):** use Cluster 2's PART B template, replacing the Python/SPSS sections with:
"How to run it in <software>, step by step" (menu paths or code), then "Doing the same in Python/R (free)" where the
brief asks for it.

**Cluster 3 process posts (Posts 5-8) and all Cluster 4 posts:** use this skeleton.

```markdown
---
<same front matter as Cluster 2; category from the brief>
---

# <H1 with the primary keyword>

<Intro 80-120 words: the reader's exact situation, what they will be able to do by the end, primary keyword early.>

> **Quick answer:** <40-60 words>

**What you will learn:** <3-5 bullets>

![<featured alt>](/images/<slug>-featured.webp)

## <Question-shaped H2s from the brief outline>
   (each: explanation → practical steps → common mistake → what experienced researchers / workers know)

> **From our consulting desk** (Cluster 3) / **From my experience** (Cluster 4): <placeholder or PART E material>

## Common mistakes (numbered, each with the fix)
## Frequently asked questions (from the brief, 40-80 words each)
## Key takeaways (4-6 bullets)
## Related guides (per PART C)

<CTA naming the exact service and linking its page>

*Written by [FILL IN]. Reviewed by [FILL IN]. Last updated: [FILL IN]. This guide was prepared with AI
assistance and checked by [FILL IN] for accuracy.*
```

---

# PART C: CLUSTER MAPS AND INTERNAL LINKING

## Cluster 3: PhD and Postgraduate Research: The Hard Stages

| # | Post | Slug | Help page it feeds |
|---|---|---|---|
| 1 | PLS-SEM in SmartPLS, step by step (SEM pillar) | `smartpls-pls-sem-step-by-step` | /services/data-analysis/smartpls |
| 2 | HTMT and discriminant validity: what to do when HTMT is too high | `htmt-discriminant-validity` | /services/data-analysis/smartpls |
| 3 | CFA model fit in AMOS: indices explained and how to fix poor fit | `cfa-model-fit-indices-amos` | /services/data-analysis/amos |
| 4 | ARDL vs Johansen cointegration: which one should you use? | `ardl-vs-johansen-cointegration` | /services/data-analysis/eviews |
| 5 | Thematic analysis in NVivo: from transcripts to themes | `thematic-analysis-nvivo` | /services/data-analysis/nvivo |
| 6 | How to respond to supervisor comments on your thesis | `respond-to-supervisor-comments` | /help/supervisor-corrections |
| 7 | PhD viva and thesis defence questions, and how to answer them | `phd-viva-defence-questions` | /help/project-defence-preparation |
| 8 | How to write Chapter 4: presenting and interpreting your results | `how-to-write-chapter-4-results` | /help/chapter-4-data-analysis |

**Linking rules**
- Posts 1, 2 and 3 link to each other (they are one SEM family). Post 1 is the hub for 2 and 3.
- Posts 1-5 link to Post 8 (they all end in writing up results). Post 8 links to Posts 1, 3, 4 and 5 as examples.
- Posts 6 and 7 link to each other (corrections before and after the defence).
- Every post links at least one relevant live Cluster 1 or 2 post. Live posts to use:
  `how-to-choose-the-right-statistical-test`, `how-to-interpret-p-values`, `linear-regression-for-beginners`,
  `analyse-interpret-masters-thesis-data`, `write-defend-masters-thesis`, `how-to-defend-research-methodology-chapter`,
  `research-methodology-chapter`, `spss-vs-r-vs-python-for-phd-research`, `plagiarism-academic-research`,
  `literature-review-published`, `conceptual-theoretical-framework-masters`, `cochran-sample-size-formula`.
  Blog URLs are `https://ceewriting.com/blog/<slug>`.
- Unpublished siblings stay as `[LINK: slug]` until live. Never link to a 404.

## Cluster 4: Remote Work From Nigeria (the founder's cluster plan, kept as designed)

| # | Post | Slug | Role |
|---|---|---|---|
| R1 | How to get a remote job without experience (pillar; draft supplied, see PART E) | `how-to-get-remote-jobs-without-experience` | Pillar |
| R2 | How to build a portfolio without clients | `build-portfolio-without-clients` | Cluster 2 of the plan |
| R3 | How to optimise LinkedIn for remote jobs | `optimise-linkedin-for-remote-jobs` | Cluster 3 of the plan |
| R4 | How to write a CV for international remote jobs | `cv-for-international-remote-jobs` | Cluster 3 of the plan |

**Later (brief when R1-R4 are live):** Remote jobs Nigerians can start with · Skills you need before applying ·
Is remote work really easy money? · How to get your first remote work experience · Using AI to prepare for remote
jobs (honestly) · Where to find remote jobs that accept Nigerians (needs current eligibility research) · How to
succeed in your first remote job · Remote work challenges in Nigeria (power, internet, equipment) · How to avoid
remote job scams · Freelancing vs remote employment.

**Linking rules:** R1 links R2, R3, R4. Each of R2-R4 links R1 early. R3 ↔ R4. All four link `/job-alerts` once and
the live career posts `nigerian-cv-rejected` and `your-nysc-is-ending-the-ultimate-guide-to-upgrading-your-cv-for-the-job-market`.

---

# PART D: CLUSTER 3 POST BRIEFS

## POST 1: PLS-SEM in SmartPLS, step by step

| Field | Value |
|---|---|
| SEO title | PLS-SEM in SmartPLS: A Step-by-Step Guide for Researchers |
| H1 | PLS-SEM in SmartPLS: How to Assess and Report Your Measurement and Structural Model |
| Meta | Learn PLS-SEM in SmartPLS step by step: loadings, reliability, AVE, HTMT, bootstrapped paths, R², f² and how to report each table in your thesis chapter. |
| Slug | `smartpls-pls-sem-step-by-step` |
| Primary keyword | PLS-SEM in SmartPLS |
| Secondary | smartpls tutorial; measurement model assessment; structural model assessment; how to report PLS-SEM results; bootstrapping smartpls |
| Intent | Informational, high stakes: reader is running or about to run SmartPLS for a thesis or paper |
| Category / Tags | Data Analysis · SEM, SmartPLS, PLS-SEM, Thesis, Quantitative Research |

**Angle:** competitors list thresholds. We walk one real model (service quality and price fairness → satisfaction)
through the exact reporting order examiners expect, with real numbers, and explain what to do when a threshold fails.

**Outline**
1. Intro: "you have 300 questionnaires, five constructs and a supervisor who said 'use SmartPLS'".
2. Quick answer: assess the measurement model first (loadings, reliability, AVE, HTMT), then the structural model
   (collinearity, bootstrapped paths, R², f², Q²/PLSpredict), and report in that order.
3. H2 When PLS-SEM is the right choice (and when CB-SEM/AMOS is better). Comparison table. Link Post 3.
4. H2 Preparing your data and model (reflective vs formative indicators; sample-size guidance such as the inverse
   square root method [VERIFY with Hair et al. 2019]).
5. H2 Step 1: Measurement model. Loadings (≥ .708 guideline), Cronbach's alpha and composite reliability, AVE (≥ .50).
   Real table from the practice dataset.
6. H2 Step 2: Discriminant validity with HTMT (link Post 2) and why Fornell-Larcker is no longer enough.
7. H2 Step 3: Structural model. VIF, bootstrapping (number of subsamples; confidence intervals), path coefficients,
   R², f². Real table.
8. H2 Step 4: Predictive power with PLSpredict / Q².
9. H2 Mediation and moderation in one paragraph each, with pointers.
10. H2 How to report it: the table sequence and a model figure (drawn from real output).
11. H2 Doing the same for free in R (seminr): short code, same results.
12. Common mistakes; FAQs; takeaways; related; CTA.

**Facts and sources:** Hair, Risher, Sarstedt and Ringle 2019 [C1]; Henseler, Ringle and Sarstedt 2015 [C2];
Fornell and Larcker 1981 [C3]; SmartPLS documentation [C10].

**FAQs**
1. What is the difference between PLS-SEM and CB-SEM?
2. What sample size do I need for SmartPLS?
3. What should I do if an outer loading is below 0.708?
4. How many bootstrap samples should I use?
5. Can I use SmartPLS with Likert-scale data?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `smartpls-pls-sem-step-by-step-featured.webp` | AI illustration | Illustration of connected circles and squares representing constructs and indicators in a structural model | (none) |
| 1 | `pls-sem-measurement-model-table.webp` | Real table from code | Measurement model results showing loadings, composite reliability and AVE for service quality, price fairness and satisfaction | All three constructs meet the reliability and convergent validity guidelines. [VERIFY against real output] |
| 2 | `pls-sem-structural-model-diagram.webp` | Real diagram from code | Structural model diagram with bootstrapped path coefficients from service quality and price fairness to satisfaction | Path coefficients and R² from 5,000 bootstrap samples. [VERIFY] |

**FEATURED IMAGE PROMPT:** "Flat editorial illustration, 16:9. A calm desk scene seen from above: a laptop showing
an abstract network of circles connected by arrows to small squares, a notebook and a cup of tea. Soft navy,
sky-blue and warm orange on an off-white background, plenty of negative space on the left. No text, numbers, logos
or faces."

**CTA:** "Running PLS-SEM for your thesis or paper? Our analysts work in SmartPLS and report every table in the order
examiners expect." → `/services/data-analysis/smartpls`

---

## POST 2: HTMT and discriminant validity

| Field | Value |
|---|---|
| SEO title | HTMT Too High? How to Fix Discriminant Validity Problems |
| H1 | HTMT and Discriminant Validity: What to Do When Your Constructs Overlap |
| Meta | HTMT above 0.85 or 0.90? Learn what discriminant validity means, how to read HTMT and Fornell-Larcker, and the honest ways to fix overlapping constructs. |
| Slug | `htmt-discriminant-validity` |
| Primary keyword | HTMT discriminant validity |
| Secondary | htmt above 0.85; htmt threshold; fornell larcker criterion; discriminant validity problem smartpls; cross loadings |
| Intent | Problem-solving: reader has a failing result and a deadline |
| Category / Tags | Data Analysis · SEM, SmartPLS, Validity, Thesis |

**Angle:** most pages stop at "HTMT should be below 0.85". We show how to diagnose *why* constructs overlap (items
worded alike, constructs that are conceptually too close, common method effects) and what can and cannot be changed
honestly, with every change reported.

**Outline**
1. Intro: the red cell in the HTMT table.
2. Quick answer: HTMT compares correlations between constructs with correlations within them; values above 0.85
   (or 0.90 for conceptually similar constructs) signal a problem. Diagnose before you delete anything.
3. H2 What discriminant validity means in plain English.
4. H2 HTMT vs Fornell-Larcker vs cross-loadings (table) and why HTMT is now preferred [C2].
5. H2 Reading HTMT with bootstrapped confidence intervals (HTMT inference).
6. H2 Diagnosing the cause (numbered): similar item wording; construct definitions that overlap; a weak item;
   method effects.
7. H2 Fixes that are defensible, and fixes that are not (two-column table). Defensible: revisit theory, drop an
   item with documented reasons, merge constructs if theory supports it. Not defensible: deleting items until the
   numbers pass without reporting it.
8. H2 Worked example with the practice dataset (real HTMT matrix).
9. H2 How to report discriminant validity in your chapter.
10. Mistakes; FAQs; takeaways; related (Post 1, Post 3); CTA.

**Sources:** C2, C1, C3.

**FAQs**
1. Is the HTMT threshold 0.85 or 0.90?
2. Can I still pass if Fornell-Larcker fails but HTMT passes?
3. Should I delete items to fix discriminant validity?
4. What causes high correlations between constructs?
5. How do I report discriminant validity problems honestly?

**Images:** Featured AI (two overlapping translucent circles beside a magnifying glass; style guide; no text);
1 real HTMT heatmap from code `htmt-matrix-heatmap.webp` (alt: "HTMT heatmap for the three practice constructs
with all values below 0.85" [VERIFY]); 1 HTML table of defensible vs non-defensible fixes.

**CTA:** "Stuck on validity results? We diagnose the cause and fix it in a way you can defend." →
`/services/data-analysis/smartpls`

---

## POST 3: CFA model fit in AMOS

| Field | Value |
|---|---|
| SEO title | CFA Model Fit in AMOS: CFI, TLI, RMSEA and SRMR Explained |
| H1 | CFA Model Fit in AMOS: How to Read the Fit Indices and Fix a Poorly Fitting Model |
| Meta | What do CFI, TLI, RMSEA and SRMR mean, what values are acceptable, and how do you fix poor fit in AMOS without breaking the rules? A practical guide. |
| Slug | `cfa-model-fit-indices-amos` |
| Primary keyword | CFA model fit AMOS |
| Secondary | model fit indices; cfi tli rmsea srmr cutoff; poor model fit amos; modification indices; confirmatory factor analysis amos |
| Intent | Problem-solving / informational |
| Category / Tags | Data Analysis · SEM, AMOS, CFA, Thesis |

**Angle:** cutoffs are guidelines, not laws (Hu and Bentler themselves warned against rigid use). We explain the
indices, show real output, and give a decision path for poor fit that keeps the analysis defensible.

**Outline**
1. Intro. 2. Quick answer. 3. H2 What CFA tests and why supervisors want it before SEM. 4. H2 The fit indices in
plain English (table: index, what it measures, commonly cited guideline, caution) [C4, C5]. 5. H2 Running CFA in
AMOS (menu path, where to find each index in the output). 6. H2 Real example with the practice dataset (fit computed
in Python semopy or R lavaan; state which). 7. H2 Why fit is poor: numbered causes. 8. H2 Modification indices:
when they are acceptable (theory-backed correlated errors) and when they are capitalising on chance. 9. H2 Validity
after fit: composite reliability, AVE, discriminant validity (link Post 2). 10. H2 How to report CFA. 11. Mistakes;
FAQs; takeaways; related (Posts 1, 2, 8); CTA.

**Sources:** C4, C5, C3, C11 (AMOS documentation).

**FAQs**
1. What are acceptable values for CFI, TLI and RMSEA?
2. Why is my chi-square significant even though other indices are fine?
3. Is it acceptable to correlate error terms?
4. Should I use AMOS or SmartPLS?
5. What sample size does CFA need?

**Images:** Featured AI (a jigsaw of geometric shapes almost fitting together; style guide); 1 real CFA path diagram
from code `cfa-path-diagram-practice-data.webp`; 1 real fit-index table as HTML.

**CTA:** "Model fit holding your thesis back? We run and report CFA and SEM in AMOS." → `/services/data-analysis/amos`

---

## POST 4: ARDL vs Johansen cointegration

| Field | Value |
|---|---|
| SEO title | ARDL vs Johansen Cointegration: Which Should You Use? |
| H1 | ARDL vs Johansen Cointegration: How to Choose, Run and Interpret the Right Test |
| Meta | ARDL or Johansen? Learn how unit root results decide the test, how to run each in EViews or Python, and how to interpret long-run and short-run results. |
| Slug | `ardl-vs-johansen-cointegration` |
| Primary keyword | ARDL vs Johansen cointegration |
| Secondary | ardl bounds test; johansen cointegration test eviews; unit root test before cointegration; error correction term; vecm vs ardl |
| Intent | Decision-making, economics/finance students |
| Category / Tags | Data Analysis · Econometrics, EViews, Time Series, Economics |

**Angle:** Nigerian economics projects use these tests constantly, but explanations rarely show the decision path.
We start from real Nigerian World Bank series, run the unit root tests, and let the results choose the method.

**Outline**
1. Intro: "your supervisor asked why you used ARDL". 2. Quick answer: run unit root tests first; ARDL handles a mix
of I(0) and I(1) variables (but not I(2)); Johansen needs all variables I(1). 3. H2 What cointegration means
(plain English). 4. H2 Step 1: unit root tests (ADF, PP) with real results (table). 5. H2 Decision table: results →
method. 6. H2 ARDL bounds test: steps, lag selection, long-run and short-run estimates, error correction term [C6].
7. H2 Johansen and VECM: trace and max-eigenvalue tests [C7]. 8. H2 Diagnostics both need (serial correlation,
heteroskedasticity, normality, CUSUM). 9. H2 EViews menu paths for each step [C12]. 10. H2 Interpreting and
reporting (template sentences). 11. Mistakes; FAQs; takeaways; related (Post 8, `how-to-interpret-p-values`); CTA.

**Data:** World Bank WDI, Nigeria, annual. Suggested indicators [VERIFY codes]: GDP growth (NY.GDP.MKTP.KD.ZG),
inflation (FP.CPI.TOTL.ZG), official exchange rate (PA.NUS.FCRF). State years used.

**FAQs**
1. Can I use ARDL if all my variables are I(1)?
2. What if a variable is I(2)?
3. How do I choose the lag length?
4. What does a negative and significant error correction term mean?
5. Can I do this in Stata or Python instead of EViews?

**Images:** Featured AI (two winding paths that drift apart and keep returning to run side by side; style guide);
1 real time-series line chart of the chosen series `nigeria-series-time-plot.webp`; 1 decision flowchart drawn with
code `ardl-johansen-decision-flowchart.webp`.

**CTA:** "Working on an economics or finance project? We run unit root, ARDL, VECM and diagnostics in EViews or Stata."
→ `/services/data-analysis/eviews`

---

## POST 5: Thematic analysis in NVivo

| Field | Value |
|---|---|
| SEO title | Thematic Analysis in NVivo: From Transcripts to Themes |
| H1 | Thematic Analysis in NVivo: A Step-by-Step Guide From Transcripts to Themes |
| Meta | Learn thematic analysis in NVivo step by step: coding transcripts, building a codebook, developing themes and writing findings that are more than quotes. |
| Slug | `thematic-analysis-nvivo` |
| Primary keyword | thematic analysis in NVivo |
| Secondary | nvivo coding tutorial; braun and clarke thematic analysis; how to develop themes; qualitative codebook; writing qualitative findings |
| Intent | Informational / how-to |
| Category / Tags | Research Methods · Qualitative Research, NVivo, Thesis |

**Angle:** the classic failure is "themes" that are just interview questions. We show the difference with fictional
examples, follow Braun and Clarke's reflexive approach, and show the NVivo steps that create an audit trail.

**Outline:** Intro; quick answer; H2 what thematic analysis is (and reflexive vs codebook approaches) [C8, C9]; H2 the
six phases with NVivo steps for each; H2 codes vs themes (table with fictional examples); H2 the "topic summary"
trap; H2 building a codebook; H2 writing the findings chapter (analytic narrative around quotes); H2 doing it
without NVivo; mistakes; FAQs; takeaways; related (Post 8, `quantitative-vs-qualitative-research`); CTA.

**FAQs**
1. Do I need NVivo for thematic analysis?
2. How many interviews do I need?
3. What is the difference between a code and a theme?
4. Inductive or deductive coding: which should I use?
5. How many quotes should I include in my findings?

**Images:** Featured AI (sticky notes being grouped into clusters on a wall; no text on notes); 1 HTML table of codes
→ themes from the fictional excerpts; 1 theme-map diagram drawn with code `thematic-map-example.webp`.

**CTA:** "Many transcripts and no clear themes? We code in NVivo and build an audit trail you can defend." →
`/services/data-analysis/nvivo`

---

## POST 6: How to respond to supervisor comments

| Field | Value |
|---|---|
| SEO title | How to Respond to Supervisor Comments on Your Thesis |
| H1 | How to Respond to Supervisor Comments on Your Thesis (With a Correction Table) |
| Meta | Chapter returned with comments? Learn how to read vague feedback, build a correction table, fix the real problems and resubmit with confidence. |
| Slug | `respond-to-supervisor-comments` |
| Primary keyword | respond to supervisor comments |
| Secondary | thesis corrections; supervisor feedback dissertation; correction table template; how to address reviewer comments; resubmitting a chapter |
| Intent | Problem-solving, emotionally loaded |
| Category / Tags | Thesis Writing · Supervision, Corrections, PhD, Master's |

**Angle:** practical and calm. Decode common vague comments ("not clear", "rework", "where is your argument?") into
concrete actions, and give a downloadable-style correction table the reader can copy.

**Outline:** Intro (the 60-comment draft); quick answer; H2 first 24 hours: read, sort, do not argue; H2 decoding
common comments (table: comment → what it usually means → what to do); H2 building the correction table (template as
HTML table); H2 when you disagree with a comment (how to respond respectfully with evidence); H2 methodology and
analysis comments (link `how-to-defend-research-methodology-chapter`); H2 language, structure and referencing
comments; H2 resubmitting: the cover note; H2 post-defence corrections (link Post 7); mistakes; FAQs; takeaways;
related; CTA.

**FAQs**
1. How long should corrections take?
2. What if my supervisor's comments contradict each other?
3. Can I disagree with my supervisor?
4. What is a correction table and do I need one?
5. What if I do not understand a comment?

**Images:** Featured AI (a manuscript page with abstract margin marks and a pen, calm desk; no readable text);
1 supporting illustration (a checklist with ticks); 1 HTML correction-table template.

**CTA:** "Facing a long list of corrections and a short deadline? We explain every comment and help you fix it
properly." → `/help/supervisor-corrections`

---

## POST 7: PhD viva and thesis defence questions

| Field | Value |
|---|---|
| SEO title | PhD Viva Questions: How to Prepare and Answer Confidently |
| H1 | PhD Viva and Thesis Defence Questions: How to Prepare and Answer With Confidence |
| Meta | The questions examiners ask in a PhD viva or thesis defence, grouped by theme, with how to answer each, a preparation plan and what to do after. |
| Slug | `phd-viva-defence-questions` |
| Primary keyword | PhD viva questions |
| Secondary | thesis defence questions; how to prepare for a viva; viva voce questions and answers; mock viva; project defence questions nigeria |
| Intent | Informational, high anxiety, close to the event |
| Category / Tags | Thesis Writing · PhD, Viva, Defence |

**Angle:** grouped question bank (contribution, literature, methodology, results, limitations, future work) with
*how* to answer, not scripted answers. Covers UK-style viva and Nigerian-style oral defence differences [VERIFY with
university guidance, cite at least one UK university's viva guide].

**Outline:** Intro; quick answer; H2 what happens in a viva/defence (UK vs Nigeria comparison table); H2 the question
bank (6 groups × 5-7 questions, each with an answering approach); H2 the one-page summary of your thesis; H2 four-week
preparation plan (numbered); H2 the mock viva; H2 handling a question you cannot answer; H2 after: minor vs major
corrections (link Post 6); mistakes; FAQs; takeaways; related; CTA.

**FAQs**
1. How long does a PhD viva last?
2. Can you fail a viva?
3. Should I bring my thesis into the viva?
4. How do I answer "what is your original contribution?"
5. What are minor and major corrections?

**Images:** Featured AI (a calm figure presenting to a small panel at a table, faceless, warm light); 1 supporting
illustration (a four-week calendar with simple icons, no text); 1 HTML question-bank table.

**CTA:** "Defence date set? We prepare your slides, the likely questions and a mock defence from your own thesis." →
`/help/project-defence-preparation`

---

## POST 8: How to write Chapter 4

| Field | Value |
|---|---|
| SEO title | How to Write Chapter 4: Results and Data Analysis Guide |
| H1 | How to Write Chapter 4 of Your Thesis: Presenting and Interpreting Your Results |
| Meta | A practical guide to writing Chapter 4: structure, tables, reporting each test, interpreting results against your hypotheses and avoiding common mistakes. |
| Slug | `how-to-write-chapter-4-results` |
| Primary keyword | how to write chapter 4 |
| Secondary | chapter 4 results and discussion; data presentation analysis and interpretation; how to present results in a thesis; chapter four project; reporting hypotheses results |
| Intent | Informational, very high volume in Nigeria ("chapter four data presentation analysis and interpretation") |
| Category / Tags | Thesis Writing · Chapter 4, Data Analysis, Results |

**Angle:** the bridge between analysis and writing. One worked structure for a quantitative chapter (using the
practice dataset's real results from Cluster 2) and one for a qualitative chapter (Post 5's fictional themes).

**Outline:** Intro; quick answer; H2 what Chapter 4 must do (and what belongs in Chapter 5); H2 a structure that
works (numbered: response rate and data screening, respondent profile, reliability, descriptive results, hypothesis
tests in objective order, summary); H2 presenting tables and figures (APA rules; table vs text); H2 reporting each
test (examples linking Cluster 2 posts: t-test, chi-square, regression, correlation); H2 hypothesis decision
statements (template); H2 qualitative Chapter 4 (link Post 5); H2 SEM Chapter 4 (link Posts 1 and 3); H2 the
interpretation layer: what each result means for the objective; mistakes; FAQs; takeaways; related; CTA.

**FAQs**
1. What is the difference between Chapter 4 and Chapter 5?
2. Should I interpret results in Chapter 4 or only present them?
3. How many tables should Chapter 4 have?
4. How do I write "the hypothesis is rejected/accepted" correctly?
5. What do I do with non-significant results?

**Images:** Featured AI (a tidy stack of printed charts and tables beside a laptop; no numbers visible); 1 real table
image from the practice dataset results `chapter-4-results-table-example.webp`; 1 HTML structure checklist.

**CTA:** "Data collected but Chapter 4 not started? We match each hypothesis to the right test and explain every
result." → `/help/chapter-4-data-analysis`

---

# PART E: CLUSTER 4 SOURCE MATERIAL (the founder's own story) AND POST BRIEFS

## E1. The founder's experience and views (use only these; first person)

- Works remotely as a **copywriter**: does not sit with clients; communicates online, works on a laptop, delivers
  remotely. **"Finding and contacting clients online is also a form of remote work."**
- Has not used job platforms extensively; believes in own business and direct client outreach; has found
  opportunities by searching. **Do not attribute use of any named platform.**
- Why people struggle: chasing "easy money" in dollars/pounds/euros without the skill; CVs not formatted or tailored;
  lacking the skills for the role; jumping on trends (e.g. AI video creation) without learning the underlying skill.
- Personal observation (present carefully as an observation): some international employers or platforms seem
  reluctant to hire some Nigerian applicants because some people misrepresent abilities or miss deadlines.
- Start at entry level: data entry, virtual assistant, AI virtual assistant / automation with a human managing the
  workflow, copywriting, prompt engineering. Not every role suits someone with no skills.
- Skills: role-specific skills; communication (especially email; update early when a deadline may slip);
  reliability; time zones (employers will not adjust to Nigerian time); the first 6-12 months build trust.
- AI does not remove the need to know the job (data analyst example: you must know analysis to direct and check AI).
- **"There is a difference between learning a skill and having a portfolio."** Do not wait for a client: designers,
  analysts, VAs and copywriters can create honest, clearly labelled self-initiated work.
- LinkedIn strongly recommended; optimise so employers can find you.
- Practical realities in Nigeria: laptop, fast stable internet, electricity; people have shared stories of losing jobs
  over power or internet. **"Remote work is not easy money."**

## E2. The pillar draft

The full pillar draft (R1) is in `CEEWriting_Remote_Job_Article_with_Clusters.docx` (founder's Downloads folder).
Use it as the base for R1. Before publishing, complete its publication checklist: verify any named platform's
eligibility for Nigerian applicants (or remove the name), add 3-6 sources from PART F, add the author bio and
featured image, link the services below.

| Field | Value |
|---|---|
| SEO title | How to Get a Remote Job Without Experience (From Nigeria) |
| H1 | How to Get a Remote Job Without Experience: A Practical Guide for Beginners in Nigeria and Beyond |
| Meta | Learn how to get a remote job without experience: choose a role, build a portfolio without clients, fix your CV and LinkedIn, and avoid remote job scams. |
| Slug | `how-to-get-remote-jobs-without-experience` |
| Primary keyword | how to get a remote job without experience |
| Category / Tags | Career Development · Remote Work, Jobs, Nigeria, CV, LinkedIn |
| Links | R2, R3, R4; `/services/cv-resume-writing`; `/services/linkedin-optimization`; `/job-alerts` |

**Images:** Featured AI ("Flat editorial illustration, 16:9. A young African professional working on a laptop at a
home desk by a window, a small backup power bank and a router on the desk, a wall clock showing a different time
zone represented only by an abstract second clock face. Navy, sky blue and warm orange on off-white; no text,
numbers, logos or real faces."); 1 supporting illustration (a 4-step path: learn → practise → portfolio → apply,
icons only); 1 HTML table "Beginner-friendly roles: tasks, skills, tools".

## R2: How to build a portfolio without clients

| Field | Value |
|---|---|
| SEO title | How to Build a Portfolio Without Clients (Honest Guide) |
| H1 | How to Build a Portfolio Without Clients: Practical Projects for Beginners |
| Meta | No clients yet? Learn how to build an honest portfolio with self-initiated projects for design, data analysis, copywriting and virtual assistant work. |
| Slug | `build-portfolio-without-clients` |
| Primary keyword | build a portfolio without clients |
| Secondary | portfolio with no experience; portfolio projects for beginners; data analyst portfolio project; virtual assistant portfolio; copywriting samples |
| Category / Tags | Career Development · Portfolio, Remote Work, Freelancing |

**Angle:** the founder's core insight ("learning a skill is not the same as having a portfolio") plus four
role-by-role project recipes, each with honest labelling ("self-initiated project", never "client work").

**Outline:** Intro; quick answer; H2 skill vs proof; H2 four recipes (designer, data analyst, VA, copywriter), each:
the brief you set yourself → what to produce → how to present it → how to label it; H2 where to host it (LinkedIn
Featured, a simple site, GitHub for data work); H2 turning projects into conversations (sharing, tagging
responsibly); H2 first testimonials without exaggerating (volunteering, small paid tasks); mistakes; FAQs; takeaways;
related (R1, R3); CTA.

**Data-analyst recipe tip:** point readers to our free practice dataset
(`/resources/statistical-tests-practice-dataset`) and Cluster 2 posts as a ready-made first project.

**FAQs**
1. Can I include projects I made for practice?
2. How many portfolio pieces do I need?
3. Do I need a website for my portfolio?
4. Is it okay to redesign a real company's materials?
5. How do I get my first testimonial?

**CTA:** "Ready to present your new portfolio properly? We write CVs and LinkedIn profiles that put your projects
first." → `/services/cv-resume-writing` and `/services/linkedin-optimization`

## R3: How to optimise LinkedIn for remote jobs

| Field | Value |
|---|---|
| SEO title | How to Optimise Your LinkedIn Profile for Remote Jobs |
| H1 | How to Optimise Your LinkedIn Profile So Remote Employers Can Find You |
| Meta | Make your LinkedIn profile work for remote jobs: a clear headline, an About section that sells, Featured projects, the right skills and steady activity. |
| Slug | `optimise-linkedin-for-remote-jobs` |
| Primary keyword | optimise LinkedIn for remote jobs |
| Secondary | linkedin headline examples; linkedin about section; linkedin profile tips nigeria; open to work remote; linkedin for beginners |
| Category / Tags | Career Development · LinkedIn, Remote Work |

**Outline:** Intro; quick answer; H2 how recruiters find profiles (search, keywords, location settings) [VERIFY with
LinkedIn Help]; H2 headline formula with role-based examples (only skills you can do); H2 About section structure;
H2 Featured section for portfolio projects (link R2); H2 experience entries for projects, volunteering and
freelance work (honest labels); H2 skills and endorsements; H2 activity: what to post as a beginner; H2 location and
"open to work" settings for remote roles [VERIFY current options]; mistakes; FAQs; takeaways; related (R1, R4); CTA.

**FAQs**
1. Should I use the Open to Work banner?
2. What should my headline say if I have no job yet?
3. How often should I post?
4. Should I connect with recruiters I do not know?
5. Does a premium account help?

**CTA:** "Want a profile that gets found? We optimise LinkedIn profiles for remote and international roles." →
`/services/linkedin-optimization`

## R4: How to write a CV for international remote jobs

| Field | Value |
|---|---|
| SEO title | How to Write a CV for International Remote Jobs, Nigeria |
| H1 | How to Write a CV for International Remote Jobs (When You Are Applying From Nigeria) |
| Meta | Write a CV international remote employers will read: the right format, tailored skills, projects instead of padding, remote-ready signals, honest AI use. |
| Slug | `cv-for-international-remote-jobs` |
| Primary keyword | CV for remote jobs |
| Secondary | international cv format; cv for remote work no experience; ats friendly cv; remote job cv nigeria; tailoring your cv |
| Category / Tags | Career Development · CV, Remote Work |

**Outline:** Intro; quick answer; H2 what international employers expect vs common Nigerian CV habits (table: e.g.
date of birth, photo, state of origin, long objectives; [VERIFY] norms by country); H2 one-page vs two-page; H2
tailoring to the job description (numbered steps); H2 remote-ready signals (tools, time-zone availability,
communication, self-management); H2 no experience: projects, volunteering, training (link R2); H2 ATS basics
[VERIFY]; H2 using AI honestly to review a CV (founder's view: review everything, never invent); mistakes; FAQs;
takeaways; related (R1, R3, `nigerian-cv-rejected`); CTA.

**FAQs**
1. Should I include a photo on an international CV?
2. How long should my CV be?
3. What if I have no work experience at all?
4. Should I write "remote" or my location on my CV?
5. Can I use ChatGPT to write my CV?

**CTA:** "Applying for international roles? We rewrite CVs for the job you want, not the one you had." →
`/services/cv-resume-writing`

---

# PART F: SOURCE LIBRARY (click every link before publishing; mark any failure [VERIFY])

| ID | Source | Use for | Link |
|---|---|---|---|
| C1 | Hair, J. F., Risher, J. J., Sarstedt, M., & Ringle, C. M. (2019). When to use and how to report the results of PLS-SEM. *European Business Review*, 31(1), 2-24. | PLS-SEM reporting order and thresholds | https://doi.org/10.1108/EBR-11-2018-0203 |
| C2 | Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based SEM. *Journal of the Academy of Marketing Science*, 43, 115-135. | HTMT | https://doi.org/10.1007/s11747-014-0403-8 |
| C3 | Fornell, C., & Larcker, D. F. (1981). Evaluating structural equation models with unobservable variables and measurement error. *Journal of Marketing Research*, 18(1), 39-50. | AVE, Fornell-Larcker | https://doi.org/10.1177/002224378101800104 |
| C4 | Hu, L., & Bentler, P. M. (1999). Cutoff criteria for fit indexes in covariance structure analysis. *Structural Equation Modeling*, 6(1), 1-55. | Fit index guidelines | https://doi.org/10.1080/10705519909540118 |
| C5 | Kline, R. B. (2016). *Principles and Practice of Structural Equation Modeling* (4th ed.). Guilford Press. | CFA/SEM practice; fit cautions | (book; cite in text) |
| C6 | Pesaran, M. H., Shin, Y., & Smith, R. J. (2001). Bounds testing approaches to the analysis of level relationships. *Journal of Applied Econometrics*, 16(3), 289-326. | ARDL bounds test | https://doi.org/10.1002/jae.616 |
| C7 | Johansen, S. (1988). Statistical analysis of cointegration vectors. *Journal of Economic Dynamics and Control*, 12(2-3), 231-254. | Johansen test | https://doi.org/10.1016/0165-1889(88)90041-3 |
| C8 | Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. *Qualitative Research in Psychology*, 3(2), 77-101. | Six phases | https://doi.org/10.1191/1478088706qp063oa |
| C9 | Braun, V., & Clarke, V. (2019). Reflecting on reflexive thematic analysis. *Qualitative Research in Sport, Exercise and Health*, 11(4), 589-597. | Reflexive TA | https://doi.org/10.1080/2159676X.2019.1628806 |
| C10 | SmartPLS documentation | Software steps | https://www.smartpls.com/documentation/ [VERIFY] |
| C11 | IBM SPSS Amos documentation | Software steps | [VERIFY: IBM Docs page for Amos] |
| C12 | EViews User's Guide | Menu paths | https://www.eviews.com/help/ [VERIFY] |
| C13 | World Bank World Development Indicators | Post 4 data | https://databank.worldbank.org/source/world-development-indicators |
| C14 | statsmodels documentation (adfuller, ARDL, VECM, coint_johansen) | Post 4 code | https://www.statsmodels.org/stable/ |
| R-a | US Federal Trade Commission: Job scams | Scam warning signs | https://consumer.ftc.gov/articles/job-scams |
| R-b | LinkedIn Help Center (profile, Open to Work, location settings) | R3 facts | https://www.linkedin.com/help/linkedin [VERIFY specific articles] |
| R-c | Google Search Central: Creating helpful, reliable, people-first content | Our editorial standard (not cited) | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |

---

# PART G: IMAGES AND GOOGLE DISCOVER

- Use Cluster 2's PART G style guide unchanged (flat editorial, off-white, navy/sky-blue/orange, no text, no faces,
  16:9 featured + 1080 × 1080 social crop). Consistency across clusters helps the brand in Discover.
- **Google Discover needs a large, high-quality featured image:** at least 1200 px wide, and the page must allow large
  previews (`max-image-preview:large`, check that the blog's robots meta allows it [VERIFY in the live page source]).
  Titles should be specific and honest; no clickbait. Discover favours recently published, genuinely useful posts,
  so publish on a steady schedule rather than in bursts.
- Everything with numbers (tables, model diagrams, time-series charts) is drawn with code from real output.

---

# PART H: QUALITY CHECKLIST ADDITIONS (on top of Cluster 2's)

[ ] Help page from PART C linked in the mid-article soft CTA and the final CTA
[ ] No promise to write the thesis/assignment for the reader; no "bypass Turnitin/AI detector" language
[ ] Cluster 3: every number from code I ran (state the package and version in qa-report.md)
[ ] Cluster 3, Post 5: fictional excerpts clearly labelled
[ ] Cluster 4: every first-person statement traceable to PART E; no claimed platform use
[ ] Cluster 4: any named job platform's eligibility for Nigeria verified with a dated source, or the name removed
[ ] At least one link to a live Cluster 1/2 or career post; no links to unpublished posts
