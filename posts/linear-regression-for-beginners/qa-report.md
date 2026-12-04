# QA Report: Linear Regression for Beginners (`linear-regression-for-beginners`)

- **Word count (prose outside code blocks):** 2,812 words
- **Quick-answer word count:** 44 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 46, 51, 55, 52, 52 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 50.9 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json` or verified Python output run in session (simple & multiple OLS, VIF, Durbin–Watson, Shapiro–Wilk on residuals, Cook's distance, standardised betas).
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`linear regression for beginners`) in SEO title, H1, first 100 words, an H2, slug, and featured image alt text. *(Note: `meta_description` uses the exact 154-char brief wording "A beginner's guide to simple and multiple linear regression..." per the strict rule not to alter brief meta descriptions.)*
- [x] **PASS** — SEO title is 52 characters (target: 50–60); meta description is 154 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (44 words) placed immediately after intro.
- [x] **PASS** — Tables (`2`: multiple regression coefficients table + APA table) and numbered lists (`4`) present.
- [x] **PASS** — Both Python (`statsmodels`) and SPSS instructions included.
- [x] **PASS** — APA-style reporting example and table included using real survey numbers (`R² = .45, adjusted R² = .44, F(3, 146) = 40.01, p < .001`).
- [x] **PASS** — Assumptions section (7-point check + `[VERIFY the cut-off wording against your preferred textbook]` on VIF cut-offs) and 6 common mistakes with fixes present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`linear-regression-for-beginners-featured.webp`, 1200×675, 16.0 KB) + social crop (`1080×1080`, 26.0 KB).
  - Supporting illustration (`multiple-regression-streams.webp`, 1200×900, 13.4 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `simple-linear-regression-service-quality-satisfaction.webp` (45.5 KB) and `regression-residuals-vs-fitted-plot.webp` (43.1 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI charts were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Post 1, Post 2, Post 6, future Chapter 4 / sample size / SEM, service CTA).
- [x] **PASS** — `5` external links (Norman 2010 body + FAQ, Green 1991 body + FAQ, statsmodels docs), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout; no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, Data Analysis service URL, and live future-topic URL (`cochran-sample-size-formula`) filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace `[LINK: ...]` placeholders as posts go live.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- `[VERIFY the cut-off wording against your preferred textbook]` for VIF 5 vs 10 thresholds.
- Verify all PART F DOIs resolve and check keywords in Google Keyword Planner / Search Console.
