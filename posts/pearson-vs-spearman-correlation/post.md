---
title: "Pearson vs Spearman Correlation: Which One Should You Use?"
seo_title: "Pearson vs Spearman Correlation: Which Should You Use?"
meta_description: Pearson or Spearman correlation? Learn when to use each, how to run them in Python and SPSS, and how to report r and rho in APA style, with real examples.
slug: pearson-vs-spearman-correlation
primary_keyword: pearson vs spearman correlation
secondary_keywords:
  - when to use spearman correlation
  - pearson correlation coefficient interpretation
  - spearman correlation likert scale
  - how to report correlation APA
  - correlation in python
category: Data Analysis
tags:
  - Correlation
  - Pearson
  - Spearman
  - Python
  - SPSS
author: "Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator"
reviewer: "Ogunwale Mercy"
date: "2026-12-05"
featured_image: /images/pearson-vs-spearman-correlation-featured.webp
featured_image_alt: Illustration comparing a straight-line pattern of dots with a curved but steadily rising pattern, representing Pearson vs Spearman correlation
---

# Pearson vs Spearman Correlation: Which One Should You Use?

You want to check if two survey items move together—say, service quality and satisfaction, or long wait times and lower scores. Open SPSS or Python, and you see two main correlation choices: **Pearson** and **Spearman**.

Choosing between **Pearson vs Spearman correlation** truly matters. Our practice survey shows one pair where both give almost the same number, and a second pair where skew pulls them apart. By the end of this guide, you will know when to pick each test, how to run both in Python and SPSS, and how to report *r* and *ρ* in APA style.

> **Quick answer:** Pearson's *r* measures the strength and direction of a straight-line relationship between two numeric variables. Spearman's *ρ* (rho) converts scores into ranks first, so it measures any consistently rising or falling (monotonic) relationship and works better for ordinal scales, skewed data and outliers.

**What you will learn:**
- What correlation coefficients tell you—and why association never proves causation.
- How Pearson and Spearman differ, in a side-by-side comparison table.
- Why Likert-scale choices, skewed distributions and outliers determine when to switch to Spearman.
- How to run both correlations in Google Colab and SPSS, interpret effect sizes (`r²`) and report APA tables.

*Practice along: every example uses our free, simulated customer-satisfaction dataset (`n = 150`) created for teaching purposes. [Download the CSV](https://ceewriting.com/downloads/ceewriting_customer_survey.csv) and check our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python).*

<img src="/images/pearson-vs-spearman-correlation-featured.webp" alt="Illustration comparing a straight-line pattern of dots with a curved but steadily rising pattern, representing Pearson vs Spearman correlation" width="1200" height="675" />

## What is correlation?

**Correlation** summarises how strongly two variables move together using a single number between `−1.00` and `+1.00`:
- **Positive values (`> 0`):** As one variable increases, the other tends to increase too.
- **Negative values (`< 0`):** As one variable increases, the other tends to decrease.
- **Zero (`0`):** There is no linear (for Pearson) or monotonic (for Spearman) trend between the variables.

Notice one crucial boundary: **correlation does not prove causation**. Even a strong correlation between service quality and satisfaction in a cross-sectional survey only shows that the two variables are associated; it does not prove that changing one directly caused the other. If you are still deciding whether correlation or another test fits your hypothesis, read our guide on [how to choose the right statistical test](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test).

## Pearson vs Spearman correlation at a glance

Mathematically, Spearman's rank correlation is simply Pearson's formula applied to the **ranks** of your observations rather than their raw values, as <a href="https://doi.org/10.1037/met0000079" target="_blank" rel="noopener">de Winter, Gosling and Potter (2016)</a> describe when comparing both estimators across distributions.

| Feature | Pearson correlation (*r*) | Spearman rank correlation (*ρ* or *r*<sub>s</sub>) |
|---|---|---|
| **Data type** | Continuous numeric (interval or ratio, or validated multi-item Likert composites) | Ordinal, single Likert items, or skewed/non-normal numeric variables |
| **Relationship shape** | Straight-line (linear) relationships | Any consistently increasing or decreasing (monotonic) relationship, curved or straight |
| **Sensitivity to outliers** | High—extreme scores pull the line and inflate or shrink *r* | Low—extreme scores only occupy the top or bottom rank |
| **Distributional assumption** | Roughly linear, no extreme outliers; approximate normality aids inference | No normality requirement; relies on independent pairs and monotonic trend |
| **Symbol in APA** | *r* | *r*<sub>s</sub> (or *ρ*) |
| **Typical thesis use** | Two validated multi-item scale totals (`service_quality` and `satisfaction`) | Single 1–5 Likert items, skewed durations (`wait_time_min`), or ranked scores |

## When should you use Spearman instead of Pearson?

Switch to **Spearman's *ρ*** whenever at least one of these four conditions appears in your dataset:

1. **Ordinal variables or single Likert items:** If you correlate a single 1–5 questionnaire item (`sat1`) with another single item, the gaps between points are not guaranteed equal, so ranks are safer than raw means. (By contrast, <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman, 2010</a> notes that parametric methods work well on validated multi-item composite averages—see our upcoming guide on [analysing Likert-scale data](https://ceewriting.com/blog/analyse-survey-data-python-likert-scale).)
2. **Noticeably skewed distributions:** Variables like waiting time, income, or spending often bunch near zero with a long tail of high values. In our survey, `wait_time_min` ranges from `0.7` to `70.0` minutes (mean `18.11`, median `15.60`, Shapiro–Wilk `W = .921, p < .001`).
3. **Extreme outliers:** A handful of unusually high or low scores can exaggerate Pearson's *r* or drag it down. Notice that Spearman's *ρ* and the [Mann–Whitney U test](https://ceewriting.com/blog/independent-samples-t-test-welch) share the same rank-based idea: both protect your analysis from skewed values.
4. **Curved but monotonic relationships:** When Y rises steadily as X increases—just not along a straight ruler line—Spearman captures the consistent upward trend better than Pearson.

<figure>
  <img src="/images/spearman-rank-order-illustration.webp" alt="Minimal illustration of runners wearing plain rank ribbons, representing how Spearman correlation converts raw scores into ranks" width="1200" height="900" loading="lazy" />
  <figcaption>Spearman's correlation replaces raw scores with their rank order before measuring association.</figcaption>
</figure>

## Assumptions and how to check them

Before trusting either coefficient, check four practical assumptions:

1. **Paired, independent observations:** Each row represents one participant with measurements on both X and Y.
2. **Correct relationship shape (scatter plot check):** Always plot your data first. A U-shaped curve can give *both* `r ≈ 0` and `ρ ≈ 0` even when X and Y are strongly related!
3. **Normality and skew (for Pearson inference):** Inspect histograms and run a Shapiro–Wilk test. In our data, `service_quality` (`W = .985, p = .095`) and `satisfaction` (`W = .985, p = .094`) show no strong departure from normality, whereas `wait_time_min` (`W = .921, p < .001`) and `age` (`W = .977, p = .014`) deviate from normality.
4. **No extreme outliers pulling Pearson's line:** Check scatter plots and boxplots before reporting Pearson's *r*.

## How to run Pearson and Spearman correlation in Python (Google Colab)

Upload `ceewriting_customer_survey.csv` into Google Colab (see our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python)) and run each short block below using <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> and pandas.

### Step 1: Load the data

```python
import pandas as pd

# Load the practice survey dataset
df = pd.read_csv("ceewriting_customer_survey.csv")
print(df[["service_quality", "price_fairness", "wait_time_min", "age", "satisfaction"]].head(3))
```

Output:

```text
   service_quality  price_fairness  wait_time_min  age  satisfaction
0              4.2            3.00            6.7   50          2.75
1              3.4            3.00           27.9   39          3.50
2              3.8            3.67           31.8   32          3.75
```

**What this tells you:** Every respondent has numeric values for the composite scales (`service_quality`, `price_fairness`, `satisfaction`) plus `wait_time_min` and `age`. Before computing composite scales on your own survey, always check internal consistency with Cronbach's alpha (our scales score `.88`, `.78`, and `.83`).

### Step 2: Check normality assumptions

```python
from scipy import stats

# Shapiro-Wilk normality check for each numeric variable
for col in ["service_quality", "satisfaction", "wait_time_min", "age"]:
    w, p = stats.shapiro(df[col])
    print(f"{col}: W = {w:.3f}, p = {p:.3f}")
```

Output:

```text
service_quality: W = 0.985, p = 0.095
satisfaction: W = 0.985, p = 0.094
wait_time_min: W = 0.921, p = 0.000
age: W = 0.977, p = 0.014
```

**What this tells you:** Service quality (`p = .095`) and satisfaction (`p = .094`) look roughly symmetric, so Pearson's *r* is appropriate. Waiting time (`W = .921, p < .001`) is clearly right-skewed, warning us to compute Spearman's *ρ* alongside Pearson.

### Step 3: Run Pearson and Spearman correlations

```python
# Linear pair: service quality and satisfaction (Pearson)
r = stats.pearsonr(df["service_quality"], df["satisfaction"])
ci = r.confidence_interval()
print(f"Service quality (Pearson): r = {r.statistic:.4f}, p = {r.pvalue:.3e}, 95% CI [{ci.low:.3f}, {ci.high:.3f}]")

# Skewed pair: wait time and satisfaction (Spearman)
rho = stats.spearmanr(df["wait_time_min"], df["satisfaction"])
print(f"Wait time (Spearman): rho = {rho.statistic:.4f}, p = {rho.pvalue:.3e}")

# Non-significant pair: age and satisfaction (Pearson)
r_age = stats.pearsonr(df["age"], df["satisfaction"])
ci_age = r_age.confidence_interval()
print(f"Age (Pearson): r = {r_age.statistic:.4f}, p = {r_age.pvalue:.3f}, 95% CI [{ci_age.low:.3f}, {ci_age.high:.3f}]")

# Quick Spearman correlation matrix across numeric variables
print(df[["service_quality", "price_fairness", "wait_time_min", "satisfaction"]].corr(method="spearman").round(2))
```

Output:

```text
Service quality (Pearson): r = 0.6096, p = 1.236e-16, 95% CI [0.498, 0.701]
Wait time (Spearman): rho = -0.3942, p = 6.019e-07
Age (Pearson): r = -0.0646, p = 0.432, 95% CI [-0.223, 0.097]
                 service_quality  price_fairness  wait_time_min  satisfaction
service_quality             1.00            0.29          -0.23          0.59
price_fairness              0.29            1.00          -0.21          0.30
wait_time_min              -0.23           -0.21           1.00         -0.39
satisfaction                0.59            0.30          -0.39          1.00
```

**What this tells you:** Higher service quality strongly accompanies higher satisfaction (`r = .61, p < .001`). Notice that the Spearman matrix gives `ρ = .59` for service quality—almost identical to Pearson—whereas for skewed wait time, Spearman is `ρ = −.39` (`p < .001`) while Pearson is `r = −.46`. Meanwhile, age shows virtually no linear relationship with satisfaction (`r = −.06, p = .432`).

<figure>
  <img src="/images/pearson-correlation-scatter-service-quality.webp" alt="Scatter plot showing a positive relationship between service quality and satisfaction scores, Pearson r = 0.61 and Spearman rho = 0.59, n = 150" width="1600" height="1000" loading="lazy" />
  <figcaption>When the relationship is roughly linear, Pearson and Spearman agree closely.</figcaption>
</figure>

### Step 4: Calculate the effect size (`r²`)

```python
# Coefficient of determination (r squared)
r_wait = stats.pearsonr(df["wait_time_min"], df["satisfaction"])
print("Service quality r^2:", round(r.statistic ** 2, 3))
print("Wait time Pearson r^2:", round(r_wait.statistic ** 2, 3))
print("Age r^2:", round(r_age.statistic ** 2, 4))
```

Output:

```text
Service quality r^2: 0.372
Wait time Pearson r^2: 0.208
Age r^2: 0.0042
```

**What this tells you:** Squaring Pearson's *r* gives `r²`, the proportion of variance shared between the two variables—about `37%` for service quality and satisfaction, `21%` for waiting time and satisfaction, and only `0.4%` (`r² = .004`) for age.

<figure>
  <img src="/images/spearman-correlation-wait-time-satisfaction.webp" alt="Scatter plot showing satisfaction falling as wait time rises, with most wait times under 30 minutes; Pearson r = −0.46, Spearman rho = −0.39" width="1600" height="1000" loading="lazy" />
  <figcaption>Wait time is right-skewed, so the rank-based Spearman correlation is the safer summary.</figcaption>
</figure>

## How to run Pearson and Spearman correlation in SPSS

In IBM SPSS Statistics (menu wording can vary slightly across versions):

1. Click **Analyze > Correlate > Bivariate**.
2. Move your numeric or ordinal variables (`service_quality`, `wait_time_min`, `age`, `satisfaction`) into the **Variables** box.
3. Under **Correlation Coefficients**, tick **Pearson** and/or **Spearman** (ticking both lets you inspect whether skewness changes the estimate).
4. Keep **Two-tailed** selected under **Test of Significance**, and tick **Flag significant correlations** if helpful, then click **OK**.
5. **Which table and rows to read:** Look at the **Correlations** output table (or **Nonparametric Correlations** table for Spearman). For each pair, read three lines inside the cell:
   - `Pearson Correlation` (or `Correlation Coefficient` for Spearman's *ρ*).
   - `Sig. (2-tailed)` (your p-value; remember `.000` in SPSS means `p < .001`).
   - `N` (the number of valid pairs, here `150`).

## How to interpret correlation results

A correlation printout gives three things you must interpret together rather than reading only `p < .05` (for the full reasoning, see [how to interpret p-values](https://ceewriting.com/blog/how-to-interpret-p-values)):

1. **Strength (Cohen's benchmarks with context):** Cohen (1988) suggested `.10` (small), `.30` (medium), and `.50` (large) for behavioural research, though discipline norms vary. Our `service_quality` correlation (`r = .61`) is large, `wait_time_min` (`ρ = −.39`) is moderate-to-medium, and `age` (`r = −.06`) is tiny.
2. **Shared variance (`r²`):** Squaring `r = .61` yields `r² = .37`, meaning roughly 37% of the variation in satisfaction aligns linearly with service quality.
3. **Confidence interval (precision) and non-significant pairs:** For service quality, the 95% CI `[.50, .70]` stays far above zero, confirming a substantial positive link. By contrast, age yields `r = −.06, p = .43` (Spearman `ρ = −.04, p = .61`) with a 95% CI `[−.22, .10]` that spans zero. That does not "prove age has zero effect"; it means our `n = 150` sample shows no statistically significant relationship and remains compatible with weak links in either direction.

## How to report correlation in APA style

Always report degrees of freedom (`df = N − 2 = 148`), the correlation coefficient rounded to two decimal places without a leading zero, the 95% CI (for Pearson), and the exact p-value (or `p < .001`).

**Template sentence:**
> A `[Pearson / Spearman]` correlation was computed to assess the relationship between `[Variable X]` and `[Variable Y]`. There was a `[positive / negative / non-significant]` correlation between the two variables, `[r / r_s](df) = ..., 95% CI [..., ...], p = ...`.

**Filled-in examples from our survey:**
- *Significant linear pair (Pearson):* "Service quality was positively correlated with satisfaction, *r*(148) = .61, 95% CI [.50, .70], *p* < .001."
- *Significant skewed pair (Spearman):* "Because wait time was positively skewed (Shapiro–Wilk *W* = .92, *p* < .001), a Spearman correlation was used: wait time was negatively correlated with satisfaction, *r*<sub>s</sub>(148) = −.39, *p* < .001."
- *Non-significant pair:* "Age was not significantly correlated with satisfaction, *r*(148) = −.06, 95% CI [−.22, .10], *p* = .43."

| Variable | *M* | *SD* | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|
| 1. Service quality | 3.39 | 0.81 | — | .29\*\* | −.23\*\* | .59\*\* |
| 2. Price fairness | 3.16 | 0.81 | | — | −.21\* | .30\*\* |
| 3. Wait time (min) | 18.11 | 12.67 | | | — | −.39\*\* |
| 4. Satisfaction | 2.97 | 0.81 | | | | — |

*Note:* Values above the diagonal show Spearman's *r*<sub>s</sub> (`n = 150`); \* *p* < .05, \*\* *p* < .001.

> **From our consulting desk:** In student drafts, we often see Pearson's *r* used on single 5-point Likert items or skewed wait-time and income columns. Running Pearson and Spearman side by side—as we did above—answers supervisor questions fast and shows clearly when skew pulls the straight-line fit.

## Common mistakes students make with correlation

1. **Skipping the scatter plot.** *The fix:* Plot X against Y before running a test so curved (non-monotonic) patterns or single wild outliers do not fool you.
2. **Claiming correlation proves causation.** *The fix:* Write "was positively associated with" or "correlated with", not "caused" or "increased", unless you ran a controlled experiment.
3. **Using Pearson on a single 1–5 Likert item without justification.** *The fix:* Average validated multi-item scales first, or report Spearman's *ρ* for single ordinal questionnaire items.
4. **Reporting only the p-value without `r` or `ρ`.** *The fix:* Always report the coefficient, `df`, and 95% CI (for Pearson), because `p < .001` alone hides whether the link is strong or weak.
5. **Correlating a composite score with one of its own items.** *The fix:* Never correlate `service_quality` against `sq1`, because `sq1` is part of the total and artificially inflates the correlation.
6. **Running a huge correlation matrix and spotlighting only significant cells.** *The fix:* Test only pre-specified hypotheses and report non-significant findings (such as `age` here) transparently.

## Correlation vs regression: which do you need next?

Correlation treats both variables symmetrically: `corr(X, Y)` equals `corr(Y, X)`, and it tells you nothing about how many satisfaction points you gain per minute shaved off waiting time. When you want to **predict** an outcome from one or several variables simultaneously—while controlling for the others—move to our guide on [linear regression for beginners](https://ceewriting.com/blog/linear-regression-for-beginners).

## Frequently asked questions

### Can I use Pearson correlation for Likert scale data?
Yes, if you average several reliable Likert items into a composite score without severe skew or extreme outliers, as <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed. For a single Likert item—which is strictly ordinal—or when composite scores are noticeably skewed, Spearman's *ρ* is the safer choice.

### What is a good correlation coefficient?
Cohen (1988) suggested rough benchmarks for behavioural research: `.10` is small, `.30` is medium, and `.50` is large. However, what counts as "good" depends heavily on your discipline—for instance, `r = .30` can be meaningful in complex human surveys, while engineering measurements often expect much higher values.

### What is the difference between correlation and regression?
Correlation gives a single symmetric number from `−1` to `+1` showing how strongly two variables move together, without distinguishing predictor from outcome. Regression treats one variable as the outcome and estimates a predictive equation showing how much the outcome changes per one-unit increase in each predictor.

### What sample size do I need for correlation?
Small samples produce wide confidence intervals and unstable estimates. While you can calculate a correlation on 20 or 30 people, a sample of at least 85 to 150 respondents gives reasonable precision for medium-sized relationships; run a formal power calculation before collecting data.

### How do I report Spearman's rho in APA style?
State the variables, the degrees of freedom (`N − 2`) in parentheses, the symbol *r*<sub>s</sub> (or *ρ*), the coefficient rounded to two decimal places without a leading zero, and the exact p-value (or `p < .001`). For example: wait time was negatively correlated with satisfaction, *r*<sub>s</sub>(148) = −.39, *p* < .001.

## Key takeaways

- Pearson's *r* measures straight-line relationships on numeric data; Spearman's *ρ* measures monotonic rank-order relationships and handles ordinal or skewed data safely.
- In our survey (`n = 150`), both agree on symmetric scales (`service_quality`: `r = .61`, `ρ = .59`), whereas skewness separates them on `wait_time_min` (`r = −.46`, `ρ = −.39`).
- Always inspect a scatter plot and Shapiro–Wilk test first, and never infer causation from a correlation.
- Report the coefficient, `df`, `r²` (where appropriate), confidence interval and exact p-value—including non-significant pairs like `age` (`r = −.06, p = .43`).

## Related guides

- Pillar guide: [Data Analysis Hub: Python, SPSS and R Tutorials](https://ceewriting.com/research/data-analysis?software=python)
- Decision guide: [How to Choose the Right Statistical Test for Your Research Data](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test)
- Prediction: [Linear Regression for Beginners: Simple and Multiple Regression Explained](https://ceewriting.com/blog/linear-regression-for-beginners)
- Rank-based group comparisons: [Independent Samples T-Test Explained: Welch vs Student's T-Test](https://ceewriting.com/blog/independent-samples-t-test-welch)
- Interpreting results: [How to Interpret P-Values Correctly (and What They Don't Tell You)](https://ceewriting.com/blog/how-to-interpret-p-values)

Running correlations for your hypotheses and unsure whether to use Pearson or Spearman? We can check your data, run the analysis and help you write it up correctly — visit [our data analysis service page](https://ceewriting.com/services/data-analysis) to get started.

*Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.*
