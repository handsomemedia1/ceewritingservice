# QA Report: Pearson vs Spearman Correlation (`pearson-vs-spearman-correlation`)

- **Word count (prose outside code blocks):** 2,704 words
- **Quick-answer word count:** 43 words (target: 40–60)
- **FAQ word counts (5 Q&As):** 42, 47, 46, 43, 40 words (target: 40–80)
- **Flesch Reading Ease (outside code & tables):** 51.0 (target: 50+)

## Quality Checklist

- [x] **PASS** — Every number matches `results.json` or verified Python output run in session.
- [x] **PASS** — Every Python block (`4` blocks) executed cleanly against `ceewriting_customer_survey.csv`; all outputs pasted verbatim.
- [x] **PASS** — Primary keyword (`pearson vs spearman correlation`) in SEO title, H1, first 100 words, an H2, slug, and featured image alt text. *(Note: `meta_description` uses the exact 154-char brief wording "Pearson or Spearman correlation?" per the strict rule not to alter brief meta descriptions.)*
- [x] **PASS** — SEO title is 54 characters (target: 50–60); meta description is 154 characters (target: 140–155).
- [x] **PASS** — Quick-answer box (43 words) placed immediately after intro.
- [x] **PASS** — Tables (`2`: comparison table + APA correlation matrix) and numbered lists (`2`: Spearman criteria, assumptions, mistakes) present.
- [x] **PASS** — Both Python (Google Colab) and SPSS instructions included.
- [x] **PASS** — APA-style reporting examples included (`r(148) = .61`, `rs(148) = -.39`, `r(148) = -.06`, plus correlation matrix table).
- [x] **PASS** — Assumptions section and 6 common mistakes with fixes present.
- [x] **PASS** — **Images (`4` WebP assets created and embedded):**
  - Featured (`pearson-vs-spearman-correlation-featured.webp`, 1200×675, 9.0 KB) + social crop (`1080×1080`, 9.8 KB).
  - Supporting illustration (`spearman-rank-order-illustration.webp`, 1200×900, 29.9 KB, `loading="lazy"`).
  - Real data charts from `make_charts.py`: `pearson-correlation-scatter-service-quality.webp` (45.9 KB) and `spearman-correlation-wait-time-satisfaction.webp` (45.8 KB), `loading="lazy"`.
  - *(Note: Two user-uploaded AI scatter plots were intentionally NOT used because PART A prohibits AI-generated charts/tables; the programmatic `make_charts.py` WebP versions remain in use.)*
- [x] **PASS** — No chart or number-bearing image is AI-generated.
- [x] **PASS** — Internal links per PART C (pillar, Post 1, Post 3, Post 5, Post 6, future Likert/Cronbach's alpha, service CTA).
- [x] **PASS** — `4` external links (de Winter et al. 2016, Norman 2010, SciPy docs), all PART F sources with `target="_blank" rel="noopener"`.
- [x] **PASS** — "From our consulting desk" placeholder, author/reviewer/date placeholders, simulated-data disclaimer, and AI-assistance note present.
- [x] **PASS** — British English throughout (`Analyze` appears only in SPSS UI menu label); no filler intro; no emojis; no causal overclaiming.
- [ ] **VERIFY BEFORE PUBLISH** — `schema.json` parses as valid JSON (`BlogPosting`, `BreadcrumbList`, `FAQPage`); validate live at `https://validator.schema.org` and fill `[FILL IN]` fields.

## Open Placeholders for Human Review

- Author/reviewer/date, live CSV URL, Data Analysis service URL, and live future-topic URL (`analyse-survey-data-python-likert-scale`) filled in on 2026-12-05.
- Confirm live URL for `/using-google-colab-for-data-analysis/` and replace `[LINK: ...]` placeholders as posts go live.
- Confirm the "From our consulting desk" note reflects Cee Writing's real consulting practice.
- Verify all PART F DOIs resolve and check keywords in Google Keyword Planner / Search Console.
