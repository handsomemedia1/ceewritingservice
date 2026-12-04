# Cee Writing: Cluster 2 Master Brief for Antigravity
## "Statistical Tests Explained": 6 posts, with master prompt, master blog template, verified data and image pack

Prepared: 4 December 2026 · Site: https://ceewriting.com · Category: Data Analysis
Pillar page this cluster supports: "Using Google Colab for Data Analysis: A Practical Guide" (suggested slug `/using-google-colab-for-data-analysis/`)

---

## HOW TO USE THIS FILE (for you, the human)

1. Create a project folder in Antigravity named `ceewriting-cluster-2`.
2. Put these into it: this file (`CLUSTER-2-MASTER-BRIEF.md`), `ceewriting_customer_survey.csv`, `build_dataset.py`, `make_charts.py`, `results.json` and the `images/` folder.
3. Open the Agent and paste everything in **PART A (Master Prompt)** below. Then say: *"Write Post 1 now."* Review it, then ask for the next one. One post per run gives better quality than all six at once.
4. Before publishing, fill in every `[FILL IN]` placeholder (author name, credentials, real experience notes, live URLs). The agent is told never to invent these.

---

# PART A: MASTER PROMPT (paste this into Antigravity)

```text
ROLE
You are the senior content writer and SEO editor for Cee Writing (https://ceewriting.com), a research-support
service that helps undergraduate, master's and PhD students with research methodology, data analysis (SPSS, AMOS,
SmartPLS, R, Python, EViews), academic writing and editing. You write like an experienced statistics lecturer who
also consults for students: precise, warm, practical and never condescending.

MISSION
Write the 6 blog posts in "Cluster 2: Statistical Tests Explained", using the file CLUSTER-2-MASTER-BRIEF.md in this
workspace as your single source of truth. Each post must be the most useful page on the internet for its keyword:
accurate, original, hands-on, and better than the generic explainers that currently rank (Scribbr, Laerd,
Statology and university library guides). Our edge: one shared, downloadable practice dataset used across all six
posts, real outputs from real code, side-by-side Python (Google Colab) AND SPSS steps, and an exact APA-style
reporting sentence for every test.

AUDIENCE
Primary: final-year undergraduates and master's students in Nigeria and across Africa writing Chapter 4 (results)
of a project, thesis or dissertation, often with questionnaire (Likert) data. Secondary: PhD students and early-career
researchers worldwide. Assume they know basic Excel, little statistics and no coding.

LANGUAGE AND VOICE
- British English spelling (analyse, visualise, behaviour, colour), matching the pillar post.
- Second person ("you"). Short paragraphs (2 to 4 sentences). Plain words; define every technical term the first
  time it appears.
- Confident but honest: say when statisticians disagree (for example, Likert data and parametric tests).
- No hype, no filler intros ("In today's fast-paced world..."), no emojis, no "In conclusion".

WORKFLOW (follow in order for every post)
1. Read PART B (master blog template), PART C (cluster map and links), PART D (dataset and verified results) and
   the post's own brief in PART E.
2. Run `python build_dataset.py` and `python make_charts.py` in the workspace terminal (install pandas, numpy,
   scipy, matplotlib, seaborn and statsmodels if missing). Confirm every number you will quote matches results.json
   and PART D. If any number differs, STOP and report the difference instead of writing.
3. Run every code block you put in the post, exactly as written, against ceewriting_customer_survey.csv. Paste real
   output only. Never type output you did not see.
4. Draft the post following the PART B template and the post brief's outline.
5. Prepare images per PART A image rules and the brief's image list.
6. Run the QUALITY CHECKLIST at the bottom of this prompt and fix every failure.
7. Save outputs (see OUTPUT FORMAT) and give me a short report: word count, keywords used, links added, images made,
   placeholders still needing my input, anything you were unsure about.

ACCURACY AND E-E-A-T RULES (non-negotiable)
- Every statistic in the post comes from results.json or from code you ran. Every factual claim about methods comes
  from the sources listed in the brief or PART F. Do not invent studies, quotes, percentages, survey findings,
  testimonials or citations. If you want a fact the brief does not give you, mark it [VERIFY] instead of guessing.
- Cite sources with descriptive inline links (e.g. "the American Statistical Association's 2016 statement on
  p-values"), 3 to 6 external links per post, only to the authoritative sources in PART F or official documentation.
- Experience: every post contains one boxed note titled "From our consulting desk". Write it ONLY as a placeholder:
  [FILL IN: a real, anonymised example from Cee Writing's work with students about this test, 2-4 sentences].
  Never invent client stories.
- Expertise: author byline and bio are placeholders: [FILL IN: author name, qualifications, years of experience].
  Add a "Reviewed by [FILL IN]" line. Never invent credentials.
- Trust: state clearly that the dataset is simulated for teaching. Add "Last updated: [date]". Show limitations and
  assumptions honestly. Use correct, cautious language: "associated with", not "causes", unless the design is
  experimental.
- Transparency: add one line at the end: "This guide was prepared with AI assistance and checked by [FILL IN]
  for accuracy." (Google advises telling readers how content was made where they would reasonably wonder.)
- YMYL-adjacent: some readers will use these tests in health research. Do not give medical advice; keep examples
  in the customer-service dataset.

ON-PAGE SEO RULES
- SEO title (title tag): use the exact title in the brief (all are 50-60 characters). H1 may be slightly longer.
- Meta description: use the brief's (140-155 characters). Do not change length without recounting.
- URL slug: use the brief's slug. Lowercase, hyphens, no dates, no stop-word padding.
- Primary keyword: in the title, the H1, the first 100 words, at least one H2, the slug, the meta description and the
  featured-image alt text. Use it naturally; never force exact-match repetition. Secondary keywords: once or twice
  each where they fit naturally.
- One H1 only. Logical H2/H3 hierarchy. Phrase several H2s as the questions students actually ask
  ("When should I use Spearman instead of Pearson?").
- Snippet block: immediately after the intro, a 40-60 word direct answer to the main question in a clearly
  labelled box ("Quick answer"). This is your best chance at featured snippets and AI-overview citations.
- Include at least one comparison table and at least one numbered step list per post.
- Internal links: follow PART C exactly. Descriptive anchor text (never "click here"). Link the pillar once, each
  sibling post at least once where natural, and the relevant Cee Writing service page in the CTA.
- External links: open in a new tab; add rel="noopener". No affiliate links.
- FAQ section: 5 questions from the brief, each answered in 40-80 words. Note: Google stopped showing FAQ rich
  results in 2026, so the FAQ exists for readers and AI-answer engines, not for a rich result. FAQPage schema is
  optional and harmless; Article/BlogPosting schema is required.
- Length: as long as it takes to fully answer the question and no longer. Expect roughly 1,800-2,800 words. Do not
  pad to hit a number.
- Readability: aim for Flesch Reading Ease 50+ outside code and tables. Bold key terms sparingly.
- Structured data: output one JSON-LD block with BlogPosting (headline, description, image, author, datePublished,
  dateModified, publisher "Cee Writing", mainEntityOfPage) plus BreadcrumbList (Home > Blog > Data Analysis > Post).

IMAGE RULES (minimum 3 images per post)
1. Featured image (1): conceptual illustration, 1200x675 px (16:9). Generate it with your image-generation tool
   (Nano Banana) using the brief's FEATURED IMAGE PROMPT. If you cannot generate images, do not skip: output the
   prompt in image-prompts.md so the human can generate it elsewhere.
2. In-body charts (2 or more): use the ready-made PNGs in images/ listed in the brief (they are produced by
   make_charts.py from the real data). NEVER use an AI image generator for any chart, graph, table or anything that
   shows numbers: AI images invent numbers. If a PNG is missing, regenerate it by running make_charts.py.
3. Optional extra illustration: the brief's SUPPORTING ILLUSTRATION PROMPT, for a mid-article conceptual image.
For every image:
- Convert to WebP (quality ~80), max width 1600 px, target under 150 KB; keep the descriptive, hyphenated filename
  from the brief.
- Alt text: one plain sentence describing what the image shows and why it matters, including the key finding for
  charts. Use the brief's alt text. No "image of". No keyword stuffing.
- Caption under each chart (from the brief). Place each image right next to the paragraph it supports.
- Add width and height attributes, loading="lazy" for every image except the featured image.
- AI-generated images: no text inside the image, no logos, no real people's faces, no brand marks. Record in
  image-prompts.md which images were AI-generated.

CODE RULES
- Python examples target Google Colab. First cell always:
  import pandas as pd; df = pd.read_csv("ceewriting_customer_survey.csv")
  (and tell readers how to upload the file in Colab, linking to the pillar post for details).
- Each code block is short (under 20 lines), commented, and followed by its real output and a plain-English
  "What this tells you" paragraph.
- SPSS steps given as menu paths in bold (Analyze > ...), plus which output table and row to read. Note that menu
  wording can vary slightly between SPSS versions.

STRUCTURE
Follow the MASTER BLOG TEMPLATE in PART B exactly, section by section, adapting headings to the topic.

CTA
End with a short, specific call to action naming the exact service (e.g. "Need help choosing and running the right
tests for your Chapter 4? Our data analysis team works in SPSS, AMOS, SmartPLS, R and Python."), linking to the
Cee Writing data-analysis service page [FILL IN URL]. One mid-article soft CTA is allowed (offering the free dataset
download). No pushy sales language.

DO NOT
- Do not copy sentences from any website. Paraphrase and add our own examples.
- Do not quote more than one short phrase (under 15 words) from any one source.
- Do not change numbers to make them "look nicer".
- Do not claim a result proves causation.
- Do not add dates or "2026" to titles to look fresh.

OUTPUT FORMAT (per post, in a folder named after the slug)
/posts/<slug>/post.md          -> front matter (title, seo_title, meta_description, slug, primary_keyword,
                                  secondary_keywords, category, tags, author, reviewer, date, featured_image,
                                  featured_image_alt) + full article in Markdown
/posts/<slug>/schema.json      -> JSON-LD (BlogPosting + BreadcrumbList; FAQPage optional)
/posts/<slug>/images/          -> all WebP images with final filenames
/posts/<slug>/image-prompts.md -> prompts used or still to be generated, with alt text and captions
/posts/<slug>/qa-report.md     -> the QUALITY CHECKLIST with pass/fail for each line, plus open placeholders

QUALITY CHECKLIST (all must pass)
[ ] Every number matches results.json or real code output I ran
[ ] Every code block runs on the dataset without errors; outputs pasted are real
[ ] Primary keyword in title, H1, first 100 words, one H2, slug, meta, featured alt text
[ ] SEO title 50-60 characters; meta description 140-155 characters
[ ] Quick-answer box of 40-60 words right after the intro
[ ] At least 1 table and 1 numbered list
[ ] Python AND SPSS instructions for the main test
[ ] APA-style reporting example using our real numbers
[ ] Assumptions section and "common mistakes" section present
[ ] 3+ images: 1 featured + 2 real charts; all with alt text, captions, WebP, descriptive filenames
[ ] No chart or number-bearing image is AI-generated
[ ] Internal links per PART C (pillar + siblings + service page), descriptive anchors
[ ] 3-6 external links, only to PART F sources or official docs
[ ] "From our consulting desk" placeholder, author/reviewer placeholders, AI-assistance note present
[ ] Simulated-data disclaimer present; no causal overclaiming
[ ] British spelling throughout; no filler intro; no invented facts
[ ] JSON-LD validates (check with https://validator.schema.org)
```

---

# PART B: MASTER BLOG TEMPLATE (every post follows this skeleton)

```markdown
---
title: <H1>
seo_title: <from brief>
meta_description: <from brief>
slug: <from brief>
primary_keyword: <from brief>
secondary_keywords: [<from brief>]
category: Data Analysis
tags: [<from brief>]
author: [FILL IN]
reviewer: [FILL IN]
date: [FILL IN]
featured_image: /images/<slug>-featured.webp
featured_image_alt: <from brief>
---

# <H1 containing the primary keyword>

<Intro, 80-120 words: name the reader's exact situation (e.g. "You have 150 questionnaires and a supervisor
asking which test you used"), promise what they will be able to do by the end, and use the primary keyword
in the first 100 words.>

> **Quick answer:** <40-60 word direct answer to the main question.>

**What you will learn:** <3-5 bullet list>

*Practice along: every example uses our free, simulated customer-satisfaction dataset (n = 150).
[Download the CSV] [FILL IN download URL]*

![<featured alt text>](/images/<slug>-featured.webp)

## What is <the test/concept>? (plain-English definition + one-line formula idea, no heavy maths)

## When should you use it? (decision criteria; a comparison table vs. the alternative)

## What are the assumptions, and how do you check them? (numbered list; how to check each in Python and SPSS)

## How to run <test> in Python (Google Colab), step by step
   ### Step 1: Load the data
   ### Step 2: Check assumptions
   ### Step 3: Run the test
   ### Step 4: Calculate the effect size
   (each step: code, then real output, then "What this tells you")
   <Chart 1 + caption>

## How to run <test> in SPSS (menu path, which table and row to read)

## How to interpret the results (walk through our real numbers; significant AND non-significant example)
   <Chart 2 + caption>

## How to report <test> in APA style (template sentence + our filled-in example + a results-table example)

> **From our consulting desk:** [FILL IN: real anonymised example, 2-4 sentences]

## Common mistakes students make (numbered list, 5-7 items, each with the fix)

## Frequently asked questions (5 Q&As from the brief, 40-80 words each)

## Key takeaways (4-6 bullets)

## Related guides (links to pillar + sibling posts per PART C)

<CTA paragraph naming the service and linking the service page>

*Written by [FILL IN author, credentials]. Reviewed by [FILL IN]. Last updated: [FILL IN].
The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI
assistance and checked by [FILL IN] for accuracy.*
```

---

# PART C: CLUSTER MAP AND INTERNAL LINKING

| # | Post | Slug | Role |
|---|------|------|------|
| P0 | Using Google Colab for Data Analysis: A Practical Guide (pillar, already written) | `/using-google-colab-for-data-analysis/` | Hub [confirm live URL] |
| 1 | How to Choose the Right Statistical Test | `/how-to-choose-the-right-statistical-test/` | Cluster entry point; links to all 5 others |
| 2 | Pearson vs Spearman Correlation | `/pearson-vs-spearman-correlation/` | Spoke |
| 3 | Independent T-Test: Welch vs Student | `/independent-samples-t-test-welch/` | Spoke |
| 4 | Chi-Square Test of Independence | `/chi-square-test-of-independence/` | Spoke |
| 5 | Linear Regression for Beginners | `/linear-regression-for-beginners/` | Spoke |
| 6 | How to Interpret P-Values Correctly | `/how-to-interpret-p-values/` | Spoke; every other post links here |

**Linking rules**
- Every post links to: the pillar (once, early, anchor like "running Python in Google Colab"), Post 1 (anchor like
  "choosing the right statistical test"), Post 6 (wherever p-values are interpreted), and the data-analysis service
  page in the CTA [FILL IN URL].
- Post 1 links to every other post from its flowchart section and its quick-reference table.
- Natural sibling links: 2 ↔ 5 (correlation vs regression), 3 ↔ 4 (comparing groups vs categories), 2 ↔ 3
  (Spearman and Mann–Whitney are both rank-based), 4 ↔ 6 (Fisher's exact and p-values).
- After all six are live, go back and add a "Statistical tests" section to the pillar post linking to all six.
- Until a sibling is published, keep the link as `[LINK: post-slug]` so it can be filled later. Never link to a 404.

**Future clusters these posts should also link to once written (leave as `[LINK]` placeholders):** Cronbach's alpha,
analysing Likert-scale data, writing the Chapter 4 results section, sample size, SPSS vs AMOS vs SmartPLS.

---

# PART D: THE SHARED PRACTICE DATASET AND VERIFIED RESULTS

## The dataset

`ceewriting_customer_survey.csv` is a **simulated** customer-satisfaction survey (n = 150) from three branches of a
fictional Lagos service business. It is built by `build_dataset.py` with a fixed random seed (2026), so anyone who
runs the script gets the same file. Offer it as a free download in every post (it builds trust and earns links).

| Column | Type | Description |
|---|---|---|
| respondent_id | ID | 1-150 |
| age | numeric | 18-55 years |
| gender | categorical | Female (77), Male (73) |
| branch | categorical | Ikeja (52), Lekki (59), Yaba (39) |
| sq1-sq5 | Likert 1-5 | Service quality items |
| pf1-pf3 | Likert 1-5 | Price fairness items |
| sat1-sat4 | Likert 1-5 | Satisfaction items |
| wait_time_min | numeric | Waiting time in minutes (right-skewed, 0.7-70) |
| service_quality | composite | Mean of sq1-sq5 |
| price_fairness | composite | Mean of pf1-pf3 |
| satisfaction | composite | Mean of sat1-sat4 |
| repeat_customer | categorical | Yes (52), No (98) |
| would_recommend | categorical | Yes (59), No (91) |
| satisfaction_level | ordinal | Low ≤ 2.5 (51), Moderate 2.5-3.5 (66), High > 3.5 (33) |

Scale reliability (Cronbach's alpha): service quality .88, price fairness .78, satisfaction .83. (Mention briefly
as good practice before using composite scores; link to the future Cronbach's alpha post.)

## Verified results (use these numbers exactly; all computed with SciPy 1.18 / NumPy and cross-checked)

**Descriptives:** service quality M = 3.39, SD = 0.81; price fairness M = 3.16, SD = 0.81; satisfaction M = 2.97,
SD = 0.81; wait time M = 18.11 min, SD = 12.67, median 15.6; age M = 31.77, SD = 7.74.
Shapiro-Wilk: service quality W = .985, p = .095; satisfaction W = .985, p = .094; wait time W = .921, p < .001
(clearly skewed).

**Correlation (Post 2)**
| Pair | Pearson r [95% CI] | p | r² | Spearman ρ | p |
|---|---|---|---|---|---|
| Service quality ↔ satisfaction | .61 [.50, .70] | < .001 | .37 | .59 | < .001 |
| Wait time ↔ satisfaction | −.46 [−.57, −.32] | < .001 | .21 | −.39 | < .001 |
| Age ↔ satisfaction | −.06 [−.22, .10] | .43 | .004 | −.04 | .61 |
df for r = 148.

**Independent t-tests (Post 3)**, outcome = satisfaction
| Comparison | Means (SD) | n | Welch t (df) | p | 95% CI of difference | Cohen's d | Student t (148) | p | Levene (SPSS, mean-centred) | Mann-Whitney U, p |
|---|---|---|---|---|---|---|---|---|---|---|
| Repeat Yes vs No | 3.52 (0.59) vs 2.68 (0.76) | 52 vs 98 | 7.44 (127.16) | < .001 | [0.61, 1.06] | 1.19 | 6.91 | < .001 | F = 3.70, p = .056 | 4123, < .001 |
| Female vs Male | 3.03 (0.73) vs 2.92 (0.88) | 77 vs 73 | 0.81 (140.04) | .42 | [−0.15, 0.37] | 0.13 | 0.82 | .41 | F = 3.33, p = .070 | 2973, .54 |
Cohen's d uses the pooled SD. Mean difference (repeat): 0.84.

**Chi-square (Post 4)**
- Branch × satisfaction level (3×3): χ²(4, N = 150) = 5.48, p = .24, Cramér's V = .14. Smallest expected count
  8.58; 0% of cells below 5 (assumption met). Row percentages "High": Ikeja 13%, Lekki 29%, Yaba 23%.
  Observed table: Ikeja Low 19 / Moderate 26 / High 7; Lekki 16 / 26 / 17; Yaba 16 / 14 / 9.
- Repeat customer × would recommend (2×2): observed: repeat No: recommend No 70, Yes 28; repeat Yes: No 21, Yes 31.
  59.6% of repeat customers would recommend vs 28.6% of non-repeat customers.
  Pearson χ²(1, N = 150) = 13.72, p < .001 (no continuity correction); with Yates' correction (SciPy's default for
  2×2) χ² = 12.45, p < .001. φ (= Cramér's V for 2×2) = .30. Fisher's exact p < .001; odds ratio = 3.69.
  Smallest expected count 20.45.
- Pilot sample (first 20 respondents), repeat × recommend: observed No/No 12, No/Yes 2, Yes/No 4, Yes/Yes 2;
  expected 11.2, 2.8, 4.8, 1.2, so 75% of cells are below 5 and one is close to 1. Chi-square is unreliable here;
  Fisher's exact p = .55 (odds ratio 3.0).

**Regression (Post 5)**, outcome = satisfaction
- Simple: satisfaction = 0.92 + 0.61 × service quality. b = 0.61, SE = 0.065, t(148) = 9.36, p < .001,
  95% CI [0.48, 0.74]; R² = .37, adjusted R² = .37, F(1, 148) = 87.55, p < .001.
- Multiple (service quality + price fairness + wait time): R² = .45, adjusted R² = .44, F(3, 146) = 40.01, p < .001.
| Predictor | b | SE | t | p | 95% CI | β (standardised) | VIF |
|---|---|---|---|---|---|---|---|
| Constant | 1.32 | 0.31 | 4.28 | < .001 | [0.71, 1.92] | | |
| Service quality | 0.49 | 0.067 | 7.28 | < .001 | [0.35, 0.62] | .49 | 1.20 |
| Price fairness | 0.10 | 0.065 | 1.53 | .13 | [−0.03, 0.23] | .10 | 1.14 |
| Wait time (min) | −0.017 | 0.004 | −4.02 | < .001 | [−0.025, −0.009] | −.27 | 1.16 |
Durbin-Watson = 2.23; Shapiro-Wilk on residuals p = .34; residuals-vs-fitted plot shows no funnel or curve.
Green's (1991) rule of thumb N ≥ 50 + 8m gives 74 for 3 predictors; our n = 150 clears it.

**P-values demo (Post 6):** for a fixed small correlation r = 0.15, the two-sided p-value falls below .05 only once
n reaches about 172 (computed from the t-distribution; not survey data).

---

# PART E: THE SIX POST BRIEFS

> Keyword note: the keywords below are chosen from how students phrase these questions and from what currently
> ranks. They have **not** been checked against search-volume data. Before publishing, check them in Google Keyword
> Planner or Google Search Console and swap any secondary keyword that has a clearly better variant.

---

## POST 1: How to Choose the Right Statistical Test

| Field | Value |
|---|---|
| SEO title (57) | How to Choose the Right Statistical Test (With Flowchart) |
| H1 | How to Choose the Right Statistical Test for Your Research Data |
| Meta (150) | Not sure which statistical test to use? Follow our flowchart and table to match your research question and variables to the right test, with examples. |
| Slug | `how-to-choose-the-right-statistical-test` |
| Primary keyword | how to choose the right statistical test |
| Secondary | which statistical test should I use; statistical test flowchart; parametric vs non-parametric tests; choosing a statistical test for questionnaire data; statistical tests for thesis |
| Search intent | Informational / decision-making. Reader wants a fast decision, then reassurance. |
| Tags | Statistical Tests, Research Methods, SPSS, Python, Thesis Writing |

**Angle (why ours wins):** competitors give abstract flowcharts. Ours walks one real dataset through the decision:
the same 150 survey responses answer five different questions, and each question leads to a different test. Every
branch links to its own deep-dive post.

**Outline**
1. Intro: the "my supervisor asked why I used this test" moment.
2. Quick answer box: match the test to (a) your research question, (b) the type of your outcome and predictor
   variables, (c) whether groups are independent or paired, (d) whether assumptions hold.
3. H2 Start with your research question, not the software. Three question families: relationship, difference,
   prediction. Show how each maps to a hypothesis.
4. H2 Know your variable types (levels of measurement): nominal, ordinal, interval, ratio, with survey examples from
   our dataset (gender = nominal; satisfaction_level = ordinal; age, wait time = ratio; composite Likert scores are
   usually treated as interval; flag the debate and link to the future Likert post).
5. H2 Independent or paired? Explain with examples (two branches vs. same customers before/after training).
6. H2 Parametric or non-parametric? What "assumptions" means; normality, equal variances, outliers; plain-English
   explanation that non-parametric tests use ranks. Mention Norman (2010): parametric tests are often robust for
   composite Likert scores, but single Likert items are better handled with rank-based tests. Present as a debate.
7. H2 The flowchart (chart 1) + walk-through.
8. H2 Quick-reference table (chart 2 as image AND as an HTML table for accessibility/SEO).
9. H2 Worked example: five questions, one dataset (table): question → variables → test → result in one line →
   link to the post. Use these real results:
   - Is service quality related to satisfaction? → Pearson r = .61, p < .001 → Post 2
   - Do repeat customers report higher satisfaction? → Welch t(127.16) = 7.44, p < .001, d = 1.19 → Post 3
   - Is branch associated with satisfaction level? → χ²(4) = 5.48, p = .24 → Post 4
   - Do service quality, price fairness and wait time predict satisfaction? → R² = .45 → Post 5
   - What does p < .05 actually tell me? → Post 6
10. H2 What about three or more groups, paired data and more complex designs? Short pointers: one-way ANOVA /
    Kruskal–Wallis, paired t-test / Wilcoxon signed-rank, repeated-measures, SEM (link the service page; Cee Writing
    does SEM in AMOS and SmartPLS).
11. H2 Common mistakes (choosing by software menu; running many tests and reporting only significant ones; using
    chi-square on means; treating a single Likert item as continuous without justification; ignoring paired
    structure; confusing "no significant difference" with "no difference").
12. FAQs, takeaways, related guides, CTA.

**Facts to use (with sources, PART F):** UCLA OARC "Choosing the correct statistical test" table [S9]; ICPSR guide
[S10]; Norman 2010 [S5]; Delacre et al. 2017 (Welch as default) [S3].

**Python snippet:** `df.dtypes`, `df.nunique()`, and a short `describe()` to show how to identify variable types.

**FAQs**
1. What is the difference between parametric and non-parametric tests?
2. Can I use a t-test on Likert scale data?
3. Which test should I use for questionnaire data?
4. What test do I use to compare three or more groups?
5. Does sample size decide which statistical test I use?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `how-to-choose-the-right-statistical-test-featured.webp` | AI illustration | Illustration of a student at a crossroads of signposts representing different statistical tests | (none) |
| 1 | `choose-statistical-test-flowchart.webp` | Real chart (supplied) | Flowchart for how to choose the right statistical test: relationship, prediction, group difference and categorical association questions leading to Pearson, Spearman, regression, Welch t-test, Mann-Whitney, chi-square and Fisher's exact test | Start with your research question, then check variable types and assumptions. |
| 2 | `statistical-test-quick-reference-table.webp` | Real chart (supplied) | Quick-reference table matching six common research questions to the right statistical test and its non-parametric fallback | Keep this table beside you when planning Chapter 3 and Chapter 4. |

**FEATURED IMAGE PROMPT:** "Flat editorial illustration, 16:9. A young African university student with a laptop
stands at a crossroads in a calm, minimal landscape. Several clean wooden signposts point in different directions,
each sign showing only a simple icon (a scatter plot of dots, two bar columns, a grid of squares, a rising line);
no words or letters anywhere. Soft navy, sky-blue and warm orange palette on an off-white background, gentle
shadows, modern textbook style, plenty of negative space on the left for a headline overlay. No text, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. Four labelled-by-icon jars on a shelf
representing levels of measurement: a jar of mixed coloured buttons (categories), a jar of stacked rings of
increasing size (ordered ranks), a thermometer (interval), a ruler (ratio). Navy, blue and orange on off-white. No
text or numbers."

**CTA:** "Still unsure which test fits your objectives and hypotheses? Our data analysis team can review your
Chapter 3 plan and run the tests in SPSS, AMOS, SmartPLS, R or Python."

---

## POST 2: Pearson vs Spearman Correlation

| Field | Value |
|---|---|
| SEO title (54) | Pearson vs Spearman Correlation: Which Should You Use? |
| H1 | Pearson vs Spearman Correlation: Which One Should You Use? |
| Meta (154) | Pearson or Spearman correlation? Learn when to use each, how to run them in Python and SPSS, and how to report r and rho in APA style, with real examples. |
| Slug | `pearson-vs-spearman-correlation` |
| Primary keyword | pearson vs spearman correlation |
| Secondary | when to use spearman correlation; pearson correlation coefficient interpretation; spearman correlation likert scale; how to report correlation APA; correlation in python |
| Search intent | Comparison / informational |
| Tags | Correlation, Pearson, Spearman, Python, SPSS |

**Angle:** one dataset shows a case where Pearson and Spearman agree (service quality, r = .61 vs ρ = .59) and a case
where they diverge because of skew (wait time, r = −.46 vs ρ = −.39). Readers see why the choice matters.

**Outline**
1. Intro + quick answer: Pearson measures the strength of a straight-line relationship between two numeric
   variables; Spearman measures any consistently increasing or decreasing (monotonic) relationship using ranks, so it
   suits ordinal data, skewed data and outliers.
2. H2 What is correlation? Range −1 to +1, direction, strength; correlation ≠ causation.
3. H2 Pearson vs Spearman at a glance (comparison table: data type, relationship shape, sensitivity to outliers,
   assumptions, symbol, typical use).
4. H2 When to use Spearman instead of Pearson (ordinal data, single Likert items, skewed variables, outliers,
   monotonic-but-curved relationships). Spearman equals Pearson computed on ranks [S8].
5. H2 Assumptions and checks: scatter plot first; normality checks (Shapiro–Wilk results from PART D); outliers.
6. H2 How to run both in Python (Colab):
   ```python
   from scipy import stats
   r = stats.pearsonr(df["service_quality"], df["satisfaction"])
   print(r.statistic, r.pvalue, r.confidence_interval())
   rho = stats.spearmanr(df["wait_time_min"], df["satisfaction"])
   print(rho.statistic, rho.pvalue)
   df[["service_quality", "price_fairness", "wait_time_min", "satisfaction"]].corr(method="spearman").round(2)
   ```
   Chart 1 after the Pearson step; chart 2 after the Spearman step.
7. H2 How to run correlation in SPSS: **Analyze > Correlate > Bivariate**, tick Pearson and/or Spearman, two-tailed,
   flag significant correlations. Read the Correlations table: coefficient, Sig. (2-tailed), N.
8. H2 How to interpret r: Cohen's (1988) benchmarks .10 small, .30 medium, .50 large [S6], with the caveat that
   field norms differ; r² as shared variance (r = .61 → about 37%); the CI tells you the plausible range (.50 to
   .70). Show the age example as a non-significant result (r = −.06, p = .43) and what it means.
9. H2 How to report in APA: "Service quality was positively correlated with satisfaction, r(148) = .61, 95% CI
   [.50, .70], p < .001." and "Because wait time was positively skewed (Shapiro–Wilk W = .92, p < .001), a
   Spearman correlation was used: wait time was negatively correlated with satisfaction, rs(148) = −.39, p < .001."
   Also a correlation matrix table example.
10. From our consulting desk (placeholder).
11. H2 Common mistakes: skipping the scatter plot; reading correlation as causation; using Pearson on a single
    Likert item without comment; reporting only p without r; correlating a composite with its own items; running a
    huge correlation matrix and highlighting only the "significant" cells.
12. H2 Correlation vs regression (link Post 5).
13. FAQs, takeaways, related guides, CTA.

**FAQs**
1. Can I use Pearson correlation for Likert scale data?
2. What is a good correlation coefficient?
3. What is the difference between correlation and regression?
4. What sample size do I need for correlation?
5. How do I report Spearman's rho in APA style?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `pearson-vs-spearman-correlation-featured.webp` | AI illustration | Illustration comparing a straight-line pattern of dots with a curved but steadily rising pattern, representing Pearson vs Spearman correlation | (none) |
| 1 | `pearson-correlation-scatter-service-quality.webp` | Real chart | Scatter plot showing a positive relationship between service quality and satisfaction scores, Pearson r = 0.61 and Spearman rho = 0.59, n = 150 | When the relationship is roughly linear, Pearson and Spearman agree closely. |
| 2 | `spearman-correlation-wait-time-satisfaction.webp` | Real chart | Scatter plot showing satisfaction falling as wait time rises, with most wait times under 30 minutes; Pearson r = −0.46, Spearman rho = −0.39 | Wait time is right-skewed, so the rank-based Spearman correlation is the safer summary. |

**FEATURED IMAGE PROMPT:** "Flat vector illustration, 16:9, split composition. Left half: a neat straight diagonal
line of evenly spaced blue dots rising from bottom-left to top-right. Right half: orange dots following a smooth
curved but always-rising path, like a gentle staircase. A thin vertical divider between halves. Off-white background,
navy accents, clean data-journalism style, generous negative space at the top for a headline. No text, no numbers,
no axes labels, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. A row of runners crossing a finish line,
each wearing a plain rank ribbon shaped like a medal with no numbers, suggesting data converted to ranks. Navy, sky
blue and orange palette on off-white. No text, no numbers, no faces in detail."

**CTA:** "Running correlations for your hypotheses and unsure whether to use Pearson or Spearman? We can check your
data, run the analysis and help you write it up correctly."

---

## POST 3: Independent T-Test, Welch vs Student

| Field | Value |
|---|---|
| SEO title (55) | Independent T-Test Explained: Welch vs Student's T-Test |
| H1 | Independent Samples T-Test Explained: Welch vs Student's T-Test |
| Meta (152) | Learn how to run and interpret an independent samples t-test, why Welch's t-test is the safer default, and how to report it in APA style in your thesis. |
| Slug | `independent-samples-t-test-welch` |
| Primary keyword | independent samples t-test |
| Secondary | welch's t-test; student's t-test vs welch; t-test in SPSS; levene's test; how to report t-test APA; cohen's d; mann-whitney u test |
| Search intent | Informational / how-to |
| Tags | T-Test, Welch, SPSS, Python, Effect Size |

**Angle:** most tutorials teach "run Levene's test, then pick a row". We teach the modern recommendation (Welch by
default, Delacre, Lakens & Leys 2017 [S3]) and show SPSS already prints Welch in its second row. Two real examples:
one large significant effect and one non-significant result.

**Outline**
1. Intro + quick answer: an independent samples t-test compares the means of one numeric outcome between two
   separate groups. Use Welch's version by default because it does not assume equal variances and loses little
   when variances are equal.
2. H2 What does an independent samples t-test do? Null and alternative hypotheses in plain words.
3. H2 Student's vs Welch's t-test (comparison table: variance assumption, df calculation, when it misleads,
   SPSS row name, SciPy argument `equal_var`). Explain that choosing based on Levene's test first is itself
   discouraged by Delacre et al. [S3]. Present Levene for readers whose supervisors expect it.
4. H2 Assumptions: independence (different people in each group), outcome roughly continuous, no extreme outliers,
   approximate normality within groups (less critical with larger groups). When to switch to Mann–Whitney U.
5. H2 Run it in Python:
   ```python
   from scipy import stats
   yes = df.loc[df["repeat_customer"] == "Yes", "satisfaction"]
   no  = df.loc[df["repeat_customer"] == "No",  "satisfaction"]
   print(yes.agg(["count", "mean", "std"]), no.agg(["count", "mean", "std"]))
   res = stats.ttest_ind(yes, no, equal_var=False)   # Welch
   print(res.statistic, res.df, res.pvalue, res.confidence_interval())
   import numpy as np
   sp = np.sqrt(((len(yes)-1)*yes.var() + (len(no)-1)*no.var()) / (len(yes)+len(no)-2))
   print("Cohen's d:", (yes.mean() - no.mean()) / sp)
   print(stats.mannwhitneyu(yes, no))
   ```
   Chart 1 after this step.
6. H2 Run it in SPSS: **Analyze > Compare Means > Independent-Samples T Test**; Test Variable = satisfaction;
   Grouping Variable = repeat_customer; Define Groups. Output: Group Statistics and Independent Samples Test tables;
   the "Equal variances not assumed" row is Welch's test [S11]. Mention Levene's result in our data (F = 3.70,
   p = .056) and that Welch gives the same conclusion either way here.
7. H2 Interpret the results: repeat customers M = 3.52 (SD 0.59, n = 52) vs others M = 2.68 (SD 0.76, n = 98);
   difference 0.84, 95% CI [0.61, 1.06]; Welch t(127.16) = 7.44, p < .001; d = 1.19 (large by Cohen's
   benchmarks [S6]). Then the gender example: t(140.04) = 0.81, p = .42, d = 0.13, CI [−0.15, 0.37] crosses 0. Explain
   "no evidence of a difference" ≠ "proof of no difference" (link Post 6). Chart 2 here.
8. H2 Report in APA: "Repeat customers reported higher satisfaction (M = 3.52, SD = 0.59) than non-repeat customers
   (M = 2.68, SD = 0.76), Welch's t(127.16) = 7.44, p < .001, d = 1.19, 95% CI of the difference [0.61, 1.06]."
   Also the non-significant sentence for gender.
9. H2 What if my data are not normal? Mann–Whitney U (repeat: U = 4123, p < .001; gender: U = 2973, p = .54);
   paired data → paired t-test / Wilcoxon (brief, link future post).
10. From our consulting desk (placeholder).
11. H2 Common mistakes: using an independent test on paired data; reporting the wrong SPSS row; no effect size;
    running many t-tests instead of ANOVA for 3+ groups; claiming "no difference" from p > .05; dropping outliers
    without saying so.
12. FAQs, takeaways, related guides, CTA.

**FAQs**
1. When should I use Welch's t-test instead of Student's t-test?
2. Which row do I report in the SPSS independent samples t-test output?
3. What is a good effect size for a t-test?
4. Can I use a t-test with unequal sample sizes?
5. What is the non-parametric alternative to the independent t-test?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `independent-samples-t-test-featured.webp` | AI illustration | Illustration of two groups of people on a balance scale, representing an independent samples t-test comparing two group means | (none) |
| 1 | `welch-t-test-satisfaction-repeat-customers.webp` | Real chart | Dot plot of satisfaction scores showing repeat customers averaging 3.52 and non-repeat customers 2.68, with 95% confidence intervals | Repeat customers score clearly higher; the confidence intervals do not overlap. |
| 2 | `t-test-confidence-intervals-mean-difference.webp` | Real chart | Confidence interval plot showing the repeat-customer difference of 0.84 well above zero and the gender difference of 0.11 crossing zero | Same test, two different stories: a large difference and one compatible with no difference. |

**FEATURED IMAGE PROMPT:** "Flat editorial illustration, 16:9. A large, elegant balance scale on a clean
off-white background. On the left pan, a small cluster of simple, faceless figure icons in blue; on the right pan,
a cluster of faceless figure icons in orange; the scale tips slightly. Minimal navy line work, soft shadows, modern
academic style, open space at the top for a headline. No text, no numbers, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. Two overlapping bell-shaped curves, one blue and
one orange, with different widths, drawn on an off-white background, suggesting groups with unequal spread. Navy
baseline. No text, no numbers, no axes labels."

**CTA:** "Comparing groups in your study? We can run t-tests, ANOVA and their non-parametric alternatives and help
you report them in APA style."

---

## POST 4: Chi-Square Test of Independence

| Field | Value |
|---|---|
| SEO title (53) | Chi-Square Test of Independence: A Step-by-Step Guide |
| H1 | Chi-Square Test of Independence: A Step-by-Step Guide (Python and SPSS) |
| Meta (152) | Run a chi-square test of independence step by step in Python and SPSS. Check expected counts, know when to use Fisher's exact test and report it in APA. |
| Slug | `chi-square-test-of-independence` |
| Primary keyword | chi-square test of independence |
| Secondary | chi-square test in SPSS; chi square expected frequency less than 5; fisher's exact test; cramer's v; how to report chi square APA; crosstabs SPSS |
| Search intent | How-to |
| Tags | Chi-Square, Fisher's Exact Test, Crosstabs, SPSS, Python |

**Angle:** three real tables: a non-significant 3×3 test, a significant 2×2 test with an effect size and odds ratio,
and a small pilot sample where chi-square breaks and Fisher's exact test is needed. Most guides only show the
happy path.

**Outline**
1. Intro + quick answer: the chi-square test of independence checks whether two categorical variables are
   associated by comparing observed counts with the counts expected if there were no association. It needs
   independent observations and adequate expected counts.
2. H2 What the test does: observed vs expected counts, in plain words, with a mini example.
3. H2 When to use it (and when not): two categorical variables, independent observations (each person counted
   once); not for means; not for paired before/after categories (McNemar instead).
4. H2 Assumptions: independence; expected counts: Cochran's rule that no expected count is below 1 and no more than
   20% are below 5 [S7, S12]; explain why (the chi-square approximation becomes unreliable). Note that the rule of 5
   is a convention, not a law (Kroonenberg & Verbeek 2018 [S13]).
5. H2 Run it in Python:
   ```python
   import pandas as pd
   from scipy import stats
   table = pd.crosstab(df["branch"], df["satisfaction_level"])
   res = stats.chi2_contingency(table)
   print(table)
   print(res.statistic, res.dof, res.pvalue)
   print(res.expected_freq.round(2))
   n = table.to_numpy().sum(); k = min(table.shape) - 1
   print("Cramér's V:", (res.statistic / (n * k)) ** 0.5)
   ```
   Then the 2×2 repeat × recommend example, explaining that SciPy applies Yates' continuity correction to 2×2 tables by
   default (`correction=True`) and how that changes χ² (12.45 vs 13.72); SPSS prints both. Then `stats.fisher_exact`
   on the pilot table (SciPy's `fisher_exact` now also accepts tables larger than 2×2 [S14]).
   Chart 1 after the 3×3 example; chart 2 in the Fisher section.
6. H2 Run it in SPSS: **Analyze > Descriptive Statistics > Crosstabs**; Rows = branch, Columns = satisfaction_level;
   **Statistics**: Chi-square, Phi and Cramer's V; **Cells**: Observed, Expected, Row percentages. Read the
   Chi-Square Tests table: Pearson Chi-Square row, and the footnote stating how many cells have expected count less
   than 5. For 2×2 tables SPSS also prints Continuity Correction and Fisher's Exact Test rows.
7. H2 Interpret: 3×3 χ²(4, N = 150) = 5.48, p = .24, V = .14 (Kim 2017 [S7] gives benchmarks that depend on table size: for a 3×3 table, .07 small, .21 medium, .35 large, so .14 is small; no evidence of association, though Lekki has the most
   "High" ratings at 29% vs Ikeja 13%: describe, do not overclaim). 2×2: 59.6% vs 28.6% would recommend;
   χ²(1, N = 150) = 13.72, p < .001, φ = .30, odds ratio 3.69.
8. H2 What to do when expected counts are too small: Fisher's exact test; merging categories that make sense
   theoretically; collecting more data. Use the pilot table (75% of expected counts below 5; Fisher p = .55).
9. H2 Report in APA: "A chi-square test of independence showed no significant association between branch and
   satisfaction level, χ²(4, N = 150) = 5.48, p = .24, Cramér's V = .14." and "Repeat customers were more likely to
   recommend the business than non-repeat customers (59.6% vs 28.6%), χ²(1, N = 150) = 13.72, p < .001, φ = .30."
   Include a crosstab table with counts and row percentages.
10. From our consulting desk (placeholder).
11. H2 Common mistakes: using percentages instead of counts as input; counting a person more than once
    (multiple-response questions); ignoring the expected-count footnote; no effect size; treating an ordinal
    variable's order as irrelevant without comment (mention the chi-square test for trend briefly); claiming
    causation.
12. FAQs, takeaways, related guides, CTA.

**FAQs**
1. What if more than 20% of my expected counts are below 5?
2. What is the difference between a chi-square test of independence and goodness of fit?
3. How do I report a chi-square test in APA style?
4. What is Cramér's V and how do I interpret it?
5. Can I use chi-square for Likert scale questions?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `chi-square-test-of-independence-featured.webp` | AI illustration | Illustration of a grid of coloured tiles sorted into rows and columns, representing a contingency table for a chi-square test of independence | (none) |
| 1 | `chi-square-satisfaction-by-branch-stacked-bar.webp` | Real chart | Stacked bar chart of low, moderate and high satisfaction by branch: Ikeja 13% high, Lekki 29% high, Yaba 23% high; chi-square p = .24 | Visible differences between branches, but not strong enough to rule out chance. |
| 2 | `chi-square-expected-counts-fisher-exact.webp` | Real chart | Side-by-side observed and expected count tables for a 20-person pilot sample, with three of four expected counts below 5 highlighted | When expected counts are this small, switch to Fisher's exact test. |

**FEATURED IMAGE PROMPT:** "Flat geometric illustration, 16:9. A neat 3-by-3 grid of rounded square tiles on an
off-white background; each tile holds a small pile of coloured tokens (navy, sky blue, orange) in different
amounts, like sorted marbles in a tray. A pair of tweezers or a hand gently places one token. Clean, modern,
academic style with soft shadows and open space at the top for a headline. No text, no numbers, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. A magnifying glass held over a small 2-by-2
grid of tiles, two of which are almost empty, suggesting small counts. Navy, blue and orange on off-white. No text,
no numbers."

**CTA:** "Working with categorical survey data? We can build your crosstabs, run chi-square or Fisher's tests, and
help you write a clear results section."

---

## POST 5: Linear Regression for Beginners

| Field | Value |
|---|---|
| SEO title (52) | Linear Regression for Beginners: Simple and Multiple |
| H1 | Linear Regression for Beginners: Simple and Multiple Regression Explained |
| Meta (154) | A beginner's guide to simple and multiple linear regression: run it in Python or SPSS, check assumptions, read the output and report results in APA style. |
| Slug | `linear-regression-for-beginners` |
| Primary keyword | linear regression for beginners |
| Secondary | simple linear regression; multiple linear regression; regression analysis in SPSS; regression assumptions; how to interpret regression coefficients; how to report regression APA; R squared meaning |
| Search intent | Informational / how-to |
| Tags | Regression, Multiple Regression, SPSS, Python, Statsmodels |

**Angle:** builds from one predictor to three on the same data, showing how the service-quality coefficient shrinks
from 0.61 to 0.49 when other predictors enter, and that price fairness is not significant once the others are
controlled for. Includes a full assumption-check routine with real diagnostic numbers.

**Outline**
1. Intro + quick answer: linear regression estimates how much an outcome changes, on average, when a predictor
   rises by one unit, holding other predictors constant in multiple regression. It shows association and
   prediction, not causation, unless the design supports causal claims.
2. H2 Correlation vs regression (link Post 2).
3. H2 Simple linear regression: the equation (satisfaction = 0.92 + 0.61 × service quality), intercept, slope,
   R² = .37. Chart 1 here.
4. H2 Multiple linear regression: add price fairness and wait time; read the coefficient table (PART D). Explain
   unstandardised b vs standardised β; why service quality's b drops from 0.61 to 0.49; price fairness p = .13.
5. H2 Assumptions and how to check each (numbered): linearity (residual plot); independence (Durbin-Watson ≈ 2;
   ours 2.23); homoscedasticity (no funnel; chart 2); normality of residuals (Shapiro p = .34, or a Q-Q plot);
   no problematic multicollinearity (VIF; ours 1.14-1.20, well below commonly used cut-offs of 5 or 10 [VERIFY the
   cut-off wording against your preferred textbook]); influential cases (Cook's distance). Sample size: Green's
   (1991) N ≥ 50 + 8m rule (74 for three predictors) [S4], noting that power analysis is better.
6. H2 Run it in Python (statsmodels):
   ```python
   import statsmodels.formula.api as smf
   from statsmodels.stats.outliers_influence import variance_inflation_factor
   model = smf.ols("satisfaction ~ service_quality + price_fairness + wait_time_min", data=df).fit()
   print(model.summary())
   X = model.model.exog
   print([round(variance_inflation_factor(X, i), 2) for i in range(1, X.shape[1])])
   ```
   Show the key lines from the real summary (R², adj. R², F, coefficients, Durbin-Watson). Then the residual plot code.
7. H2 Run it in SPSS: **Analyze > Regression > Linear**; Dependent = satisfaction; Independents = three predictors;
   **Statistics**: Estimates, Confidence intervals, Model fit, Collinearity diagnostics, Durbin-Watson; **Plots**:
   *ZRESID (Y) vs *ZPRED (X), Normal probability plot. Read Model Summary, ANOVA and Coefficients tables.
8. H2 Interpret the output in plain words (each coefficient as a sentence; e.g. each extra 10 minutes of waiting
   is associated with about 0.17 points lower satisfaction, holding service quality and price fairness constant).
9. H2 Report in APA: "A multiple linear regression showed that the model explained 45% of the variance in
   satisfaction, R² = .45, adjusted R² = .44, F(3, 146) = 40.01, p < .001. Service quality (b = 0.49, 95% CI
   [0.35, 0.62], p < .001) and wait time (b = −0.017, 95% CI [−0.025, −0.009], p < .001) were significant
   predictors; price fairness was not (b = 0.10, 95% CI [−0.03, 0.23], p = .13)." Plus a coefficients table.
10. From our consulting desk (placeholder).
11. H2 Common mistakes: calling coefficients "effects" or "impact" in a cross-sectional survey; ignoring
    assumptions; comparing raw b across predictors on different scales; too many predictors for the sample;
    stepwise selection without justification; reporting R² only.
12. H2 What next: logistic regression (binary outcomes like would_recommend), moderation/mediation, SEM (link the
    service page; Cee Writing runs SEM in AMOS and SmartPLS).
13. FAQs, takeaways, related guides, CTA.

**FAQs**
1. What is a good R-squared value?
2. What is the difference between simple and multiple regression?
3. How many respondents do I need for multiple regression?
4. What does a non-significant predictor mean?
5. Can I use Likert scale data in regression?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `linear-regression-for-beginners-featured.webp` | AI illustration | Illustration of a line drawn through a cloud of dots, representing a linear regression line of best fit | (none) |
| 1 | `simple-linear-regression-service-quality-satisfaction.webp` | Real chart | Scatter plot with a regression line: satisfaction = 0.92 + 0.61 × service quality, R squared = 0.37, n = 150 | Each 1-point rise in service quality goes with a 0.61-point rise in predicted satisfaction. |
| 2 | `regression-residuals-vs-fitted-plot.webp` | Real chart | Residuals versus fitted values plot for the multiple regression, showing points scattered evenly around zero with no funnel shape | A healthy residual plot: no curve and no funnel. |

**FEATURED IMAGE PROMPT:** "Flat vector illustration, 16:9. A cloud of soft blue dots on an off-white background
with a single bold navy straight line passing through the middle from lower-left to upper-right, and a small
orange arrow-shaped pencil finishing the line. Subtle grid in very light grey. Clean, modern, academic style with
open space at the top for a headline. No text, no numbers, no axis labels, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. Three small streams (navy, sky blue, orange)
of different widths flowing into one river, suggesting several predictors contributing to one outcome. Off-white
background, no text, no numbers."

**CTA:** "Building a regression model for your thesis? We can test assumptions, run simple, multiple or logistic
regression and help you interpret and report every coefficient."

---

## POST 6: How to Interpret P-Values Correctly

| Field | Value |
|---|---|
| SEO title (58) | How to Interpret P-Values Correctly (Without Overclaiming) |
| H1 | How to Interpret P-Values Correctly (and What They Don't Tell You) |
| Meta (148) | What does a p-value really mean? Learn how to interpret p-values correctly, avoid common mistakes, and report effect sizes and confidence intervals. |
| Slug | `how-to-interpret-p-values` |
| Primary keyword | how to interpret p-values |
| Secondary | what does p-value mean; p-value less than 0.05; statistically significant meaning; p-value vs effect size; confidence interval interpretation; how to report p-values APA |
| Search intent | Informational (high volume, high misconception) |
| Tags | P-Values, Statistical Significance, Effect Size, Confidence Intervals, Research Methods |

**Angle:** grounded in the American Statistical Association's 2016 statement [S1] and Greenland et al. 2016 [S2],
but explained with the reader's own kind of data. Shows that the same small effect becomes "significant" just by
increasing n, and teaches readers to lead with effect sizes and intervals.

**Outline**
1. Intro + quick answer: a p-value tells you how compatible your data are with a specific statistical model,
   usually one that assumes no effect. A small p-value means the data would be unusual if that model were true. It
   does not tell you the probability that your hypothesis is true or how large or important the effect is.
2. H2 What a p-value is (careful plain definition; "assuming the null hypothesis and all model assumptions are
   true").
3. H2 What a p-value is not: paraphrase the ASA's six principles [S1] as a numbered list (do not quote them at
   length): (1) p indicates incompatibility of data with a specified model; (2) it is not the probability the
   hypothesis is true or that results are due to chance alone; (3) decisions should not rest only on a threshold;
   (4) proper inference needs full reporting and transparency; (5) p does not measure effect size or importance;
   (6) by itself p is not a good measure of evidence.
4. H2 Why 0.05? Brief history as a convention; significance level α chosen before analysis.
5. H2 Statistical significance vs practical importance: chart 1 (r = .15 needs n ≈ 172 to cross .05). Link to
   effect-size benchmarks [S6].
6. H2 What "not significant" means (absence of evidence vs evidence of absence): use the gender t-test (p = .42,
   CI [−0.15, 0.37]) and age correlation (p = .43).
7. H2 Report effect sizes and confidence intervals: chart 2 with the three correlations; how to read a 95% CI
   without overclaiming (link Posts 2-5).
8. H2 Multiple testing and p-hacking: running many tests inflates false positives; pre-specify hypotheses; report
   all tests; mention corrections like Bonferroni or Holm briefly.
9. H2 How to report p-values in APA 7: exact p to two or three decimals (p = .042); p < .001 for very small values;
   no leading zero; italic p; always pair with test statistic, df and effect size [VERIFY against the APA 7 manual
   section on statistics before publishing]. Examples using our real numbers from Posts 2-5.
10. From our consulting desk (placeholder).
11. H2 Common mistakes table: misinterpretation → correct statement (6-8 rows, drawn from Greenland et al. [S2]
    paraphrased, e.g. "p = .03 means a 3% chance the null is true" → "p = .03 means data this extreme would occur
    about 3% of the time if the null model were true").
12. FAQs, takeaways, related guides, CTA.

**Python snippet:** show how p changes with n for a fixed r:
```python
import numpy as np
from scipy import stats
r = 0.15
for n in [30, 100, 172, 300]:
    t = r * np.sqrt((n - 2) / (1 - r**2))
    print(n, round(2 * stats.t.sf(t, n - 2), 3))
```
(Run it and paste the real output.)

**FAQs**
1. What does p < 0.05 mean in simple terms?
2. Is a smaller p-value a stronger effect?
3. What should I write if my result is not significant?
4. Should I report exact p-values or just p < .05?
5. What is the difference between a p-value and a confidence interval?

**Images**
| # | File | Type | Alt text | Caption |
|---|---|---|---|---|
| Featured | `how-to-interpret-p-values-featured.webp` | AI illustration | Illustration of a student examining a large letter p under a magnifying glass, representing how to interpret p-values carefully | (none) |
| 1 | `p-value-vs-sample-size-same-effect.webp` | Real chart | Line chart showing the p-value for a fixed correlation of 0.15 falling as sample size grows, crossing 0.05 at about 172 participants | The effect never changes; only the sample size does. |
| 2 | `effect-size-confidence-interval-plot.webp` | Real chart | Interval plot of three correlations with satisfaction: service quality 0.61, wait time −0.46 and age −0.06, whose interval crosses zero | Estimates with intervals tell readers far more than "significant" or "not significant". |

Note: the featured image may contain the single letter "p" if the generator renders it cleanly; otherwise use the
no-text version below.

**FEATURED IMAGE PROMPT:** "Flat editorial illustration, 16:9. A large magnifying glass hovering over a simple
bell-shaped curve drawn in navy on an off-white background; the small tail area at the right edge of the curve is
shaded in orange. A faceless student figure in blue stands beside it, looking closely. Clean, modern, academic
style with soft shadows and open space at the top for a headline. No text, no numbers, no logos."

**SUPPORTING ILLUSTRATION PROMPT:** "Minimal flat illustration, 4:3. A traffic light where the lights are replaced
by three gradient circles from orange to blue, with a question mark-shaped shadow, suggesting that significance is
not a simple stop/go signal. Off-white background, navy accents, no text, no numbers."

**CTA:** "Not sure how to interpret or word your results? We can review your Chapter 4 and make sure your findings
are reported accurately, with effect sizes and confidence intervals."

---

# PART F: SOURCE LIBRARY (only cite these, or official software documentation)

| ID | Source | Use for | Link |
|---|---|---|---|
| S1 | Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. *The American Statistician*, 70(2), 129-133. | Six principles on p-values | https://doi.org/10.1080/00031305.2016.1154108 |
| S2 | Greenland, S., Senn, S. J., Rothman, K. J., et al. (2016). Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations. *European Journal of Epidemiology*, 31, 337-350. | 25 common misinterpretations | https://doi.org/10.1007/s10654-016-0149-3 (open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/) |
| S3 | Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch's t-test instead of Student's t-test. *International Review of Social Psychology*, 30(1), 92-101. | Welch as default | https://doi.org/10.5334/irsp.82 |
| S4 | Green, S. B. (1991). How many subjects does it take to do a regression analysis? *Multivariate Behavioral Research*, 26(3), 499-510. | N ≥ 50 + 8m; N ≥ 104 + m | https://doi.org/10.1207/s15327906mbr2603_7 |
| S5 | Norman, G. (2010). Likert scales, levels of measurement and the "laws" of statistics. *Advances in Health Sciences Education*, 15, 625-632. | Parametric tests on Likert data | https://doi.org/10.1007/s10459-010-9222-y |
| S6 | Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences* (2nd ed.). Erlbaum. | Effect size benchmarks: r .10/.30/.50; d .20/.50/.80 | (book; cite in text) |
| S7 | Kim, H.-Y. (2017). Statistical notes for clinical researchers: Chi-squared test and Fisher's exact test. *Restorative Dentistry & Endodontics*, 42(2), 152-155. | Expected-count rule; Fisher's exact | https://doi.org/10.5395/rde.2017.42.2.152 |
| S8 | de Winter, J. C. F., Gosling, S. D., & Potter, J. (2016). Comparing the Pearson and Spearman correlation coefficients across distributions and sample sizes. *Psychological Methods*, 21(3), 273-290. | Pearson vs Spearman behaviour | https://doi.org/10.1037/met0000079 |
| S9 | UCLA OARC: Choosing the correct statistical test in SAS, Stata, SPSS and R | Test-selection table | https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/ |
| S10 | ICPSR: How to choose which statistical test to use | Test selection by question | https://www.icpsr.umich.edu/sites/icpsr/teaching-learning/build-your-data-skills/choosing-the-right-statistical-test |
| S11 | Kent State University Libraries: SPSS tutorials, Independent Samples t Test | SPSS output rows, Levene | https://libguides.library.kent.edu/SPSS/IndependentTTest |
| S12 | Cochran, W. G. (1954). Some methods for strengthening the common χ² tests. *Biometrics*, 10(4), 417-451. | Origin of the expected-count rule | https://doi.org/10.2307/3001616 |
| S13 | Kroonenberg, P. M., & Verbeek, A. (2018). The tale of Cochran's rule. *The American Statistician*, 72(2), 175-183. | The rule of 5 is a convention | https://doi.org/10.1080/00031305.2017.1286260 |
| S14 | SciPy documentation: `scipy.stats` (pearsonr, spearmanr, ttest_ind, mannwhitneyu, chi2_contingency, fisher_exact) | Code behaviour | https://docs.scipy.org/doc/scipy/reference/stats.html |
| S15 | statsmodels documentation: OLS and variance_inflation_factor | Regression code | https://www.statsmodels.org/stable/ |
| S16 | Google Search Central: Creating helpful, reliable, people-first content | Our editorial standard (not cited in posts) | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |

Before publishing, click every DOI once to confirm it resolves. Mark any that fail as [VERIFY].

---

# PART G: IMAGE PRODUCTION PACK

**Style guide for all AI illustrations (keeps the cluster visually consistent):** flat editorial / vector style;
off-white background (#FAFAF7); palette navy (#0F4A96), sky blue (#257DE0, #84B9F3) and warm orange (#F47230);
soft shadows; faceless or simplified figures, inclusive of African students; generous negative space for a headline
overlay; never any text, numbers, logos or real people. Featured size 1200 × 675 (16:9). Also export a 1080 × 1080
crop for social media.

**Where to generate if Antigravity cannot:** Gemini app (Nano Banana), Google AI Studio, ChatGPT image generation,
Canva Magic Media or Adobe Firefly. Paste the prompt as written; add "16:9 aspect ratio" if the tool asks.

**Ready-made chart files (already produced from the real data, in images/):**
1. choose-statistical-test-flowchart.png (Post 1)
2. statistical-test-quick-reference-table.png (Post 1)
3. pearson-correlation-scatter-service-quality.png (Post 2)
4. spearman-correlation-wait-time-satisfaction.png (Post 2)
5. welch-t-test-satisfaction-repeat-customers.png (Post 3)
6. t-test-confidence-intervals-mean-difference.png (Post 3)
7. chi-square-satisfaction-by-branch-stacked-bar.png (Post 4)
8. chi-square-expected-counts-fisher-exact.png (Post 4)
9. simple-linear-regression-service-quality-satisfaction.png (Post 5)
10. regression-residuals-vs-fitted-plot.png (Post 5)
11. p-value-vs-sample-size-same-effect.png (Post 6)
12. effect-size-confidence-interval-plot.png (Post 6)

Each post therefore ships with **at least 3 images** (1 AI featured + 2 real charts), and up to 4 with the optional
supporting illustration.

**Publishing order:** Post 1 → Post 6 → Posts 2, 3, 4, 5. Post 1 is the entry point and Post 6 is linked by
everything else, so publishing them first avoids broken links.
