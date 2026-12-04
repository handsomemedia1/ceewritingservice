---
title: How to Interpret P-Values Correctly (and What They Don't Tell You)
seo_title: How to Interpret P-Values Correctly (Without Overclaiming)
meta_description: What does a p-value really mean? Learn how to interpret p-values correctly, avoid common mistakes, and report effect sizes and confidence intervals.
slug: how-to-interpret-p-values
primary_keyword: how to interpret p-values
secondary_keywords:
  - what does p-value mean
  - p-value less than 0.05
  - statistically significant meaning
  - p-value vs effect size
  - confidence interval interpretation
  - how to report p-values APA
category: Data Analysis
tags:
  - P-Values
  - Statistical Significance
  - Effect Size
  - Confidence Intervals
  - Research Methods
author: "Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator"
reviewer: "Ogunwale Mercy"
date: "2026-12-05"
featured_image: /images/how-to-interpret-p-values-featured.webp
featured_image_alt: Illustration of a student examining a bell curve tail under a magnifying glass, representing how to interpret p-values carefully
---

# How to Interpret P-Values Correctly (and What They Don't Tell You)

Every statistics printout puts a p-value right next to your test statistic, and it is tempting to scan the column for anything below `0.05`, label it "proven", and move on. Supervisors and journal reviewers quickly spot that habit and push back.

Learning **how to interpret p-values** accurately protects your Chapter 4 discussion from overclaiming. By the end of this guide, you will know what a p-value actually measures, why sample size can make a tiny effect look "significant", how to read p-values in Python and SPSS alongside effect sizes and confidence intervals, and how to report both significant and non-significant findings in APA style.

> **Quick answer:** A p-value tells you how compatible your observed data are with a specific statistical model, usually one assuming no relationship or no difference. A small p-value means your data would be unusual if that null model were true. It never gives the probability that your hypothesis is true or measures practical importance.

**What you will learn:**
- The exact meaning of a p-value, plus the six principles from the American Statistical Association's 2016 statement.
- Why `p < .05` is a convention rather than a scientific proof threshold.
- How increasing sample size alone pushes a small effect across `p = .05`.
- How to pair p-values with effect sizes and 95% confidence intervals in Python, SPSS and APA write-ups.

*Practice along: our survey examples use our free, simulated customer-satisfaction dataset (`n = 150`) created for teaching purposes. [Download the CSV](https://ceewriting.com/downloads/ceewriting_customer_survey.csv) and review our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python).*

<img src="/images/how-to-interpret-p-values-featured.webp" alt="Illustration of a student examining a bell curve tail under a magnifying glass, representing how to interpret p-values carefully" width="1200" height="675" />

## What a p-value actually is

A **p-value** is the probability of observing a test statistic at least as extreme as the one in your sample, **assuming the null hypothesis and every other assumption of your statistical model are true**.

Think of it as a compatibility score between your dataset and the "nothing going on here" model. When we correlate service quality with satisfaction (`r = .61, n = 150`), the null model assumes the true population correlation is zero, observations are independent, and the statistical model fits reasonably. Getting `r = .61` in 150 respondents under that zero-correlation model is extraordinarily unlikely (`p < .001`).

Notice what that sentence assumes: *every* assumption of the model must hold, not just the null hypothesis. If your data are heavily skewed, non-independent, or cherry-picked after peeking at results, a tiny p-value may reflect a broken assumption rather than a genuine real-world pattern.

## What a p-value is not: six principles to keep in mind

In 2016, the <a href="https://doi.org/10.1080/00031305.2016.1154108" target="_blank" rel="noopener">American Statistical Association's 2016 statement on p-values</a> (Wasserstein & Lazar, 2016) warned researchers against turning p-values into mechanical truth detectors. Paraphrasing its six core principles keeps your interpretation grounded:

1. **P-values measure data–model incompatibility, not truth:** A p-value shows how odd your data look under a specified null model; smaller values indicate greater incompatibility, assuming the model itself is sound.
2. **A p-value is not the probability that your hypothesis is true or due to chance alone:** It is calculated *assuming* the null model holds, so it cannot tell you the probability that the null or alternative hypothesis is correct.
3. **Research conclusions should not hinge on passing a bright-line cutoff:** Treating `p < .05` as automatically real and `p = .06` as automatically false distorts scientific judgement.
4. **Honest inference requires full reporting and transparency:** Selecting only "significant" tests to display makes p-values unreadable; readers need to know every test and subgroup explored.
5. **A p-value never measures effect size or practical importance:** Tiny differences can yield tiny p-values in large samples, while meaningful effects can yield large p-values in small samples.
6. **By itself, a p-value is weak evidence:** It should always sit alongside context, study design, effect sizes and confidence intervals.

## Why 0.05? When should you look beyond the threshold?

The `0.05` threshold comes from early 20th-century agricultural and experimental work as a convenient rule of thumb for flagging results worth a closer look—not a law of nature. In formal hypothesis testing, researchers pick a **significance level (α)** before collecting data (commonly `α = .05`, or stricter levels such as `.01` in fields with high false-positive costs).

Before choosing any threshold, check that you are running the right test for your variables—see our guide on [how to choose the right statistical test](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test). Then treat the p-value as one continuous piece of evidence rather than a pass/fail stamp.

<figure>
  <img src="/images/p-value-not-traffic-light.webp" alt="Minimal illustration of a three-circle gradient scale suggesting statistical significance is not a simple pass-or-fail signal" width="1200" height="900" loading="lazy" />
  <figcaption>P-values exist on a continuum rather than acting as a simple stop-or-go switch.</figcaption>
</figure>

## Statistical significance vs practical importance

A result can be **statistically significant** (`p < .05`) yet practically trivial, or **statistically non-significant** (`p > .05`) simply because the sample was too small to pin down the estimate cleanly.

To see why, imagine a modest true correlation of `r = 0.15`—barely 2.3% shared variance (`r² = .0225`). With `n = 30`, that exact same correlation gives `p = .429`. With `n = 100`, it gives `p = .136`. Only once the sample reaches about `n = 172` does the p-value dip to `.05`, and by `n = 300` it reaches `p = .009`. Nothing about the underlying relationship changed; only the sample size did.

<figure>
  <img src="/images/p-value-vs-sample-size-same-effect.webp" alt="Line chart showing the p-value for a fixed correlation of 0.15 falling as sample size grows, crossing 0.05 at about 172 participants" width="1600" height="1000" loading="lazy" />
  <figcaption>The effect never changes; only the sample size does.</figcaption>
</figure>

To judge practical importance, inspect an **effect size** using your discipline's context alongside rough benchmarks such as Cohen's (1988) guidelines (`r`: `.10` small, `.30` medium, `.50` large; Cohen's `d`: `.20` small, `.50` medium, `.80` large).

## What "not significant" means: absence of evidence is not evidence of absence

One of the biggest traps in Chapter 4 is writing "there was no difference between groups" whenever `p > .05`.

Look at two non-significant results in our practice survey (`n = 150`):
- **Gender and satisfaction (Welch's t-test):** Women averaged `3.03` (`SD = 0.73`) and men averaged `2.92` (`SD = 0.88`), giving `t(140.04) = 0.81, p = .42`, `d = 0.13`, and a **95% confidence interval for the mean difference of `[−0.15, 0.37]`**.
- **Age and satisfaction (Pearson correlation):** `r(148) = −.06, p = .43`, with a **95% confidence interval of `[−0.22, 0.10]`**.

Neither result is statistically significant, yet neither proves the true difference or correlation is literally zero. Instead, the confidence interval shows a range of plausible values compatible with the data—including small positive or negative effects up to `0.37` scale points or `r = −.22`. The honest statement is that the data did not provide sufficient evidence to rule out zero difference.

## Report effect sizes and confidence intervals alongside p-values

A **95% confidence interval (CI)** gives readers far more information than a standalone p-value. Under repeated sampling from the same model, 95% of intervals built this way would contain the true parameter; for a single study, it displays the **plausible range of values** compatible with your data and assumptions.

<figure>
  <img src="/images/effect-size-confidence-interval-plot.webp" alt="Interval plot of three correlations with satisfaction: service quality 0.61, wait time −0.46 and age −0.06, whose interval crosses zero" width="1600" height="1000" loading="lazy" />
  <figcaption>Estimates with intervals tell readers far more than "significant" or "not significant".</figcaption>
</figure>

Compare the three intervals in the chart above:
- **Service quality and satisfaction:** `r = .61`, 95% CI `[.50, .70]`, `p < .001`. Even at the lower bound (`.50`), the positive association is substantial.
- **Wait time and satisfaction:** `r = −.46`, 95% CI `[−.57, −.32]`, `p < .001` (though because wait time is skewed, Spearman's `ρ = −.39` is the safer summary—see [Pearson vs Spearman correlation](https://ceewriting.com/blog/pearson-vs-spearman-correlation)).
- **Age and satisfaction:** `r = −.06`, 95% CI `[−.22, .10]`, `p = .43`. The interval crosses zero (`0`), matching the non-significant two-sided p-value.

## How to interpret p-values, effect sizes and CIs in Python (Google Colab)

Upload `ceewriting_customer_survey.csv` to Google Colab following our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python), then run each short block below.

### Step 1: Load the data

```python
import pandas as pd

# Load the practice survey dataset
df = pd.read_csv("ceewriting_customer_survey.csv")
print(f"Rows: {len(df)}, Columns: {df.shape[1]}")
```

Output:

```text
Rows: 150, Columns: 23
```

**What this tells you:** We have 150 independent survey responses ready for analysis.

### Step 2: Check how sample size changes p for a fixed effect

```python
import numpy as np
from scipy import stats

# Fixed small correlation (r = 0.15) across four sample sizes
r = 0.15
for n in [30, 100, 172, 300]:
    t = r * np.sqrt((n - 2) / (1 - r**2))
    print(n, round(2 * stats.t.sf(t, n - 2), 3))
```

Output:

```text
30 0.429
100 0.136
172 0.05
300 0.009
```

**What this tells you:** Calculated directly from the *t*-distribution in <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> (not survey data), an identical `r = 0.15` goes from `p = .429` (`n = 30`) to `p = .009` (`n = 300`). That is why p-value size alone cannot tell you how strong an effect is.

### Step 3: Run tests and extract p-values with 95% confidence intervals

```python
# Correlate three survey predictors with satisfaction, including 95% CIs
for col in ["service_quality", "wait_time_min", "age"]:
    res = stats.pearsonr(df[col], df["satisfaction"])
    ci = res.confidence_interval(0.95)
    print(f"{col}: r = {res.statistic:.2f}, 95% CI [{ci.low:.2f}, {ci.high:.2f}], p = {res.pvalue:.3e}")

# Compare gender satisfaction using Welch's t-test
fem = df.loc[df["gender"] == "Female", "satisfaction"]
male = df.loc[df["gender"] == "Male", "satisfaction"]
t_g = stats.ttest_ind(fem, male, equal_var=False)
ci_g = t_g.confidence_interval(0.95)
print(f"Gender Welch t({t_g.df:.2f}) = {t_g.statistic:.2f}, p = {t_g.pvalue:.2f}, 95% CI [{ci_g.low:.2f}, {ci_g.high:.2f}]")
```

Output:

```text
service_quality: r = 0.61, 95% CI [0.50, 0.70], p = 1.236e-16
wait_time_min: r = -0.46, 95% CI [-0.57, -0.32], p = 4.329e-09
age: r = -0.06, 95% CI [-0.22, 0.10], p = 4.321e-01
Gender Welch t(140.04) = 0.81, p = 0.42, 95% CI [-0.15, 0.37]
```

**What this tells you:** Every test returns both a p-value and a 95% CI. Where the CI stays clear of zero (`service_quality` and `wait_time_min`), `p < .001`; where the CI spans zero (`age` and `gender`), `p > .05`.

### Step 4: Calculate effect sizes (`r²` and Cohen's *d*)

```python
# Variance shared (r^2) for correlations and Cohen's d for gender difference
for col in ["service_quality", "wait_time_min", "age"]:
    res = stats.pearsonr(df[col], df["satisfaction"])
    print(f"{col}: r = {res.statistic:.2f}, r^2 = {res.statistic**2:.3f}")

sp_g = np.sqrt(((len(fem) - 1) * fem.var() + (len(male) - 1) * male.var()) / (len(fem) + len(male) - 2))
print(f"Gender Cohen d = {(fem.mean() - male.mean()) / sp_g:.2f}")
```

Output:

```text
service_quality: r = 0.61, r^2 = 0.372
wait_time_min: r = -0.46, r^2 = 0.208
age: r = -0.06, r^2 = 0.004
Gender Cohen d = 0.13
```

**What this tells you:** Service quality accounts for about 37% of the variance in satisfaction (`r² = .372`), wait time accounts for about 21% (`r² = .208`), age shares under 1% (`r² = .004`), and the gender gap is small (`d = 0.13`).

## How to read p-values and confidence intervals in SPSS

SPSS labels p-values **`Sig.`** or **`Sig. (2-tailed)`** rather than `p`, and displays `.000` when a p-value is smaller than `.0005` (exact wording varies slightly between SPSS versions):

- **Correlations (**Analyze > Correlate > Bivariate**):** Look at the **Correlations** table, row `Sig. (2-tailed)`. Never write `p = .000` in your thesis if SPSS prints `.000`; report `p < .001`.
- **Independent t-test (**Analyze > Compare Means > Independent-Samples T Test**):** In the **Independent Samples Test** table, read the **Equal variances not assumed** row (Welch's test), check `Sig. (2-tailed)`, and read the **95% Confidence Interval of the Difference** columns (`Lower` and `Upper`).
- **Chi-square (**Analyze > Descriptive Statistics > Crosstabs**):** Look at `Asymptotic Significance (2-sided)` in the **Chi-Square Tests** table (or `Exact Sig.` for Fisher's exact test).
- **Regression (**Analyze > Regression > Linear**):** Read `Sig.` in the **ANOVA** table for the overall model and `Sig.` plus `95.0% Confidence Interval for B` in the **Coefficients** table.

To check how each SPSS procedure runs step by step, see our guides on [independent samples t-tests](https://ceewriting.com/blog/independent-samples-t-test-welch), [chi-square tests](https://ceewriting.com/blog/chi-square-test-of-independence), and [linear regression](https://ceewriting.com/blog/linear-regression-for-beginners).

## Multiple testing and p-hacking

If you run 20 separate tests where no true effect exists at `α = .05`, you expect about one false positive (`20 × 0.05 = 1`) purely by luck. Testing dozens of questionnaire pairs in a giant correlation matrix and reporting only the ones with `p < .05`—often called **p-hacking** or selective reporting—makes those p-values misleading.

To avoid inflating false positives:
1. Pre-specify your primary hypotheses in Chapter 3 before inspecting the data.
2. Report every planned test, including non-significant ones.
3. When conducting many exploratory comparisons simultaneously, apply a multiple-testing adjustment such as a **Bonferroni** or **Holm** correction (or clearly label exploratory checks as tentative).

## How to report p-values in APA 7 style

In APA 7 style, follow four formatting conventions:
- Report exact p-values to two or three decimal places (`p = .042`, `p = .24`, `p = .42`).
- Use `p < .001` when a value is smaller than `.001`; never write `p = .000`.
- Omit the leading zero before the decimal point because a p-value cannot exceed 1 (`p = .42`, not `p = 0.42`).
- Italicise *p* and always pair it with the test statistic, degrees of freedom, effect size and confidence interval.

**Template sentence:**
> A `[test name]` showed `[a statistically significant / no statistically significant]` `[relationship / difference / association]` between `[Variable A]` and `[Variable B]`, `[test statistic(df) = ..., p = ..., effect size = ..., 95% CI [..., ...]]`.

**Filled-in examples from our survey dataset:**
- *Significant result:* "Service quality was positively correlated with customer satisfaction, *r*(148) = .61, 95% CI [.50, .70], *p* < .001."
- *Non-significant result:* "There was no statistically significant difference in satisfaction between female (*M* = 3.03, *SD* = 0.73) and male (*M* = 2.92, *SD* = 0.88) respondents, Welch's *t*(140.04) = 0.81, *p* = .42, *d* = 0.13, 95% CI [−0.15, 0.37]."

> **From our consulting desk:** Many postgraduate students contact us worried that a non-significant result (such as p = .24 or p = .42) means their entire dissertation has "failed". In reality, an honest non-significant finding paired with an effect size and confidence interval is often one of the strongest parts of Chapter 4—provided you explain what the interval rules out rather than claiming zero difference.

## Common misinterpretations of p-values (and how to fix them)

The comparisons below paraphrase classic misinterpretations documented by <a href="https://doi.org/10.1007/s10654-016-0149-3" target="_blank" rel="noopener">Greenland et al. (2016)</a> (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/" target="_blank" rel="noopener">open-access version on PMC</a>):

| Common misinterpretation | Why it is wrong | Accurate statement |
|---|---|---|
| "`p = .03` means there is a 3% chance the null hypothesis is true." | A p-value assumes the null model is true; it is not the probability of the hypothesis. | "If the null model and all assumptions held, data this extreme would occur about 3% of the time." |
| "`p = .03` means a 97% chance my theory is right." | `1 − p` does not give the probability that the alternative hypothesis is true. | "The data show moderate incompatibility with the null model under our model assumptions." |
| "`p < .001` proves a huge, important effect." | Large samples make tiny effects yield very small p-values. | "The data are incompatible with zero effect, and the effect size (*r* = .61) shows its magnitude." |
| "`p = .42` proves there is zero difference between men and women." | Failing to reject the null can reflect limited precision rather than zero true difference. | "We found no statistically significant difference (*p* = .42; 95% CI [−0.15, 0.37])." |
| "`p < .05` proves X causes Y." | Statistical significance says nothing about confounding or study design. | "In this cross-sectional survey, X is associated with Y; causal inference requires stronger design assumptions." |
| "SPSS printed `.000`, so `p = 0`." | SPSS rounds values under `.0005` to `.000`; p-values are never literally zero. | "Report `p < .001` whenever software prints `.000` or scientific notation below `.001`." |

## Frequently asked questions

### What does p < 0.05 mean in simple terms?
It means that if the null hypothesis and all model assumptions were true, data at least as extreme as yours would occur less than 5% of the time. Under a pre-specified `α = .05` threshold, researchers treat this as statistically significant evidence against the null model, though it never proves your alternative hypothesis.

### Is a smaller p-value a stronger effect?
Not necessarily. A p-value depends on both the size of the effect and the sample size. A tiny correlation such as `r = 0.15` can produce `p = .429` with 30 participants and `p = .009` with 300 participants. Always check effect sizes like *r*, Cohen's *d*, or regression slopes to judge practical strength.

### What should I write if my result is not significant?
State that there was no statistically significant evidence of an effect or difference, then report the exact p-value, effect size and 95% confidence interval. Never write that your data proved "no difference" or "no relationship", because a wide interval like `[−0.15, 0.37]` can still include modest real-world effects.

### Should I report exact p-values or just p < .05?
Report exact p-values to two or three decimal places (such as `p = .042` or `p = .24`), and write `p < .001` only when the value is smaller than `.001`. Exact p-values let readers and future meta-analysts see how strong the incompatibility with the null model really is rather than losing precision behind a cutoff.

### What is the difference between a p-value and a confidence interval?
A p-value measures how compatible your data are with one specific null value, usually zero, without telling you how large the effect might be. A 95% confidence interval gives a plausible range of effect sizes compatible with your data and shows both the direction and precision of your estimate.

## Key takeaways

- A p-value gauges how compatible your data are with a null model—never the probability that your hypothesis is true or false.
- Because sample size shrinks p-values without changing the effect itself, never equate `p < .001` with a large or important finding.
- A non-significant p-value (`p > .05`) does not prove "no effect"; report the confidence interval so readers see the plausible range.
- Always pair exact p-values (or `p < .001` when SPSS prints `.000`) with an effect size, degrees of freedom and a 95% CI.
- Pre-specify tests before running analyses and report every hypothesis honestly to avoid p-hacking.

## Related guides

- Pillar guide: [Data Analysis Hub: Python, SPSS and R Tutorials](https://ceewriting.com/research/data-analysis?software=python)
- Decision guide: [How to Choose the Right Statistical Test for Your Research Data](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test)
- Correlation: [Pearson vs Spearman Correlation: Which Should You Use?](https://ceewriting.com/blog/pearson-vs-spearman-correlation)
- Group comparisons: [Independent Samples T-Test Explained: Welch vs Student's T-Test](https://ceewriting.com/blog/independent-samples-t-test-welch)
- Categorical data: [Chi-Square Test of Independence: A Step-by-Step Guide](https://ceewriting.com/blog/chi-square-test-of-independence)
- Prediction: [Linear Regression for Beginners: Simple and Multiple Regression Explained](https://ceewriting.com/blog/linear-regression-for-beginners)

Not sure how to interpret or word your results? We can review your Chapter 4 and make sure your findings are reported accurately, with effect sizes and confidence intervals — visit [our data analysis service page](https://ceewriting.com/services/data-analysis) to speak with our team.

*Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.*
