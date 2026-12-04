---
title: How to Choose the Right Statistical Test for Your Research Data
seo_title: How to Choose the Right Statistical Test (With Flowchart)
meta_description: Not sure which statistical test to use? Follow our flowchart and table to match your research question and variables to the right test, with examples.
slug: how-to-choose-the-right-statistical-test
primary_keyword: how to choose the right statistical test
secondary_keywords:
  - which statistical test should I use
  - statistical test flowchart
  - parametric vs non-parametric tests
  - choosing a statistical test for questionnaire data
  - statistical tests for thesis
category: Data Analysis
tags:
  - Statistical Tests
  - Research Methods
  - SPSS
  - Python
  - Thesis Writing
author: "Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator"
reviewer: "Ogunwale Mercy"
date: "2026-12-05"
featured_image: /images/how-to-choose-the-right-statistical-test-featured.webp
featured_image_alt: Flat editorial illustration of a student at a crossroads of signposts showing how to choose the right statistical test
---

# How to Choose the Right Statistical Test for Your Research Data

You have 150 completed surveys in Excel, a Chapter 4 deadline coming up, and a supervisor asking why you chose a test. Guessing a menu item in SPSS is risky because the wrong test can skew your p-values.

Knowing **how to choose the right statistical test** comes down to four simple checks, not memorising formulas. By the end of this guide, you will match your question, variable types, group setup and data spread to the right test, run checks in Python or SPSS, and justify your choice clearly.

> **Quick answer:** To choose the right statistical test, match four things in order: (1) your research question (relationship, group difference, categorical association or prediction), (2) the measurement level of your outcome and predictor variables, (3) whether observations are independent or paired, and (4) whether parametric assumptions such as approximate normality hold.

**What you will learn:**
- How to translate a research question or hypothesis into one of four statistical test families.
- How nominal, ordinal, interval and ratio variables determine which test fits questionnaire data.
- When to choose parametric tests over rank-based non-parametric alternatives.
- How one shared survey dataset answers five different research questions in Python and SPSS.

*Practice along: every example in this series uses our free, simulated customer-satisfaction dataset (`n = 150`) created for teaching purposes. [Download the CSV](https://ceewriting.com/downloads/ceewriting_customer_survey.csv) (or view the [practice dataset codebook](https://ceewriting.com/resources/statistical-tests-practice-dataset)) and follow our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python).*

<img src="/images/how-to-choose-the-right-statistical-test-featured.webp" alt="Flat editorial illustration of a student at a crossroads of signposts showing how to choose the right statistical test" width="1200" height="675" />

## What does "how to choose the right statistical test" actually mean?

Choosing a statistical test is not about picking the hardest menu item in your software. It simply matches your research question to a mathematical summary built for your data.

Every common thesis hypothesis falls into one of three main question families, plus a fourth when both variables are categories:

1. **Relationship questions:** Do two numeric or ranked variables move together? For example, *is service quality linked to customer satisfaction?*
2. **Group-difference questions:** Does an average or typical score differ between two or more groups? For example, *do repeat customers report higher satisfaction than first-time buyers?*
3. **Categorical-association questions:** Does membership in one category link to another category? For example, *is branch location linked to satisfaction level (Low, Moderate, High)?*
4. **Prediction questions:** How much does an outcome shift when predictors change? For example, *do service quality, price fairness and waiting time predict customer satisfaction?*

Notice that none of these questions starts with "Should I click Pearson or Chi-square?" Start with your hypothesis. Identify each variable's data type, then select the matching test using the same logic as the <a href="https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/" target="_blank" rel="noopener">UCLA OARC test-selection guide</a> and the <a href="https://www.icpsr.umich.edu/sites/icpsr/teaching-learning/build-your-data-skills/choosing-the-right-statistical-test" target="_blank" rel="noopener">ICPSR statistical test guide</a>.

## Know your variable types before opening any software

Your variables carry specific kinds of information, known as **levels of measurement**. Getting this classification right prevents the most common Chapter 4 errors.

| Level of measurement | Plain-English meaning | Examples in our survey (`n = 150`) | Typical tests |
|---|---|---|---|
| **Nominal** | Unordered labels or categories | `gender` (Female, Male), `branch` (Ikeja, Lekki, Yaba), `repeat_customer` (Yes, No) | Chi-square, Fisher's exact test; grouping factor in t-tests or ANOVA |
| **Ordinal** | Ordered categories where spacing between levels is not guaranteed equal | `satisfaction_level` (Low, Moderate, High); single 1–5 Likert items (`sq1`, `sat1`) | Spearman's ρ, Mann–Whitney U, Kruskal–Wallis, Chi-square |
| **Interval** | Numeric scale with equal intervals, no true zero | Composite Likert scales (`service_quality`, `price_fairness`, `satisfaction`) | Pearson's r, Welch's t-test, ANOVA, Linear regression |
| **Ratio** | Numeric scale with equal intervals and a meaningful zero | `age` (18–55 years), `wait_time_min` (0.7–70.0 minutes) | Pearson's r, Welch's t-test, Linear regression (or rank tests if skewed) |

<figure>
  <img src="/images/levels-of-measurement-jars.webp" alt="Minimal illustration of four jars representing nominal, ordinal, interval and ratio levels of measurement" width="1200" height="900" loading="lazy" />
  <figcaption>Four levels of measurement: nominal categories, ordered ranks, interval scores and ratio measurements.</figcaption>
</figure>

### How should you treat Likert-scale questionnaire data?

This question sparks real debate, so it helps to be clear about why statisticians disagree. A **single Likert item** (for example, 1 = *Strongly disagree* to 5 = *Strongly agree*) is strictly ordinal. The step from 1 to 2 may not match the step from 4 to 5.

Most theses, however, average several related items into a **composite score**. Here, we average five service-quality items (`sq1` to `sq5`) after checking reliability with Cronbach's alpha. In our practice data, Cronbach's alpha is `.88` for service quality, `.78` for price fairness and `.83` for satisfaction.

As <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed, parametric tests like t-tests, Pearson correlation and regression stay reliable on multi-item Likert totals even when scores are not perfectly normal. For single items or strongly skewed scales, rank tests remain safer. See our upcoming guide on [analysing Likert-scale data](https://ceewriting.com/blog/analyse-survey-data-python-likert-scale).

## Are your groups independent or paired?

Before comparing groups, ask whether the same people appear in more than one group:

- **Independent groups:** Each person sits in one group only. Comparing Lekki against Ikeja, or comparing repeat customers (`n = 52`) against non-repeat customers (`n = 98`), involves separate people. Use an **independent samples test** such as Welch's *t*-test or Mann–Whitney *U*.
- **Paired (dependent) groups:** You test the same people twice (before and after training), or match pairs such as spouses. Because the two score sets are linked, use a **paired test** (paired *t*-test or Wilcoxon signed-rank test).

Treating paired scores as independent ignores within-person links and skews your standard errors and p-values.

## Parametric vs non-parametric tests: assumptions and how to check them

**Parametric tests** (Pearson's *r*, *t*-tests, ANOVA, regression) use raw values, means and standard deviations. **Non-parametric tests** (Spearman's *ρ*, Mann–Whitney *U*, Wilcoxon signed-rank, Kruskal–Wallis) turn raw values into ranks (1st, 2nd, 3rd…) first. Ranking limits the pull of extreme outliers and heavy skew.

Before trusting a test, check four core assumptions in order:

1. **Independence:** Each row is one separate person, not repeat entries from the same person (unless you use a paired model).
2. **Scale and straight-line shape:** Categorical tests need headcounts, not means. Pearson correlation and linear regression expect a roughly straight-line trend, so plot a scatter chart first.
3. **Approximate normality (or enough cases):** Mean-based tests assume data (or regression errors) lack severe skew or wild outliers. Check histograms, Q–Q plots and Shapiro–Wilk tests in Python or SPSS. Large samples cope well with mild skew. By contrast, strong skew—like `wait_time_min` (`W = .921, p < .001`)—calls for a rank test.
4. **Equal variances where required:** Classical Student's *t*-test assumes equal spread across groups. **Welch's *t*-test** drops that rule. Following <a href="https://doi.org/10.5334/irsp.82" target="_blank" rel="noopener">Delacre, Lakens and Leys (2017)</a>, using Welch's *t*-test by default avoids using Levene's test as a gatekeeper.

## The statistical test flowchart (plus our interactive selector)

You can also try our free interactive [Statistical Test Selector](https://ceewriting.com/tools/statistical-test-selector) or follow the decision chart below.

Start at the top of the decision flowchart below with your research question, then follow the branches for variable type and assumptions.

<figure>
  <img src="/images/choose-statistical-test-flowchart.webp" alt="Flowchart for how to choose the right statistical test: relationship, prediction, group difference and categorical association questions leading to Pearson, Spearman, regression, Welch t-test, Mann-Whitney, chi-square and Fisher's exact test" width="1600" height="1000" loading="lazy" />
  <figcaption>Start with your research question, then check variable types and assumptions.</figcaption>
</figure>

Here is how each branch works in practice:

- **Branch 1 — Relationship between two variables:** Start with [Pearson vs Spearman correlation](https://ceewriting.com/blog/pearson-vs-spearman-correlation). Use Pearson's *r* when both variables are numeric and roughly linear without severe skew or outliers; switch to Spearman's *ρ* when data are ordinal, single Likert items, or noticeably skewed.
- **Branch 2 — Predicting an outcome:** Use [linear regression for beginners](https://ceewriting.com/blog/linear-regression-for-beginners) when one or more predictors explain a numeric outcome, then check residual plots and multicollinearity (VIF).
- **Branch 3 — Comparing two independent groups:** Use the [independent samples t-test (Welch's version)](https://ceewriting.com/blog/independent-samples-t-test-welch) by default for numeric outcomes, or Mann–Whitney U when the outcome is ordinal or severely skewed.
- **Branch 4 — Association between two categorical variables:** Use the [chi-square test of independence](https://ceewriting.com/blog/chi-square-test-of-independence), and switch to Fisher's exact test when expected cell counts fall too low (typically more than 20% of cells below 5, or any cell below 1).

Whichever branch you take, remember that a p-value alone never tells the whole story—read our guide on [how to interpret p-values](https://ceewriting.com/blog/how-to-interpret-p-values) alongside your test output.

## Quick-reference table: matching questions to tests

Keep this lookup view handy while drafting Chapter 3 (Methodology) and Chapter 4 (Results).

<figure>
  <img src="/images/statistical-test-quick-reference-table.webp" alt="Quick-reference table matching six common research questions to the right statistical test and its non-parametric fallback" width="1600" height="1000" loading="lazy" />
  <figcaption>Keep this table beside you when planning Chapter 3 and Chapter 4.</figcaption>
</figure>

| Your research question | Outcome variable | Predictor / grouping variable | Parametric (default) test | Non-parametric fallback |
|---|---|---|---|---|
| Are X and Y related? | Numeric | Numeric | Pearson's *r* | Spearman's *ρ* |
| Do 2 independent groups differ? | Numeric | 2 independent groups | Welch's *t*-test | Mann–Whitney *U* |
| Do 2 paired measures differ? | Numeric | Same people measured twice | Paired *t*-test | Wilcoxon signed-rank |
| Do 3+ independent groups differ? | Numeric | 3+ independent groups | One-way ANOVA (or Welch's ANOVA) | Kruskal–Wallis *H* |
| Are 2 categories associated? | Categorical | Categorical | Chi-square test of independence | Fisher's exact test |
| Does X (or X₁, X₂…) predict Y? | Numeric | 1 or more predictors | Simple or multiple linear regression | Quantile / rank regression (advanced) |

## How to inspect your data and check test choices in Python (Google Colab)

Before running any hypothesis test, upload `ceewriting_customer_survey.csv` into your Colab session (see our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python) for step-by-step upload instructions) and inspect your columns.

### Step 1: Load the data

```python
import pandas as pd

# Load the practice survey dataset
df = pd.read_csv("ceewriting_customer_survey.csv")
print(df.shape)
print(df[["respondent_id", "age", "gender", "branch", "service_quality", "satisfaction", "wait_time_min", "repeat_customer"]].head(3))
```

Output:

```text
(150, 23)
   respondent_id  age  gender  ... satisfaction  wait_time_min  repeat_customer
0              1   50    Male  ...         2.75            6.7              Yes
1              2   39  Female  ...         3.50           27.9               No
2              3   32    Male  ...         3.75           31.8              Yes

[3 rows x 8 columns]
```

**What this tells you:** The dataset has 150 rows (one per respondent) and 23 columns, confirming independent rows before we pick any test.

### Step 2: Check data types and unique categories

```python
# Inspect column types and category counts
print(df.dtypes)
print("\nUnique values per column:")
print(df[["gender", "branch", "repeat_customer", "would_recommend", "satisfaction_level"]].nunique())
```

Output:

```text
respondent_id           int64
age                     int64
gender                 object
branch                 object
sq1                     int64
sq2                     int64
sq3                     int64
sq4                     int64
sq5                     int64
pf1                     int64
pf2                     int64
pf3                     int64
sat1                    int64
sat2                    int64
sat3                    int64
sat4                    int64
wait_time_min         float64
service_quality       float64
price_fairness        float64
satisfaction          float64
repeat_customer        object
would_recommend        object
satisfaction_level     object
dtype: object

Unique values per column:
gender                2
branch                3
repeat_customer       2
would_recommend       2
satisfaction_level    3
dtype: int64
```

**What this tells you:** Columns stored as `object` (`gender`, `branch`, `repeat_customer`, `would_recommend`, `satisfaction_level`) are categorical, and `.nunique()` tells you whether you have two groups (pointing to a t-test or 2×2 chi-square) or three groups (pointing to ANOVA or a larger contingency table). Notice `sq1`–`sat4` are stored as integers (`1–5`), while their composite means (`service_quality`, `price_fairness`, `satisfaction`) are `float64`.

### Step 3: Check distributions and normality assumptions

```python
from scipy import stats

# Summary statistics and Shapiro-Wilk normality tests
print(df[["age", "service_quality", "price_fairness", "satisfaction", "wait_time_min"]].describe().round(2))
for col in ["service_quality", "satisfaction", "wait_time_min"]:
    w, p = stats.shapiro(df[col])
    print(f"{col}: W = {w:.3f}, p = {p:.3f}")
```

Output:

```text
          age  service_quality  price_fairness  satisfaction  wait_time_min
count  150.00           150.00          150.00        150.00         150.00
mean    31.77             3.39            3.16          2.97          18.11
std      7.74             0.81            0.81          0.81          12.67
min     18.00             1.00            1.00          1.00           0.70
25%     26.00             2.80            2.67          2.50           7.95
50%     32.00             3.40            3.33          3.00          15.60
75%     36.75             4.00            3.67          3.50          25.65
max     55.00             5.00            5.00          4.75          70.00
service_quality: W = 0.985, p = 0.095
satisfaction: W = 0.985, p = 0.094
wait_time_min: W = 0.921, p = 0.000
```

**What this tells you:** Both `service_quality` (`M = 3.39, SD = 0.81`) and `satisfaction` (`M = 2.97, SD = 0.81`) show no strong departure from normality (`p = .095` and `p = .094`). By contrast, `wait_time_min` has a mean (`18.11`) noticeably above its median (`15.60`), a maximum of `70.0` minutes, and `W = 0.921, p < .001`—clear right-skewness, signalling that Spearman's *ρ* is safer when correlating waiting time with satisfaction.

### Step 4: Run the matching test in Python

```python
import statsmodels.formula.api as smf

# 1. Relationship: Pearson correlation
r = stats.pearsonr(df["service_quality"], df["satisfaction"])
print(f"Pearson r = {r.statistic:.2f}, p = {r.pvalue:.3e}")

# 2. Group difference: Welch t-test
yes = df.loc[df["repeat_customer"] == "Yes", "satisfaction"]
no = df.loc[df["repeat_customer"] == "No", "satisfaction"]
t_res = stats.ttest_ind(yes, no, equal_var=False)
print(f"Welch t({t_res.df:.2f}) = {t_res.statistic:.2f}, p = {t_res.pvalue:.3e}")

# 3. Categorical association: Chi-square
ct = pd.crosstab(df["branch"], df["satisfaction_level"])
chi_res = stats.chi2_contingency(ct)
print(f"Chi2({chi_res.dof}) = {chi_res.statistic:.2f}, p = {chi_res.pvalue:.2f}")

# 4. Prediction: Multiple linear regression
reg = smf.ols("satisfaction ~ service_quality + price_fairness + wait_time_min", data=df).fit()
print(f"R2 = {reg.rsquared:.2f}, F({int(reg.df_model)}, {int(reg.df_resid)}) = {reg.fvalue:.2f}, p = {reg.f_pvalue:.3e}")
```

Output:

```text
Pearson r = 0.61, p = 1.236e-16
Welch t(127.16) = 7.44, p = 1.352e-11
Chi2(4) = 5.48, p = 0.24
R2 = 0.45, F(3, 146) = 40.01, p = 6.228e-19
```

**What this tells you:** One clean dataset answers four distinct questions using four different <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> and <a href="https://www.statsmodels.org/stable/" target="_blank" rel="noopener">statsmodels</a> procedures. Each test aligns with the measurement level of its variables rather than forcing every hypothesis through one tool.

## How to check variables and run these tests in SPSS

If your department uses IBM SPSS Statistics, follow the same decision sequence before opening any test dialogue (note that exact menu labels can vary slightly across SPSS versions):

1. **Check measurement levels first:** Open **Variable View** and set the **Measure** column properly (`Nominal`, `Ordinal`, or `Scale`).
2. **Check descriptives and normality:** Go to **Analyze > Descriptive Statistics > Explore**, move your numeric variables into **Dependent List**, click **Plots**, and tick **Histogram** and **Normality plots with tests**. Read the **Tests of Normality** table (Shapiro–Wilk row for smaller or moderate samples) and inspect the Q–Q plot.
3. **Run the matching test menu:**
   - **Correlation:** **Analyze > Correlate > Bivariate** (read the **Correlations** table: correlation row and `Sig. (2-tailed)`).
   - **Independent t-test:** **Analyze > Compare Means > Independent-Samples T Test** (read the **Equal variances not assumed** row for Welch's test).
   - **Chi-square:** **Analyze > Descriptive Statistics > Crosstabs** with **Statistics > Chi-square** (read the **Pearson Chi-Square** row and the expected-count footnote).
   - **Linear regression:** **Analyze > Regression > Linear** (read **Model Summary**, **ANOVA** and **Coefficients**).

## Worked example: five questions, one dataset

The real power of knowing **how to choose the right statistical test** is seeing how one survey (`n = 150`) moves smoothly across five distinct questions. Notice that some results are statistically significant and others are not—both outcomes are valuable findings when reported honestly.

| Question on our survey | Variables involved | Chosen test | Result (`n = 150`) | Full walkthrough |
|---|---|---|---|---|
| 1. Is service quality related to satisfaction? | `service_quality` (interval), `satisfaction` (interval) | Pearson's *r* | `r(148) = .61, p < .001` (significant positive relationship) | [Pearson vs Spearman correlation](https://ceewriting.com/blog/pearson-vs-spearman-correlation) |
| 2. Do repeat customers report higher satisfaction? | `repeat_customer` (2 nominal groups), `satisfaction` (interval) | Welch's independent *t*-test | `t(127.16) = 7.44, p < .001, d = 1.19` (large difference) | [Independent samples t-test (Welch)](https://ceewriting.com/blog/independent-samples-t-test-welch) |
| 3. Is branch associated with satisfaction level? | `branch` (3 nominal categories), `satisfaction_level` (3 ordinal categories) | Chi-square test of independence | `χ²(4, N = 150) = 5.48, p = .24, V = .14` (not significant) | [Chi-square test of independence](https://ceewriting.com/blog/chi-square-test-of-independence) |
| 4. Do service quality, price fairness and wait time predict satisfaction? | 3 numeric predictors, `satisfaction` (interval outcome) | Multiple linear regression | `R² = .45, F(3, 146) = 40.01, p < .001` (price fairness `p = .13`) | [Linear regression for beginners](https://ceewriting.com/blog/linear-regression-for-beginners) |
| 5. What does `p < .05` or `p = .24` actually prove? | All hypothesis tests above | P-values, effect sizes and 95% CIs | Small `p` shows incompatibility with the null model, not causation or importance | [How to interpret p-values](https://ceewriting.com/blog/how-to-interpret-p-values) |

## How to report your statistical test choice in APA style

Before seeing numbers in Chapter 4, supervisors want to see **why** you picked each test. Pair a clear justification sentence with a short summary table.

**Template sentence:**
> Prior to testing, variable scales and normality were checked using Shapiro–Wilk tests and scatter plots. Because `[variable A]` and `[variable B]` showed no severe skew and followed a linear pattern, `[parametric test]` was used; where `[variable C]` was skewed (`W = ..., p < .001`), `[non-parametric alternative]` was applied.

**Example using our survey dataset:**
> Prior to analysis, scale reliability was checked with Cronbach's alpha (service quality = .88, price fairness = .78, satisfaction = .83). Because `service_quality` (*W* = .985, *p* = .095) and `satisfaction` (*W* = .985, *p* = .094) showed no strong skew, Pearson's *r*, Welch's independent *t*-test and multiple regression were chosen for relationships, group comparisons and prediction. Because `wait_time_min` was skewed (*W* = .921, *p* < .001), Spearman's *ρ* was paired with Pearson's *r* for waiting time, and chi-square tested branch categories.

| Research objective | Outcome variable | Predictor / grouping | Selected statistical test | Justification |
|---|---|---|---|---|
| Relationship between service quality and satisfaction | Satisfaction (composite) | Service quality (composite) | Pearson's *r* | Two interval composites, linear scatter, no extreme skew |
| Relationship between waiting time and satisfaction | Satisfaction (composite) | Wait time (minutes) | Spearman's *ρ* | Wait time right-skewed (`W = .921, p < .001`) |
| Difference in satisfaction by repeat-customer status | Satisfaction (composite) | Repeat customer (Yes/No) | Welch's *t*-test | Two independent groups; avoids assuming equal variance |
| Association between branch and satisfaction tier | Satisfaction level (Low/Mod/High) | Branch (Ikeja/Lekki/Yaba) | Chi-square test | Two categorical variables; all expected counts ≥ 8.58 |

## What about three or more groups, paired data and more complex designs?

Once you step beyond two groups or one outcome, four extensions cover most theses:

- **Three or more groups:** Use **one-way ANOVA** (or Welch's ANOVA) for numeric scores, or **Kruskal–Wallis** for ordinal or skewed scores. Follow significant results with post-hoc tests rather than extra *t*-tests ([one-way ANOVA guide](https://ceewriting.com/blog/spss-anova)).
- **Before-and-after pairs:** Use a **paired *t*-test** or **Wilcoxon signed-rank test** for two time points, and repeated-measures ANOVA for three or more (paired *t*-test (also summarised in our [statistical test selector](https://ceewriting.com/tools/statistical-test-selector))).
- **Yes/No outcomes:** To predict a binary outcome like `would_recommend`, switch to **logistic regression**.
- **Path and latent models:** For mediation, moderation or latent survey factors, use **structural equation modelling (SEM)** in AMOS or SmartPLS. See [SPSS vs. R vs. Python for PhD Research](https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research) or contact [our data analysis team](https://ceewriting.com/services/data-analysis).

> **From our consulting desk:** A common trap in Chapter 4 drafts is matching the wrong test to a hypothesis—like using chi-square on Likert means or running separate *t*-tests across four groups. When you list each variable's scale beside its research question first, your results chapter gets shorter, clearer and easier to defend.

## Common mistakes students make when choosing a statistical test

1. **Picking tests by which SPSS menu looks familiar.** *The fix:* Write your research question and list each variable's type (nominal, ordinal, interval, ratio) before opening SPSS or Python.
2. **Running many tests and reporting only significant ones.** *The fix:* Plan one main test per hypothesis in Chapter 3 and report every test honestly, including non-significant results like our branch chi-square (`p = .24`).
3. **Using chi-square on group means.** *The fix:* Chi-square only uses headcounts across categories, never averaged Likert scores.
4. **Treating one 1–5 Likert item as continuous without reason.** *The fix:* Combine related items into a verified scale before running parametric tests, or use Spearman's *ρ* and Mann–Whitney *U* for single items.
5. **Ignoring paired data.** *The fix:* When the same people appear twice (pre-test and post-test), use a paired test instead of an independent *t*-test.
6. **Confusing "not significant" with "no difference".** *The fix:* Report the effect size and 95% confidence interval next to the p-value so readers see the plausible range.

## Frequently asked questions

### What is the difference between parametric and non-parametric tests?
Parametric tests, such as Pearson's *r*, Welch's *t*-test and linear regression, use raw numeric values and rely on assumptions about the data's distribution. Non-parametric tests, such as Spearman's *ρ*, Mann–Whitney *U* and Kruskal–Wallis, convert scores into ranks first. They make fewer distributional assumptions and handle skewed data or outliers more safely.

### Can I use a t-test on Likert scale data?
Statisticians debate this point. For a single five-point Likert item, the scores are ordinal, so a rank-based test like Mann–Whitney *U* is safer. When you average several related items into a validated composite score, parametric tests such as Welch's *t*-test often perform reliably, as Norman (2010) showed, provided there are no severe outliers.

### Which test should I use for questionnaire data?
Your choice depends on the question and how you score the items. Use Pearson or Spearman correlation to test relationships between two scales, Welch's *t*-test or Mann–Whitney *U* to compare two independent groups, chi-square to link two categorical items, and linear regression when multiple survey scores predict one numeric outcome.

### What test do I use to compare three or more groups?
Avoid running several separate t-tests, because doing so increases false-positive results. Instead, use a one-way ANOVA when your outcome is numeric and assumptions hold, or Welch's ANOVA when group variances differ. If your outcome is ordinal or heavily skewed, choose the non-parametric Kruskal–Wallis test, followed by adjusted pairwise comparisons.

### Does sample size decide which statistical test I use?
Sample size influences the choice, though it is never the only factor. Larger samples make t-tests and regressions less sensitive to mild non-normality, whereas very small samples make normality checks hard to trust and often favour non-parametric tests or Fisher's exact test when expected cell counts fall below five.

## Key takeaways

- Always start with your research question (relationship, group difference, categorical association or prediction), not the software menu.
- Classify every variable as nominal, ordinal, interval or ratio, and distinguish single Likert items from validated multi-item composite scores.
- Check whether groups are independent or paired before choosing between an independent test and a repeated-measures test.
- Inspect scatter plots, histograms and normality checks first so you know when to prefer rank-based alternatives such as Spearman's *ρ* or Mann–Whitney *U*.
- Pair every p-value with an effect size and confidence interval, and never hide non-significant findings.

## Related guides

- Pillar guide: [Data Analysis Hub: Python, SPSS and R Tutorials](https://ceewriting.com/research/data-analysis?software=python)
- Deep dive: [Pearson vs Spearman Correlation: Which Should You Use?](https://ceewriting.com/blog/pearson-vs-spearman-correlation)
- Deep dive: [Independent Samples T-Test Explained: Welch vs Student's T-Test](https://ceewriting.com/blog/independent-samples-t-test-welch)
- Deep dive: [Chi-Square Test of Independence: A Step-by-Step Guide](https://ceewriting.com/blog/chi-square-test-of-independence)
- Deep dive: [Linear Regression for Beginners: Simple and Multiple Regression Explained](https://ceewriting.com/blog/linear-regression-for-beginners)
- Essential reading: [How to Interpret P-Values Correctly (and What They Don't Tell You)](https://ceewriting.com/blog/how-to-interpret-p-values)
- Coming soon: [How to Write and Defend a Master's Thesis: From Results to Discussion](https://ceewriting.com/blog/write-defend-masters-thesis) · [Sample Size Calculation](https://ceewriting.com/blog/cochran-sample-size-formula)

Still unsure which test fits your objectives and hypotheses? Our data analysis team can review your Chapter 3 plan and run the tests in SPSS, AMOS, SmartPLS, R or Python — visit [our data analysis service page](https://ceewriting.com/services/data-analysis) to get started.

*Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.*
