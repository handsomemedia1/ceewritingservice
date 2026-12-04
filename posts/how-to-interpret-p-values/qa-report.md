# QA Report: How to Interpret P-Values Correctly (`how-to-interpret-p-values`)

- **Word count (prose outside code blocks):** 3,029 words
- **Quick-answer word count:** 52 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 53, 54, 48, 56, 49 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 50.6 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json`, SciPy t-distribution calculation, or verified Python output run in session.
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`how to interpret p-values`) in SEO title, H1, first 100 words, an H2, slug, meta description, and featured image alt text.
- [x] **PASS** — SEO title is 58 characters (target: 50–60); meta description is 148 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (52 words) placed immediately after intro.
- [x] **PASS** — Tables (`1` misinterpretation table) and numbered lists (`2`: ASA principles, multiple-testing steps) present.
- [x] **PASS** — Both Python (Google Colab) and SPSS instructions included.
- [x] **PASS** — APA-style reporting examples included using real survey numbers (`r(148) = .61, p < .001`; `t(140.04) = 0.81, p = .42`), plus `[VERIFY against the APA 7 manual section on statistics before publishing]` reminder.
- [x] **PASS** — Assumptions/limitations and common mistakes table (paraphrased from Greenland et al., 2016) present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`how-to-interpret-p-values-featured.webp`, 1200×675, 14.0 KB) + social crop (`1080×1080`, 19.7 KB).
  - Supporting illustration (`p-value-not-traffic-light.webp`, 1200×900, 13.4 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `p-value-vs-sample-size-same-effect.webp` (38.7 KB) and `effect-size-confidence-interval-plot.webp` (37.5 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI charts were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Post 1, Posts 2–5, service CTA) using `[LINK: ...]` placeholders until live URLs are confirmed.
- [x] **PASS** — `4` external links (ASA 2016, Greenland et al. 2016 DOI + PMC, SciPy docs), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout (`Analyze` appears only in SPSS UI menu labels); no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, and Data Analysis service URL filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace `[LINK: ...]` placeholders as posts go live.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- `[VERIFY against the APA 7 manual section on statistics before publishing]` and verify all PART F DOIs resolve.
