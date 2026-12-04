---
title: "Linear Regression for Beginners: Simple and Multiple Regression Explained"
seo_title: "Linear Regression for Beginners: Simple and Multiple"
meta_description: A beginner's guide to simple and multiple linear regression: run it in Python or SPSS, check assumptions, read the output and report results in APA style.
slug: linear-regression-for-beginners
primary_keyword: linear regression for beginners
secondary_keywords:
  - simple linear regression
  - multiple linear regression
  - regression analysis in SPSS
  - regression assumptions
  - how to interpret regression coefficients
  - how to report regression APA
  - R squared meaning
category: Data Analysis
tags:
  - Regression
  - Multiple Regression
  - SPSS
  - Python
  - Statsmodels
author: "Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator"
reviewer: "Ogunwale Mercy"
date: "2026-12-05"
featured_image: /images/linear-regression-for-beginners-featured.webp
featured_image_alt: Editorial illustration introducing linear regression for beginners, showing a straight line drawn through a cloud of dots
---

# Linear Regression for Beginners: Simple and Multiple Regression Explained

Once you know two variables move together, the next question for Chapter 4 is prediction. *How much does customer satisfaction shift for each one-point rise in service quality, and what happens when price fairness and wait time join the model?*

Learning **linear regression for beginners** is much easier when you trace one real survey from one predictor to three. By the end of this guide, you will run simple and multiple regression in Python (Google Colab) and SPSS, check all key assumptions, see why one predictor loses significance when others are held constant, and report the coefficients table in APA style.

> **Quick answer:** Linear regression estimates how much an average numeric outcome changes when a predictor increases by one unit—while holding the other predictors constant in multiple regression. It shows statistical association and prediction, not proof of causation, unless your study uses an experimental or causal design.

**What you will learn:**
- How linear regression differs from correlation and when to move from one predictor to several.
- How to read unstandardised `b`, standardised `β`, `R²`, `F`, and 95% confidence intervals.
- How to check linearity, independence, homoscedasticity, normality of residuals, VIF and Cook's distance in Python and SPSS.
- How to write an APA-style regression summary and table for your thesis.

*Practice along: every example uses our free, simulated customer-satisfaction dataset (`n = 150`) created for teaching purposes. [Download the CSV](https://ceewriting.com/downloads/ceewriting_customer_survey.csv) and read our guide to [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python).*

<img src="/images/linear-regression-for-beginners-featured.webp" alt="Editorial illustration introducing linear regression for beginners, showing a straight line drawn through a cloud of dots" width="1200" height="675" />

## Correlation vs regression: what is the difference?

Correlation gives a single number between `−1` and `+1` showing how tightly two variables move together ([Pearson vs Spearman correlation](https://ceewriting.com/blog/pearson-vs-spearman-correlation)). It treats X and Y symmetrically and gives no equation for making predictions.

**Linear regression** treats one variable as the **outcome (dependent variable)** and one or more others as **predictors (independent variables)**. It fits a straight line (or flat plane in multiple regression) that predicts the outcome in its original units—for instance, satisfaction points on a `1–5` scale. If you are still mapping out which statistical family fits your study objectives, check [how to choose the right statistical test](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test).

## Simple linear regression: one predictor

In **simple linear regression**, we predict `satisfaction` from `service_quality` alone (`n = 150`):

`Predicted satisfaction = 0.92 + 0.61 × service_quality`

- **Intercept (`0.92`):** The predicted satisfaction when `service_quality = 0` (here mostly a mathematical anchor, since our scale starts at `1`).
- **Slope (`b = 0.61`, `SE = 0.065`, `t(148) = 9.36`, `p < .001`, 95% CI `[0.48, 0.74]`):** Each `1`-point increase in service quality goes with a `0.61`-point increase in predicted satisfaction on average.
- **`R² = .37` (adjusted `R² = .37`, `F(1, 148) = 87.55`, `p < .001`):** Service quality alone explains `37%` of the variance in satisfaction scores. Notice that for a single predictor, `R² = .37` equals `r² = .61²` from Pearson correlation.

<figure>
  <img src="/images/simple-linear-regression-service-quality-satisfaction.webp" alt="Scatter plot with a regression line: satisfaction = 0.92 + 0.61 × service quality, R squared = 0.37, n = 150" width="1600" height="1000" loading="lazy" />
  <figcaption>Each 1-point rise in service quality goes with a 0.61-point rise in predicted satisfaction.</figcaption>
</figure>

## Multiple linear regression: three predictors together

<figure>
  <img src="/images/multiple-regression-streams.webp" alt="Minimal illustration of three coloured streams flowing into one river, representing multiple predictors explaining one outcome" width="1200" height="900" loading="lazy" />
  <figcaption>Multiple regression estimates how each predictor contributes to one outcome while holding the others constant.</figcaption>
</figure>

Real life rarely depends on one factor alone. When we add `price_fairness` and `wait_time_min` alongside `service_quality`, the overall model improves to **`R² = .45`** (adjusted `R² = .44`, `F(3, 146) = 40.01`, `p < .001`).

| Predictor | *b* (unstandardised) | *SE* | *t* | *p* | 95% CI | *β* (standardised) | VIF |
|---|---|---|---|---|---|---|---|
| Constant | 1.32 | 0.31 | 4.28 | < .001 | [0.71, 1.92] | — | — |
| Service quality | 0.49 | 0.067 | 7.28 | < .001 | [0.35, 0.62] | .49 | 1.20 |
| Price fairness | 0.10 | 0.065 | 1.53 | .13 | [−0.03, 0.23] | .10 | 1.14 |
| Wait time (min) | −0.017 | 0.004 | −4.02 | < .001 | [−0.025, −0.009] | −.27 | 1.16 |

Look closely at two instructive shifts when all three predictors sit in the same model:
1. **Service quality shrinks from `0.61` to `0.49`:** Why? Because service quality and wait time/price fairness overlap somewhat (`VIF = 1.20`). Holding waiting time and price fairness constant isolates the unique association of service quality (`b = 0.49`).
2. **Price fairness is not statistically significant (`b = 0.10, p = .13`):** On its own, price fairness had a modest positive correlation (`ρ = .30`), yet once service quality and waiting time are accounted for, its 95% CI `[−0.03, 0.23]` crosses zero. That does not mean price never matters—only that this model lacks strong evidence of an additional linear link here (see [how to interpret p-values](https://ceewriting.com/blog/how-to-interpret-p-values)).
3. **Unstandardised *b* vs standardised *β*:** You cannot compare `b = 0.49` (a 1–5 scale) directly against `b = −0.017` (minutes). Standardised `β` puts predictors in standard-deviation units: service quality (`β = .49`) has the largest relative association, followed by wait time (`β = −.27`).

## Linear regression for beginners: checking the key assumptions

Regression assumptions apply mostly to the **residuals** (prediction errors: actual minus predicted), not just the raw variables. Check these seven points:

1. **Linearity:** Predictors and outcome should follow a straight-line trend. Plot residuals against fitted values and look for even scatter around zero with no U-shape curve.
2. **Independence of errors:** Rows must be independent, with no repeat measures on the same person. Check study design and the Durbin–Watson statistic (values near `2` show little autocorrelation; ours is `2.23`).
3. **Homoscedasticity (even spread):** Residuals should keep roughly equal spread from left to right. Check the residuals-vs-fitted plot below—there is no widening funnel.
4. **Approximate normality of residuals:** This matters most in small samples for accurate confidence intervals and p-values. Check a Q–Q plot and Shapiro–Wilk on residuals (`W = 0.990, p = .34`). As <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed, validated multi-item Likert scales (`Cronbach's alpha` `.78`–`.88` here) work well in linear models when residual checks look clean.
5. **No severe multicollinearity:** Predictors should not duplicate each other. Check the Variance Inflation Factor (`VIF`). Our VIF scores (`1.14` to `1.20`) sit far below common cut-offs of `5` or `10`.
6. **No extreme influential cases:** One outlier should not control the line. Check Cook's distance (our maximum is `0.04`, well below `1.0`).
7. **Enough respondents:** <a href="https://doi.org/10.1207/s15327906mbr2603_7" target="_blank" rel="noopener">Green (1991)</a> suggests `N ≥ 50 + 8m` (`74` for `m = 3` predictors) for overall fit and `N ≥ 104 + m` (`107`) for single slopes, though power analysis is better ([sample size guide](https://ceewriting.com/blog/cochran-sample-size-formula)). Our `n = 150` clears both.

<figure>
  <img src="/images/regression-residuals-vs-fitted-plot.webp" alt="Residuals versus fitted values plot for the multiple regression, showing points scattered evenly around zero with no funnel shape" width="1600" height="1000" loading="lazy" />
  <figcaption>A healthy residual plot: no curve and no funnel.</figcaption>
</figure>

## How to run linear regression in Python (Google Colab)

Upload `ceewriting_customer_survey.csv` to Google Colab (see [running Python data analysis](https://ceewriting.com/research/data-analysis?software=python)) and run each block using <a href="https://www.statsmodels.org/stable/" target="_blank" rel="noopener">statsmodels</a>.

### Step 1: Load the data and fit the simple regression

```python
import pandas as pd
import statsmodels.formula.api as smf

# Load the practice survey dataset and run simple regression
df = pd.read_csv("ceewriting_customer_survey.csv")
m1 = smf.ols("satisfaction ~ service_quality", data=df).fit()
print(f"Simple: b0={m1.params['Intercept']:.2f}, b1={m1.params['service_quality']:.2f}, R2={m1.rsquared:.2f}, F({int(m1.df_model)},{int(m1.df_resid)})={m1.fvalue:.2f}, p={m1.f_pvalue:.3e}")
```

Output:

```text
Simple: b0=0.92, b1=0.61, R2=0.37, F(1,148)=87.55, p=1.236e-16
```

**What this tells you:** Service quality alone explains `37%` of satisfaction variance (`F(1, 148) = 87.55, p < .001`) with slope `0.61`.

### Step 2: Fit the multiple regression model

```python
# Fit multiple regression with three predictors
m2 = smf.ols("satisfaction ~ service_quality + price_fairness + wait_time_min", data=df).fit()
print(f"Multiple: R2={m2.rsquared:.3f}, adj_R2={m2.rsquared_adj:.3f}, F({int(m2.df_model)},{int(m2.df_resid)})={m2.fvalue:.2f}, p={m2.f_pvalue:.3e}")
print(m2.summary().tables[1])
```

Output:

```text
Multiple: R2=0.451, adj_R2=0.440, F(3,146)=40.01, p=6.228e-19
===================================================================================
                      coef    std err          t      P>|t|      [0.025      0.975]
-----------------------------------------------------------------------------------
Intercept           1.3153      0.307      4.280      0.000       0.708       1.923
service_quality     0.4870      0.067      7.281      0.000       0.355       0.619
price_fairness      0.0996      0.065      1.526      0.129      -0.029       0.229
wait_time_min      -0.0169      0.004     -4.022      0.000      -0.025      -0.009
===================================================================================
```

**What this tells you:** Adding waiting time and price fairness raises `R²` from `.372` to `.451` (`adjusted R² = .440`). Service quality (`p < .001`) and waiting time (`p < .001`) remain significant predictors, while price fairness (`p = .129`) does not.

### Step 3: Check assumptions (VIF, Durbin–Watson, residual normality, Cook's distance)

```python
from scipy import stats
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.stats.stattools import durbin_watson

# Multicollinearity (VIF), autocorrelation (DW), normality and influence
X = m2.model.exog
print("VIF:", [round(float(variance_inflation_factor(X, i)), 2) for i in range(1, X.shape[1])])
print("Durbin-Watson:", round(float(durbin_watson(m2.resid)), 2))
w_res, p_res = stats.shapiro(m2.resid)
print(f"Residuals Shapiro: W = {w_res:.3f}, p = {p_res:.2f}")
print("Max Cook's D:", round(float(m2.get_influence().cooks_distance[0].max()), 3))
```

Output:

```text
VIF: [1.2, 1.14, 1.16]
Durbin-Watson: 2.23
Residuals Shapiro: W = 0.990, p = 0.34
Max Cook's D: 0.04
```

**What this tells you:** All VIF values are close to `1` (no multicollinearity concern), Durbin–Watson is `2.23`, residuals pass Shapiro–Wilk (`p = .34`), and maximum Cook's distance is tiny (`0.04`).

### Step 4: Plot residuals vs fitted values and compute standardised `β`

```python
import matplotlib.pyplot as plt

# Standardised beta = b * (SD_x / SD_y)
sdy = df["satisfaction"].std()
for col in ["service_quality", "price_fairness", "wait_time_min"]:
    beta_std = m2.params[col] * df[col].std() / sdy
    print(f"{col} beta_std: {beta_std:.2f}")

# Quick residuals-vs-fitted diagnostic plot
plt.scatter(m2.fittedvalues, m2.resid)
plt.axhline(0, linestyle="--")
plt.xlabel("Fitted values")
plt.ylabel("Residuals")
plt.show()
```

Output:

```text
service_quality beta_std: 0.49
price_fairness beta_std: 0.10
wait_time_min beta_std: -0.27
```

**What this tells you:** Standardised `β` confirms that service quality (`0.49`) carries the largest weight in standard-deviation units, followed by waiting time (`−0.27`), while `plt.show()` displays the residuals-vs-fitted scatter plot matching Chart 2 above.

## How to run linear regression in SPSS

In IBM SPSS Statistics (menu labels can vary slightly across versions):

1. Click **Analyze > Regression > Linear**.
2. Move `satisfaction` into **Dependent** and `service_quality`, `price_fairness`, and `wait_time_min` into **Independent(s)**.
3. Click **Statistics**, tick **Estimates**, **Confidence intervals**, **Model fit**, **Collinearity diagnostics**, and **Durbin-Watson**, then click **Continue**.
4. Click **Plots**, move `*ZRESID` into **Y** and `*ZPRED` into **X**, tick **Normal probability plot**, then click **Continue** and **OK**.
5. **Which tables to read:**
   - **Model Summary:** Read `R Square` (`.451`), `Adjusted R Square` (`.440`), and `Durbin-Watson` (`2.225`).
   - **ANOVA:** Read `F` (`40.011`), `df` (`3, 146`), and `Sig.` (`< .001`) to verify whether the predictors jointly explain significant variance.
   - **Coefficients:** Read `Unstandardized B`, `Std. Error`, `Standardized Coefficients Beta`, `t`, `Sig.`, `95.0% Confidence Interval for B`, and `VIF`.

## How to interpret regression coefficients in plain words

Translate every slope into everyday units for your Chapter 4 narrative:
- **Service quality (`b = 0.49, p < .001`):** Holding price fairness and waiting time constant, each `1`-point increase in service quality is associated with an average `0.49`-point higher satisfaction score.
- **Wait time (`b = −0.017, p < .001`):** Holding service quality and price fairness constant, each extra `10` minutes of waiting is associated with about `0.17` points lower satisfaction (`10 × −0.017`).
- **Price fairness (`b = 0.10, p = .13`):** Holding the other two variables constant, each `1`-point difference in price fairness corresponds to `0.10` points, with a 95% CI from `−0.03` to `0.23`, so we do not have statistically significant evidence of a unique linear association here.

## How to report linear regression in APA style

Report overall model fit (`R²`, adjusted `R²`, `F(df₁, df₂)`, `p`) alongside each predictor's `b`, 95% CI, `t`, `p`, and `β` in a table.

**Template sentence:**
> A multiple linear regression was conducted to predict `[Outcome]` from `[Predictors]`. The overall model was `[statistically significant / not significant]`, `R² = ..., adjusted R² = ..., F(df₁, df₂) = ..., p = ...`. `[Predictor 1]` (`b = ..., 95% CI [..., ...], p = ...`) was a significant predictor, whereas `[Predictor 2]` (`b = ..., 95% CI [..., ...], p = ...`) was not.

**Filled-in example from our survey:**
> A multiple linear regression showed that the model explained 45% of the variance in satisfaction, *R²* = .45, adjusted *R²* = .44, *F*(3, 146) = 40.01, *p* < .001. Service quality (*b* = 0.49, 95% CI [0.35, 0.62], *p* < .001) and wait time (*b* = −0.017, 95% CI [−0.025, −0.009], *p* < .001) were significant predictors; price fairness was not (*b* = 0.10, 95% CI [−0.03, 0.23], *p* = .13).

| Predictor | *b* | *SE* | *β* | *t* | *p* | 95% CI |
|---|---|---|---|---|---|---|
| Constant | 1.32 | 0.31 | — | 4.28 | < .001 | [0.71, 1.92] |
| Service quality | 0.49 | 0.07 | .49 | 7.28 | < .001 | [0.35, 0.62] |
| Price fairness | 0.10 | 0.07 | .10 | 1.53 | .13 | [−0.03, 0.23] |
| Wait time (min) | −0.017 | 0.004 | −.27 | −4.02 | < .001 | [−0.025, −0.009] |

> **From our consulting desk:** A common mistake in regression drafts is putting three linked predictors into SPSS and calling one "useless" when it worked well on its own. Checking VIF alongside simple and multiple slopes shows why shared variance shifts slopes once other predictors are held fixed.

## Common mistakes students make with linear regression

1. **Calling regression slopes "causal effects" or "impacts" in a cross-sectional survey.** *The fix:* Write "was associated with" or "predicted", not "caused", unless you used an experimental or longitudinal causal design.
2. **Skipping residual diagnostics and VIF checks.** *The fix:* Always inspect the residuals-vs-fitted plot, residual normality, Durbin–Watson and VIF before accepting p-values.
3. **Comparing raw `b` slopes across variables on different scales.** *The fix:* Use standardised `β` to compare relative strength across predictors measured in different units (such as 1–5 scales vs minutes).
4. **Stuffing too many predictors into a small sample.** *The fix:* Check Green's (1991) `N ≥ 50 + 8m` / `104 + m` rule or run a power analysis before adding a dozen demographic controls.
5. **Using automated stepwise selection blindly.** *The fix:* Choose predictors based on theory and your conceptual framework rather than letting software fish for `p < .05`.
6. **Reporting `R²` alone without predictor coefficients and intervals.** *The fix:* Readers need the slope, standard error, 95% CI, and exact `p` for every predictor in the model.

## What next? Logistic regression, moderation and SEM

Linear regression is built for continuous numeric outcomes like `satisfaction`. When your outcome is binary (`would_recommend`: Yes/No), switch to **logistic regression**. When your research model tests indirect mediation pathways or latent survey constructs simultaneously, step up to **structural equation modelling (SEM)** in AMOS or SmartPLS—compare tools in [SPSS vs. R vs. Python for PhD Research](https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research) or reach out to [our data analysis team](https://ceewriting.com/services/data-analysis).

## Frequently asked questions

### What is a good R-squared value?
There is no universal cutoff for *R²*. In physics or lab measurements, *R²* above `.90` is common, whereas in human behaviour and survey research, values between `.20` and `.50`—like our `.45`—are often very meaningful. Always evaluate adjusted *R²*, residual diagnostics, and whether individual slopes matter practically.

### What is the difference between simple and multiple regression?
Simple linear regression uses one predictor to explain an outcome (service quality alone gives `b = 0.61, R² = .37`). Multiple linear regression includes two or more predictors together so each slope shows the expected change in the outcome when one predictor rises by one unit while holding the others constant.

### How many respondents do I need for multiple regression?
<a href="https://doi.org/10.1207/s15327906mbr2603_7" target="_blank" rel="noopener">Green's (1991)</a> popular rule of thumb recommends `N ≥ 50 + 8m` for testing the overall model and `N ≥ 104 + m` for individual predictors (where `m` is the number of predictors). For three predictors that means `74` to `107` respondents, which our `n = 150` clears, though a formal power analysis is better.

### What does a non-significant predictor mean?
A non-significant predictor—like price fairness in our multiple regression (`b = 0.10, p = .13`)—means that once the other variables in the model are held constant, there is insufficient evidence that this predictor adds linear explanatory power. It does not prove the variable is unimportant on its own or in other designs.

### Can I use Likert scale data in regression?
Yes, when your outcome and Likert predictors are validated multi-item composite averages rather than single ordinal items, and when residual diagnostics look clean (<a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman, 2010</a>). In our dataset, composite scales have strong Cronbach's alpha (`.78` to `.88`) and normally distributed residuals (Shapiro–Wilk `p = .34`). For binary Yes/No outcomes, use logistic regression.

## Key takeaways

- Linear regression predicts an outcome in real units (`satisfaction = 0.92 + 0.61 × service_quality` in simple regression).
- Multiple regression (`R² = .45`) isolates each slope while holding other inputs fixed. That is why service quality drops from `0.61` to `0.49` and price fairness turns non-significant (`p = .13`).
- Always check residual plots, Durbin–Watson (`2.23`), residual normality (`p = .34`), VIF (`1.14–1.20`), Cook's distance (`0.04`), and sample size (`n = 150`).
- Use standardised `β` to compare inputs on different scales, and report `b`, 95% CIs, `t` and `p` in an APA table.

## Related guides

- Pillar guide: [Data Analysis Hub: Python, SPSS and R Tutorials](https://ceewriting.com/research/data-analysis?software=python)
- Decision guide: [How to Choose the Right Statistical Test for Your Research Data](https://ceewriting.com/blog/how-to-choose-the-right-statistical-test)
- Correlation first: [Pearson vs Spearman Correlation: Which Should You Use?](https://ceewriting.com/blog/pearson-vs-spearman-correlation)
- Interpreting results: [How to Interpret P-Values Correctly (and What They Don't Tell You)](https://ceewriting.com/blog/how-to-interpret-p-values)
- Coming soon: [How to Write and Defend a Master's Thesis: From Results to Discussion](https://ceewriting.com/blog/write-defend-masters-thesis) · [SPSS vs. R vs. Python for PhD Research](https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research)

Building a regression model for your thesis? We can test assumptions, run simple, multiple or logistic regression and help you interpret and report every coefficient — visit [our data analysis service page](https://ceewriting.com/services/data-analysis) to get started.

*Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.*
