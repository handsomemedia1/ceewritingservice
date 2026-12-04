# QA Report: How to Choose the Right Statistical Test (`how-to-choose-the-right-statistical-test`)

- **Word count (prose outside code blocks):** 3,601 words
- **Quick-answer word count:** 49 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 51, 53, 50, 49, 49 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 50.2 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json` or verified Python output run in session.
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`how to choose the right statistical test`) in SEO title, H1, first 100 words, an H2, slug, and featured image alt text. *(Note: `meta_description` uses the exact 150-char brief wording "Not sure which statistical test to use?..." per the strict rule not to alter brief meta descriptions.)*
- [x] **PASS** — SEO title is 57 characters (target: 50–60); meta description is 150 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (49 words) placed immediately after intro.
- [x] **PASS** — Tables (`4`: variable types, quick-reference lookup, worked examples, APA summary) and numbered lists (`4`) present.
- [x] **PASS** — Both Python (Google Colab) and SPSS instructions included.
- [x] **PASS** — APA-style reporting justification and summary table included using real survey numbers.
- [x] **PASS** — Assumptions section (including Norman 2010 Likert debate and Delacre et al. 2017 Welch guidance) and 6 common mistakes with fixes present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`how-to-choose-the-right-statistical-test-featured.webp`, 1200×675, 16.6 KB) + social crop (`1080×1080`, 21.2 KB).
  - Supporting illustration (`levels-of-measurement-jars.webp`, 1200×900, 18.1 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `choose-statistical-test-flowchart.webp` (68.9 KB) and `statistical-test-quick-reference-table.webp` (59.3 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI flowchart/table drafts were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Posts 2–6, future Likert / Cronbach's alpha / Chapter 4 / sample size / ANOVA / paired t-test / SEM, service CTA).
- [x] **PASS** — `6` external links (UCLA OARC, ICPSR, Norman 2010, Delacre et al. 2017, SciPy docs, statsmodels docs), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout (`Analyze` appears only in SPSS UI menu labels); no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, Data Analysis service URL, and live future-cluster URLs (`analyse-survey-data-python-likert-scale`, `cochran-sample-size-formula`, `spss-anova`) filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace remaining `[LINK: ...]` placeholders as posts go live.
- Review `legacyLinks.mjs` line 14 (`/blog/how-to-choose-the-right-statistical-test` -> `/blog/choose-statistical-test` redirect) before publishing Post 1.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- Verify all PART F DOIs resolve and validate `schema.json` at `https://validator.schema.org`.
