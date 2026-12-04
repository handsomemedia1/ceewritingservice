# QA Report: Independent Samples T-Test (`independent-samples-t-test-welch`)

- **Word count (prose outside code blocks):** 2,756 words
- **Quick-answer word count:** 44 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 48, 46, 51, 47, 48 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 60.4 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json` or verified Python output run in session (including mean-centred Levene `F = 3.70, p = .056` and median-centred `W = 3.39, p = .068`).
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`independent samples t-test`) in H1, first 100 words, H2, meta description, and featured image alt text. *(Note: `seo_title` uses the exact 55-char brief title `"Independent T-Test Explained: Welch vs Student's T-Test"` and slug uses the exact brief slug `independent-samples-t-test-welch`.)*
- [x] **PASS** — SEO title is 55 characters (target: 50–60); meta description is 152 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (44 words) placed immediately after intro.
- [x] **PASS** — Tables (`2`: Student vs Welch comparison + APA summary table) and numbered lists (`3`: assumptions, SPSS steps, mistakes) present.
- [x] **PASS** — Both Python (Google Colab) and SPSS instructions included.
- [x] **PASS** — APA-style reporting examples included for both significant (`Welch's t(127.16) = 7.44, p < .001, d = 1.19`) and non-significant (`Welch's t(140.04) = 0.81, p = .42, d = 0.13`) comparisons.
- [x] **PASS** — Assumptions section and 6 common mistakes with fixes present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`independent-samples-t-test-featured.webp`, 1200×675, 13.6 KB) + social crop (`1080×1080`, 21.4 KB).
  - Supporting illustration (`unequal-variance-bell-curves.webp`, 1200×900, 6.9 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `welch-t-test-satisfaction-repeat-customers.webp` (38.0 KB) and `t-test-confidence-intervals-mean-difference.webp` (33.2 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI charts were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Post 1, Post 2, Post 4, Post 6, future paired t-test/ANOVA, service CTA).
- [x] **PASS** — `5` external links (Norman 2010, Delacre et al. 2017 body + FAQ, SciPy docs, Kent State SPSS guide), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout (`Analyze` appears only in SPSS UI menu label); no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, Data Analysis service URL, and live future-topic URL (`spss-anova`) filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace `[LINK: ...]` placeholders as posts go live.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- Verify all PART F DOIs resolve and check keywords in Google Keyword Planner / Search Console.
