-- Seed Cluster 2: Statistical Tests Explained (6 Articles)
-- Author: Elijah Adeyeye Adegboyega (25b1768e-eae0-451c-aa76-b62f0dedb70a)
-- Reviewed by: Ogunwale Mercy | Date: 2026-12-05
BEGIN;
INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'How to Choose the Right Statistical Test for Your Research Data',
  'how-to-choose-the-right-statistical-test',
  '<p>You have 150 completed surveys in Excel, a Chapter 4 deadline coming up, and a supervisor asking why you chose a test. Guessing a menu item in SPSS is risky because the wrong test can skew your p-values.</p>
<p>Knowing <strong>how to choose the right statistical test</strong> comes down to four simple checks, not memorising formulas. By the end of this guide, you will match your question, variable types, group setup and data spread to the right test, run checks in Python or SPSS, and justify your choice clearly.</p>
<blockquote>
<p><strong>Quick answer:</strong> To choose the right statistical test, match four things in order: (1) your research question (relationship, group difference, categorical association or prediction), (2) the measurement level of your outcome and predictor variables, (3) whether observations are independent or paired, and (4) whether parametric assumptions such as approximate normality hold.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- How to translate a research question or hypothesis into one of four statistical test families.
- How nominal, ordinal, interval and ratio variables determine which test fits questionnaire data.
- When to choose parametric tests over rank-based non-parametric alternatives.
- How one shared survey dataset answers five different research questions in Python and SPSS.</p>
<p><em>Practice along: every example in this series uses our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> (or view the <a href="https://ceewriting.com/resources/statistical-tests-practice-dataset">practice dataset codebook</a>) and follow our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>What does "how to choose the right statistical test" actually mean?</h2>
<p>Choosing a statistical test is not about picking the hardest menu item in your software. It simply matches your research question to a mathematical summary built for your data.</p>
<p>Every common thesis hypothesis falls into one of three main question families, plus a fourth when both variables are categories:</p>
<ol>
<li><strong>Relationship questions:</strong> Do two numeric or ranked variables move together? For example, <em>is service quality linked to customer satisfaction?</em></li>
<li><strong>Group-difference questions:</strong> Does an average or typical score differ between two or more groups? For example, <em>do repeat customers report higher satisfaction than first-time buyers?</em></li>
<li><strong>Categorical-association questions:</strong> Does membership in one category link to another category? For example, <em>is branch location linked to satisfaction level (Low, Moderate, High)?</em></li>
<li><strong>Prediction questions:</strong> How much does an outcome shift when predictors change? For example, <em>do service quality, price fairness and waiting time predict customer satisfaction?</em></li>
</ol>
<p>Notice that none of these questions starts with "Should I click Pearson or Chi-square?" Start with your hypothesis. Identify each variable''s data type, then select the matching test using the same logic as the <a href="https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/" target="_blank" rel="noopener">UCLA OARC test-selection guide</a> and the <a href="https://www.icpsr.umich.edu/sites/icpsr/teaching-learning/build-your-data-skills/choosing-the-right-statistical-test" target="_blank" rel="noopener">ICPSR statistical test guide</a>.</p>
<h2>Know your variable types before opening any software</h2>
<p>Your variables carry specific kinds of information, known as <strong>levels of measurement</strong>. Getting this classification right prevents the most common Chapter 4 errors.</p>
<table>
<thead>
<tr>
<th>Level of measurement</th>
<th>Plain-English meaning</th>
<th>Examples in our survey (<code>n = 150</code>)</th>
<th>Typical tests</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Nominal</strong></td>
<td>Unordered labels or categories</td>
<td><code>gender</code> (Female, Male), <code>branch</code> (Ikeja, Lekki, Yaba), <code>repeat_customer</code> (Yes, No)</td>
<td>Chi-square, Fisher''s exact test; grouping factor in t-tests or ANOVA</td>
</tr>
<tr>
<td><strong>Ordinal</strong></td>
<td>Ordered categories where spacing between levels is not guaranteed equal</td>
<td><code>satisfaction_level</code> (Low, Moderate, High); single 1–5 Likert items (<code>sq1</code>, <code>sat1</code>)</td>
<td>Spearman''s ρ, Mann–Whitney U, Kruskal–Wallis, Chi-square</td>
</tr>
<tr>
<td><strong>Interval</strong></td>
<td>Numeric scale with equal intervals, no true zero</td>
<td>Composite Likert scales (<code>service_quality</code>, <code>price_fairness</code>, <code>satisfaction</code>)</td>
<td>Pearson''s r, Welch''s t-test, ANOVA, Linear regression</td>
</tr>
<tr>
<td><strong>Ratio</strong></td>
<td>Numeric scale with equal intervals and a meaningful zero</td>
<td><code>age</code> (18–55 years), <code>wait_time_min</code> (0.7–70.0 minutes)</td>
<td>Pearson''s r, Welch''s t-test, Linear regression (or rank tests if skewed)</td>
</tr>
</tbody>
</table>
<figure>
  <img src="/images/levels-of-measurement-jars.webp" alt="Minimal illustration of four jars representing nominal, ordinal, interval and ratio levels of measurement" width="1200" height="900" loading="lazy" />
  <figcaption>Four levels of measurement: nominal categories, ordered ranks, interval scores and ratio measurements.</figcaption>
</figure>

<h3>How should you treat Likert-scale questionnaire data?</h3>
<p>This question sparks real debate, so it helps to be clear about why statisticians disagree. A <strong>single Likert item</strong> (for example, 1 = <em>Strongly disagree</em> to 5 = <em>Strongly agree</em>) is strictly ordinal. The step from 1 to 2 may not match the step from 4 to 5.</p>
<p>Most theses, however, average several related items into a <strong>composite score</strong>. Here, we average five service-quality items (<code>sq1</code> to <code>sq5</code>) after checking reliability with Cronbach''s alpha. In our practice data, Cronbach''s alpha is <code>.88</code> for service quality, <code>.78</code> for price fairness and <code>.83</code> for satisfaction.</p>
<p>As <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed, parametric tests like t-tests, Pearson correlation and regression stay reliable on multi-item Likert totals even when scores are not perfectly normal. For single items or strongly skewed scales, rank tests remain safer. See our upcoming guide on <a href="https://ceewriting.com/blog/analyse-survey-data-python-likert-scale">analysing Likert-scale data</a>.</p>
<h2>Are your groups independent or paired?</h2>
<p>Before comparing groups, ask whether the same people appear in more than one group:</p>
<ul>
<li><strong>Independent groups:</strong> Each person sits in one group only. Comparing Lekki against Ikeja, or comparing repeat customers (<code>n = 52</code>) against non-repeat customers (<code>n = 98</code>), involves separate people. Use an <strong>independent samples test</strong> such as Welch''s <em>t</em>-test or Mann–Whitney <em>U</em>.</li>
<li><strong>Paired (dependent) groups:</strong> You test the same people twice (before and after training), or match pairs such as spouses. Because the two score sets are linked, use a <strong>paired test</strong> (paired <em>t</em>-test or Wilcoxon signed-rank test).</li>
</ul>
<p>Treating paired scores as independent ignores within-person links and skews your standard errors and p-values.</p>
<h2>Parametric vs non-parametric tests: assumptions and how to check them</h2>
<p><strong>Parametric tests</strong> (Pearson''s <em>r</em>, <em>t</em>-tests, ANOVA, regression) use raw values, means and standard deviations. <strong>Non-parametric tests</strong> (Spearman''s <em>ρ</em>, Mann–Whitney <em>U</em>, Wilcoxon signed-rank, Kruskal–Wallis) turn raw values into ranks (1st, 2nd, 3rd…) first. Ranking limits the pull of extreme outliers and heavy skew.</p>
<p>Before trusting a test, check four core assumptions in order:</p>
<ol>
<li><strong>Independence:</strong> Each row is one separate person, not repeat entries from the same person (unless you use a paired model).</li>
<li><strong>Scale and straight-line shape:</strong> Categorical tests need headcounts, not means. Pearson correlation and linear regression expect a roughly straight-line trend, so plot a scatter chart first.</li>
<li><strong>Approximate normality (or enough cases):</strong> Mean-based tests assume data (or regression errors) lack severe skew or wild outliers. Check histograms, Q–Q plots and Shapiro–Wilk tests in Python or SPSS. Large samples cope well with mild skew. By contrast, strong skew—like <code>wait_time_min</code> (<code>W = .921, p &lt; .001</code>)—calls for a rank test.</li>
<li><strong>Equal variances where required:</strong> Classical Student''s <em>t</em>-test assumes equal spread across groups. <strong>Welch''s <em>t</em>-test</strong> drops that rule. Following <a href="https://doi.org/10.5334/irsp.82" target="_blank" rel="noopener">Delacre, Lakens and Leys (2017)</a>, using Welch''s <em>t</em>-test by default avoids using Levene''s test as a gatekeeper.</li>
</ol>
<h2>The statistical test flowchart (plus our interactive selector)</h2>
<p>You can also try our free interactive <a href="https://ceewriting.com/tools/statistical-test-selector">Statistical Test Selector</a> or follow the decision chart below.</p>
<p>Start at the top of the decision flowchart below with your research question, then follow the branches for variable type and assumptions.</p>
<figure>
  <img src="/images/choose-statistical-test-flowchart.webp" alt="Flowchart for how to choose the right statistical test: relationship, prediction, group difference and categorical association questions leading to Pearson, Spearman, regression, Welch t-test, Mann-Whitney, chi-square and Fisher''s exact test" width="1600" height="1000" loading="lazy" />
  <figcaption>Start with your research question, then check variable types and assumptions.</figcaption>
</figure>

<p>Here is how each branch works in practice:</p>
<ul>
<li><strong>Branch 1 — Relationship between two variables:</strong> Start with <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman correlation</a>. Use Pearson''s <em>r</em> when both variables are numeric and roughly linear without severe skew or outliers; switch to Spearman''s <em>ρ</em> when data are ordinal, single Likert items, or noticeably skewed.</li>
<li><strong>Branch 2 — Predicting an outcome:</strong> Use <a href="https://ceewriting.com/blog/linear-regression-for-beginners">linear regression for beginners</a> when one or more predictors explain a numeric outcome, then check residual plots and multicollinearity (VIF).</li>
<li><strong>Branch 3 — Comparing two independent groups:</strong> Use the <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">independent samples t-test (Welch''s version)</a> by default for numeric outcomes, or Mann–Whitney U when the outcome is ordinal or severely skewed.</li>
<li><strong>Branch 4 — Association between two categorical variables:</strong> Use the <a href="https://ceewriting.com/blog/chi-square-test-of-independence">chi-square test of independence</a>, and switch to Fisher''s exact test when expected cell counts fall too low (typically more than 20% of cells below 5, or any cell below 1).</li>
</ul>
<p>Whichever branch you take, remember that a p-value alone never tells the whole story—read our guide on <a href="https://ceewriting.com/blog/how-to-interpret-p-values">how to interpret p-values</a> alongside your test output.</p>
<h2>Quick-reference table: matching questions to tests</h2>
<p>Keep this lookup view handy while drafting Chapter 3 (Methodology) and Chapter 4 (Results).</p>
<figure>
  <img src="/images/statistical-test-quick-reference-table.webp" alt="Quick-reference table matching six common research questions to the right statistical test and its non-parametric fallback" width="1600" height="1000" loading="lazy" />
  <figcaption>Keep this table beside you when planning Chapter 3 and Chapter 4.</figcaption>
</figure>

<table>
<thead>
<tr>
<th>Your research question</th>
<th>Outcome variable</th>
<th>Predictor / grouping variable</th>
<th>Parametric (default) test</th>
<th>Non-parametric fallback</th>
</tr>
</thead>
<tbody>
<tr>
<td>Are X and Y related?</td>
<td>Numeric</td>
<td>Numeric</td>
<td>Pearson''s <em>r</em></td>
<td>Spearman''s <em>ρ</em></td>
</tr>
<tr>
<td>Do 2 independent groups differ?</td>
<td>Numeric</td>
<td>2 independent groups</td>
<td>Welch''s <em>t</em>-test</td>
<td>Mann–Whitney <em>U</em></td>
</tr>
<tr>
<td>Do 2 paired measures differ?</td>
<td>Numeric</td>
<td>Same people measured twice</td>
<td>Paired <em>t</em>-test</td>
<td>Wilcoxon signed-rank</td>
</tr>
<tr>
<td>Do 3+ independent groups differ?</td>
<td>Numeric</td>
<td>3+ independent groups</td>
<td>One-way ANOVA (or Welch''s ANOVA)</td>
<td>Kruskal–Wallis <em>H</em></td>
</tr>
<tr>
<td>Are 2 categories associated?</td>
<td>Categorical</td>
<td>Categorical</td>
<td>Chi-square test of independence</td>
<td>Fisher''s exact test</td>
</tr>
<tr>
<td>Does X (or X₁, X₂…) predict Y?</td>
<td>Numeric</td>
<td>1 or more predictors</td>
<td>Simple or multiple linear regression</td>
<td>Quantile / rank regression (advanced)</td>
</tr>
</tbody>
</table>
<h2>How to inspect your data and check test choices in Python (Google Colab)</h2>
<p>Before running any hypothesis test, upload <code>ceewriting_customer_survey.csv</code> into your Colab session (see our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a> for step-by-step upload instructions) and inspect your columns.</p>
<h3>Step 1: Load the data</h3>
<pre><code class="language-python">import pandas as pd

# Load the practice survey dataset
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
print(df.shape)
print(df[[&quot;respondent_id&quot;, &quot;age&quot;, &quot;gender&quot;, &quot;branch&quot;, &quot;service_quality&quot;, &quot;satisfaction&quot;, &quot;wait_time_min&quot;, &quot;repeat_customer&quot;]].head(3))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">(150, 23)
   respondent_id  age  gender  ... satisfaction  wait_time_min  repeat_customer
0              1   50    Male  ...         2.75            6.7              Yes
1              2   39  Female  ...         3.50           27.9               No
2              3   32    Male  ...         3.75           31.8              Yes

[3 rows x 8 columns]
</code></pre>
<p><strong>What this tells you:</strong> The dataset has 150 rows (one per respondent) and 23 columns, confirming independent rows before we pick any test.</p>
<h3>Step 2: Check data types and unique categories</h3>
<pre><code class="language-python"># Inspect column types and category counts
print(df.dtypes)
print(&quot;\nUnique values per column:&quot;)
print(df[[&quot;gender&quot;, &quot;branch&quot;, &quot;repeat_customer&quot;, &quot;would_recommend&quot;, &quot;satisfaction_level&quot;]].nunique())
</code></pre>
<p>Output:</p>
<pre><code class="language-text">respondent_id           int64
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
</code></pre>
<p><strong>What this tells you:</strong> Columns stored as <code>object</code> (<code>gender</code>, <code>branch</code>, <code>repeat_customer</code>, <code>would_recommend</code>, <code>satisfaction_level</code>) are categorical, and <code>.nunique()</code> tells you whether you have two groups (pointing to a t-test or 2×2 chi-square) or three groups (pointing to ANOVA or a larger contingency table). Notice <code>sq1</code>–<code>sat4</code> are stored as integers (<code>1–5</code>), while their composite means (<code>service_quality</code>, <code>price_fairness</code>, <code>satisfaction</code>) are <code>float64</code>.</p>
<h3>Step 3: Check distributions and normality assumptions</h3>
<pre><code class="language-python">from scipy import stats

# Summary statistics and Shapiro-Wilk normality tests
print(df[[&quot;age&quot;, &quot;service_quality&quot;, &quot;price_fairness&quot;, &quot;satisfaction&quot;, &quot;wait_time_min&quot;]].describe().round(2))
for col in [&quot;service_quality&quot;, &quot;satisfaction&quot;, &quot;wait_time_min&quot;]:
    w, p = stats.shapiro(df[col])
    print(f&quot;{col}: W = {w:.3f}, p = {p:.3f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">          age  service_quality  price_fairness  satisfaction  wait_time_min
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
</code></pre>
<p><strong>What this tells you:</strong> Both <code>service_quality</code> (<code>M = 3.39, SD = 0.81</code>) and <code>satisfaction</code> (<code>M = 2.97, SD = 0.81</code>) show no strong departure from normality (<code>p = .095</code> and <code>p = .094</code>). By contrast, <code>wait_time_min</code> has a mean (<code>18.11</code>) noticeably above its median (<code>15.60</code>), a maximum of <code>70.0</code> minutes, and <code>W = 0.921, p &lt; .001</code>—clear right-skewness, signalling that Spearman''s <em>ρ</em> is safer when correlating waiting time with satisfaction.</p>
<h3>Step 4: Run the matching test in Python</h3>
<pre><code class="language-python">import statsmodels.formula.api as smf

# 1. Relationship: Pearson correlation
r = stats.pearsonr(df[&quot;service_quality&quot;], df[&quot;satisfaction&quot;])
print(f&quot;Pearson r = {r.statistic:.2f}, p = {r.pvalue:.3e}&quot;)

# 2. Group difference: Welch t-test
yes = df.loc[df[&quot;repeat_customer&quot;] == &quot;Yes&quot;, &quot;satisfaction&quot;]
no = df.loc[df[&quot;repeat_customer&quot;] == &quot;No&quot;, &quot;satisfaction&quot;]
t_res = stats.ttest_ind(yes, no, equal_var=False)
print(f&quot;Welch t({t_res.df:.2f}) = {t_res.statistic:.2f}, p = {t_res.pvalue:.3e}&quot;)

# 3. Categorical association: Chi-square
ct = pd.crosstab(df[&quot;branch&quot;], df[&quot;satisfaction_level&quot;])
chi_res = stats.chi2_contingency(ct)
print(f&quot;Chi2({chi_res.dof}) = {chi_res.statistic:.2f}, p = {chi_res.pvalue:.2f}&quot;)

# 4. Prediction: Multiple linear regression
reg = smf.ols(&quot;satisfaction ~ service_quality + price_fairness + wait_time_min&quot;, data=df).fit()
print(f&quot;R2 = {reg.rsquared:.2f}, F({int(reg.df_model)}, {int(reg.df_resid)}) = {reg.fvalue:.2f}, p = {reg.f_pvalue:.3e}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Pearson r = 0.61, p = 1.236e-16
Welch t(127.16) = 7.44, p = 1.352e-11
Chi2(4) = 5.48, p = 0.24
R2 = 0.45, F(3, 146) = 40.01, p = 6.228e-19
</code></pre>
<p><strong>What this tells you:</strong> One clean dataset answers four distinct questions using four different <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> and <a href="https://www.statsmodels.org/stable/" target="_blank" rel="noopener">statsmodels</a> procedures. Each test aligns with the measurement level of its variables rather than forcing every hypothesis through one tool.</p>
<h2>How to check variables and run these tests in SPSS</h2>
<p>If your department uses IBM SPSS Statistics, follow the same decision sequence before opening any test dialogue (note that exact menu labels can vary slightly across SPSS versions):</p>
<ol>
<li><strong>Check measurement levels first:</strong> Open <strong>Variable View</strong> and set the <strong>Measure</strong> column properly (<code>Nominal</code>, <code>Ordinal</code>, or <code>Scale</code>).</li>
<li><strong>Check descriptives and normality:</strong> Go to <strong>Analyze &gt; Descriptive Statistics &gt; Explore</strong>, move your numeric variables into <strong>Dependent List</strong>, click <strong>Plots</strong>, and tick <strong>Histogram</strong> and <strong>Normality plots with tests</strong>. Read the <strong>Tests of Normality</strong> table (Shapiro–Wilk row for smaller or moderate samples) and inspect the Q–Q plot.</li>
<li><strong>Run the matching test menu:</strong>
   - <strong>Correlation:</strong> <strong>Analyze &gt; Correlate &gt; Bivariate</strong> (read the <strong>Correlations</strong> table: correlation row and <code>Sig. (2-tailed)</code>).
   - <strong>Independent t-test:</strong> <strong>Analyze &gt; Compare Means &gt; Independent-Samples T Test</strong> (read the <strong>Equal variances not assumed</strong> row for Welch''s test).
   - <strong>Chi-square:</strong> <strong>Analyze &gt; Descriptive Statistics &gt; Crosstabs</strong> with <strong>Statistics &gt; Chi-square</strong> (read the <strong>Pearson Chi-Square</strong> row and the expected-count footnote).
   - <strong>Linear regression:</strong> <strong>Analyze &gt; Regression &gt; Linear</strong> (read <strong>Model Summary</strong>, <strong>ANOVA</strong> and <strong>Coefficients</strong>).</li>
</ol>
<h2>Worked example: five questions, one dataset</h2>
<p>The real power of knowing <strong>how to choose the right statistical test</strong> is seeing how one survey (<code>n = 150</code>) moves smoothly across five distinct questions. Notice that some results are statistically significant and others are not—both outcomes are valuable findings when reported honestly.</p>
<table>
<thead>
<tr>
<th>Question on our survey</th>
<th>Variables involved</th>
<th>Chosen test</th>
<th>Result (<code>n = 150</code>)</th>
<th>Full walkthrough</th>
</tr>
</thead>
<tbody>
<tr>
<td>1. Is service quality related to satisfaction?</td>
<td><code>service_quality</code> (interval), <code>satisfaction</code> (interval)</td>
<td>Pearson''s <em>r</em></td>
<td><code>r(148) = .61, p &lt; .001</code> (significant positive relationship)</td>
<td><a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman correlation</a></td>
</tr>
<tr>
<td>2. Do repeat customers report higher satisfaction?</td>
<td><code>repeat_customer</code> (2 nominal groups), <code>satisfaction</code> (interval)</td>
<td>Welch''s independent <em>t</em>-test</td>
<td><code>t(127.16) = 7.44, p &lt; .001, d = 1.19</code> (large difference)</td>
<td><a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent samples t-test (Welch)</a></td>
</tr>
<tr>
<td>3. Is branch associated with satisfaction level?</td>
<td><code>branch</code> (3 nominal categories), <code>satisfaction_level</code> (3 ordinal categories)</td>
<td>Chi-square test of independence</td>
<td><code>χ²(4, N = 150) = 5.48, p = .24, V = .14</code> (not significant)</td>
<td><a href="https://ceewriting.com/blog/chi-square-test-of-independence">Chi-square test of independence</a></td>
</tr>
<tr>
<td>4. Do service quality, price fairness and wait time predict satisfaction?</td>
<td>3 numeric predictors, <code>satisfaction</code> (interval outcome)</td>
<td>Multiple linear regression</td>
<td><code>R² = .45, F(3, 146) = 40.01, p &lt; .001</code> (price fairness <code>p = .13</code>)</td>
<td><a href="https://ceewriting.com/blog/linear-regression-for-beginners">Linear regression for beginners</a></td>
</tr>
<tr>
<td>5. What does <code>p &lt; .05</code> or <code>p = .24</code> actually prove?</td>
<td>All hypothesis tests above</td>
<td>P-values, effect sizes and 95% CIs</td>
<td>Small <code>p</code> shows incompatibility with the null model, not causation or importance</td>
<td><a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to interpret p-values</a></td>
</tr>
</tbody>
</table>
<h2>How to report your statistical test choice in APA style</h2>
<p>Before seeing numbers in Chapter 4, supervisors want to see <strong>why</strong> you picked each test. Pair a clear justification sentence with a short summary table.</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>Prior to testing, variable scales and normality were checked using Shapiro–Wilk tests and scatter plots. Because <code>[variable A]</code> and <code>[variable B]</code> showed no severe skew and followed a linear pattern, <code>[parametric test]</code> was used; where <code>[variable C]</code> was skewed (<code>W = ..., p &lt; .001</code>), <code>[non-parametric alternative]</code> was applied.</p>
</blockquote>
<p><strong>Example using our survey dataset:</strong></p>
<blockquote>
<p>Prior to analysis, scale reliability was checked with Cronbach''s alpha (service quality = .88, price fairness = .78, satisfaction = .83). Because <code>service_quality</code> (<em>W</em> = .985, <em>p</em> = .095) and <code>satisfaction</code> (<em>W</em> = .985, <em>p</em> = .094) showed no strong skew, Pearson''s <em>r</em>, Welch''s independent <em>t</em>-test and multiple regression were chosen for relationships, group comparisons and prediction. Because <code>wait_time_min</code> was skewed (<em>W</em> = .921, <em>p</em> &lt; .001), Spearman''s <em>ρ</em> was paired with Pearson''s <em>r</em> for waiting time, and chi-square tested branch categories.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Research objective</th>
<th>Outcome variable</th>
<th>Predictor / grouping</th>
<th>Selected statistical test</th>
<th>Justification</th>
</tr>
</thead>
<tbody>
<tr>
<td>Relationship between service quality and satisfaction</td>
<td>Satisfaction (composite)</td>
<td>Service quality (composite)</td>
<td>Pearson''s <em>r</em></td>
<td>Two interval composites, linear scatter, no extreme skew</td>
</tr>
<tr>
<td>Relationship between waiting time and satisfaction</td>
<td>Satisfaction (composite)</td>
<td>Wait time (minutes)</td>
<td>Spearman''s <em>ρ</em></td>
<td>Wait time right-skewed (<code>W = .921, p &lt; .001</code>)</td>
</tr>
<tr>
<td>Difference in satisfaction by repeat-customer status</td>
<td>Satisfaction (composite)</td>
<td>Repeat customer (Yes/No)</td>
<td>Welch''s <em>t</em>-test</td>
<td>Two independent groups; avoids assuming equal variance</td>
</tr>
<tr>
<td>Association between branch and satisfaction tier</td>
<td>Satisfaction level (Low/Mod/High)</td>
<td>Branch (Ikeja/Lekki/Yaba)</td>
<td>Chi-square test</td>
<td>Two categorical variables; all expected counts ≥ 8.58</td>
</tr>
</tbody>
</table>
<h2>What about three or more groups, paired data and more complex designs?</h2>
<p>Once you step beyond two groups or one outcome, four extensions cover most theses:</p>
<ul>
<li><strong>Three or more groups:</strong> Use <strong>one-way ANOVA</strong> (or Welch''s ANOVA) for numeric scores, or <strong>Kruskal–Wallis</strong> for ordinal or skewed scores. Follow significant results with post-hoc tests rather than extra <em>t</em>-tests (<a href="https://ceewriting.com/blog/spss-anova">one-way ANOVA guide</a>).</li>
<li><strong>Before-and-after pairs:</strong> Use a <strong>paired <em>t</em>-test</strong> or <strong>Wilcoxon signed-rank test</strong> for two time points, and repeated-measures ANOVA for three or more (paired <em>t</em>-test (also summarised in our <a href="https://ceewriting.com/tools/statistical-test-selector">statistical test selector</a>)).</li>
<li><strong>Yes/No outcomes:</strong> To predict a binary outcome like <code>would_recommend</code>, switch to <strong>logistic regression</strong>.</li>
<li><strong>Path and latent models:</strong> For mediation, moderation or latent survey factors, use <strong>structural equation modelling (SEM)</strong> in AMOS or SmartPLS. See <a href="https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research">SPSS vs. R vs. Python for PhD Research</a> or contact <a href="https://ceewriting.com/services/data-analysis">our data analysis team</a>.</li>
</ul>
<blockquote>
<p><strong>From our consulting desk:</strong> A common trap in Chapter 4 drafts is matching the wrong test to a hypothesis—like using chi-square on Likert means or running separate <em>t</em>-tests across four groups. When you list each variable''s scale beside its research question first, your results chapter gets shorter, clearer and easier to defend.</p>
</blockquote>
<h2>Common mistakes students make when choosing a statistical test</h2>
<ol>
<li><strong>Picking tests by which SPSS menu looks familiar.</strong> <em>The fix:</em> Write your research question and list each variable''s type (nominal, ordinal, interval, ratio) before opening SPSS or Python.</li>
<li><strong>Running many tests and reporting only significant ones.</strong> <em>The fix:</em> Plan one main test per hypothesis in Chapter 3 and report every test honestly, including non-significant results like our branch chi-square (<code>p = .24</code>).</li>
<li><strong>Using chi-square on group means.</strong> <em>The fix:</em> Chi-square only uses headcounts across categories, never averaged Likert scores.</li>
<li><strong>Treating one 1–5 Likert item as continuous without reason.</strong> <em>The fix:</em> Combine related items into a verified scale before running parametric tests, or use Spearman''s <em>ρ</em> and Mann–Whitney <em>U</em> for single items.</li>
<li><strong>Ignoring paired data.</strong> <em>The fix:</em> When the same people appear twice (pre-test and post-test), use a paired test instead of an independent <em>t</em>-test.</li>
<li><strong>Confusing "not significant" with "no difference".</strong> <em>The fix:</em> Report the effect size and 95% confidence interval next to the p-value so readers see the plausible range.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>What is the difference between parametric and non-parametric tests?</h3>
<p>Parametric tests, such as Pearson''s <em>r</em>, Welch''s <em>t</em>-test and linear regression, use raw numeric values and rely on assumptions about the data''s distribution. Non-parametric tests, such as Spearman''s <em>ρ</em>, Mann–Whitney <em>U</em> and Kruskal–Wallis, convert scores into ranks first. They make fewer distributional assumptions and handle skewed data or outliers more safely.</p>
<h3>Can I use a t-test on Likert scale data?</h3>
<p>Statisticians debate this point. For a single five-point Likert item, the scores are ordinal, so a rank-based test like Mann–Whitney <em>U</em> is safer. When you average several related items into a validated composite score, parametric tests such as Welch''s <em>t</em>-test often perform reliably, as Norman (2010) showed, provided there are no severe outliers.</p>
<h3>Which test should I use for questionnaire data?</h3>
<p>Your choice depends on the question and how you score the items. Use Pearson or Spearman correlation to test relationships between two scales, Welch''s <em>t</em>-test or Mann–Whitney <em>U</em> to compare two independent groups, chi-square to link two categorical items, and linear regression when multiple survey scores predict one numeric outcome.</p>
<h3>What test do I use to compare three or more groups?</h3>
<p>Avoid running several separate t-tests, because doing so increases false-positive results. Instead, use a one-way ANOVA when your outcome is numeric and assumptions hold, or Welch''s ANOVA when group variances differ. If your outcome is ordinal or heavily skewed, choose the non-parametric Kruskal–Wallis test, followed by adjusted pairwise comparisons.</p>
<h3>Does sample size decide which statistical test I use?</h3>
<p>Sample size influences the choice, though it is never the only factor. Larger samples make t-tests and regressions less sensitive to mild non-normality, whereas very small samples make normality checks hard to trust and often favour non-parametric tests or Fisher''s exact test when expected cell counts fall below five.</p>
<h2>Key takeaways</h2>
<ul>
<li>Always start with your research question (relationship, group difference, categorical association or prediction), not the software menu.</li>
<li>Classify every variable as nominal, ordinal, interval or ratio, and distinguish single Likert items from validated multi-item composite scores.</li>
<li>Check whether groups are independent or paired before choosing between an independent test and a repeated-measures test.</li>
<li>Inspect scatter plots, histograms and normality checks first so you know when to prefer rank-based alternatives such as Spearman''s <em>ρ</em> or Mann–Whitney <em>U</em>.</li>
<li>Pair every p-value with an effect size and confidence interval, and never hide non-significant findings.</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Deep dive: <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman Correlation: Which Should You Use?</a></li>
<li>Deep dive: <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent Samples T-Test Explained: Welch vs Student''s T-Test</a></li>
<li>Deep dive: <a href="https://ceewriting.com/blog/chi-square-test-of-independence">Chi-Square Test of Independence: A Step-by-Step Guide</a></li>
<li>Deep dive: <a href="https://ceewriting.com/blog/linear-regression-for-beginners">Linear Regression for Beginners: Simple and Multiple Regression Explained</a></li>
<li>Essential reading: <a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to Interpret P-Values Correctly (and What They Don''t Tell You)</a></li>
<li>Coming soon: <a href="https://ceewriting.com/blog/write-defend-masters-thesis">How to Write and Defend a Master''s Thesis: From Results to Discussion</a> · <a href="https://ceewriting.com/blog/cochran-sample-size-formula">Sample Size Calculation</a></li>
</ul>
<p>Still unsure which test fits your objectives and hypotheses? Our data analysis team can review your Chapter 3 plan and run the tests in SPSS, AMOS, SmartPLS, R or Python — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to get started.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/how-to-choose-the-right-statistical-test-featured.webp',
  'How to Choose the Right Statistical Test (With Flowchart)',
  'Not sure which statistical test to use? Follow our flowchart and table to match your research question and variables to the right test, with examples.',
  'how to choose the right statistical test',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'Statistical Tests', 'Research Methods', 'Thesis Writing']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'How to Interpret P-Values Correctly (and What They Don''t Tell You)',
  'how-to-interpret-p-values',
  '<p>Every statistics printout puts a p-value right next to your test statistic, and it is tempting to scan the column for anything below <code>0.05</code>, label it "proven", and move on. Supervisors and journal reviewers quickly spot that habit and push back.</p>
<p>Learning <strong>how to interpret p-values</strong> accurately protects your Chapter 4 discussion from overclaiming. By the end of this guide, you will know what a p-value actually measures, why sample size can make a tiny effect look "significant", how to read p-values in Python and SPSS alongside effect sizes and confidence intervals, and how to report both significant and non-significant findings in APA style.</p>
<blockquote>
<p><strong>Quick answer:</strong> A p-value tells you how compatible your observed data are with a specific statistical model, usually one assuming no relationship or no difference. A small p-value means your data would be unusual if that null model were true. It never gives the probability that your hypothesis is true or measures practical importance.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- The exact meaning of a p-value, plus the six principles from the American Statistical Association''s 2016 statement.
- Why <code>p &lt; .05</code> is a convention rather than a scientific proof threshold.
- How increasing sample size alone pushes a small effect across <code>p = .05</code>.
- How to pair p-values with effect sizes and 95% confidence intervals in Python, SPSS and APA write-ups.</p>
<p><em>Practice along: our survey examples use our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> and review our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>What a p-value actually is</h2>
<p>A <strong>p-value</strong> is the probability of observing a test statistic at least as extreme as the one in your sample, <strong>assuming the null hypothesis and every other assumption of your statistical model are true</strong>.</p>
<p>Think of it as a compatibility score between your dataset and the "nothing going on here" model. When we correlate service quality with satisfaction (<code>r = .61, n = 150</code>), the null model assumes the true population correlation is zero, observations are independent, and the statistical model fits reasonably. Getting <code>r = .61</code> in 150 respondents under that zero-correlation model is extraordinarily unlikely (<code>p &lt; .001</code>).</p>
<p>Notice what that sentence assumes: <em>every</em> assumption of the model must hold, not just the null hypothesis. If your data are heavily skewed, non-independent, or cherry-picked after peeking at results, a tiny p-value may reflect a broken assumption rather than a genuine real-world pattern.</p>
<h2>What a p-value is not: six principles to keep in mind</h2>
<p>In 2016, the <a href="https://doi.org/10.1080/00031305.2016.1154108" target="_blank" rel="noopener">American Statistical Association''s 2016 statement on p-values</a> (Wasserstein &amp; Lazar, 2016) warned researchers against turning p-values into mechanical truth detectors. Paraphrasing its six core principles keeps your interpretation grounded:</p>
<ol>
<li><strong>P-values measure data–model incompatibility, not truth:</strong> A p-value shows how odd your data look under a specified null model; smaller values indicate greater incompatibility, assuming the model itself is sound.</li>
<li><strong>A p-value is not the probability that your hypothesis is true or due to chance alone:</strong> It is calculated <em>assuming</em> the null model holds, so it cannot tell you the probability that the null or alternative hypothesis is correct.</li>
<li><strong>Research conclusions should not hinge on passing a bright-line cutoff:</strong> Treating <code>p &lt; .05</code> as automatically real and <code>p = .06</code> as automatically false distorts scientific judgement.</li>
<li><strong>Honest inference requires full reporting and transparency:</strong> Selecting only "significant" tests to display makes p-values unreadable; readers need to know every test and subgroup explored.</li>
<li><strong>A p-value never measures effect size or practical importance:</strong> Tiny differences can yield tiny p-values in large samples, while meaningful effects can yield large p-values in small samples.</li>
<li><strong>By itself, a p-value is weak evidence:</strong> It should always sit alongside context, study design, effect sizes and confidence intervals.</li>
</ol>
<h2>Why 0.05? When should you look beyond the threshold?</h2>
<p>The <code>0.05</code> threshold comes from early 20th-century agricultural and experimental work as a convenient rule of thumb for flagging results worth a closer look—not a law of nature. In formal hypothesis testing, researchers pick a <strong>significance level (α)</strong> before collecting data (commonly <code>α = .05</code>, or stricter levels such as <code>.01</code> in fields with high false-positive costs).</p>
<p>Before choosing any threshold, check that you are running the right test for your variables—see our guide on <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">how to choose the right statistical test</a>. Then treat the p-value as one continuous piece of evidence rather than a pass/fail stamp.</p>
<figure>
  <img src="/images/p-value-not-traffic-light.webp" alt="Minimal illustration of a three-circle gradient scale suggesting statistical significance is not a simple pass-or-fail signal" width="1200" height="900" loading="lazy" />
  <figcaption>P-values exist on a continuum rather than acting as a simple stop-or-go switch.</figcaption>
</figure>

<h2>Statistical significance vs practical importance</h2>
<p>A result can be <strong>statistically significant</strong> (<code>p &lt; .05</code>) yet practically trivial, or <strong>statistically non-significant</strong> (<code>p &gt; .05</code>) simply because the sample was too small to pin down the estimate cleanly.</p>
<p>To see why, imagine a modest true correlation of <code>r = 0.15</code>—barely 2.3% shared variance (<code>r² = .0225</code>). With <code>n = 30</code>, that exact same correlation gives <code>p = .429</code>. With <code>n = 100</code>, it gives <code>p = .136</code>. Only once the sample reaches about <code>n = 172</code> does the p-value dip to <code>.05</code>, and by <code>n = 300</code> it reaches <code>p = .009</code>. Nothing about the underlying relationship changed; only the sample size did.</p>
<figure>
  <img src="/images/p-value-vs-sample-size-same-effect.webp" alt="Line chart showing the p-value for a fixed correlation of 0.15 falling as sample size grows, crossing 0.05 at about 172 participants" width="1600" height="1000" loading="lazy" />
  <figcaption>The effect never changes; only the sample size does.</figcaption>
</figure>

<p>To judge practical importance, inspect an <strong>effect size</strong> using your discipline''s context alongside rough benchmarks such as Cohen''s (1988) guidelines (<code>r</code>: <code>.10</code> small, <code>.30</code> medium, <code>.50</code> large; Cohen''s <code>d</code>: <code>.20</code> small, <code>.50</code> medium, <code>.80</code> large).</p>
<h2>What "not significant" means: absence of evidence is not evidence of absence</h2>
<p>One of the biggest traps in Chapter 4 is writing "there was no difference between groups" whenever <code>p &gt; .05</code>.</p>
<p>Look at two non-significant results in our practice survey (<code>n = 150</code>):
- <strong>Gender and satisfaction (Welch''s t-test):</strong> Women averaged <code>3.03</code> (<code>SD = 0.73</code>) and men averaged <code>2.92</code> (<code>SD = 0.88</code>), giving <code>t(140.04) = 0.81, p = .42</code>, <code>d = 0.13</code>, and a <strong>95% confidence interval for the mean difference of <code>[−0.15, 0.37]</code></strong>.
- <strong>Age and satisfaction (Pearson correlation):</strong> <code>r(148) = −.06, p = .43</code>, with a <strong>95% confidence interval of <code>[−0.22, 0.10]</code></strong>.</p>
<p>Neither result is statistically significant, yet neither proves the true difference or correlation is literally zero. Instead, the confidence interval shows a range of plausible values compatible with the data—including small positive or negative effects up to <code>0.37</code> scale points or <code>r = −.22</code>. The honest statement is that the data did not provide sufficient evidence to rule out zero difference.</p>
<h2>Report effect sizes and confidence intervals alongside p-values</h2>
<p>A <strong>95% confidence interval (CI)</strong> gives readers far more information than a standalone p-value. Under repeated sampling from the same model, 95% of intervals built this way would contain the true parameter; for a single study, it displays the <strong>plausible range of values</strong> compatible with your data and assumptions.</p>
<figure>
  <img src="/images/effect-size-confidence-interval-plot.webp" alt="Interval plot of three correlations with satisfaction: service quality 0.61, wait time −0.46 and age −0.06, whose interval crosses zero" width="1600" height="1000" loading="lazy" />
  <figcaption>Estimates with intervals tell readers far more than "significant" or "not significant".</figcaption>
</figure>

<p>Compare the three intervals in the chart above:
- <strong>Service quality and satisfaction:</strong> <code>r = .61</code>, 95% CI <code>[.50, .70]</code>, <code>p &lt; .001</code>. Even at the lower bound (<code>.50</code>), the positive association is substantial.
- <strong>Wait time and satisfaction:</strong> <code>r = −.46</code>, 95% CI <code>[−.57, −.32]</code>, <code>p &lt; .001</code> (though because wait time is skewed, Spearman''s <code>ρ = −.39</code> is the safer summary—see <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman correlation</a>).
- <strong>Age and satisfaction:</strong> <code>r = −.06</code>, 95% CI <code>[−.22, .10]</code>, <code>p = .43</code>. The interval crosses zero (<code>0</code>), matching the non-significant two-sided p-value.</p>
<h2>How to interpret p-values, effect sizes and CIs in Python (Google Colab)</h2>
<p>Upload <code>ceewriting_customer_survey.csv</code> to Google Colab following our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>, then run each short block below.</p>
<h3>Step 1: Load the data</h3>
<pre><code class="language-python">import pandas as pd

# Load the practice survey dataset
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
print(f&quot;Rows: {len(df)}, Columns: {df.shape[1]}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Rows: 150, Columns: 23
</code></pre>
<p><strong>What this tells you:</strong> We have 150 independent survey responses ready for analysis.</p>
<h3>Step 2: Check how sample size changes p for a fixed effect</h3>
<pre><code class="language-python">import numpy as np
from scipy import stats

# Fixed small correlation (r = 0.15) across four sample sizes
r = 0.15
for n in [30, 100, 172, 300]:
    t = r * np.sqrt((n - 2) / (1 - r**2))
    print(n, round(2 * stats.t.sf(t, n - 2), 3))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">30 0.429
100 0.136
172 0.05
300 0.009
</code></pre>
<p><strong>What this tells you:</strong> Calculated directly from the <em>t</em>-distribution in <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> (not survey data), an identical <code>r = 0.15</code> goes from <code>p = .429</code> (<code>n = 30</code>) to <code>p = .009</code> (<code>n = 300</code>). That is why p-value size alone cannot tell you how strong an effect is.</p>
<h3>Step 3: Run tests and extract p-values with 95% confidence intervals</h3>
<pre><code class="language-python"># Correlate three survey predictors with satisfaction, including 95% CIs
for col in [&quot;service_quality&quot;, &quot;wait_time_min&quot;, &quot;age&quot;]:
    res = stats.pearsonr(df[col], df[&quot;satisfaction&quot;])
    ci = res.confidence_interval(0.95)
    print(f&quot;{col}: r = {res.statistic:.2f}, 95% CI [{ci.low:.2f}, {ci.high:.2f}], p = {res.pvalue:.3e}&quot;)

# Compare gender satisfaction using Welch''s t-test
fem = df.loc[df[&quot;gender&quot;] == &quot;Female&quot;, &quot;satisfaction&quot;]
male = df.loc[df[&quot;gender&quot;] == &quot;Male&quot;, &quot;satisfaction&quot;]
t_g = stats.ttest_ind(fem, male, equal_var=False)
ci_g = t_g.confidence_interval(0.95)
print(f&quot;Gender Welch t({t_g.df:.2f}) = {t_g.statistic:.2f}, p = {t_g.pvalue:.2f}, 95% CI [{ci_g.low:.2f}, {ci_g.high:.2f}]&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">service_quality: r = 0.61, 95% CI [0.50, 0.70], p = 1.236e-16
wait_time_min: r = -0.46, 95% CI [-0.57, -0.32], p = 4.329e-09
age: r = -0.06, 95% CI [-0.22, 0.10], p = 4.321e-01
Gender Welch t(140.04) = 0.81, p = 0.42, 95% CI [-0.15, 0.37]
</code></pre>
<p><strong>What this tells you:</strong> Every test returns both a p-value and a 95% CI. Where the CI stays clear of zero (<code>service_quality</code> and <code>wait_time_min</code>), <code>p &lt; .001</code>; where the CI spans zero (<code>age</code> and <code>gender</code>), <code>p &gt; .05</code>.</p>
<h3>Step 4: Calculate effect sizes (<code>r²</code> and Cohen''s <em>d</em>)</h3>
<pre><code class="language-python"># Variance shared (r^2) for correlations and Cohen''s d for gender difference
for col in [&quot;service_quality&quot;, &quot;wait_time_min&quot;, &quot;age&quot;]:
    res = stats.pearsonr(df[col], df[&quot;satisfaction&quot;])
    print(f&quot;{col}: r = {res.statistic:.2f}, r^2 = {res.statistic**2:.3f}&quot;)

sp_g = np.sqrt(((len(fem) - 1) * fem.var() + (len(male) - 1) * male.var()) / (len(fem) + len(male) - 2))
print(f&quot;Gender Cohen d = {(fem.mean() - male.mean()) / sp_g:.2f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">service_quality: r = 0.61, r^2 = 0.372
wait_time_min: r = -0.46, r^2 = 0.208
age: r = -0.06, r^2 = 0.004
Gender Cohen d = 0.13
</code></pre>
<p><strong>What this tells you:</strong> Service quality accounts for about 37% of the variance in satisfaction (<code>r² = .372</code>), wait time accounts for about 21% (<code>r² = .208</code>), age shares under 1% (<code>r² = .004</code>), and the gender gap is small (<code>d = 0.13</code>).</p>
<h2>How to read p-values and confidence intervals in SPSS</h2>
<p>SPSS labels p-values <strong><code>Sig.</code></strong> or <strong><code>Sig. (2-tailed)</code></strong> rather than <code>p</code>, and displays <code>.000</code> when a p-value is smaller than <code>.0005</code> (exact wording varies slightly between SPSS versions):</p>
<ul>
<li><strong>Correlations (</strong>Analyze &gt; Correlate &gt; Bivariate<strong>):</strong> Look at the <strong>Correlations</strong> table, row <code>Sig. (2-tailed)</code>. Never write <code>p = .000</code> in your thesis if SPSS prints <code>.000</code>; report <code>p &lt; .001</code>.</li>
<li><strong>Independent t-test (</strong>Analyze &gt; Compare Means &gt; Independent-Samples T Test<strong>):</strong> In the <strong>Independent Samples Test</strong> table, read the <strong>Equal variances not assumed</strong> row (Welch''s test), check <code>Sig. (2-tailed)</code>, and read the <strong>95% Confidence Interval of the Difference</strong> columns (<code>Lower</code> and <code>Upper</code>).</li>
<li><strong>Chi-square (</strong>Analyze &gt; Descriptive Statistics &gt; Crosstabs<strong>):</strong> Look at <code>Asymptotic Significance (2-sided)</code> in the <strong>Chi-Square Tests</strong> table (or <code>Exact Sig.</code> for Fisher''s exact test).</li>
<li><strong>Regression (</strong>Analyze &gt; Regression &gt; Linear<strong>):</strong> Read <code>Sig.</code> in the <strong>ANOVA</strong> table for the overall model and <code>Sig.</code> plus <code>95.0% Confidence Interval for B</code> in the <strong>Coefficients</strong> table.</li>
</ul>
<p>To check how each SPSS procedure runs step by step, see our guides on <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">independent samples t-tests</a>, <a href="https://ceewriting.com/blog/chi-square-test-of-independence">chi-square tests</a>, and <a href="https://ceewriting.com/blog/linear-regression-for-beginners">linear regression</a>.</p>
<h2>Multiple testing and p-hacking</h2>
<p>If you run 20 separate tests where no true effect exists at <code>α = .05</code>, you expect about one false positive (<code>20 × 0.05 = 1</code>) purely by luck. Testing dozens of questionnaire pairs in a giant correlation matrix and reporting only the ones with <code>p &lt; .05</code>—often called <strong>p-hacking</strong> or selective reporting—makes those p-values misleading.</p>
<p>To avoid inflating false positives:
1. Pre-specify your primary hypotheses in Chapter 3 before inspecting the data.
2. Report every planned test, including non-significant ones.
3. When conducting many exploratory comparisons simultaneously, apply a multiple-testing adjustment such as a <strong>Bonferroni</strong> or <strong>Holm</strong> correction (or clearly label exploratory checks as tentative).</p>
<h2>How to report p-values in APA 7 style</h2>
<p>In APA 7 style, follow four formatting conventions:
- Report exact p-values to two or three decimal places (<code>p = .042</code>, <code>p = .24</code>, <code>p = .42</code>).
- Use <code>p &lt; .001</code> when a value is smaller than <code>.001</code>; never write <code>p = .000</code>.
- Omit the leading zero before the decimal point because a p-value cannot exceed 1 (<code>p = .42</code>, not <code>p = 0.42</code>).
- Italicise <em>p</em> and always pair it with the test statistic, degrees of freedom, effect size and confidence interval.</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>A <code>[test name]</code> showed <code>[a statistically significant / no statistically significant]</code> <code>[relationship / difference / association]</code> between <code>[Variable A]</code> and <code>[Variable B]</code>, <code>[test statistic(df) = ..., p = ..., effect size = ..., 95% CI [..., ...]]</code>.</p>
</blockquote>
<p><strong>Filled-in examples from our survey dataset:</strong>
- <em>Significant result:</em> "Service quality was positively correlated with customer satisfaction, <em>r</em>(148) = .61, 95% CI [.50, .70], <em>p</em> &lt; .001."
- <em>Non-significant result:</em> "There was no statistically significant difference in satisfaction between female (<em>M</em> = 3.03, <em>SD</em> = 0.73) and male (<em>M</em> = 2.92, <em>SD</em> = 0.88) respondents, Welch''s <em>t</em>(140.04) = 0.81, <em>p</em> = .42, <em>d</em> = 0.13, 95% CI [−0.15, 0.37]."</p>
<blockquote>
<p><strong>From our consulting desk:</strong> Many postgraduate students contact us worried that a non-significant result (such as p = .24 or p = .42) means their entire dissertation has "failed". In reality, an honest non-significant finding paired with an effect size and confidence interval is often one of the strongest parts of Chapter 4—provided you explain what the interval rules out rather than claiming zero difference.</p>
</blockquote>
<h2>Common misinterpretations of p-values (and how to fix them)</h2>
<p>The comparisons below paraphrase classic misinterpretations documented by <a href="https://doi.org/10.1007/s10654-016-0149-3" target="_blank" rel="noopener">Greenland et al. (2016)</a> (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/" target="_blank" rel="noopener">open-access version on PMC</a>):</p>
<table>
<thead>
<tr>
<th>Common misinterpretation</th>
<th>Why it is wrong</th>
<th>Accurate statement</th>
</tr>
</thead>
<tbody>
<tr>
<td>"<code>p = .03</code> means there is a 3% chance the null hypothesis is true."</td>
<td>A p-value assumes the null model is true; it is not the probability of the hypothesis.</td>
<td>"If the null model and all assumptions held, data this extreme would occur about 3% of the time."</td>
</tr>
<tr>
<td>"<code>p = .03</code> means a 97% chance my theory is right."</td>
<td><code>1 − p</code> does not give the probability that the alternative hypothesis is true.</td>
<td>"The data show moderate incompatibility with the null model under our model assumptions."</td>
</tr>
<tr>
<td>"<code>p &lt; .001</code> proves a huge, important effect."</td>
<td>Large samples make tiny effects yield very small p-values.</td>
<td>"The data are incompatible with zero effect, and the effect size (<em>r</em> = .61) shows its magnitude."</td>
</tr>
<tr>
<td>"<code>p = .42</code> proves there is zero difference between men and women."</td>
<td>Failing to reject the null can reflect limited precision rather than zero true difference.</td>
<td>"We found no statistically significant difference (<em>p</em> = .42; 95% CI [−0.15, 0.37])."</td>
</tr>
<tr>
<td>"<code>p &lt; .05</code> proves X causes Y."</td>
<td>Statistical significance says nothing about confounding or study design.</td>
<td>"In this cross-sectional survey, X is associated with Y; causal inference requires stronger design assumptions."</td>
</tr>
<tr>
<td>"SPSS printed <code>.000</code>, so <code>p = 0</code>."</td>
<td>SPSS rounds values under <code>.0005</code> to <code>.000</code>; p-values are never literally zero.</td>
<td>"Report <code>p &lt; .001</code> whenever software prints <code>.000</code> or scientific notation below <code>.001</code>."</td>
</tr>
</tbody>
</table>
<h2>Frequently asked questions</h2>
<h3>What does p &lt; 0.05 mean in simple terms?</h3>
<p>It means that if the null hypothesis and all model assumptions were true, data at least as extreme as yours would occur less than 5% of the time. Under a pre-specified <code>α = .05</code> threshold, researchers treat this as statistically significant evidence against the null model, though it never proves your alternative hypothesis.</p>
<h3>Is a smaller p-value a stronger effect?</h3>
<p>Not necessarily. A p-value depends on both the size of the effect and the sample size. A tiny correlation such as <code>r = 0.15</code> can produce <code>p = .429</code> with 30 participants and <code>p = .009</code> with 300 participants. Always check effect sizes like <em>r</em>, Cohen''s <em>d</em>, or regression slopes to judge practical strength.</p>
<h3>What should I write if my result is not significant?</h3>
<p>State that there was no statistically significant evidence of an effect or difference, then report the exact p-value, effect size and 95% confidence interval. Never write that your data proved "no difference" or "no relationship", because a wide interval like <code>[−0.15, 0.37]</code> can still include modest real-world effects.</p>
<h3>Should I report exact p-values or just p &lt; .05?</h3>
<p>Report exact p-values to two or three decimal places (such as <code>p = .042</code> or <code>p = .24</code>), and write <code>p &lt; .001</code> only when the value is smaller than <code>.001</code>. Exact p-values let readers and future meta-analysts see how strong the incompatibility with the null model really is rather than losing precision behind a cutoff.</p>
<h3>What is the difference between a p-value and a confidence interval?</h3>
<p>A p-value measures how compatible your data are with one specific null value, usually zero, without telling you how large the effect might be. A 95% confidence interval gives a plausible range of effect sizes compatible with your data and shows both the direction and precision of your estimate.</p>
<h2>Key takeaways</h2>
<ul>
<li>A p-value gauges how compatible your data are with a null model—never the probability that your hypothesis is true or false.</li>
<li>Because sample size shrinks p-values without changing the effect itself, never equate <code>p &lt; .001</code> with a large or important finding.</li>
<li>A non-significant p-value (<code>p &gt; .05</code>) does not prove "no effect"; report the confidence interval so readers see the plausible range.</li>
<li>Always pair exact p-values (or <code>p &lt; .001</code> when SPSS prints <code>.000</code>) with an effect size, degrees of freedom and a 95% CI.</li>
<li>Pre-specify tests before running analyses and report every hypothesis honestly to avoid p-hacking.</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Decision guide: <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">How to Choose the Right Statistical Test for Your Research Data</a></li>
<li>Correlation: <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman Correlation: Which Should You Use?</a></li>
<li>Group comparisons: <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent Samples T-Test Explained: Welch vs Student''s T-Test</a></li>
<li>Categorical data: <a href="https://ceewriting.com/blog/chi-square-test-of-independence">Chi-Square Test of Independence: A Step-by-Step Guide</a></li>
<li>Prediction: <a href="https://ceewriting.com/blog/linear-regression-for-beginners">Linear Regression for Beginners: Simple and Multiple Regression Explained</a></li>
</ul>
<p>Not sure how to interpret or word your results? We can review your Chapter 4 and make sure your findings are reported accurately, with effect sizes and confidence intervals — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to speak with our team.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/how-to-interpret-p-values-featured.webp',
  'How to Interpret P-Values Correctly (Without Overclaiming)',
  'What does a p-value really mean? Learn how to interpret p-values correctly, avoid common mistakes, and report effect sizes and confidence intervals.',
  'how to interpret p-values',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'P-Values', 'Statistical Significance', 'Effect Size', 'Confidence Intervals', 'Research Methods']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'Pearson vs Spearman Correlation: Which One Should You Use?',
  'pearson-vs-spearman-correlation',
  '<p>You want to check if two survey items move together—say, service quality and satisfaction, or long wait times and lower scores. Open SPSS or Python, and you see two main correlation choices: <strong>Pearson</strong> and <strong>Spearman</strong>.</p>
<p>Choosing between <strong>Pearson vs Spearman correlation</strong> truly matters. Our practice survey shows one pair where both give almost the same number, and a second pair where skew pulls them apart. By the end of this guide, you will know when to pick each test, how to run both in Python and SPSS, and how to report <em>r</em> and <em>ρ</em> in APA style.</p>
<blockquote>
<p><strong>Quick answer:</strong> Pearson''s <em>r</em> measures the strength and direction of a straight-line relationship between two numeric variables. Spearman''s <em>ρ</em> (rho) converts scores into ranks first, so it measures any consistently rising or falling (monotonic) relationship and works better for ordinal scales, skewed data and outliers.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- What correlation coefficients tell you—and why association never proves causation.
- How Pearson and Spearman differ, in a side-by-side comparison table.
- Why Likert-scale choices, skewed distributions and outliers determine when to switch to Spearman.
- How to run both correlations in Google Colab and SPSS, interpret effect sizes (<code>r²</code>) and report APA tables.</p>
<p><em>Practice along: every example uses our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> and check our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>What is correlation?</h2>
<p><strong>Correlation</strong> summarises how strongly two variables move together using a single number between <code>−1.00</code> and <code>+1.00</code>:
- <strong>Positive values (<code>&gt; 0</code>):</strong> As one variable increases, the other tends to increase too.
- <strong>Negative values (<code>&lt; 0</code>):</strong> As one variable increases, the other tends to decrease.
- <strong>Zero (<code>0</code>):</strong> There is no linear (for Pearson) or monotonic (for Spearman) trend between the variables.</p>
<p>Notice one crucial boundary: <strong>correlation does not prove causation</strong>. Even a strong correlation between service quality and satisfaction in a cross-sectional survey only shows that the two variables are associated; it does not prove that changing one directly caused the other. If you are still deciding whether correlation or another test fits your hypothesis, read our guide on <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">how to choose the right statistical test</a>.</p>
<h2>Pearson vs Spearman correlation at a glance</h2>
<p>Mathematically, Spearman''s rank correlation is simply Pearson''s formula applied to the <strong>ranks</strong> of your observations rather than their raw values, as <a href="https://doi.org/10.1037/met0000079" target="_blank" rel="noopener">de Winter, Gosling and Potter (2016)</a> describe when comparing both estimators across distributions.</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Pearson correlation (<em>r</em>)</th>
<th>Spearman rank correlation (<em>ρ</em> or <em>r</em><sub>s</sub>)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Data type</strong></td>
<td>Continuous numeric (interval or ratio, or validated multi-item Likert composites)</td>
<td>Ordinal, single Likert items, or skewed/non-normal numeric variables</td>
</tr>
<tr>
<td><strong>Relationship shape</strong></td>
<td>Straight-line (linear) relationships</td>
<td>Any consistently increasing or decreasing (monotonic) relationship, curved or straight</td>
</tr>
<tr>
<td><strong>Sensitivity to outliers</strong></td>
<td>High—extreme scores pull the line and inflate or shrink <em>r</em></td>
<td>Low—extreme scores only occupy the top or bottom rank</td>
</tr>
<tr>
<td><strong>Distributional assumption</strong></td>
<td>Roughly linear, no extreme outliers; approximate normality aids inference</td>
<td>No normality requirement; relies on independent pairs and monotonic trend</td>
</tr>
<tr>
<td><strong>Symbol in APA</strong></td>
<td><em>r</em></td>
<td><em>r</em><sub>s</sub> (or <em>ρ</em>)</td>
</tr>
<tr>
<td><strong>Typical thesis use</strong></td>
<td>Two validated multi-item scale totals (<code>service_quality</code> and <code>satisfaction</code>)</td>
<td>Single 1–5 Likert items, skewed durations (<code>wait_time_min</code>), or ranked scores</td>
</tr>
</tbody>
</table>
<h2>When should you use Spearman instead of Pearson?</h2>
<p>Switch to <strong>Spearman''s <em>ρ</em></strong> whenever at least one of these four conditions appears in your dataset:</p>
<ol>
<li><strong>Ordinal variables or single Likert items:</strong> If you correlate a single 1–5 questionnaire item (<code>sat1</code>) with another single item, the gaps between points are not guaranteed equal, so ranks are safer than raw means. (By contrast, <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman, 2010</a> notes that parametric methods work well on validated multi-item composite averages—see our upcoming guide on <a href="https://ceewriting.com/blog/analyse-survey-data-python-likert-scale">analysing Likert-scale data</a>.)</li>
<li><strong>Noticeably skewed distributions:</strong> Variables like waiting time, income, or spending often bunch near zero with a long tail of high values. In our survey, <code>wait_time_min</code> ranges from <code>0.7</code> to <code>70.0</code> minutes (mean <code>18.11</code>, median <code>15.60</code>, Shapiro–Wilk <code>W = .921, p &lt; .001</code>).</li>
<li><strong>Extreme outliers:</strong> A handful of unusually high or low scores can exaggerate Pearson''s <em>r</em> or drag it down. Notice that Spearman''s <em>ρ</em> and the <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Mann–Whitney U test</a> share the same rank-based idea: both protect your analysis from skewed values.</li>
<li><strong>Curved but monotonic relationships:</strong> When Y rises steadily as X increases—just not along a straight ruler line—Spearman captures the consistent upward trend better than Pearson.</li>
</ol>
<figure>
  <img src="/images/spearman-rank-order-illustration.webp" alt="Minimal illustration of runners wearing plain rank ribbons, representing how Spearman correlation converts raw scores into ranks" width="1200" height="900" loading="lazy" />
  <figcaption>Spearman''s correlation replaces raw scores with their rank order before measuring association.</figcaption>
</figure>

<h2>Assumptions and how to check them</h2>
<p>Before trusting either coefficient, check four practical assumptions:</p>
<ol>
<li><strong>Paired, independent observations:</strong> Each row represents one participant with measurements on both X and Y.</li>
<li><strong>Correct relationship shape (scatter plot check):</strong> Always plot your data first. A U-shaped curve can give <em>both</em> <code>r ≈ 0</code> and <code>ρ ≈ 0</code> even when X and Y are strongly related!</li>
<li><strong>Normality and skew (for Pearson inference):</strong> Inspect histograms and run a Shapiro–Wilk test. In our data, <code>service_quality</code> (<code>W = .985, p = .095</code>) and <code>satisfaction</code> (<code>W = .985, p = .094</code>) show no strong departure from normality, whereas <code>wait_time_min</code> (<code>W = .921, p &lt; .001</code>) and <code>age</code> (<code>W = .977, p = .014</code>) deviate from normality.</li>
<li><strong>No extreme outliers pulling Pearson''s line:</strong> Check scatter plots and boxplots before reporting Pearson''s <em>r</em>.</li>
</ol>
<h2>How to run Pearson and Spearman correlation in Python (Google Colab)</h2>
<p>Upload <code>ceewriting_customer_survey.csv</code> into Google Colab (see our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>) and run each short block below using <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> and pandas.</p>
<h3>Step 1: Load the data</h3>
<pre><code class="language-python">import pandas as pd

# Load the practice survey dataset
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
print(df[[&quot;service_quality&quot;, &quot;price_fairness&quot;, &quot;wait_time_min&quot;, &quot;age&quot;, &quot;satisfaction&quot;]].head(3))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">   service_quality  price_fairness  wait_time_min  age  satisfaction
0              4.2            3.00            6.7   50          2.75
1              3.4            3.00           27.9   39          3.50
2              3.8            3.67           31.8   32          3.75
</code></pre>
<p><strong>What this tells you:</strong> Every respondent has numeric values for the composite scales (<code>service_quality</code>, <code>price_fairness</code>, <code>satisfaction</code>) plus <code>wait_time_min</code> and <code>age</code>. Before computing composite scales on your own survey, always check internal consistency with Cronbach''s alpha (our scales score <code>.88</code>, <code>.78</code>, and <code>.83</code>).</p>
<h3>Step 2: Check normality assumptions</h3>
<pre><code class="language-python">from scipy import stats

# Shapiro-Wilk normality check for each numeric variable
for col in [&quot;service_quality&quot;, &quot;satisfaction&quot;, &quot;wait_time_min&quot;, &quot;age&quot;]:
    w, p = stats.shapiro(df[col])
    print(f&quot;{col}: W = {w:.3f}, p = {p:.3f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">service_quality: W = 0.985, p = 0.095
satisfaction: W = 0.985, p = 0.094
wait_time_min: W = 0.921, p = 0.000
age: W = 0.977, p = 0.014
</code></pre>
<p><strong>What this tells you:</strong> Service quality (<code>p = .095</code>) and satisfaction (<code>p = .094</code>) look roughly symmetric, so Pearson''s <em>r</em> is appropriate. Waiting time (<code>W = .921, p &lt; .001</code>) is clearly right-skewed, warning us to compute Spearman''s <em>ρ</em> alongside Pearson.</p>
<h3>Step 3: Run Pearson and Spearman correlations</h3>
<pre><code class="language-python"># Linear pair: service quality and satisfaction (Pearson)
r = stats.pearsonr(df[&quot;service_quality&quot;], df[&quot;satisfaction&quot;])
ci = r.confidence_interval()
print(f&quot;Service quality (Pearson): r = {r.statistic:.4f}, p = {r.pvalue:.3e}, 95% CI [{ci.low:.3f}, {ci.high:.3f}]&quot;)

# Skewed pair: wait time and satisfaction (Spearman)
rho = stats.spearmanr(df[&quot;wait_time_min&quot;], df[&quot;satisfaction&quot;])
print(f&quot;Wait time (Spearman): rho = {rho.statistic:.4f}, p = {rho.pvalue:.3e}&quot;)

# Non-significant pair: age and satisfaction (Pearson)
r_age = stats.pearsonr(df[&quot;age&quot;], df[&quot;satisfaction&quot;])
ci_age = r_age.confidence_interval()
print(f&quot;Age (Pearson): r = {r_age.statistic:.4f}, p = {r_age.pvalue:.3f}, 95% CI [{ci_age.low:.3f}, {ci_age.high:.3f}]&quot;)

# Quick Spearman correlation matrix across numeric variables
print(df[[&quot;service_quality&quot;, &quot;price_fairness&quot;, &quot;wait_time_min&quot;, &quot;satisfaction&quot;]].corr(method=&quot;spearman&quot;).round(2))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Service quality (Pearson): r = 0.6096, p = 1.236e-16, 95% CI [0.498, 0.701]
Wait time (Spearman): rho = -0.3942, p = 6.019e-07
Age (Pearson): r = -0.0646, p = 0.432, 95% CI [-0.223, 0.097]
                 service_quality  price_fairness  wait_time_min  satisfaction
service_quality             1.00            0.29          -0.23          0.59
price_fairness              0.29            1.00          -0.21          0.30
wait_time_min              -0.23           -0.21           1.00         -0.39
satisfaction                0.59            0.30          -0.39          1.00
</code></pre>
<p><strong>What this tells you:</strong> Higher service quality strongly accompanies higher satisfaction (<code>r = .61, p &lt; .001</code>). Notice that the Spearman matrix gives <code>ρ = .59</code> for service quality—almost identical to Pearson—whereas for skewed wait time, Spearman is <code>ρ = −.39</code> (<code>p &lt; .001</code>) while Pearson is <code>r = −.46</code>. Meanwhile, age shows virtually no linear relationship with satisfaction (<code>r = −.06, p = .432</code>).</p>
<figure>
  <img src="/images/pearson-correlation-scatter-service-quality.webp" alt="Scatter plot showing a positive relationship between service quality and satisfaction scores, Pearson r = 0.61 and Spearman rho = 0.59, n = 150" width="1600" height="1000" loading="lazy" />
  <figcaption>When the relationship is roughly linear, Pearson and Spearman agree closely.</figcaption>
</figure>

<h3>Step 4: Calculate the effect size (<code>r²</code>)</h3>
<pre><code class="language-python"># Coefficient of determination (r squared)
r_wait = stats.pearsonr(df[&quot;wait_time_min&quot;], df[&quot;satisfaction&quot;])
print(&quot;Service quality r^2:&quot;, round(r.statistic ** 2, 3))
print(&quot;Wait time Pearson r^2:&quot;, round(r_wait.statistic ** 2, 3))
print(&quot;Age r^2:&quot;, round(r_age.statistic ** 2, 4))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Service quality r^2: 0.372
Wait time Pearson r^2: 0.208
Age r^2: 0.0042
</code></pre>
<p><strong>What this tells you:</strong> Squaring Pearson''s <em>r</em> gives <code>r²</code>, the proportion of variance shared between the two variables—about <code>37%</code> for service quality and satisfaction, <code>21%</code> for waiting time and satisfaction, and only <code>0.4%</code> (<code>r² = .004</code>) for age.</p>
<figure>
  <img src="/images/spearman-correlation-wait-time-satisfaction.webp" alt="Scatter plot showing satisfaction falling as wait time rises, with most wait times under 30 minutes; Pearson r = −0.46, Spearman rho = −0.39" width="1600" height="1000" loading="lazy" />
  <figcaption>Wait time is right-skewed, so the rank-based Spearman correlation is the safer summary.</figcaption>
</figure>

<h2>How to run Pearson and Spearman correlation in SPSS</h2>
<p>In IBM SPSS Statistics (menu wording can vary slightly across versions):</p>
<ol>
<li>Click <strong>Analyze &gt; Correlate &gt; Bivariate</strong>.</li>
<li>Move your numeric or ordinal variables (<code>service_quality</code>, <code>wait_time_min</code>, <code>age</code>, <code>satisfaction</code>) into the <strong>Variables</strong> box.</li>
<li>Under <strong>Correlation Coefficients</strong>, tick <strong>Pearson</strong> and/or <strong>Spearman</strong> (ticking both lets you inspect whether skewness changes the estimate).</li>
<li>Keep <strong>Two-tailed</strong> selected under <strong>Test of Significance</strong>, and tick <strong>Flag significant correlations</strong> if helpful, then click <strong>OK</strong>.</li>
<li><strong>Which table and rows to read:</strong> Look at the <strong>Correlations</strong> output table (or <strong>Nonparametric Correlations</strong> table for Spearman). For each pair, read three lines inside the cell:
   - <code>Pearson Correlation</code> (or <code>Correlation Coefficient</code> for Spearman''s <em>ρ</em>).
   - <code>Sig. (2-tailed)</code> (your p-value; remember <code>.000</code> in SPSS means <code>p &lt; .001</code>).
   - <code>N</code> (the number of valid pairs, here <code>150</code>).</li>
</ol>
<h2>How to interpret correlation results</h2>
<p>A correlation printout gives three things you must interpret together rather than reading only <code>p &lt; .05</code> (for the full reasoning, see <a href="https://ceewriting.com/blog/how-to-interpret-p-values">how to interpret p-values</a>):</p>
<ol>
<li><strong>Strength (Cohen''s benchmarks with context):</strong> Cohen (1988) suggested <code>.10</code> (small), <code>.30</code> (medium), and <code>.50</code> (large) for behavioural research, though discipline norms vary. Our <code>service_quality</code> correlation (<code>r = .61</code>) is large, <code>wait_time_min</code> (<code>ρ = −.39</code>) is moderate-to-medium, and <code>age</code> (<code>r = −.06</code>) is tiny.</li>
<li><strong>Shared variance (<code>r²</code>):</strong> Squaring <code>r = .61</code> yields <code>r² = .37</code>, meaning roughly 37% of the variation in satisfaction aligns linearly with service quality.</li>
<li><strong>Confidence interval (precision) and non-significant pairs:</strong> For service quality, the 95% CI <code>[.50, .70]</code> stays far above zero, confirming a substantial positive link. By contrast, age yields <code>r = −.06, p = .43</code> (Spearman <code>ρ = −.04, p = .61</code>) with a 95% CI <code>[−.22, .10]</code> that spans zero. That does not "prove age has zero effect"; it means our <code>n = 150</code> sample shows no statistically significant relationship and remains compatible with weak links in either direction.</li>
</ol>
<h2>How to report correlation in APA style</h2>
<p>Always report degrees of freedom (<code>df = N − 2 = 148</code>), the correlation coefficient rounded to two decimal places without a leading zero, the 95% CI (for Pearson), and the exact p-value (or <code>p &lt; .001</code>).</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>A <code>[Pearson / Spearman]</code> correlation was computed to assess the relationship between <code>[Variable X]</code> and <code>[Variable Y]</code>. There was a <code>[positive / negative / non-significant]</code> correlation between the two variables, <code>[r / r_s](df) = ..., 95% CI [..., ...], p = ...</code>.</p>
</blockquote>
<p><strong>Filled-in examples from our survey:</strong>
- <em>Significant linear pair (Pearson):</em> "Service quality was positively correlated with satisfaction, <em>r</em>(148) = .61, 95% CI [.50, .70], <em>p</em> &lt; .001."
- <em>Significant skewed pair (Spearman):</em> "Because wait time was positively skewed (Shapiro–Wilk <em>W</em> = .92, <em>p</em> &lt; .001), a Spearman correlation was used: wait time was negatively correlated with satisfaction, <em>r</em><sub>s</sub>(148) = −.39, <em>p</em> &lt; .001."
- <em>Non-significant pair:</em> "Age was not significantly correlated with satisfaction, <em>r</em>(148) = −.06, 95% CI [−.22, .10], <em>p</em> = .43."</p>
<table>
<thead>
<tr>
<th>Variable</th>
<th><em>M</em></th>
<th><em>SD</em></th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
</tr>
</thead>
<tbody>
<tr>
<td>1. Service quality</td>
<td>3.39</td>
<td>0.81</td>
<td>—</td>
<td>.29**</td>
<td>−.23**</td>
<td>.59**</td>
</tr>
<tr>
<td>2. Price fairness</td>
<td>3.16</td>
<td>0.81</td>
<td></td>
<td>—</td>
<td>−.21*</td>
<td>.30**</td>
</tr>
<tr>
<td>3. Wait time (min)</td>
<td>18.11</td>
<td>12.67</td>
<td></td>
<td></td>
<td>—</td>
<td>−.39**</td>
</tr>
<tr>
<td>4. Satisfaction</td>
<td>2.97</td>
<td>0.81</td>
<td></td>
<td></td>
<td></td>
<td>—</td>
</tr>
</tbody>
</table>
<p><em>Note:</em> Values above the diagonal show Spearman''s <em>r</em><sub>s</sub> (<code>n = 150</code>); * <em>p</em> &lt; .05, ** <em>p</em> &lt; .001.</p>
<blockquote>
<p><strong>From our consulting desk:</strong> In student drafts, we often see Pearson''s <em>r</em> used on single 5-point Likert items or skewed wait-time and income columns. Running Pearson and Spearman side by side—as we did above—answers supervisor questions fast and shows clearly when skew pulls the straight-line fit.</p>
</blockquote>
<h2>Common mistakes students make with correlation</h2>
<ol>
<li><strong>Skipping the scatter plot.</strong> <em>The fix:</em> Plot X against Y before running a test so curved (non-monotonic) patterns or single wild outliers do not fool you.</li>
<li><strong>Claiming correlation proves causation.</strong> <em>The fix:</em> Write "was positively associated with" or "correlated with", not "caused" or "increased", unless you ran a controlled experiment.</li>
<li><strong>Using Pearson on a single 1–5 Likert item without justification.</strong> <em>The fix:</em> Average validated multi-item scales first, or report Spearman''s <em>ρ</em> for single ordinal questionnaire items.</li>
<li><strong>Reporting only the p-value without <code>r</code> or <code>ρ</code>.</strong> <em>The fix:</em> Always report the coefficient, <code>df</code>, and 95% CI (for Pearson), because <code>p &lt; .001</code> alone hides whether the link is strong or weak.</li>
<li><strong>Correlating a composite score with one of its own items.</strong> <em>The fix:</em> Never correlate <code>service_quality</code> against <code>sq1</code>, because <code>sq1</code> is part of the total and artificially inflates the correlation.</li>
<li><strong>Running a huge correlation matrix and spotlighting only significant cells.</strong> <em>The fix:</em> Test only pre-specified hypotheses and report non-significant findings (such as <code>age</code> here) transparently.</li>
</ol>
<h2>Correlation vs regression: which do you need next?</h2>
<p>Correlation treats both variables symmetrically: <code>corr(X, Y)</code> equals <code>corr(Y, X)</code>, and it tells you nothing about how many satisfaction points you gain per minute shaved off waiting time. When you want to <strong>predict</strong> an outcome from one or several variables simultaneously—while controlling for the others—move to our guide on <a href="https://ceewriting.com/blog/linear-regression-for-beginners">linear regression for beginners</a>.</p>
<h2>Frequently asked questions</h2>
<h3>Can I use Pearson correlation for Likert scale data?</h3>
<p>Yes, if you average several reliable Likert items into a composite score without severe skew or extreme outliers, as <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed. For a single Likert item—which is strictly ordinal—or when composite scores are noticeably skewed, Spearman''s <em>ρ</em> is the safer choice.</p>
<h3>What is a good correlation coefficient?</h3>
<p>Cohen (1988) suggested rough benchmarks for behavioural research: <code>.10</code> is small, <code>.30</code> is medium, and <code>.50</code> is large. However, what counts as "good" depends heavily on your discipline—for instance, <code>r = .30</code> can be meaningful in complex human surveys, while engineering measurements often expect much higher values.</p>
<h3>What is the difference between correlation and regression?</h3>
<p>Correlation gives a single symmetric number from <code>−1</code> to <code>+1</code> showing how strongly two variables move together, without distinguishing predictor from outcome. Regression treats one variable as the outcome and estimates a predictive equation showing how much the outcome changes per one-unit increase in each predictor.</p>
<h3>What sample size do I need for correlation?</h3>
<p>Small samples produce wide confidence intervals and unstable estimates. While you can calculate a correlation on 20 or 30 people, a sample of at least 85 to 150 respondents gives reasonable precision for medium-sized relationships; run a formal power calculation before collecting data.</p>
<h3>How do I report Spearman''s rho in APA style?</h3>
<p>State the variables, the degrees of freedom (<code>N − 2</code>) in parentheses, the symbol <em>r</em><sub>s</sub> (or <em>ρ</em>), the coefficient rounded to two decimal places without a leading zero, and the exact p-value (or <code>p &lt; .001</code>). For example: wait time was negatively correlated with satisfaction, <em>r</em><sub>s</sub>(148) = −.39, <em>p</em> &lt; .001.</p>
<h2>Key takeaways</h2>
<ul>
<li>Pearson''s <em>r</em> measures straight-line relationships on numeric data; Spearman''s <em>ρ</em> measures monotonic rank-order relationships and handles ordinal or skewed data safely.</li>
<li>In our survey (<code>n = 150</code>), both agree on symmetric scales (<code>service_quality</code>: <code>r = .61</code>, <code>ρ = .59</code>), whereas skewness separates them on <code>wait_time_min</code> (<code>r = −.46</code>, <code>ρ = −.39</code>).</li>
<li>Always inspect a scatter plot and Shapiro–Wilk test first, and never infer causation from a correlation.</li>
<li>Report the coefficient, <code>df</code>, <code>r²</code> (where appropriate), confidence interval and exact p-value—including non-significant pairs like <code>age</code> (<code>r = −.06, p = .43</code>).</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Decision guide: <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">How to Choose the Right Statistical Test for Your Research Data</a></li>
<li>Prediction: <a href="https://ceewriting.com/blog/linear-regression-for-beginners">Linear Regression for Beginners: Simple and Multiple Regression Explained</a></li>
<li>Rank-based group comparisons: <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent Samples T-Test Explained: Welch vs Student''s T-Test</a></li>
<li>Interpreting results: <a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to Interpret P-Values Correctly (and What They Don''t Tell You)</a></li>
</ul>
<p>Running correlations for your hypotheses and unsure whether to use Pearson or Spearman? We can check your data, run the analysis and help you write it up correctly — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to get started.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/pearson-vs-spearman-correlation-featured.webp',
  'Pearson vs Spearman Correlation: Which Should You Use?',
  'Pearson or Spearman correlation? Learn when to use each, how to run them in Python and SPSS, and how to report r and rho in APA style, with real examples.',
  'pearson vs spearman correlation',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'Correlation', 'Pearson', 'Spearman']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'Independent Samples T-Test Explained: Welch vs Student''s T-Test',
  'independent-samples-t-test-welch',
  '<p>Comparing two separate groups—such as repeat customers versus first-time buyers, or male versus female respondents—is one of the most common tasks in Chapter 4. Many older textbooks tell you to run Levene''s test first and then choose between two rows in SPSS, which leaves students unsure which row to report when <code>p</code> hovers near <code>.05</code>.</p>
<p>Using an <strong>independent samples t-test</strong> is far simpler once you follow modern statistical guidance: default to <strong>Welch''s t-test</strong>, which SPSS already prints right below Student''s t-test. By the end of this guide, you will know why Welch''s version is safer, how to run and interpret both a significant and a non-significant comparison in Python and SPSS, and how to report Cohen''s <em>d</em> in APA style.</p>
<blockquote>
<p><strong>Quick answer:</strong> An independent samples t-test compares the average of one numeric outcome between two separate groups. Use <strong>Welch''s t-test</strong> by default rather than Student''s t-test, because Welch does not assume equal group variances and loses almost no statistical power when variances happen to be equal.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- What an independent samples t-test checks and how to write its null hypothesis cleanly.
- Why statisticians recommend Welch''s t-test over the traditional "Levene''s test, then decide" rule.
- How to run Welch''s t-test, Cohen''s <em>d</em> and Mann–Whitney <em>U</em> in Google Colab and SPSS.
- How to report both significant and non-significant group comparisons in APA style.</p>
<p><em>Practice along: every example uses our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> and read our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>What does an independent samples t-test do?</h2>
<p>An <strong>independent samples t-test</strong> checks whether the mean of a numeric variable differs significantly between two unrelated groups. In plain words, it asks: <em>is the gap between the two sample averages larger than we would expect from ordinary sampling variation if the two population means were equal?</em></p>
<p>For our practice survey (<code>n = 150</code>), we compare composite satisfaction scores (<code>1–5</code> scale) in two separate tests:
- <strong>Repeat customer status (<code>Yes</code>, <code>n = 52</code> vs <code>No</code>, <code>n = 98</code>):</strong> Null hypothesis: repeat and non-repeat customers have equal mean satisfaction in the population.
- <strong>Gender (<code>Female</code>, <code>n = 77</code> vs <code>Male</code>, <code>n = 73</code>):</strong> Null hypothesis: female and male respondents have equal mean satisfaction in the population.</p>
<p>Notice that the two groups do <strong>not</strong> need equal sample sizes (<code>52</code> vs <code>98</code> works cleanly), and the outcome should be numeric (or a validated multi-item Likert composite score, as supported by <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman, 2010</a>—see <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">how to choose the right statistical test</a>).</p>
<h2>Student''s vs Welch''s t-test: why Welch is the safer default</h2>
<p>Most university guides teach a two-step habit: run Levene''s test for equality of variances; if <code>p &gt; .05</code>, report Student''s t-test; if <code>p &lt; .05</code>, switch to Welch''s t-test.</p>
<p>As <a href="https://doi.org/10.5334/irsp.82" target="_blank" rel="noopener">Delacre, Lakens and Leys (2017)</a> showed, that two-step conditional rule actually hurts false-positive control, especially when group sizes are unequal. Instead, using <strong>Welch''s t-test</strong> directly every time preserves Type I error control when spreads differ and performs virtually identically to Student''s t-test when spreads are equal.</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Student''s t-test</th>
<th>Welch''s t-test (recommended default)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Variance assumption</strong></td>
<td>Assumes both groups have equal population variances</td>
<td>Does <strong>not</strong> assume equal variances</td>
</tr>
<tr>
<td><strong>Degrees of freedom (<code>df</code>)</strong></td>
<td>Exact integer: <code>n₁ + n₂ − 2</code> (here <code>148</code>)</td>
<td>Adjusted (Welch–Satterthwaite), often decimal (here <code>127.16</code>)</td>
</tr>
<tr>
<td><strong>When it misleads</strong></td>
<td>Unreliable p-values when variances and sample sizes both differ</td>
<td>Robust across equal and unequal variances</td>
</tr>
<tr>
<td><strong>SPSS output row</strong></td>
<td><code>Equal variances assumed</code></td>
<td><code>Equal variances not assumed</code></td>
</tr>
<tr>
<td><strong>Python (<code>scipy.stats.ttest_ind</code>)</strong></td>
<td><code>equal_var=True</code></td>
<td><code>equal_var=False</code></td>
</tr>
</tbody>
</table>
<figure>
  <img src="/images/unequal-variance-bell-curves.webp" alt="Minimal illustration of two overlapping bell curves with different widths, representing groups with unequal variances" width="1200" height="900" loading="lazy" />
  <figcaption>Welch''s t-test allows the two groups to have different spreads rather than forcing equal variances.</figcaption>
</figure>

<p>Look at our repeat-customer comparison to see why this matters: in SPSS''s mean-centred Levene''s test, <code>F = 3.70, p = .056</code>—barely above <code>.05</code>! Under the old rule, someone might pick Student''s t-test (<code>t(148) = 6.91</code>) even though the two standard deviations (<code>0.59</code> vs <code>0.76</code>) visibly differ. Reporting Welch''s test (<code>t(127.16) = 7.44, p &lt; .001</code>) handles that unequal spread cleanly without playing guessing games at <code>p = .056</code>. (If your supervisor specifically asks to see Levene''s result, simply include it in a brief parenthetical note.)</p>
<h2>What are the assumptions, and how do you check them?</h2>
<p>Check four conditions before running an <strong>independent samples t-test</strong>:</p>
<ol>
<li><strong>Independence of observations:</strong> Different people belong to each group; nobody appears in both groups. If you measured the same respondents before and after an intervention, use a paired test instead (paired <em>t</em>-test (also summarised in our <a href="https://ceewriting.com/tools/statistical-test-selector">statistical test selector</a>)).</li>
<li><strong>Numeric (interval or ratio) outcome:</strong> The outcome (<code>satisfaction</code>) is measured on a continuous or validated composite scale rather than unordered categories.</li>
<li><strong>No extreme outliers pulling the mean:</strong> Inspect boxplots or dot plots within each group so one bizarre typo does not distort the group average.</li>
<li><strong>Approximate normality within each group:</strong> Inspect histograms, Q–Q plots, or Shapiro–Wilk checks per group. With larger groups, Welch''s t-test tolerates mild non-normality fairly well; if data are severely skewed or come from a single ordinal Likert item, switch to the <strong>Mann–Whitney <em>U</em> test</strong>.</li>
</ol>
<h2>How to run an independent samples t-test in Python (Google Colab)</h2>
<p>Upload <code>ceewriting_customer_survey.csv</code> to Colab (see our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>) and run each short block below using <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a> and pandas.</p>
<h3>Step 1: Load the data</h3>
<pre><code class="language-python">import pandas as pd

# Load the practice survey dataset and split satisfaction by repeat status
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
yes = df.loc[df[&quot;repeat_customer&quot;] == &quot;Yes&quot;, &quot;satisfaction&quot;]
no = df.loc[df[&quot;repeat_customer&quot;] == &quot;No&quot;, &quot;satisfaction&quot;]
print(&quot;Repeat = Yes:&quot;, yes.agg([&quot;count&quot;, &quot;mean&quot;, &quot;std&quot;]).round(2).to_dict())
print(&quot;Repeat = No:&quot;, no.agg([&quot;count&quot;, &quot;mean&quot;, &quot;std&quot;]).round(2).to_dict())
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Repeat = Yes: {''count'': 52.0, ''mean'': 3.52, ''std'': 0.59}
Repeat = No: {''count'': 98.0, ''mean'': 2.68, ''std'': 0.76}
</code></pre>
<p><strong>What this tells you:</strong> The 52 repeat customers average <code>3.52</code> (<code>SD = 0.59</code>), noticeably higher and slightly tighter in spread than the 98 non-repeat customers (<code>M = 2.68, SD = 0.76</code>).</p>
<h3>Step 2: Check assumptions (normality and Levene''s test)</h3>
<pre><code class="language-python">from scipy import stats

# Check normality inside each group
for grp_name, series in [(&quot;Yes&quot;, yes), (&quot;No&quot;, no)]:
    w, p = stats.shapiro(series)
    print(f&quot;Shapiro {grp_name}: W = {w:.3f}, p = {p:.3f}&quot;)

# Mean-centred Levene''s test (matches SPSS)
lev_mean = stats.levene(yes, no, center=&quot;mean&quot;)
print(f&quot;Levene (mean-centred): F = {lev_mean.statistic:.2f}, p = {lev_mean.pvalue:.3f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Shapiro Yes: W = 0.956, p = 0.051
Shapiro No: W = 0.983, p = 0.228
Levene (mean-centred): F = 3.70, p = 0.056
</code></pre>
<p><strong>What this tells you:</strong> Neither group shows a clear Shapiro–Wilk violation (<code>p = .051</code> and <code>p = .228</code>). Mean-centred Levene''s test gives <code>F = 3.70, p = .056</code> (note that SciPy''s default median-centred <code>levene()</code> gives <code>W = 3.39, p = .068</code>). Either way, defaulting to Welch''s t-test removes any ambiguity.</p>
<h3>Step 3: Run Welch''s t-test (and check Mann–Whitney <em>U</em>)</h3>
<pre><code class="language-python"># Welch''s independent t-test (equal_var=False) for repeat customers
res = stats.ttest_ind(yes, no, equal_var=False)
ci = res.confidence_interval()
print(f&quot;Welch repeat: t({res.df:.2f}) = {res.statistic:.2f}, p = {res.pvalue:.3e}, 95% CI [{ci.low:.2f}, {ci.high:.2f}]&quot;)

# Welch''s t-test for gender (non-significant example)
fem = df.loc[df[&quot;gender&quot;] == &quot;Female&quot;, &quot;satisfaction&quot;]
male = df.loc[df[&quot;gender&quot;] == &quot;Male&quot;, &quot;satisfaction&quot;]
res_g = stats.ttest_ind(fem, male, equal_var=False)
ci_g = res_g.confidence_interval()
print(f&quot;Welch gender: t({res_g.df:.2f}) = {res_g.statistic:.2f}, p = {res_g.pvalue:.2f}, 95% CI [{ci_g.low:.2f}, {ci_g.high:.2f}]&quot;)

# Non-parametric check: Mann-Whitney U
mwu_r = stats.mannwhitneyu(yes, no)
mwu_g = stats.mannwhitneyu(fem, male)
print(f&quot;Mann-Whitney (repeat): U = {mwu_r.statistic:.1f}, p = {mwu_r.pvalue:.3e}&quot;)
print(f&quot;Mann-Whitney (gender): U = {mwu_g.statistic:.1f}, p = {mwu_g.pvalue:.2f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Welch repeat: t(127.16) = 7.44, p = 1.352e-11, 95% CI [0.61, 1.06]
Welch gender: t(140.04) = 0.81, p = 0.42, 95% CI [-0.15, 0.37]
Mann-Whitney (repeat): U = 4123.0, p = 4.276e-10
Mann-Whitney (gender): U = 2973.0, p = 0.54
</code></pre>
<p><strong>What this tells you:</strong> Repeat customers report markedly higher satisfaction (<code>t(127.16) = 7.44, p &lt; .001</code>), whereas gender shows no statistically significant difference (<code>t(140.04) = 0.81, p = .42</code>). Both conclusions agree with the non-parametric Mann–Whitney <em>U</em> tests (<code>p &lt; .001</code> and <code>p = .54</code>).</p>
<figure>
  <img src="/images/welch-t-test-satisfaction-repeat-customers.webp" alt="Dot plot of satisfaction scores showing repeat customers averaging 3.52 and non-repeat customers 2.68, with 95% confidence intervals" width="1600" height="1000" loading="lazy" />
  <figcaption>Repeat customers score clearly higher; the confidence intervals do not overlap.</figcaption>
</figure>

<h3>Step 4: Calculate the effect size (Cohen''s <em>d</em>)</h3>
<pre><code class="language-python">import numpy as np

# Cohen''s d using pooled standard deviation
sp = np.sqrt(((len(yes) - 1) * yes.var() + (len(no) - 1) * no.var()) / (len(yes) + len(no) - 2))
print(f&quot;Cohen d (repeat): {(yes.mean() - no.mean()) / sp:.2f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Cohen d (repeat): 1.19
</code></pre>
<p><strong>What this tells you:</strong> A Cohen''s <em>d</em> of <code>1.19</code> means repeat and non-repeat customer means are separated by more than one full pooled standard deviation—a large difference by Cohen''s (1988) benchmarks (<code>0.20</code> small, <code>0.50</code> medium, <code>0.80</code> large).</p>
<h2>How to run an independent samples t-test in SPSS</h2>
<p>Follow these steps in IBM SPSS Statistics (as documented in the <a href="https://libguides.library.kent.edu/SPSS/IndependentTTest" target="_blank" rel="noopener">Kent State SPSS Independent Samples t-Test guide</a>; exact labels vary slightly by SPSS version):</p>
<ol>
<li>Click <strong>Analyze &gt; Compare Means &gt; Independent-Samples T Test</strong>.</li>
<li>Move <code>satisfaction</code> into <strong>Test Variable(s)</strong>.</li>
<li>Move <code>repeat_customer</code> into <strong>Grouping Variable</strong>, then click <strong>Define Groups</strong> and enter the exact text or numeric codes for Group 1 (<code>Yes</code>) and Group 2 (<code>No</code>). Click <strong>Continue</strong> and <strong>OK</strong>.</li>
<li><strong>Which tables and rows to read:</strong>
   - <strong>Group Statistics table:</strong> Gives <code>N</code>, <code>Mean</code>, <code>Std. Deviation</code>, and <code>Std. Error Mean</code> for each group (<code>3.52</code> vs <code>2.68</code>).
   - <strong>Independent Samples Test table:</strong> Skip past the first row (<code>Equal variances assumed</code>, where Student''s <code>t = 6.91, df = 148</code>) and read the <strong>second row labelled <code>Equal variances not assumed</code></strong>. That row is Welch''s t-test (<code>t = 7.44, df = 127.16, Sig. (2-tailed) &lt; .001, Mean Difference = 0.84, 95% CI [0.61, 1.06]</code>). Newer SPSS versions also print an <strong>Independent Samples Effect Sizes</strong> table listing Cohen''s <em>d</em>.</li>
</ol>
<h2>How to interpret the results: significant vs non-significant examples</h2>
<p>Comparing our two real survey tests highlights why confidence intervals matter just as much as p-values (see <a href="https://ceewriting.com/blog/how-to-interpret-p-values">how to interpret p-values</a> for the complete reasoning):</p>
<ul>
<li><strong>Repeat customers vs non-repeat customers:</strong> Repeat customers (<code>M = 3.52, SD = 0.59, n = 52</code>) scored <code>0.84</code> points higher than non-repeat customers (<code>M = 2.68, SD = 0.76, n = 98</code>). Welch''s test gives <code>t(127.16) = 7.44, p &lt; .001</code>, <code>d = 1.19</code>, and a 95% confidence interval of <code>[0.61, 1.06]</code>. Even the lower bound (<code>0.61</code>) represents a substantial difference on a 5-point scale. (Notice this cross-sectional test shows association, not whether satisfaction caused repeat visits or repeat visits boosted ratings.)</li>
<li><strong>Female vs male respondents:</strong> Women (<code>M = 3.03, SD = 0.73, n = 77</code>) and men (<code>M = 2.92, SD = 0.88, n = 73</code>) differ by <code>0.11</code> points, giving Welch''s <code>t(140.04) = 0.81, p = .42</code>, <code>d = 0.13</code>, and a 95% CI of <code>[−0.15, 0.37]</code>. Because the interval crosses zero (<code>0</code>), we conclude there is <strong>no statistically significant evidence of a difference</strong>—not "proof that zero difference exists".</li>
</ul>
<figure>
  <img src="/images/t-test-confidence-intervals-mean-difference.webp" alt="Confidence interval plot showing the repeat-customer difference of 0.84 well above zero and the gender difference of 0.11 crossing zero" width="1600" height="1000" loading="lazy" />
  <figcaption>Same test, two different stories: a large difference and one compatible with no difference.</figcaption>
</figure>

<h2>How to report an independent samples t-test in APA style</h2>
<p>Always report each group''s <code>M</code> and <code>SD</code>, which version of the t-test you ran (Welch''s), <code>t(df)</code>, exact <code>p</code>, Cohen''s <code>d</code>, and the 95% CI of the mean difference.</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>An independent-samples Welch''s <em>t</em>-test showed that <code>[Group 1]</code> (<em>M</em> = ..., <em>SD</em> = ...) <code>[scored significantly higher/lower than / did not differ significantly from]</code> <code>[Group 2]</code> (<em>M</em> = ..., <em>SD</em> = ...), Welch''s <em>t</em>(df) = ..., <em>p</em> = ..., <em>d</em> = ..., 95% CI of the difference [..., ...].</p>
</blockquote>
<p><strong>Filled-in examples from our survey:</strong>
- <em>Significant difference:</em> "Repeat customers reported higher satisfaction (<em>M</em> = 3.52, <em>SD</em> = 0.59) than non-repeat customers (<em>M</em> = 2.68, <em>SD</em> = 0.76), Welch''s <em>t</em>(127.16) = 7.44, <em>p</em> &lt; .001, <em>d</em> = 1.19, 95% CI of the difference [0.61, 1.06]."
- <em>Non-significant difference:</em> "Satisfaction did not differ significantly between female (<em>M</em> = 3.03, <em>SD</em> = 0.73) and male (<em>M</em> = 2.92, <em>SD</em> = 0.88) respondents, Welch''s <em>t</em>(140.04) = 0.81, <em>p</em> = .42, <em>d</em> = 0.13, 95% CI [−0.15, 0.37]."</p>
<table>
<thead>
<tr>
<th>Comparison on satisfaction</th>
<th>Group 1 <em>M</em> (<em>SD</em>)</th>
<th>Group 2 <em>M</em> (<em>SD</em>)</th>
<th>Welch''s <em>t</em> (<em>df</em>)</th>
<th><em>p</em></th>
<th>95% CI of diff</th>
<th>Cohen''s <em>d</em></th>
</tr>
</thead>
<tbody>
<tr>
<td>Repeat customer (Yes, <em>n</em> = 52 vs No, <em>n</em> = 98)</td>
<td>3.52 (0.59)</td>
<td>2.68 (0.76)</td>
<td>7.44 (127.16)</td>
<td>&lt; .001</td>
<td>[0.61, 1.06]</td>
<td>1.19</td>
</tr>
<tr>
<td>Gender (Female, <em>n</em> = 77 vs Male, <em>n</em> = 73)</td>
<td>3.03 (0.73)</td>
<td>2.92 (0.88)</td>
<td>0.81 (140.04)</td>
<td>.42</td>
<td>[−0.15, 0.37]</td>
<td>0.13</td>
</tr>
</tbody>
</table>
<h2>What if your data are not normal, or you have paired or 3+ groups?</h2>
<ul>
<li><strong>Skewed outcomes or single ordinal Likert items:</strong> Switch to the <strong>Mann–Whitney <em>U</em> test</strong> (shared rank logic with <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Spearman''s correlation</a>). In our dataset, Mann–Whitney confirms both findings (<code>U = 4123.0, p &lt; .001</code> for repeat customers; <code>U = 2973.0, p = .54</code> for gender).</li>
<li><strong>Same respondents measured twice (before and after):</strong> Use a <strong>paired samples t-test</strong> or <strong>Wilcoxon signed-rank test</strong> instead (paired <em>t</em>-test (also summarised in our <a href="https://ceewriting.com/tools/statistical-test-selector">statistical test selector</a>)).</li>
<li><strong>Three or more independent groups (e.g. Ikeja, Lekki and Yaba):</strong> Do not run multiple t-tests—use a <strong>one-way ANOVA</strong> or <strong>Kruskal–Wallis test</strong> (<a href="https://ceewriting.com/blog/spss-anova">one-way ANOVA guide</a>). If comparing <strong>categories</strong> across groups rather than mean scores, use a <a href="https://ceewriting.com/blog/chi-square-test-of-independence">chi-square test of independence</a>.</li>
</ul>
<blockquote>
<p><strong>From our consulting desk:</strong> One of the commonest supervisor queries on t-test tables is "Why did you pick Equal variances assumed when your group sizes differ?" Switching straight to Welch''s t-test (the second row in SPSS) alongside Cohen''s d eliminates that ambiguity and keeps your reporting aligned with current statistical practice.</p>
</blockquote>
<h2>Common mistakes students make with independent t-tests</h2>
<ol>
<li><strong>Using an independent t-test on paired (before/after) scores.</strong> <em>The fix:</em> If the same participants appear in both columns, run a paired t-test or Wilcoxon signed-rank test instead.</li>
<li><strong>Reporting Student''s row blindly without checking variance differences.</strong> <em>The fix:</em> Default to SPSS''s <code>Equal variances not assumed</code> row (<code>equal_var=False</code> in SciPy), which is Welch''s t-test.</li>
<li><strong>Reporting only <code>t</code> and <code>p</code> without an effect size or CI.</strong> <em>The fix:</em> Always compute Cohen''s <em>d</em> and the 95% confidence interval of the mean difference so readers see how big the gap actually is.</li>
<li><strong>Running three separate t-tests to compare three branches.</strong> <em>The fix:</em> Use one-way ANOVA (or Welch''s ANOVA) followed by adjusted post-hoc comparisons to control false positives.</li>
<li><strong>Claiming "no difference exists" whenever <code>p &gt; .05</code>.</strong> <em>The fix:</em> Write "no statistically significant difference was found" and quote the 95% CI (for gender, <code>[−0.15, 0.37]</code>).</li>
<li><strong>Deleting outliers silently to make <code>p &lt; .05</code>.</strong> <em>The fix:</em> Never drop valid respondents without reporting sensitivity checks both with and without them.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>When should I use Welch''s t-test instead of Student''s t-test?</h3>
<p>Use Welch''s t-test by default whenever comparing two independent group means, not only when variances look unequal. <a href="https://doi.org/10.5334/irsp.82" target="_blank" rel="noopener">Delacre, Lakens and Leys (2017)</a> showed that choosing a t-test conditionally after Levene''s test distorts error rates, whereas Welch''s version stays reliable whether variances and sample sizes are equal or unequal.</p>
<h3>Which row do I report in the SPSS independent samples t-test output?</h3>
<p>Read the second row labelled <code>Equal variances not assumed</code>, which is Welch''s t-test. It adjusts degrees of freedom (often producing decimals like <code>127.16</code>) and prints the <em>t</em>-statistic, <code>Sig. (2-tailed)</code>, mean difference and 95% confidence interval. Only note Levene''s test if your supervisor asks to see it.</p>
<h3>What is a good effect size for a t-test?</h3>
<p>Report Cohen''s <em>d</em> alongside your <em>t</em>-statistic and confidence interval. Under Cohen''s (1988) behavioural benchmarks, <code>d = 0.20</code> is small, <code>0.50</code> is medium, and <code>0.80</code> or above is large—though always interpret the raw mean difference in your own scale units too, as our repeat-customer gap of <code>0.84</code> points (<code>d = 1.19</code>) illustrates.</p>
<h3>Can I use a t-test with unequal sample sizes?</h3>
<p>Yes. You do not need equal numbers in each group to run an independent samples t-test—our dataset compares 52 repeat customers against 98 non-repeat customers. Unequal group sizes make Student''s equal-variance t-test sensitive to unequal spreads, which is another strong reason to report Welch''s t-test by default.</p>
<h3>What is the non-parametric alternative to the independent t-test?</h3>
<p>Use the Mann–Whitney <em>U</em> test when your outcome is a single ordinal Likert item, severely skewed, or pulled by extreme outliers in a small sample. It compares the rank distributions of two independent groups without assuming normality, though it tests differences in stochastic dominance rather than exact means.</p>
<h2>Key takeaways</h2>
<ul>
<li>Use an independent samples t-test when comparing one numeric outcome across two separate groups of people.</li>
<li>Report <strong>Welch''s t-test</strong> by default (<code>Equal variances not assumed</code> in SPSS; <code>equal_var=False</code> in Python) rather than picking Student vs Welch from Levene''s test.</li>
<li>Always pair group means and standard deviations with Welch''s <code>t(df)</code>, exact <code>p</code>, Cohen''s <code>d</code> and the 95% CI of the difference.</li>
<li>Use Mann–Whitney <em>U</em> for single ordinal Likert items or strongly skewed outcomes, and one-way ANOVA for three or more groups.</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Decision guide: <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">How to Choose the Right Statistical Test for Your Research Data</a></li>
<li>Rank-based comparisons: <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman Correlation: Which Should You Use?</a></li>
<li>Categorical comparisons: <a href="https://ceewriting.com/blog/chi-square-test-of-independence">Chi-Square Test of Independence: A Step-by-Step Guide</a></li>
<li>Interpreting results: <a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to Interpret P-Values Correctly (and What They Don''t Tell You)</a></li>
</ul>
<p>Comparing groups in your study? We can run t-tests, ANOVA and their non-parametric alternatives and help you report them in APA style — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to get started.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/independent-samples-t-test-featured.webp',
  'Independent T-Test Explained: Welch vs Student''s T-Test',
  'Learn how to run and interpret an independent samples t-test, why Welch''s t-test is the safer default, and how to report it in APA style in your thesis.',
  'independent samples t-test',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'T-Test', 'Welch', 'Effect Size']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'Chi-Square Test of Independence: A Step-by-Step Guide (Python and SPSS)',
  'chi-square-test-of-independence',
  '<p>When both variables in your research question are categories—such as branch location versus satisfaction tier, or repeat-customer status versus willingness to recommend—you cannot average them with a t-test. You need a contingency table (crosstab) and a test built for counts.</p>
<p>The <strong>chi-square test of independence</strong> checks whether two categorical variables are related, yet textbook examples rarely show what happens when a result is non-significant, how Yates'' correction changes a 2×2 printout, or what to do when expected counts drop below 5. By the end of this guide, you will run and interpret all three cases in Python and SPSS, switch safely to Fisher''s exact test when needed, and report Cramér''s <em>V</em> in APA style.</p>
<blockquote>
<p><strong>Quick answer:</strong> The chi-square test of independence tests whether two categorical variables are associated by comparing your observed cell counts with the counts expected if the two variables were completely unrelated. It requires independent observations and adequate expected cell counts—otherwise, switch to Fisher''s exact test.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- How observed versus expected counts work in plain English.
- When to use a chi-square test—and when to pick McNemar''s test, an independent t-test, or Fisher''s exact test instead.
- How to run 3×3, 2×2 (with and without Yates'' correction) and small-sample Fisher''s exact tests in Google Colab and SPSS.
- How to interpret Cramér''s <em>V</em> by table size and report crosstabs in APA style.</p>
<p><em>Practice along: every example uses our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> and check our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>What does the chi-square test of independence do?</h2>
<p>In plain words, the <strong>chi-square test of independence</strong> asks whether the pattern of counts inside a table looks different from what you would expect if row and column categories had no connection at all.</p>
<p>Imagine 150 survey respondents split across three branches (Ikeja = 52, Lekki = 59, Yaba = 39) and classified into three satisfaction tiers (<code>Low</code>, <code>Moderate</code>, <code>High</code>). Overall, <code>33</code> of <code>150</code> respondents (<code>22%</code>) fall into <code>High</code> satisfaction. If branch and satisfaction level were completely independent, we would <strong>expect</strong> roughly <code>22%</code> of Ikeja (<code>11.44</code>), <code>22%</code> of Lekki (<code>12.98</code>), and <code>22%</code> of Yaba (<code>8.58</code>) to be in the <code>High</code> column.</p>
<p>Chi-square adds up the squared gap between each <strong>observed count</strong> (<code>O</code>) and <strong>expected count</strong> (<code>E</code>), divided by <code>E</code>:</p>
<p><code>χ² = Σ (O − E)² / E</code></p>
<p>When observed counts match expected counts closely, <code>χ²</code> stays small and <code>p</code> stays large. When observed counts pull sharply away from expected counts, <code>χ²</code> grows large and <code>p</code> shrinks.</p>
<h2>When should you use it (and when not)?</h2>
<p>Before building a contingency table, verify your design against alternatives (or review <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">how to choose the right statistical test</a>):</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Use chi-square test of independence?</th>
<th>Better choice</th>
</tr>
</thead>
<tbody>
<tr>
<td>Two categorical variables, each person counted once (<code>branch</code> × <code>satisfaction_level</code>)</td>
<td><strong>Yes</strong></td>
<td>Chi-square (or Fisher''s exact if counts are tiny)</td>
</tr>
<tr>
<td>Comparing a numeric score across two groups (<code>repeat_customer</code> vs <code>satisfaction</code> mean)</td>
<td><strong>No</strong></td>
<td><a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent samples t-test (Welch)</a></td>
</tr>
<tr>
<td>Same respondents answering Yes/No twice (before and after an event)</td>
<td><strong>No</strong></td>
<td>McNemar''s test (for paired proportions)</td>
</tr>
<tr>
<td>Multiple-response question where one respondent can tick 3 boxes</td>
<td><strong>No</strong></td>
<td>Multiple-response tables (counts are not independent)</td>
</tr>
<tr>
<td>Comparing one categorical variable against expected shares (e.g. equal 33% branch split)</td>
<td><strong>No</strong></td>
<td>Chi-square goodness-of-fit test</td>
</tr>
</tbody>
</table>
<h2>What are the assumptions, and how do you check expected counts?</h2>
<p>Check three assumptions before trusting a chi-square p-value:</p>
<ol>
<li><strong>Categorical variables with mutually exclusive levels:</strong> Each observation belongs to exactly one row category and one column category.</li>
<li><strong>Independent observations:</strong> Every participant contributes one count to the table (<code>N = 150</code> counts for <code>150</code> people, never percentages).</li>
<li><strong>Adequate expected cell counts (Cochran''s rule):</strong> Following <a href="https://doi.org/10.2307/3001616" target="_blank" rel="noopener">Cochran (1954)</a> and <a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim (2017)</a>, no cell should have an expected count below <code>1</code>, and no more than <code>20%</code> of cells should have expected counts below <code>5</code>. When expected counts are tiny, the smooth mathematical chi-square curve no longer approximates discrete table probabilities accurately. (Keep in mind that <a href="https://doi.org/10.1080/00031305.2017.1286260" target="_blank" rel="noopener">Kroonenberg and Verbeek (2018)</a> showed the "rule of 5" is a useful historical convention rather than an absolute mathematical threshold—still, switching to Fisher''s exact test avoids any doubt when counts are small.)</li>
</ol>
<h2>How to run a chi-square test of independence in Python (Google Colab)</h2>
<p>Upload <code>ceewriting_customer_survey.csv</code> to Google Colab (see our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>) and run each block below using pandas and <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener">SciPy</a>.</p>
<h3>Step 1: Load the data and build the 3×3 contingency table</h3>
<pre><code class="language-python">import pandas as pd

# Load the practice survey dataset and cross-tabulate branch by satisfaction tier
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
table = pd.crosstab(df[&quot;branch&quot;], df[&quot;satisfaction_level&quot;])[[&quot;Low&quot;, &quot;Moderate&quot;, &quot;High&quot;]]
print(table)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">satisfaction_level  Low  Moderate  High
branch                                 
Ikeja                19        26     7
Lekki                16        26    17
Yaba                 16        14     9
</code></pre>
<p><strong>What this tells you:</strong> Every respondent falls into one cell (<code>19 + 26 + 7 + 16 + 26 + 17 + 16 + 14 + 9 = 150</code>). Notice Lekki has <code>17</code> High-satisfaction customers (<code>29%</code> of Lekki''s <code>59</code> respondents), compared with <code>7</code> at Ikeja (<code>13%</code> of <code>52</code>) and <code>9</code> at Yaba (<code>23%</code> of <code>39</code>).</p>
<h3>Step 2: Check expected counts and run the 3×3 chi-square test</h3>
<pre><code class="language-python">from scipy import stats

# Run chi-square test and inspect expected counts
res_c1 = stats.chi2_contingency(table)
print(f&quot;Branch x SatLevel: chi2({res_c1.dof}) = {res_c1.statistic:.2f}, p = {res_c1.pvalue:.2f}&quot;)
exp_df = pd.DataFrame(res_c1.expected_freq.round(2), index=table.index, columns=table.columns)
print(&quot;Expected counts:\n&quot;, exp_df)

# Effect size: Cramér''s V
n1 = table.to_numpy().sum()
k1 = min(table.shape) - 1
print(f&quot;Cramers V: {(res_c1.statistic / (n1 * k1)) ** 0.5:.2f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Branch x SatLevel: chi2(4) = 5.48, p = 0.24
Expected counts:
 satisfaction_level    Low  Moderate   High
branch                                    
Ikeja               17.68     22.88  11.44
Lekki               20.06     25.96  12.98
Yaba                13.26     17.16   8.58
Cramers V: 0.14
</code></pre>
<p><strong>What this tells you:</strong> The smallest expected count is <code>8.58</code> (<code>0%</code> of cells are below <code>5</code>), so the expected-count assumption is satisfied. However, <code>χ²(4) = 5.48, p = .24</code> (<code>Cramér''s V = .14</code>) is not statistically significant.</p>
<figure>
  <img src="/images/chi-square-satisfaction-by-branch-stacked-bar.webp" alt="Stacked bar chart of low, moderate and high satisfaction by branch: Ikeja 13% high, Lekki 29% high, Yaba 23% high; chi-square p = .24" width="1600" height="1000" loading="lazy" />
  <figcaption>Visible differences between branches, but not strong enough to rule out chance.</figcaption>
</figure>

<h3>Step 3: Run a 2×2 test (<code>repeat_customer</code> × <code>would_recommend</code>) and see Yates'' correction</h3>
<pre><code class="language-python"># 2x2 table: repeat customer status vs would recommend
t2 = pd.crosstab(df[&quot;repeat_customer&quot;], df[&quot;would_recommend&quot;])
print(t2)

# Uncorrected Pearson chi-square (matches SPSS Pearson Chi-Square row)
r2_raw = stats.chi2_contingency(t2, correction=False)
# Yates continuity correction (SciPy''s default for 2x2 tables)
r2_yates = stats.chi2_contingency(t2, correction=True)
fe2 = stats.fisher_exact(t2)

print(f&quot;2x2 Pearson chi2({r2_raw.dof}) = {r2_raw.statistic:.2f}, p = {r2_raw.pvalue:.3e}, phi = {(r2_raw.statistic / 150) ** 0.5:.2f}&quot;)
print(f&quot;2x2 Yates chi2({r2_yates.dof}) = {r2_yates.statistic:.2f}, p = {r2_yates.pvalue:.3e}&quot;)
print(f&quot;2x2 Fisher exact: OR = {fe2.statistic:.2f}, p = {fe2.pvalue:.3e}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">would_recommend  No  Yes
repeat_customer         
No               70   28
Yes              21   31
2x2 Pearson chi2(1) = 13.72, p = 2.121e-04, phi = 0.30
2x2 Yates chi2(1) = 12.45, p = 4.178e-04
2x2 Fisher exact: OR = 3.69, p = 3.859e-04
</code></pre>
<p><strong>What this tells you:</strong> Notice a crucial software detail: SciPy applies <strong>Yates'' continuity correction</strong> automatically (<code>correction=True</code>) on 2×2 tables, giving <code>χ² = 12.45</code>, whereas setting <code>correction=False</code> gives Pearson''s uncorrected <code>χ² = 13.72</code> (which matches SPSS''s <code>Pearson Chi-Square</code> row). Both yield <code>p &lt; .001</code>, <code>φ = .30</code> (with Yates, <code>V = .29</code>), and Fisher''s exact odds ratio <code>3.69</code> (<code>p &lt; .001</code>).</p>
<h3>Step 4: Check the small pilot sample with Fisher''s exact test</h3>
<pre><code class="language-python"># First 20 respondents: small pilot sample where expected counts drop below 5
pilot = pd.crosstab(df.head(20)[&quot;repeat_customer&quot;], df.head(20)[&quot;would_recommend&quot;])
print(pilot)
r_pil = stats.chi2_contingency(pilot)
print(&quot;Pilot expected:\n&quot;, r_pil.expected_freq.round(2))
fe_pil = stats.fisher_exact(pilot)
print(f&quot;Pilot Fisher exact: OR = {fe_pil.statistic:.2f}, p = {fe_pil.pvalue:.2f}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">would_recommend  No  Yes
repeat_customer         
No               12    2
Yes               4    2
Pilot expected:
 [[11.2  2.8]
 [ 4.8  1.2]]
Pilot Fisher exact: OR = 3.00, p = 0.55
</code></pre>
<p><strong>What this tells you:</strong> Three of the four expected counts (<code>2.8</code>, <code>4.8</code>, <code>1.2</code>) fall below <code>5</code> (<code>75%</code> of cells!), and <code>1.2</code> sits close to <code>1</code>. Standard chi-square is unreliable here, so we report <strong>Fisher''s exact test</strong> (<code>p = .55</code>, odds ratio <code>3.00</code>). Note that in modern SciPy, <code>stats.fisher_exact</code> also accepts tables larger than 2×2.</p>
<figure>
  <img src="/images/chi-square-expected-counts-fisher-exact.webp" alt="Side-by-side observed and expected count tables for a 20-person pilot sample, with three of four expected counts below 5 highlighted" width="1600" height="1000" loading="lazy" />
  <figcaption>When expected counts are this small, switch to Fisher''s exact test.</figcaption>
</figure>

<h2>How to run a chi-square test of independence in SPSS</h2>
<p>In IBM SPSS Statistics (menu labels can vary slightly across versions):</p>
<ol>
<li>Click <strong>Analyze &gt; Descriptive Statistics &gt; Crosstabs</strong>.</li>
<li>Move your grouping variable (<code>branch</code> or <code>repeat_customer</code>) into <strong>Row(s)</strong> and your outcome category (<code>satisfaction_level</code> or <code>would_recommend</code>) into <strong>Column(s)</strong>.</li>
<li>Click <strong>Statistics</strong>, tick <strong>Chi-square</strong> and <strong>Phi and Cramer''s V</strong>, then click <strong>Continue</strong>.</li>
<li>Click <strong>Cells</strong>, tick <strong>Observed</strong>, <strong>Expected</strong>, and <strong>Row</strong> under Percentages, then click <strong>Continue</strong> and <strong>OK</strong>.</li>
<li><strong>Which tables and rows to read:</strong>
   - <strong>Crosstabulation table:</strong> Shows observed counts, expected counts, and row percentages (<code>Ikeja 13%</code>, <code>Lekki 29%</code>, <code>Yaba 23%</code> High satisfaction).
   - <strong>Chi-Square Tests table:</strong> Read the <strong><code>Pearson Chi-Square</code></strong> row (<code>Value</code>, <code>df</code>, and <code>Asymptotic Significance (2-sided)</code>). Crucially, always read the <strong>footnote directly below the table</strong> (<code>"0 cells (0.0%) have expected count less than 5. The minimum expected count is 8.58."</code>). For 2×2 tables, SPSS also prints <strong>Continuity Correction</strong> (Yates'' <code>12.45</code>) and <strong>Fisher''s Exact Test</strong> (<code>p &lt; .001</code>) rows.
   - <strong>Symmetric Measures table:</strong> Gives <strong>Phi</strong> (<code>φ</code>) and <strong>Cramer''s V</strong> (<code>V</code>).</li>
</ol>
<h2>How to interpret chi-square results and Cramér''s <em>V</em></h2>
<p>Unlike Pearson''s <em>r</em>, Cramér''s <em>V</em> (<code>0</code> to <code>1</code>) must be judged by table size (<code>df* = min(rows − 1, cols − 1)</code>). As <a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim (2017)</a> summarises:
- For <strong>2×2 tables</strong> (<code>df* = 1</code>, where <code>V = |φ|</code>): <code>.10</code> small, <code>.30</code> medium, <code>.50</code> large.
- For <strong>3×3 tables</strong> (<code>df* = 2</code>): <code>.07</code> small, <code>.21</code> medium, <code>.35</code> large.</p>
<p>Applying that to our three real examples:
1. <strong>Branch × satisfaction level (3×3):</strong> <code>χ²(4, N = 150) = 5.48, p = .24, V = .14</code> (small). Even though Lekki has <code>29%</code> High ratings versus <code>13%</code> at Ikeja, the overall evidence is not strong enough to rule out sampling variation (<code>p = .24</code>—see <a href="https://ceewriting.com/blog/how-to-interpret-p-values">how to interpret p-values</a>). Describe the pattern cautiously without claiming branch caused satisfaction differences.
2. <strong>Repeat customer × would recommend (2×2):</strong> <code>59.6%</code> (<code>31/52</code>) of repeat customers would recommend the business versus <code>28.6%</code> (<code>28/98</code>) of non-repeat customers. Pearson <code>χ²(1, N = 150) = 13.72, p &lt; .001, φ = .30</code> (medium effect), with an odds ratio of <code>3.69</code>—meaning the odds of recommending are roughly 3.7 times higher among repeat customers in this sample.
3. <strong>Pilot sample (<code>n = 20</code>):</strong> Expected counts fail Cochran''s check (<code>75%</code> below <code>5</code>), and Fisher''s exact test gives <code>p = .55</code> (odds ratio <code>3.00</code>)—far too small a pilot sample to draw firm conclusions.</p>
<h2>What to do when expected counts are below 5</h2>
<figure>
  <img src="/images/chi-square-small-expected-counts.webp" alt="Minimal illustration of a magnifying glass checking a 2-by-2 grid where two cells hold few tokens, representing small expected counts" width="1200" height="900" loading="lazy" />
  <figcaption>Check expected cell counts before relying on the chi-square approximation.</figcaption>
</figure>

<p>If SPSS''s footnote warns that more than 20% of cells have expected counts under 5 (or any cell is below 1):
1. <strong>Use Fisher''s exact test:</strong> The cleanest fix for 2×2 tables (printed automatically in SPSS and via <code>scipy.stats.fisher_exact</code> for 2×2 and larger tables).
2. <strong>Merge categories only when theoretically sensible:</strong> For example, combining two rarely selected age brackets makes sense; merging unrelated job titles just to force <code>p &lt; .05</code> does not.
3. <strong>Collect more respondents:</strong> If the table fails Cochran''s check simply because a pilot sample is tiny (<code>n = 20</code>), expanding to <code>n = 150</code> solved the issue cleanly (minimum expected count jumped from <code>1.2</code> to <code>20.45</code>).</p>
<h2>How to report a chi-square test in APA style</h2>
<p>Always report the degrees of freedom, total <code>N</code>, <code>χ²</code> statistic, exact <code>p</code> (or <code>p &lt; .001</code>), Cramér''s <em>V</em> (or <code>φ</code>), and meaningful percentages from your crosstab.</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>A chi-square test of independence showed <code>[a significant / no significant]</code> association between <code>[Variable 1]</code> and <code>[Variable 2]</code>, <code>χ²(df, N = ...) = ..., p = ..., [Cramér''s V / φ] = ...</code>.</p>
</blockquote>
<p><strong>Filled-in examples from our survey:</strong>
- <em>Non-significant 3×3:</em> "A chi-square test of independence showed no significant association between branch and satisfaction level, <em>χ²</em>(4, <em>N</em> = 150) = 5.48, <em>p</em> = .24, Cramér''s <em>V</em> = .14."
- <em>Significant 2×2:</em> "Repeat customers were more likely to recommend the business than non-repeat customers (59.6% vs 28.6%), <em>χ²</em>(1, <em>N</em> = 150) = 13.72, <em>p</em> &lt; .001, <em>φ</em> = .30."</p>
<table>
<thead>
<tr>
<th>Branch</th>
<th>Low <em>n</em> (%)</th>
<th>Moderate <em>n</em> (%)</th>
<th>High <em>n</em> (%)</th>
<th>Total <em>n</em></th>
</tr>
</thead>
<tbody>
<tr>
<td>Ikeja</td>
<td>19 (36.5%)</td>
<td>26 (50.0%)</td>
<td>7 (13.5%)</td>
<td>52</td>
</tr>
<tr>
<td>Lekki</td>
<td>16 (27.1%)</td>
<td>26 (44.1%)</td>
<td>17 (28.8%)</td>
<td>59</td>
</tr>
<tr>
<td>Yaba</td>
<td>16 (41.0%)</td>
<td>14 (35.9%)</td>
<td>9 (23.1%)</td>
<td>39</td>
</tr>
<tr>
<td>Total</td>
<td>51 (34.0%)</td>
<td>66 (44.0%)</td>
<td>33 (22.0%)</td>
<td>150</td>
</tr>
</tbody>
</table>
<blockquote>
<p><strong>From our consulting desk:</strong> Students often paste chi-square tables into Chapter 4 without reading the small footnote underneath SPSS''s Chi-Square Tests output. Whenever a small subgroup pushes more than 20% of expected counts below 5, catching that warning early and reporting Fisher''s exact test saves unnecessary corrections after submission.</p>
</blockquote>
<h2>Common mistakes students make with chi-square tests</h2>
<ol>
<li><strong>Entering percentages instead of raw counts.</strong> <em>The fix:</em> Always pass integer headcounts into <code>pd.crosstab()</code> or SPSS Crosstabs; percentages change the sample total and ruin the test statistic.</li>
<li><strong>Counting one respondent more than once (multiple-response items).</strong> <em>The fix:</em> Verify that row-plus-column counts sum to your true sample <code>N</code> (<code>150</code>), not total ticks.</li>
<li><strong>Ignoring the expected-count footnote in SPSS.</strong> <em>The fix:</em> Check how many cells have expected counts under 5; if more than 20% do (or any cell is below 1), switch to Fisher''s exact test.</li>
<li><strong>Skipping Cramér''s <em>V</em> or <code>φ</code>.</strong> <em>The fix:</em> Pair <code>χ²</code> and <code>p</code> with Cramér''s <em>V</em> and row percentages so readers know how strong the association is.</li>
<li><strong>Treating ordered categories as purely unordered without comment.</strong> <em>The fix:</em> When both variables are ordered (<code>satisfaction_level</code> across ordered tiers), note that standard chi-square ignores rank order, and consider Spearman''s <em>ρ</em> or a chi-square test for trend (<code>linear-by-linear association</code> in SPSS).</li>
<li><strong>Claiming causation from a crosstab.</strong> <em>The fix:</em> Describe associations carefully ("more likely to recommend"), never "branch caused lower satisfaction".</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>What if more than 20% of my expected counts are below 5?</h3>
<p>When more than 20% of cells have expected counts below <code>5</code> (or any expected count falls below <code>1</code>), the standard chi-square approximation becomes unreliable. You have three practical fixes: switch to Fisher''s exact test (supported for both 2×2 and larger tables in SciPy and SPSS Exact), merge adjacent categories only when theoretically sensible, or collect more observations.</p>
<h3>What is the difference between a chi-square test of independence and goodness of fit?</h3>
<p>A chi-square goodness-of-fit test examines one categorical variable against expected theoretical proportions (for example, checking whether customers split evenly across three branches). A chi-square test of independence cross-tabulates two categorical variables (such as branch by satisfaction tier) to test whether they are associated.</p>
<h3>How do I report a chi-square test in APA style?</h3>
<p>Report the chi-square symbol, degrees of freedom and total sample size in parentheses, the test statistic, exact p-value (or <code>p &lt; .001</code>), and an effect size such as Cramér''s <em>V</em> or <em>φ</em>. For example: repeat customers were more likely to recommend the business (59.6% vs 28.6%), <em>χ²</em>(1, <em>N</em> = 150) = 13.72, <em>p</em> &lt; .001, <em>φ</em> = .30.</p>
<h3>What is Cramér''s V and how do I interpret it?</h3>
<p>Cramér''s <em>V</em> measures the strength of association between two categorical variables on a scale from <code>0</code> to <code>1</code> (for 2×2 tables it equals <em>φ</em>). Unlike Cohen''s <em>r</em>, its benchmarks depend on table size (<a href="https://doi.org/10.5395/rde.2017.42.2.152" target="_blank" rel="noopener">Kim, 2017</a>): for a 3×3 table (<code>df* = 2</code>), <code>.07</code> is small, <code>.21</code> is medium, and <code>.35</code> is large.</p>
<h3>Can I use chi-square for Likert scale questions?</h3>
<p>You can use chi-square on a single Likert item or grouped tiers like Low, Moderate and High satisfaction, provided observations are independent and expected counts are adequate. However, standard chi-square ignores category ordering, so if both variables are ordinal, <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Spearman''s <em>ρ</em></a> or a chi-square test for trend often preserves more information.</p>
<h2>Key takeaways</h2>
<ul>
<li>Use the chi-square test of independence for raw counts across two independent categorical variables—never on averaged scores or percentages.</li>
<li>Always inspect the expected-count table (<code>0%</code> below 5 in our full <code>n = 150</code> tables; <code>75%</code> below 5 in our <code>n = 20</code> pilot table) and switch to Fisher''s exact test when expected counts are small.</li>
<li>Remember that SciPy applies Yates'' correction by default on 2×2 tables (<code>12.45</code>), whereas <code>correction=False</code> matches SPSS''s Pearson Chi-Square row (<code>13.72</code>).</li>
<li>Report row percentages, <code>χ²(df, N)</code>, exact <code>p</code>, and Cramér''s <em>V</em> or <em>φ</em> together.</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Decision guide: <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">How to Choose the Right Statistical Test for Your Research Data</a></li>
<li>Comparing group means: <a href="https://ceewriting.com/blog/independent-samples-t-test-welch">Independent Samples T-Test Explained: Welch vs Student''s T-Test</a></li>
<li>Interpreting results: <a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to Interpret P-Values Correctly (and What They Don''t Tell You)</a></li>
<li>Ordinal correlation: <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman Correlation: Which Should You Use?</a></li>
</ul>
<p>Working with categorical survey data? We can build your crosstabs, run chi-square or Fisher''s tests, and help you write a clear results section — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to get started.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/chi-square-test-of-independence-featured.webp',
  'Chi-Square Test of Independence: A Step-by-Step Guide',
  'Run a chi-square test of independence step by step in Python and SPSS. Check expected counts, know when to use Fisher''s exact test and report it in APA.',
  'chi-square test of independence',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'Chi-Square', 'Fisher''s Exact Test', 'Crosstabs']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  'Linear Regression for Beginners: Simple and Multiple Regression Explained',
  'linear-regression-for-beginners',
  '<p>Once you know two variables move together, the next question for Chapter 4 is prediction. <em>How much does customer satisfaction shift for each one-point rise in service quality, and what happens when price fairness and wait time join the model?</em></p>
<p>Learning <strong>linear regression for beginners</strong> is much easier when you trace one real survey from one predictor to three. By the end of this guide, you will run simple and multiple regression in Python (Google Colab) and SPSS, check all key assumptions, see why one predictor loses significance when others are held constant, and report the coefficients table in APA style.</p>
<blockquote>
<p><strong>Quick answer:</strong> Linear regression estimates how much an average numeric outcome changes when a predictor increases by one unit—while holding the other predictors constant in multiple regression. It shows statistical association and prediction, not proof of causation, unless your study uses an experimental or causal design.</p>
</blockquote>
<p><strong>What you will learn:</strong>
- How linear regression differs from correlation and when to move from one predictor to several.
- How to read unstandardised <code>b</code>, standardised <code>β</code>, <code>R²</code>, <code>F</code>, and 95% confidence intervals.
- How to check linearity, independence, homoscedasticity, normality of residuals, VIF and Cook''s distance in Python and SPSS.
- How to write an APA-style regression summary and table for your thesis.</p>
<p><em>Practice along: every example uses our free, simulated customer-satisfaction dataset (<code>n = 150</code>) created for teaching purposes. <a href="https://ceewriting.com/downloads/ceewriting_customer_survey.csv">Download the CSV</a> and read our guide to <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>.</em></p>
<h2>Correlation vs regression: what is the difference?</h2>
<p>Correlation gives a single number between <code>−1</code> and <code>+1</code> showing how tightly two variables move together (<a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman correlation</a>). It treats X and Y symmetrically and gives no equation for making predictions.</p>
<p><strong>Linear regression</strong> treats one variable as the <strong>outcome (dependent variable)</strong> and one or more others as <strong>predictors (independent variables)</strong>. It fits a straight line (or flat plane in multiple regression) that predicts the outcome in its original units—for instance, satisfaction points on a <code>1–5</code> scale. If you are still mapping out which statistical family fits your study objectives, check <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">how to choose the right statistical test</a>.</p>
<h2>Simple linear regression: one predictor</h2>
<p>In <strong>simple linear regression</strong>, we predict <code>satisfaction</code> from <code>service_quality</code> alone (<code>n = 150</code>):</p>
<p><code>Predicted satisfaction = 0.92 + 0.61 × service_quality</code></p>
<ul>
<li><strong>Intercept (<code>0.92</code>):</strong> The predicted satisfaction when <code>service_quality = 0</code> (here mostly a mathematical anchor, since our scale starts at <code>1</code>).</li>
<li><strong>Slope (<code>b = 0.61</code>, <code>SE = 0.065</code>, <code>t(148) = 9.36</code>, <code>p &lt; .001</code>, 95% CI <code>[0.48, 0.74]</code>):</strong> Each <code>1</code>-point increase in service quality goes with a <code>0.61</code>-point increase in predicted satisfaction on average.</li>
<li><strong><code>R² = .37</code> (adjusted <code>R² = .37</code>, <code>F(1, 148) = 87.55</code>, <code>p &lt; .001</code>):</strong> Service quality alone explains <code>37%</code> of the variance in satisfaction scores. Notice that for a single predictor, <code>R² = .37</code> equals <code>r² = .61²</code> from Pearson correlation.</li>
</ul>
<figure>
  <img src="/images/simple-linear-regression-service-quality-satisfaction.webp" alt="Scatter plot with a regression line: satisfaction = 0.92 + 0.61 × service quality, R squared = 0.37, n = 150" width="1600" height="1000" loading="lazy" />
  <figcaption>Each 1-point rise in service quality goes with a 0.61-point rise in predicted satisfaction.</figcaption>
</figure>

<h2>Multiple linear regression: three predictors together</h2>
<figure>
  <img src="/images/multiple-regression-streams.webp" alt="Minimal illustration of three coloured streams flowing into one river, representing multiple predictors explaining one outcome" width="1200" height="900" loading="lazy" />
  <figcaption>Multiple regression estimates how each predictor contributes to one outcome while holding the others constant.</figcaption>
</figure>

<p>Real life rarely depends on one factor alone. When we add <code>price_fairness</code> and <code>wait_time_min</code> alongside <code>service_quality</code>, the overall model improves to <strong><code>R² = .45</code></strong> (adjusted <code>R² = .44</code>, <code>F(3, 146) = 40.01</code>, <code>p &lt; .001</code>).</p>
<table>
<thead>
<tr>
<th>Predictor</th>
<th><em>b</em> (unstandardised)</th>
<th><em>SE</em></th>
<th><em>t</em></th>
<th><em>p</em></th>
<th>95% CI</th>
<th><em>β</em> (standardised)</th>
<th>VIF</th>
</tr>
</thead>
<tbody>
<tr>
<td>Constant</td>
<td>1.32</td>
<td>0.31</td>
<td>4.28</td>
<td>&lt; .001</td>
<td>[0.71, 1.92]</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>Service quality</td>
<td>0.49</td>
<td>0.067</td>
<td>7.28</td>
<td>&lt; .001</td>
<td>[0.35, 0.62]</td>
<td>.49</td>
<td>1.20</td>
</tr>
<tr>
<td>Price fairness</td>
<td>0.10</td>
<td>0.065</td>
<td>1.53</td>
<td>.13</td>
<td>[−0.03, 0.23]</td>
<td>.10</td>
<td>1.14</td>
</tr>
<tr>
<td>Wait time (min)</td>
<td>−0.017</td>
<td>0.004</td>
<td>−4.02</td>
<td>&lt; .001</td>
<td>[−0.025, −0.009]</td>
<td>−.27</td>
<td>1.16</td>
</tr>
</tbody>
</table>
<p>Look closely at two instructive shifts when all three predictors sit in the same model:
1. <strong>Service quality shrinks from <code>0.61</code> to <code>0.49</code>:</strong> Why? Because service quality and wait time/price fairness overlap somewhat (<code>VIF = 1.20</code>). Holding waiting time and price fairness constant isolates the unique association of service quality (<code>b = 0.49</code>).
2. <strong>Price fairness is not statistically significant (<code>b = 0.10, p = .13</code>):</strong> On its own, price fairness had a modest positive correlation (<code>ρ = .30</code>), yet once service quality and waiting time are accounted for, its 95% CI <code>[−0.03, 0.23]</code> crosses zero. That does not mean price never matters—only that this model lacks strong evidence of an additional linear link here (see <a href="https://ceewriting.com/blog/how-to-interpret-p-values">how to interpret p-values</a>).
3. <strong>Unstandardised <em>b</em> vs standardised <em>β</em>:</strong> You cannot compare <code>b = 0.49</code> (a 1–5 scale) directly against <code>b = −0.017</code> (minutes). Standardised <code>β</code> puts predictors in standard-deviation units: service quality (<code>β = .49</code>) has the largest relative association, followed by wait time (<code>β = −.27</code>).</p>
<h2>Linear regression for beginners: checking the key assumptions</h2>
<p>Regression assumptions apply mostly to the <strong>residuals</strong> (prediction errors: actual minus predicted), not just the raw variables. Check these seven points:</p>
<ol>
<li><strong>Linearity:</strong> Predictors and outcome should follow a straight-line trend. Plot residuals against fitted values and look for even scatter around zero with no U-shape curve.</li>
<li><strong>Independence of errors:</strong> Rows must be independent, with no repeat measures on the same person. Check study design and the Durbin–Watson statistic (values near <code>2</code> show little autocorrelation; ours is <code>2.23</code>).</li>
<li><strong>Homoscedasticity (even spread):</strong> Residuals should keep roughly equal spread from left to right. Check the residuals-vs-fitted plot below—there is no widening funnel.</li>
<li><strong>Approximate normality of residuals:</strong> This matters most in small samples for accurate confidence intervals and p-values. Check a Q–Q plot and Shapiro–Wilk on residuals (<code>W = 0.990, p = .34</code>). As <a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman (2010)</a> showed, validated multi-item Likert scales (<code>Cronbach''s alpha</code> <code>.78</code>–<code>.88</code> here) work well in linear models when residual checks look clean.</li>
<li><strong>No severe multicollinearity:</strong> Predictors should not duplicate each other. Check the Variance Inflation Factor (<code>VIF</code>). Our VIF scores (<code>1.14</code> to <code>1.20</code>) sit far below common cut-offs of <code>5</code> or <code>10</code>.</li>
<li><strong>No extreme influential cases:</strong> One outlier should not control the line. Check Cook''s distance (our maximum is <code>0.04</code>, well below <code>1.0</code>).</li>
<li><strong>Enough respondents:</strong> <a href="https://doi.org/10.1207/s15327906mbr2603_7" target="_blank" rel="noopener">Green (1991)</a> suggests <code>N ≥ 50 + 8m</code> (<code>74</code> for <code>m = 3</code> predictors) for overall fit and <code>N ≥ 104 + m</code> (<code>107</code>) for single slopes, though power analysis is better (<a href="https://ceewriting.com/blog/cochran-sample-size-formula">sample size guide</a>). Our <code>n = 150</code> clears both.</li>
</ol>
<figure>
  <img src="/images/regression-residuals-vs-fitted-plot.webp" alt="Residuals versus fitted values plot for the multiple regression, showing points scattered evenly around zero with no funnel shape" width="1600" height="1000" loading="lazy" />
  <figcaption>A healthy residual plot: no curve and no funnel.</figcaption>
</figure>

<h2>How to run linear regression in Python (Google Colab)</h2>
<p>Upload <code>ceewriting_customer_survey.csv</code> to Google Colab (see <a href="https://ceewriting.com/research/data-analysis?software=python">running Python data analysis</a>) and run each block using <a href="https://www.statsmodels.org/stable/" target="_blank" rel="noopener">statsmodels</a>.</p>
<h3>Step 1: Load the data and fit the simple regression</h3>
<pre><code class="language-python">import pandas as pd
import statsmodels.formula.api as smf

# Load the practice survey dataset and run simple regression
df = pd.read_csv(&quot;ceewriting_customer_survey.csv&quot;)
m1 = smf.ols(&quot;satisfaction ~ service_quality&quot;, data=df).fit()
print(f&quot;Simple: b0={m1.params[''Intercept'']:.2f}, b1={m1.params[''service_quality'']:.2f}, R2={m1.rsquared:.2f}, F({int(m1.df_model)},{int(m1.df_resid)})={m1.fvalue:.2f}, p={m1.f_pvalue:.3e}&quot;)
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Simple: b0=0.92, b1=0.61, R2=0.37, F(1,148)=87.55, p=1.236e-16
</code></pre>
<p><strong>What this tells you:</strong> Service quality alone explains <code>37%</code> of satisfaction variance (<code>F(1, 148) = 87.55, p &lt; .001</code>) with slope <code>0.61</code>.</p>
<h3>Step 2: Fit the multiple regression model</h3>
<pre><code class="language-python"># Fit multiple regression with three predictors
m2 = smf.ols(&quot;satisfaction ~ service_quality + price_fairness + wait_time_min&quot;, data=df).fit()
print(f&quot;Multiple: R2={m2.rsquared:.3f}, adj_R2={m2.rsquared_adj:.3f}, F({int(m2.df_model)},{int(m2.df_resid)})={m2.fvalue:.2f}, p={m2.f_pvalue:.3e}&quot;)
print(m2.summary().tables[1])
</code></pre>
<p>Output:</p>
<pre><code class="language-text">Multiple: R2=0.451, adj_R2=0.440, F(3,146)=40.01, p=6.228e-19
===================================================================================
                      coef    std err          t      P&gt;|t|      [0.025      0.975]
-----------------------------------------------------------------------------------
Intercept           1.3153      0.307      4.280      0.000       0.708       1.923
service_quality     0.4870      0.067      7.281      0.000       0.355       0.619
price_fairness      0.0996      0.065      1.526      0.129      -0.029       0.229
wait_time_min      -0.0169      0.004     -4.022      0.000      -0.025      -0.009
===================================================================================
</code></pre>
<p><strong>What this tells you:</strong> Adding waiting time and price fairness raises <code>R²</code> from <code>.372</code> to <code>.451</code> (<code>adjusted R² = .440</code>). Service quality (<code>p &lt; .001</code>) and waiting time (<code>p &lt; .001</code>) remain significant predictors, while price fairness (<code>p = .129</code>) does not.</p>
<h3>Step 3: Check assumptions (VIF, Durbin–Watson, residual normality, Cook''s distance)</h3>
<pre><code class="language-python">from scipy import stats
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.stats.stattools import durbin_watson

# Multicollinearity (VIF), autocorrelation (DW), normality and influence
X = m2.model.exog
print(&quot;VIF:&quot;, [round(float(variance_inflation_factor(X, i)), 2) for i in range(1, X.shape[1])])
print(&quot;Durbin-Watson:&quot;, round(float(durbin_watson(m2.resid)), 2))
w_res, p_res = stats.shapiro(m2.resid)
print(f&quot;Residuals Shapiro: W = {w_res:.3f}, p = {p_res:.2f}&quot;)
print(&quot;Max Cook''s D:&quot;, round(float(m2.get_influence().cooks_distance[0].max()), 3))
</code></pre>
<p>Output:</p>
<pre><code class="language-text">VIF: [1.2, 1.14, 1.16]
Durbin-Watson: 2.23
Residuals Shapiro: W = 0.990, p = 0.34
Max Cook''s D: 0.04
</code></pre>
<p><strong>What this tells you:</strong> All VIF values are close to <code>1</code> (no multicollinearity concern), Durbin–Watson is <code>2.23</code>, residuals pass Shapiro–Wilk (<code>p = .34</code>), and maximum Cook''s distance is tiny (<code>0.04</code>).</p>
<h3>Step 4: Plot residuals vs fitted values and compute standardised <code>β</code></h3>
<pre><code class="language-python">import matplotlib.pyplot as plt

# Standardised beta = b * (SD_x / SD_y)
sdy = df[&quot;satisfaction&quot;].std()
for col in [&quot;service_quality&quot;, &quot;price_fairness&quot;, &quot;wait_time_min&quot;]:
    beta_std = m2.params[col] * df[col].std() / sdy
    print(f&quot;{col} beta_std: {beta_std:.2f}&quot;)

# Quick residuals-vs-fitted diagnostic plot
plt.scatter(m2.fittedvalues, m2.resid)
plt.axhline(0, linestyle=&quot;--&quot;)
plt.xlabel(&quot;Fitted values&quot;)
plt.ylabel(&quot;Residuals&quot;)
plt.show()
</code></pre>
<p>Output:</p>
<pre><code class="language-text">service_quality beta_std: 0.49
price_fairness beta_std: 0.10
wait_time_min beta_std: -0.27
</code></pre>
<p><strong>What this tells you:</strong> Standardised <code>β</code> confirms that service quality (<code>0.49</code>) carries the largest weight in standard-deviation units, followed by waiting time (<code>−0.27</code>), while <code>plt.show()</code> displays the residuals-vs-fitted scatter plot matching Chart 2 above.</p>
<h2>How to run linear regression in SPSS</h2>
<p>In IBM SPSS Statistics (menu labels can vary slightly across versions):</p>
<ol>
<li>Click <strong>Analyze &gt; Regression &gt; Linear</strong>.</li>
<li>Move <code>satisfaction</code> into <strong>Dependent</strong> and <code>service_quality</code>, <code>price_fairness</code>, and <code>wait_time_min</code> into <strong>Independent(s)</strong>.</li>
<li>Click <strong>Statistics</strong>, tick <strong>Estimates</strong>, <strong>Confidence intervals</strong>, <strong>Model fit</strong>, <strong>Collinearity diagnostics</strong>, and <strong>Durbin-Watson</strong>, then click <strong>Continue</strong>.</li>
<li>Click <strong>Plots</strong>, move <code>*ZRESID</code> into <strong>Y</strong> and <code>*ZPRED</code> into <strong>X</strong>, tick <strong>Normal probability plot</strong>, then click <strong>Continue</strong> and <strong>OK</strong>.</li>
<li><strong>Which tables to read:</strong>
   - <strong>Model Summary:</strong> Read <code>R Square</code> (<code>.451</code>), <code>Adjusted R Square</code> (<code>.440</code>), and <code>Durbin-Watson</code> (<code>2.225</code>).
   - <strong>ANOVA:</strong> Read <code>F</code> (<code>40.011</code>), <code>df</code> (<code>3, 146</code>), and <code>Sig.</code> (<code>&lt; .001</code>) to verify whether the predictors jointly explain significant variance.
   - <strong>Coefficients:</strong> Read <code>Unstandardized B</code>, <code>Std. Error</code>, <code>Standardized Coefficients Beta</code>, <code>t</code>, <code>Sig.</code>, <code>95.0% Confidence Interval for B</code>, and <code>VIF</code>.</li>
</ol>
<h2>How to interpret regression coefficients in plain words</h2>
<p>Translate every slope into everyday units for your Chapter 4 narrative:
- <strong>Service quality (<code>b = 0.49, p &lt; .001</code>):</strong> Holding price fairness and waiting time constant, each <code>1</code>-point increase in service quality is associated with an average <code>0.49</code>-point higher satisfaction score.
- <strong>Wait time (<code>b = −0.017, p &lt; .001</code>):</strong> Holding service quality and price fairness constant, each extra <code>10</code> minutes of waiting is associated with about <code>0.17</code> points lower satisfaction (<code>10 × −0.017</code>).
- <strong>Price fairness (<code>b = 0.10, p = .13</code>):</strong> Holding the other two variables constant, each <code>1</code>-point difference in price fairness corresponds to <code>0.10</code> points, with a 95% CI from <code>−0.03</code> to <code>0.23</code>, so we do not have statistically significant evidence of a unique linear association here.</p>
<h2>How to report linear regression in APA style</h2>
<p>Report overall model fit (<code>R²</code>, adjusted <code>R²</code>, <code>F(df₁, df₂)</code>, <code>p</code>) alongside each predictor''s <code>b</code>, 95% CI, <code>t</code>, <code>p</code>, and <code>β</code> in a table.</p>
<p><strong>Template sentence:</strong></p>
<blockquote>
<p>A multiple linear regression was conducted to predict <code>[Outcome]</code> from <code>[Predictors]</code>. The overall model was <code>[statistically significant / not significant]</code>, <code>R² = ..., adjusted R² = ..., F(df₁, df₂) = ..., p = ...</code>. <code>[Predictor 1]</code> (<code>b = ..., 95% CI [..., ...], p = ...</code>) was a significant predictor, whereas <code>[Predictor 2]</code> (<code>b = ..., 95% CI [..., ...], p = ...</code>) was not.</p>
</blockquote>
<p><strong>Filled-in example from our survey:</strong></p>
<blockquote>
<p>A multiple linear regression showed that the model explained 45% of the variance in satisfaction, <em>R²</em> = .45, adjusted <em>R²</em> = .44, <em>F</em>(3, 146) = 40.01, <em>p</em> &lt; .001. Service quality (<em>b</em> = 0.49, 95% CI [0.35, 0.62], <em>p</em> &lt; .001) and wait time (<em>b</em> = −0.017, 95% CI [−0.025, −0.009], <em>p</em> &lt; .001) were significant predictors; price fairness was not (<em>b</em> = 0.10, 95% CI [−0.03, 0.23], <em>p</em> = .13).</p>
</blockquote>
<table>
<thead>
<tr>
<th>Predictor</th>
<th><em>b</em></th>
<th><em>SE</em></th>
<th><em>β</em></th>
<th><em>t</em></th>
<th><em>p</em></th>
<th>95% CI</th>
</tr>
</thead>
<tbody>
<tr>
<td>Constant</td>
<td>1.32</td>
<td>0.31</td>
<td>—</td>
<td>4.28</td>
<td>&lt; .001</td>
<td>[0.71, 1.92]</td>
</tr>
<tr>
<td>Service quality</td>
<td>0.49</td>
<td>0.07</td>
<td>.49</td>
<td>7.28</td>
<td>&lt; .001</td>
<td>[0.35, 0.62]</td>
</tr>
<tr>
<td>Price fairness</td>
<td>0.10</td>
<td>0.07</td>
<td>.10</td>
<td>1.53</td>
<td>.13</td>
<td>[−0.03, 0.23]</td>
</tr>
<tr>
<td>Wait time (min)</td>
<td>−0.017</td>
<td>0.004</td>
<td>−.27</td>
<td>−4.02</td>
<td>&lt; .001</td>
<td>[−0.025, −0.009]</td>
</tr>
</tbody>
</table>
<blockquote>
<p><strong>From our consulting desk:</strong> A common mistake in regression drafts is putting three linked predictors into SPSS and calling one "useless" when it worked well on its own. Checking VIF alongside simple and multiple slopes shows why shared variance shifts slopes once other predictors are held fixed.</p>
</blockquote>
<h2>Common mistakes students make with linear regression</h2>
<ol>
<li><strong>Calling regression slopes "causal effects" or "impacts" in a cross-sectional survey.</strong> <em>The fix:</em> Write "was associated with" or "predicted", not "caused", unless you used an experimental or longitudinal causal design.</li>
<li><strong>Skipping residual diagnostics and VIF checks.</strong> <em>The fix:</em> Always inspect the residuals-vs-fitted plot, residual normality, Durbin–Watson and VIF before accepting p-values.</li>
<li><strong>Comparing raw <code>b</code> slopes across variables on different scales.</strong> <em>The fix:</em> Use standardised <code>β</code> to compare relative strength across predictors measured in different units (such as 1–5 scales vs minutes).</li>
<li><strong>Stuffing too many predictors into a small sample.</strong> <em>The fix:</em> Check Green''s (1991) <code>N ≥ 50 + 8m</code> / <code>104 + m</code> rule or run a power analysis before adding a dozen demographic controls.</li>
<li><strong>Using automated stepwise selection blindly.</strong> <em>The fix:</em> Choose predictors based on theory and your conceptual framework rather than letting software fish for <code>p &lt; .05</code>.</li>
<li><strong>Reporting <code>R²</code> alone without predictor coefficients and intervals.</strong> <em>The fix:</em> Readers need the slope, standard error, 95% CI, and exact <code>p</code> for every predictor in the model.</li>
</ol>
<h2>What next? Logistic regression, moderation and SEM</h2>
<p>Linear regression is built for continuous numeric outcomes like <code>satisfaction</code>. When your outcome is binary (<code>would_recommend</code>: Yes/No), switch to <strong>logistic regression</strong>. When your research model tests indirect mediation pathways or latent survey constructs simultaneously, step up to <strong>structural equation modelling (SEM)</strong> in AMOS or SmartPLS—compare tools in <a href="https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research">SPSS vs. R vs. Python for PhD Research</a> or reach out to <a href="https://ceewriting.com/services/data-analysis">our data analysis team</a>.</p>
<h2>Frequently asked questions</h2>
<h3>What is a good R-squared value?</h3>
<p>There is no universal cutoff for <em>R²</em>. In physics or lab measurements, <em>R²</em> above <code>.90</code> is common, whereas in human behaviour and survey research, values between <code>.20</code> and <code>.50</code>—like our <code>.45</code>—are often very meaningful. Always evaluate adjusted <em>R²</em>, residual diagnostics, and whether individual slopes matter practically.</p>
<h3>What is the difference between simple and multiple regression?</h3>
<p>Simple linear regression uses one predictor to explain an outcome (service quality alone gives <code>b = 0.61, R² = .37</code>). Multiple linear regression includes two or more predictors together so each slope shows the expected change in the outcome when one predictor rises by one unit while holding the others constant.</p>
<h3>How many respondents do I need for multiple regression?</h3>
<p><a href="https://doi.org/10.1207/s15327906mbr2603_7" target="_blank" rel="noopener">Green''s (1991)</a> popular rule of thumb recommends <code>N ≥ 50 + 8m</code> for testing the overall model and <code>N ≥ 104 + m</code> for individual predictors (where <code>m</code> is the number of predictors). For three predictors that means <code>74</code> to <code>107</code> respondents, which our <code>n = 150</code> clears, though a formal power analysis is better.</p>
<h3>What does a non-significant predictor mean?</h3>
<p>A non-significant predictor—like price fairness in our multiple regression (<code>b = 0.10, p = .13</code>)—means that once the other variables in the model are held constant, there is insufficient evidence that this predictor adds linear explanatory power. It does not prove the variable is unimportant on its own or in other designs.</p>
<h3>Can I use Likert scale data in regression?</h3>
<p>Yes, when your outcome and Likert predictors are validated multi-item composite averages rather than single ordinal items, and when residual diagnostics look clean (<a href="https://doi.org/10.1007/s10459-010-9222-y" target="_blank" rel="noopener">Norman, 2010</a>). In our dataset, composite scales have strong Cronbach''s alpha (<code>.78</code> to <code>.88</code>) and normally distributed residuals (Shapiro–Wilk <code>p = .34</code>). For binary Yes/No outcomes, use logistic regression.</p>
<h2>Key takeaways</h2>
<ul>
<li>Linear regression predicts an outcome in real units (<code>satisfaction = 0.92 + 0.61 × service_quality</code> in simple regression).</li>
<li>Multiple regression (<code>R² = .45</code>) isolates each slope while holding other inputs fixed. That is why service quality drops from <code>0.61</code> to <code>0.49</code> and price fairness turns non-significant (<code>p = .13</code>).</li>
<li>Always check residual plots, Durbin–Watson (<code>2.23</code>), residual normality (<code>p = .34</code>), VIF (<code>1.14–1.20</code>), Cook''s distance (<code>0.04</code>), and sample size (<code>n = 150</code>).</li>
<li>Use standardised <code>β</code> to compare inputs on different scales, and report <code>b</code>, 95% CIs, <code>t</code> and <code>p</code> in an APA table.</li>
</ul>
<h2>Related guides</h2>
<ul>
<li>Pillar guide: <a href="https://ceewriting.com/research/data-analysis?software=python">Data Analysis Hub: Python, SPSS and R Tutorials</a></li>
<li>Decision guide: <a href="https://ceewriting.com/blog/how-to-choose-the-right-statistical-test">How to Choose the Right Statistical Test for Your Research Data</a></li>
<li>Correlation first: <a href="https://ceewriting.com/blog/pearson-vs-spearman-correlation">Pearson vs Spearman Correlation: Which Should You Use?</a></li>
<li>Interpreting results: <a href="https://ceewriting.com/blog/how-to-interpret-p-values">How to Interpret P-Values Correctly (and What They Don''t Tell You)</a></li>
<li>Coming soon: <a href="https://ceewriting.com/blog/write-defend-masters-thesis">How to Write and Defend a Master''s Thesis: From Results to Discussion</a> · <a href="https://ceewriting.com/blog/spss-vs-r-vs-python-for-phd-research">SPSS vs. R vs. Python for PhD Research</a></li>
</ul>
<p>Building a regression model for your thesis? We can test assumptions, run simple, multiple or logistic regression and help you interpret and report every coefficient — visit <a href="https://ceewriting.com/services/data-analysis">our data analysis service page</a> to get started.</p>
<p><em>Written by Elijah Adeyeye, B.Ed in Guidance and Counselling, 8 years Data Scientist and 5+ Cybersecurity Specialist and Educator. Reviewed by Ogunwale Mercy. Last updated: 5 December 2026. The dataset used in this guide is simulated for teaching purposes. This guide was prepared with AI assistance and checked by Ogunwale Mercy for accuracy.</em></p>',
  'published',
  '/images/linear-regression-for-beginners-featured.webp',
  'Linear Regression for Beginners: Simple and Multiple',
  'A beginner''s guide to simple and multiple linear regression: run it in Python or SPSS, check assumptions, read the output and report results in APA style.',
  'linear regression for beginners',
  ARRAY['Data Analysis', 'Python', 'SPSS', 'Regression', 'Multiple Regression', 'Statsmodels']::text[],
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);

COMMIT;