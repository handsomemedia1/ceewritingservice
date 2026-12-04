# QA Report: Chi-Square Test of Independence (`chi-square-test-of-independence`)

- **Word count (prose outside code blocks):** 2,727 words
- **Quick-answer word count:** 43 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 57, 43, 58, 52, 52 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 55.2 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json` or verified Python output run in session (3×3 branch × satisfaction, 2×2 repeat × recommend with and without Yates' correction, and `n = 20` pilot Fisher's exact test).
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`chi-square test of independence`) in SEO title, H1, first 100 words, an H2, slug, meta description, and featured image alt text.
- [x] **PASS** — SEO title is 53 characters (target: 50–60); meta description is 152 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (43 words) placed immediately after intro.
- [x] **PASS** — Tables (`2`: when-to-use table + APA crosstab table) and numbered lists (`4`) present.
- [x] **PASS** — Both Python (Google Colab) and SPSS instructions included.
- [x] **PASS** — APA-style reporting examples included (`χ²(4, N = 150) = 5.48, p = .24, Cramér's V = .14`; `χ²(1, N = 150) = 13.72, p < .001, φ = .30`).
- [x] **PASS** — Assumptions section (Cochran's rule + Kroonenberg & Verbeek 2018 nuance) and 6 common mistakes with fixes present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`chi-square-test-of-independence-featured.webp`, 1200×675, 18.0 KB) + social crop (`1080×1080`, 26.9 KB).
  - Supporting illustration (`chi-square-small-expected-counts.webp`, 1200×900, 12.9 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `chi-square-satisfaction-by-branch-stacked-bar.webp` (37.0 KB) and `chi-square-expected-counts-fisher-exact.webp` (35.3 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI chart/table images were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Post 1, Post 2, Post 3, Post 6, service CTA).
- [x] **PASS** — `6` external links (Cochran 1954, Kim 2017 body + FAQ, Kroonenberg & Verbeek 2018, SciPy docs), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout (`Analyze` appears only in SPSS UI menu label); no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, and Data Analysis service URL filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace `[LINK: ...]` placeholders as posts go live.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- Verify all PART F DOIs resolve and check keywords in Google Keyword Planner / Search Console.
