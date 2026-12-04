---
title: "Chi-Square Test of Independence: A Step-by-Step Guide (Python and SPSS)"
seo_title: "Chi-Square Test of Independence: A Step-by-Step Guide"
meta_description: Run a chi-square test of independence step by step in Python and SPSS. Check expected counts, know when to use Fisher's exact test and report it in APA.
slug: chi-square-test-of-independence
primary_keyword: chi-square test of independence
secondary_keywords:
  - chi-square test in SPSS
  - chi square expected frequency less than 5
  - fisher's exact test
  - cramer's v
  - how to report chi square APA
  - crosstabs SPSS
category: Data Analysis
tags:
  - Chi-Square
  - Fisher's Exact Test
  - Crosstabs
  - SPSS
  - Python
author: "Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator"
reviewer: "Ogunwale Mercy"
date: "2026-12-05"
featured_image: /images/chi-square-test-of-independence-featured.webp
featured_image_alt: Illustration of a grid of coloured tiles sorted into rows and columns, representing a contingency table for a chi-square test of independence
---

# Chi-Square Test of Independence: A Step-by-Step Guide (Python and SPSS)

When both variables in your research question are categories—such as branch location versus satisfaction tier, or repeat-customer status versus willingness to recommend—you cannot average them with a t-test. You need a contingency table (crosstab) and a test built for counts.

The **chi-square test of independence** checks whether two categorical variables are related, yet textbook examples rarely show what happens when a result is non-significant, how Yates' correction changes a 2×2 printout, or what to do when expected counts drop below 5. By the end of this guide, you will run and interpret all three cases in Python and SPSS, switch safely to Fisher's exact test when needed, and report Cramér's *V* in APA style.

> **Quick answer:** The chi-square test of independence tests whether two categorical variables are associated by comparing your observed cell counts with the counts expected if the two variables were completely unrelated. It requires independent observations and adequate expected cell counts—otherwise, switch to Fisher's exact test.

**What you will learn:**
- How observed versus expected counts work in plain English.
- When to use a chi-square test—and when to pick McNemar's test, an independent t-test, or Fisher's exact test instead.
- How to run 3×3, 2×2 (with and without Yates' correction) and small-sample Fisher's exact tests in Google Colab and SPSS.
- How to interpret Cramér's *V* by table size and report crosstabs in APA style.

*Practice along: every example uses our free, simulated customer-satisfaction dataset (`n = 150`) created for teaching purposes. [Download the CSV](https://ceewriting.com/downloads/ceewriting_customer_survey.csv) and check our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python).*

<img src="/images/chi-square-test-of-independence-featured.webp" alt="Illustration of a grid of coloured tiles sorted into rows and columns, representing a contingency table for a chi-square test of independence" width="1200" height="675" />

## What does the chi-square test of independence do?

In plain words, the **chi-square test of independence** asks whether the pattern of counts inside a table looks different from what you would expect if row and column categories had no connection at all.

Imagine 150 survey respondents split across three branches (Ikeja = 52, Lekki = 59, Yaba = 39) and classified into three satisfaction tiers (`Low`, `Moderate`, `High`). Overall, `33` of `150` respondents (`22%`) fall into `High` satisfaction. If branch and satisfaction level were completely independent, we would **expect** roughly `22%` of Ikeja (`11.44`), `22%` of Lekki (`12.98`), and `22%` of Yaba (`8.58`) to be in the `High` column.

Chi-square adds up the squared gap between each **observed count** (`O`) and **expected count** (`E`), divided by `E`:

`χ² = Σ (O − E)² / E`

When observed counts match expected counts closely, `χ²` stays small and `p` stays large. When observed counts pull sharply away from expected counts, `χ²` grows large and `p` shrinks.

## When should you use it (and when not)?

Before building a contingency table, verify your design against alternatives (or review [how to choose the right statistical test](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test)):

| Situation | Use chi-square test of independence? | Better choice |
|---|---|---|
| Two categorical variables, each person counted once (`branch` × `satisfaction_level`) | **Yes** | Chi-square (or Fisher's exact if counts are tiny) |
| Comparing a numeric score across two groups (`repeat_customer` vs `satisfaction` mean) | **No** | [Independent samples t-test (Welch)](https://ceewriting.com/blog/independent-samples-t-test-welch) |
| Same respondents answering Yes/No twice (before and after an event) | **No** | McNemar's test (for paired proportions) |
| Multiple-response question where one respondent can tick 3 boxes | **No** | Multiple-response tables (counts are not independent) |
| Comparing one categorical variable against expected shares (e.g. equal 33% branch split) | **No** | Chi-square goodness-of-fit test |

## What are the assumptions, and how do you check expected counts?

Check three assumptions before trusting a chi-square p-value:

1. **Categorical variables with mutually exclusive levels:** Each observation belongs to exactly one row category and one column category.
2. **Independent observations:** Every participant contributes one count to the table (`N = 150` counts for `150` people, never percentages).
3. **Adequate expected cell counts (Cochran's rule):** Following <a href="https://doi.org/10.2307/3001616" target="_blank" rel="noopener">Cochran (1954)</a> and <a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim (2017)</a>, no cell should have an expected count below `1`, and no more than `20%` of cells should have expected counts below `5`. When expected counts are tiny, the smooth mathematical chi-square curve no longer approximates discrete table probabilities accurately. (Keep in mind that <a href="https://doi.org/10.1080/00031305.2017.1286260" target="_blank" rel="noopener">Kroonenberg and Verbeek (2018)</a> showed the "rule of 5" is a useful historical convention rather than an absolute mathematical threshold—still, switching to Fisher's exact test avoids any doubt when counts are small.)

## How to run a chi-square test of independence in Python (Google Colab)

Upload `ceewriting_customer_survey.csv` to Google Colab (see our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python)) and run each block below using pandas and <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a>.

### Step 1: Load the data and build the 3×3 contingency table

```python
import pandas as pd

# Load the practice survey dataset and cross-tabulate branch by satisfaction tier
df = pd.read_csv("ceewriting_customer_survey.csv")
table = pd.crosstab(df["branch"], df["satisfaction_level"])[["Low", "Moderate", "High"]]
print(table)
```

Output:

```text
satisfaction_level  Low  Moderate  High
branch                                 
Ikeja                19        26     7
Lekki                16        26    17
Yaba                 16        14     9
```

**What this tells you:** Every respondent falls into one cell (`19 + 26 + 7 + 16 + 26 + 17 + 16 + 14 + 9 = 150`). Notice Lekki has `17` High-satisfaction customers (`29%` of Lekki's `59` respondents), compared with `7` at Ikeja (`13%` of `52`) and `9` at Yaba (`23%` of `39`).

### Step 2: Check expected counts and run the 3×3 chi-square test

```python
from scipy import stats

# Run chi-square test and inspect expected counts
res_c1 = stats.chi2_contingency(table)
print(f"Branch x SatLevel: chi2({res_c1.dof}) = {res_c1.statistic:.2f}, p = {res_c1.pvalue:.2f}")
exp_df = pd.DataFrame(res_c1.expected_freq.round(2), index=table.index, columns=table.columns)
print("Expected counts:\n", exp_df)

# Effect size: Cramér's V
n1 = table.to_numpy().sum()
k1 = min(table.shape) - 1
print(f"Cramers V: {(res_c1.statistic / (n1 * k1)) ** 0.5:.2f}")
```

Output:

```text
Branch x SatLevel: chi2(4) = 5.48, p = 0.24
Expected counts:
 satisfaction_level    Low  Moderate   High
branch                                    
Ikeja               17.68     22.88  11.44
Lekki               20.06     25.96  12.98
Yaba                13.26     17.16   8.58
Cramers V: 0.14
```

**What this tells you:** The smallest expected count is `8.58` (`0%` of cells are below `5`), so the expected-count assumption is satisfied. However, `χ²(4) = 5.48, p = .24` (`Cramér's V = .14`) is not statistically significant.

<figure>
  <img src="/images/chi-square-satisfaction-by-branch-stacked-bar.webp" alt="Stacked bar chart of low, moderate and high satisfaction by branch: Ikeja 13% high, Lekki 29% high, Yaba 23% high; chi-square p = .24" width="1600" height="1000" loading="lazy" />
  <figcaption>Visible differences between branches, but not strong enough to rule out chance.</figcaption>
</figure>

### Step 3: Run a 2×2 test (`repeat_customer` × `would_recommend`) and see Yates' correction

```python
# 2x2 table: repeat customer status vs would recommend
t2 = pd.crosstab(df["repeat_customer"], df["would_recommend"])
print(t2)

# Uncorrected Pearson chi-square (matches SPSS Pearson Chi-Square row)
r2_raw = stats.chi2_contingency(t2, correction=False)
# Yates continuity correction (SciPy's default for 2x2 tables)
r2_yates = stats.chi2_contingency(t2, correction=True)
fe2 = stats.fisher_exact(t2)

print(f"2x2 Pearson chi2({r2_raw.dof}) = {r2_raw.statistic:.2f}, p = {r2_raw.pvalue:.3e}, phi = {(r2_raw.statistic / 150) ** 0.5:.2f}")
print(f"2x2 Yates chi2({r2_yates.dof}) = {r2_yates.statistic:.2f}, p = {r2_yates.pvalue:.3e}")
print(f"2x2 Fisher exact: OR = {fe2.statistic:.2f}, p = {fe2.pvalue:.3e}")
```

Output:

```text
would_recommend  No  Yes
repeat_customer         
No               70   28
Yes              21   31
2x2 Pearson chi2(1) = 13.72, p = 2.121e-04, phi = 0.30
2x2 Yates chi2(1) = 12.45, p = 4.178e-04
2x2 Fisher exact: OR = 3.69, p = 3.859e-04
```

**What this tells you:** Notice a crucial software detail: SciPy applies **Yates' continuity correction** automatically (`correction=True`) on 2×2 tables, giving `χ² = 12.45`, whereas setting `correction=False` gives Pearson's uncorrected `χ² = 13.72` (which matches SPSS's `Pearson Chi-Square` row). Both yield `p < .001`, `φ = .30` (with Yates, `V = .29`), and Fisher's exact odds ratio `3.69` (`p < .001`).

### Step 4: Check the small pilot sample with Fisher's exact test

```python
# First 20 respondents: small pilot sample where expected counts drop below 5
pilot = pd.crosstab(df.head(20)["repeat_customer"], df.head(20)["would_recommend"])
print(pilot)
r_pil = stats.chi2_contingency(pilot)
print("Pilot expected:\n", r_pil.expected_freq.round(2))
fe_pil = stats.fisher_exact(pilot)
print(f"Pilot Fisher exact: OR = {fe_pil.statistic:.2f}, p = {fe_pil.pvalue:.2f}")
```

Output:

```text
would_recommend  No  Yes
repeat_customer         
No               12    2
Yes               4    2
Pilot expected:
 [[11.2  2.8]
 [ 4.8  1.2]]
Pilot Fisher exact: OR = 3.00, p = 0.55
```

**What this tells you:** Three of the four expected counts (`2.8`, `4.8`, `1.2`) fall below `5` (`75%` of cells!), and `1.2` sits close to `1`. Standard chi-square is unreliable here, so we report **Fisher's exact test** (`p = .55`, odds ratio `3.00`). Note that in modern SciPy, `stats.fisher_exact` also accepts tables larger than 2×2.

<figure>
  <img src="/images/chi-square-expected-counts-fisher-exact.webp" alt="Side-by-side observed and expected count tables for a 20-person pilot sample, with three of four expected counts below 5 highlighted" width="1600" height="1000" loading="lazy" />
  <figcaption>When expected counts are this small, switch to Fisher's exact test.</figcaption>
</figure>

## How to run a chi-square test of independence in SPSS

In IBM SPSS Statistics (menu labels can vary slightly across versions):

1. Click **Analyze > Descriptive Statistics > Crosstabs**.
2. Move your grouping variable (`branch` or `repeat_customer`) into **Row(s)** and your outcome category (`satisfaction_level` or `would_recommend`) into **Column(s)**.
3. Click **Statistics**, tick **Chi-square** and **Phi and Cramer's V**, then click **Continue**.
4. Click **Cells**, tick **Observed**, **Expected**, and **Row** under Percentages, then click **Continue** and **OK**.
5. **Which tables and rows to read:**
   - **Crosstabulation table:** Shows observed counts, expected counts, and row percentages (`Ikeja 13%`, `Lekki 29%`, `Yaba 23%` High satisfaction).
   - **Chi-Square Tests table:** Read the **`Pearson Chi-Square`** row (`Value`, `df`, and `Asymptotic Significance (2-sided)`). Crucially, always read the **footnote directly below the table** (`"0 cells (0.0%) have expected count less than 5. The minimum expected count is 8.58."`). For 2×2 tables, SPSS also prints **Continuity Correction** (Yates' `12.45`) and **Fisher's Exact Test** (`p < .001`) rows.
   - **Symmetric Measures table:** Gives **Phi** (`φ`) and **Cramer's V** (`V`).

## How to interpret chi-square results and Cramér's *V*

Unlike Pearson's *r*, Cramér's *V* (`0` to `1`) must be judged by table size (`df* = min(rows − 1, cols − 1)`). As <a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim (2017)</a> summarises:
- For **2×2 tables** (`df* = 1`, where `V = |φ|`): `.10` small, `.30` medium, `.50` large.
- For **3×3 tables** (`df* = 2`): `.07` small, `.21` medium, `.35` large.

Applying that to our three real examples:
1. **Branch × satisfaction level (3×3):** `χ²(4, N = 150) = 5.48, p = .24, V = .14` (small). Even though Lekki has `29%` High ratings versus `13%` at Ikeja, the overall evidence is not strong enough to rule out sampling variation (`p = .24`—see [how to interpret p-values](https://ceewriting.com/blog/how-to-interpret-p-values)). Describe the pattern cautiously without claiming branch caused satisfaction differences.
2. **Repeat customer × would recommend (2×2):** `59.6%` (`31/52`) of repeat customers would recommend the business versus `28.6%` (`28/98`) of non-repeat customers. Pearson `χ²(1, N = 150) = 13.72, p < .001, φ = .30` (medium effect), with an odds ratio of `3.69`—meaning the odds of recommending are roughly 3.7 times higher among repeat customers in this sample.
3. **Pilot sample (`n = 20`):** Expected counts fail Cochran's check (`75%` below `5`), and Fisher's exact test gives `p = .55` (odds ratio `3.00`)—far too small a pilot sample to draw firm conclusions.

## What to do when expected counts are below 5

<figure>
  <img src="/images/chi-square-small-expected-counts.webp" alt="Minimal illustration of a magnifying glass checking a 2-by-2 grid where two cells hold few tokens, representing small expected counts" width="1200" height="900" loading="lazy" />
  <figcaption>Check expected cell counts before relying on the chi-square approximation.</figcaption>
</figure>

If SPSS's footnote warns that more than 20% of cells have expected counts under 5 (or any cell is below 1):
1. **Use Fisher's exact test:** The cleanest fix for 2×2 tables (printed automatically in SPSS and via `scipy.stats.fisher_exact` for 2×2 and larger tables).
2. **Merge categories only when theoretically sensible:** For example, combining two rarely selected age brackets makes sense; merging unrelated job titles just to force `p < .05` does not.
3. **Collect more respondents:** If the table fails Cochran's check simply because a pilot sample is tiny (`n = 20`), expanding to `n = 150` solved the issue cleanly (minimum expected count jumped from `1.2` to `20.45`).

## How to report a chi-square test in APA style

Always report the degrees of freedom, total `N`, `χ²` statistic, exact `p` (or `p < .001`), Cramér's *V* (or `φ`), and meaningful percentages from your crosstab.

**Template sentence:**
> A chi-square test of independence showed `[a significant / no significant]` association between `[Variable 1]` and `[Variable 2]`, `χ²(df, N = ...) = ..., p = ..., [Cramér's V / φ] = ...`.

**Filled-in examples from our survey:**
- *Non-significant 3×3:* "A chi-square test of independence showed no significant association between branch and satisfaction level, *χ²*(4, *N* = 150) = 5.48, *p* = .24, Cramér's *V* = .14."
- *Significant 2×2:* "Repeat customers were more likely to recommend the business than non-repeat customers (59.6% vs 28.6%), *χ²*(1, *N* = 150) = 13.72, *p* < .001, *φ* = .30."

| Branch | Low *n* (%) | Moderate *n* (%) | High *n* (%) | Total *n* |
|---|---|---|---|---|
| Ikeja | 19 (36.5%) | 26 (50.0%) | 7 (13.5%) | 52 |
| Lekki | 16 (27.1%) | 26 (44.1%) | 17 (28.8%) | 59 |
| Yaba | 16 (41.0%) | 14 (35.9%) | 9 (23.1%) | 39 |
| Total | 51 (34.0%) | 66 (44.0%) | 33 (22.0%) | 150 |

> **From our consulting desk:** Students often paste chi-square tables into Chapter 4 without reading the small footnote underneath SPSS's Chi-Square Tests output. Whenever a small subgroup pushes more than 20% of expected counts below 5, catching that warning early and reporting Fisher's exact test saves unnecessary corrections after submission.

## Common mistakes students make with chi-square tests

1. **Entering percentages instead of raw counts.** *The fix:* Always pass integer headcounts into `pd.crosstab()` or SPSS Crosstabs; percentages change the sample total and ruin the test statistic.
2. **Counting one respondent more than once (multiple-response items).** *The fix:* Verify that row-plus-column counts sum to your true sample `N` (`150`), not total ticks.
3. **Ignoring the expected-count footnote in SPSS.** *The fix:* Check how many cells have expected counts under 5; if more than 20% do (or any cell is below 1), switch to Fisher's exact test.
4. **Skipping Cramér's *V* or `φ`.** *The fix:* Pair `χ²` and `p` with Cramér's *V* and row percentages so readers know how strong the association is.
5. **Treating ordered categories as purely unordered without comment.** *The fix:* When both variables are ordered (`satisfaction_level` across ordered tiers), note that standard chi-square ignores rank order, and consider Spearman's *ρ* or a chi-square test for trend (`linear-by-linear association` in SPSS).
6. **Claiming causation from a crosstab.** *The fix:* Describe associations carefully ("more likely to recommend"), never "branch caused lower satisfaction".

## Frequently asked questions

### What if more than 20% of my expected counts are below 5?
When more than 20% of cells have expected counts below `5` (or any expected count falls below `1`), the standard chi-square approximation becomes unreliable. You have three practical fixes: switch to Fisher's exact test (supported for both 2×2 and larger tables in SciPy and SPSS Exact), merge adjacent categories only when theoretically sensible, or collect more observations.

### What is the difference between a chi-square test of independence and goodness of fit?
A chi-square goodness-of-fit test examines one categorical variable against expected theoretical proportions (for example, checking whether customers split evenly across three branches). A chi-square test of independence cross-tabulates two categorical variables (such as branch by satisfaction tier) to test whether they are associated.

### How do I report a chi-square test in APA style?
Report the chi-square symbol, degrees of freedom and total sample size in parentheses, the test statistic, exact p-value (or `p < .001`), and an effect size such as Cramér's *V* or *φ*. For example: repeat customers were more likely to recommend the business (59.6% vs 28.6%), *χ²*(1, *N* = 150) = 13.72, *p* < .001, *φ* = .30.

### What is Cramér's V and how do I interpret it?
Cramér's *V* measures the strength of association between two categorical variables on a scale from `0` to `1` (for 2×2 tables it equals *φ*). Unlike Cohen's *r*, its benchmarks depend on table size (<a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim, 2017</a>): for a 3×3 table (`df* = 2`), `.07` is small, `.21` is medium, and `.35` is large.

### Can I use chi-square for Likert scale questions?
You can use chi-square on a single Likert item or grouped tiers like Low, Moderate and High satisfaction, provided observations are independent and expected counts are adequate. However, standard chi-square ignores category ordering, so if both variables are ordinal, [Spearman's *ρ*](https://ceewriting.com/blog/pearson-vs-spearman-correlation) or a chi-square test for trend often preserves more information.

## Key takeaways

- Use the chi-square test of independence for raw counts across two independent categorical variables—never on averaged scores or percentages.
- Always inspect the expected-count table (`0%` below 5 in our full `n = 150` tables; `75%` below 5 in our `n = 20` pilot table) and switch to Fisher's exact test when expected counts are small.
- Remember that SciPy applies Yates' correction by default on 2×2 tables (`12.45`), whereas `correction=False` matches SPSS's Pearson Chi-Square row (`13.72`).
- Report row percentages, `χ²(df, N)`, exact `p`, and Cramér's *V* or *φ* together.

## Related guides

- Pillar guide: [Data Analysis Hub: Python, SPSS and R Tutorials](https://ceewriting.com/research/data-analysis?software=python)
- Decision guide: [How to Choose the Right Statistical Test for Your Research Data](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test)
- Comparing group means: [Independent Samples T-Test Explained: Welch vs Student's T-Test](https://ceewriting.com/blog/independent-samples-t-test-welch)
- Interpreting results: [How to Interpret P-Values Correctly (and What They Don't Tell You)](https://ceewriting.com/blog/how-to-interpret-p-values)
- Ordinal correlation: [Pearson vs Spearman Correlation: Which Should You Use?](https://ceewriting.com/blog/pearson-vs-spearman-correlation)

Working with categorical survey data? We can build your crosstabs, run chi-square or Fisher's tests, and help you write a clear results section — visit [our data analysis service page](https://ceewriting.com/services/data-analysis) to get started.

*Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.*
