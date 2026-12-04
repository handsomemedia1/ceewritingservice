"""Draws the in-body charts for the six Cluster 2 posts from ceewriting_customer_survey.csv."""
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from scipy import stats

df = pd.read_csv("ceewriting_customer_survey.csv")
BLUE, ORANGE, AQUA = "#257de0", "#f47230", "#00b894"
INK, INK2, GRID, AXIS = "#191919", "#666666", "#e7e7e7", "#c2c2c2"
SEQ = ["#84b9f3", "#257de0", "#0f4a96"]
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11, "axes.edgecolor": AXIS, "axes.labelcolor": INK2,
                     "xtick.color": INK2, "ytick.color": INK2, "axes.spines.top": False, "axes.spines.right": False,
                     "axes.grid": True, "grid.color": GRID, "grid.linewidth": 0.8, "axes.axisbelow": True})
SRC = "Source: Cee Writing practice dataset (simulated survey, n = 150)"

def finish(fig, ax, title, sub, name, src=SRC):
    fig.text(0.06, 0.95, title, fontsize=15, fontweight="bold", color=INK, ha="left", va="top")
    fig.text(0.06, 0.895, sub, fontsize=11, color=INK2, ha="left", va="top")
    fig.text(0.06, 0.025, src, fontsize=8.5, color=INK2, ha="left")
    fig.text(0.94, 0.025, "ceewriting.com", fontsize=8.5, color=INK2, ha="right")
    fig.savefig(f"images/{name}.png", dpi=200)
    plt.close(fig)

def newfig():
    fig = plt.figure(figsize=(8, 5))
    ax = fig.add_axes([0.1, 0.14, 0.85, 0.68])
    return fig, ax

# ---------- Post 1: flowchart ----------
fig = plt.figure(figsize=(8, 5)); ax = fig.add_axes([0, 0.06, 1, 0.8]); ax.axis("off"); ax.set_xlim(0, 100); ax.set_ylim(0, 100)
def box(x, y, w, h, text, fc="#ffffff", ec=AXIS, color=INK, bold=False):
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle="round,pad=0.4,rounding_size=2", fc=fc, ec=ec, lw=1.2))
    ax.text(x, y, text, ha="center", va="center", fontsize=9.5, color=color, fontweight="bold" if bold else "normal")
def arrow(x1, y1, x2, y2, label=None):
    ax.annotate("", xy=(x2, y2), xytext=(x1, y1), arrowprops=dict(arrowstyle="-|>", color=INK2, lw=1.1))
    if label:
        ax.text((x1 + x2) / 2 + 1, (y1 + y2) / 2 + 1.5, label, fontsize=8.5, color=INK2, ha="left")
box(50, 93, 46, 8, "What does your research question ask?", fc="#eef5fd", ec=BLUE, bold=True)
cols = [(12.5, "Are two variables\nrelated?", "Pearson r\n(linear, numeric)", "Spearman ρ\n(ordinal / skewed)", "if not linear\nor ordinal"),
        (37.5, "Does X predict\nan outcome Y?", "Linear\nregression", "Check residuals\n& VIF first", "then"),
        (62.5, "Do two group\nmeans differ?", "Welch t-test\n(default)", "Mann–Whitney U\n(ordinal / outliers)", "if not\nnormal-ish"),
        (87.5, "Are two categories\nassociated?", "Chi-square\ntest", "Fisher's exact\n(small counts)", "if expected\ncounts < 5")]
for x, q, a, b, lab in cols:
    arrow(50, 89, x, 74.5)
    box(x, 68, 22, 11, q)
    arrow(x, 62.5, x, 48.5)
    box(x, 42, 21, 11, a, fc="#eef5fd", ec=BLUE, bold=True)
    arrow(x, 36.5, x, 24.5)
    ax.text(x + 1.2, 30.5, lab, fontsize=8, color=INK2, ha="left", va="center")
    box(x, 18, 21, 11, b, fc="#ffffff" if lab == "then" else "#eef5fd", ec=AXIS if lab == "then" else BLUE, bold=lab != "then")
finish(fig, ax, "Which statistical test should you use?", "Start with the question, then the type of variable. Paired designs and 3+ groups need other tests.",
       "choose-statistical-test-flowchart", src="Simplified guide; check each test's assumptions before running it")

# ---------- Post 1: lookup table ----------
rows = [["Your question", "Outcome", "Predictor / groups", "Test (fallback)"],
        ["Are X and Y related?", "Numeric", "Numeric", "Pearson r  (Spearman ρ)"],
        ["Do 2 independent groups differ?", "Numeric", "2 groups", "Welch t-test  (Mann–Whitney U)"],
        ["Do 2 paired measures differ?", "Numeric", "Same people twice", "Paired t-test  (Wilcoxon signed-rank)"],
        ["Do 3+ groups differ?", "Numeric", "3+ groups", "One-way ANOVA  (Kruskal–Wallis)"],
        ["Are 2 categories linked?", "Categorical", "Categorical", "Chi-square  (Fisher's exact)"],
        ["Does X predict Y?", "Numeric", "1+ predictors", "Linear regression"]]
fig = plt.figure(figsize=(8, 5)); ax = fig.add_axes([0.04, 0.1, 0.92, 0.72]); ax.axis("off")
tb = ax.table(cellText=rows[1:], colLabels=rows[0], loc="center", cellLoc="left", colWidths=[0.33, 0.13, 0.19, 0.35])
tb.auto_set_font_size(False); tb.set_fontsize(9); tb.scale(1, 2.1)
for (r, c), cell in tb.get_celld().items():
    cell.set_edgecolor(GRID)
    if r == 0:
        cell.set_facecolor("#eef5fd"); cell.set_text_props(fontweight="bold", color=INK)
    else:
        cell.set_text_props(color=INK)
finish(fig, ax, "Quick reference: matching questions to tests", "The first test assumes its conditions hold; the bracketed test is the usual fallback.",
       "statistical-test-quick-reference-table", src="Cee Writing summary of standard guidance")

# ---------- Post 2: correlation ----------
for x, name, title, color in [("service_quality", "pearson-correlation-scatter-service-quality", "Service quality vs satisfaction", BLUE),
                              ("wait_time_min", "spearman-correlation-wait-time-satisfaction", "Wait time vs satisfaction", ORANGE)]:
    fig, ax = newfig()
    jitter = rng = np.random.default_rng(1)
    ax.scatter(df[x], df["satisfaction"] + rng.uniform(-0.04, 0.04, len(df)), s=28, color=color, alpha=0.75, edgecolor="white", linewidth=0.8)
    b, a = np.polyfit(df[x], df["satisfaction"], 1); xs = np.linspace(df[x].min(), df[x].max(), 50)
    ax.plot(xs, a + b * xs, color=INK, lw=2)
    pr = stats.pearsonr(df[x], df["satisfaction"]); sr = stats.spearmanr(df[x], df["satisfaction"])
    ax.set_xlabel("Service quality score (1–5)" if x == "service_quality" else "Wait time (minutes)")
    ax.set_ylabel("Satisfaction score (1–5)")
    ax.text(0.98, 0.05 if x == "service_quality" else 0.95, f"Pearson r = {pr.statistic:.2f}\nSpearman ρ = {sr.statistic:.2f}\nn = 150",
            transform=ax.transAxes, ha="right", va="bottom" if x == "service_quality" else "top", fontsize=10, color=INK)
    sub = ("Moderate-to-strong positive relationship; the line is the least-squares fit." if x == "service_quality"
           else "Negative relationship; wait time is right-skewed, so Spearman is the safer summary.")
    finish(fig, ax, title, sub, name)

# ---------- Post 3: t-test ----------
fig, ax = newfig()
groups = [("Yes", "Repeat customers", BLUE), ("No", "Not repeat customers", ORANGE)]
rng = np.random.default_rng(3)
for i, (g, lab, c) in enumerate(groups):
    v = df.loc[df.repeat_customer == g, "satisfaction"]
    ax.scatter(i + rng.uniform(-0.16, 0.16, len(v)), v, s=22, color=c, alpha=0.6, edgecolor="white", linewidth=0.6)
    m = v.mean(); ci = stats.t.ppf(0.975, len(v) - 1) * v.std() / np.sqrt(len(v))
    ax.errorbar(i + 0.3, m, yerr=ci, fmt="o", color=INK, ms=8, capsize=6, lw=2)
    ax.text(i + 0.36, m, f"  mean {m:.2f}\n  n = {len(v)}", va="center", fontsize=10, color=INK)
ax.set_xticks([0, 1]); ax.set_xticklabels([g[1] for g in groups]); ax.set_xlim(-0.5, 1.9)
ax.set_ylabel("Satisfaction score (1–5)"); ax.grid(axis="x", visible=False)
finish(fig, ax, "Satisfaction by customer type", "Dots are respondents; black marks are group means with 95% confidence intervals.",
       "welch-t-test-satisfaction-repeat-customers")

fig, ax = newfig()
labels = ["Repeat vs not repeat", "Female vs male"]
for i, (grp, a, b) in enumerate([("repeat_customer", "Yes", "No"), ("gender", "Female", "Male")]):
    g1 = df.loc[df[grp] == a, "satisfaction"]; g2 = df.loc[df[grp] == b, "satisfaction"]
    w = stats.ttest_ind(g1, g2, equal_var=False); ci = w.confidence_interval()
    d = g1.mean() - g2.mean()
    ax.plot([ci.low, ci.high], [i, i], color=BLUE, lw=2.5); ax.plot(d, i, "o", color=BLUE, ms=9)
    ax.text(ci.high + 0.04, i, f"diff = {d:.2f}  [{ci.low:.2f}, {ci.high:.2f}]   p {'< .001' if w.pvalue < .001 else '= ' + format(w.pvalue, '.2f').lstrip('0')}",
            va="center", fontsize=10, color=INK)
ax.axvline(0, color=INK2, lw=1, ls="--"); ax.set_yticks([0, 1]); ax.set_yticklabels(labels); ax.set_ylim(-0.6, 1.6)
ax.set_xlim(-0.4, 2.0); ax.set_xlabel("Difference in mean satisfaction (Welch 95% CI)"); ax.grid(axis="y", visible=False)
fig.axes[0].set_position([0.26, 0.14, 0.70, 0.68])
finish(fig, ax, "Two t-tests, two different stories", "An interval that crosses zero (dashed line) is compatible with no difference.",
       "t-test-confidence-intervals-mean-difference")

# ---------- Post 4: chi-square ----------
fig, ax = newfig()
ct = pd.crosstab(df.branch, df.satisfaction_level, normalize="index")[["Low", "Moderate", "High"]] * 100
counts = pd.crosstab(df.branch, df.satisfaction_level)
left = np.zeros(len(ct))
for lvl, c in zip(["Low", "Moderate", "High"], SEQ):
    ax.barh(ct.index, ct[lvl], left=left, color=c, edgecolor="white", linewidth=2, height=0.55, label=lvl)
    for j, (v, l) in enumerate(zip(ct[lvl], left)):
        ax.text(l + v / 2, j, f"{v:.0f}%", ha="center", va="center", fontsize=10, color="white" if lvl != "Low" else INK)
    left += ct[lvl].to_numpy()
ax.set_yticks(range(len(ct))); ax.set_yticklabels([f"{b} (n = {counts.loc[b].sum()})" for b in ct.index])
ax.set_xlabel("Share of respondents (%)"); ax.set_xlim(0, 100); ax.grid(axis="y", visible=False)
ax.legend(title="Satisfaction level", ncol=3, loc="upper center", bbox_to_anchor=(0.5, -0.16), frameon=False)
fig.axes[0].set_position([0.22, 0.24, 0.73, 0.58])
finish(fig, ax, "Satisfaction level by branch", "χ²(4) = 5.48, p = .24, Cramér's V = 0.14: the differences could plausibly be chance.",
       "chi-square-satisfaction-by-branch-stacked-bar")

fig, axes = plt.subplots(1, 2, figsize=(8, 5)); fig.subplots_adjust(left=0.12, right=0.97, top=0.78, bottom=0.16, wspace=0.45)
pilot = df.head(20); obs = pd.crosstab(pilot.repeat_customer, pilot.would_recommend)
exp = stats.chi2_contingency(obs).expected_freq
for axx, M, t in [(axes[0], obs.to_numpy(), "Observed counts"), (axes[1], exp, "Expected counts")]:
    axx.imshow(np.zeros_like(M, dtype=float), cmap="Greys", vmin=0, vmax=1)
    for (r, c), v in np.ndenumerate(M):
        small = t.startswith("Expected") and v < 5
        axx.add_patch(plt.Rectangle((c - 0.5, r - 0.5), 1, 1, fc="#fde7dc" if small else "#eef5fd", ec="white", lw=3))
        axx.text(c, r, f"{v:.1f}" if t.startswith("Expected") else f"{v:.0f}", ha="center", va="center", fontsize=15,
                 color=INK, fontweight="bold" if small else "normal")
    axx.set_xticks([0, 1]); axx.set_xticklabels(["No", "Yes"]); axx.set_yticks([0, 1]); axx.set_yticklabels(["No", "Yes"])
    axx.set_xlabel("Would recommend"); axx.set_ylabel("Repeat customer"); axx.set_title(t, color=INK, fontsize=12); axx.grid(False)
    for s in axx.spines.values(): s.set_visible(False)
finish(fig, axes[0], "Small pilot sample: when chi-square breaks", "3 of 4 expected counts fall below 5 (orange), so use Fisher's exact test (p = .55).",
       "chi-square-expected-counts-fisher-exact", src="Source: first 20 respondents of the Cee Writing practice dataset")

# ---------- Post 5: regression ----------
X = np.column_stack([np.ones(len(df)), df.service_quality, df.price_fairness, df.wait_time_min])
beta, *_ = np.linalg.lstsq(X, df.satisfaction, rcond=None); fitted = X @ beta; resid = df.satisfaction - fitted
fig, ax = newfig()
ax.scatter(df.service_quality, df.satisfaction, s=26, color=BLUE, alpha=0.7, edgecolor="white", linewidth=0.8)
b, a = np.polyfit(df.service_quality, df.satisfaction, 1); xs = np.linspace(1, 5, 50); ax.plot(xs, a + b * xs, color=INK, lw=2)
ax.text(0.02, 0.95, f"Satisfaction = {a:.2f} + {b:.2f} × Service quality\nR² = 0.37, n = 150", transform=ax.transAxes, va="top", fontsize=10.5, color=INK)
ax.set_xlabel("Service quality score (1–5)"); ax.set_ylabel("Satisfaction score (1–5)")
finish(fig, ax, "Simple linear regression", "Each 1-point rise in service quality goes with a 0.61-point rise in predicted satisfaction.",
       "simple-linear-regression-service-quality-satisfaction")
fig, ax = newfig()
ax.scatter(fitted, resid, s=26, color=AQUA, alpha=0.8, edgecolor="white", linewidth=0.8); ax.axhline(0, color=INK2, lw=1.2, ls="--")
ax.set_xlabel("Fitted (predicted) satisfaction"); ax.set_ylabel("Residual (actual − predicted)")
finish(fig, ax, "Residuals vs fitted values (multiple regression)", "No funnel or curve: a healthy pattern for the linearity and equal-variance assumptions.",
       "regression-residuals-vs-fitted-plot")

# ---------- Post 6: p-values ----------
fig, ax = newfig()
ns = np.arange(10, 401); r = 0.15
t = r * np.sqrt((ns - 2) / (1 - r ** 2)); p = 2 * stats.t.sf(t, ns - 2)
ax.plot(ns, p, color=BLUE, lw=2); ax.axhline(0.05, color=ORANGE, lw=1.5, ls="--")
n_cross = ns[np.argmax(p < 0.05)]
ax.text(400, 0.07, "p = .05", color=INK2, ha="right", fontsize=10)
ax.annotate(f"crosses .05 at n ≈ {n_cross}", xy=(n_cross, 0.05), xytext=(n_cross + 60, 0.35), fontsize=10, color=INK,
            arrowprops=dict(arrowstyle="-|>", color=INK2))
ax.set_xlabel("Sample size (n)"); ax.set_ylabel("Two-sided p-value"); ax.set_ylim(0, 1)
finish(fig, ax, "Same effect, different p-values", "A fixed, small correlation (r = 0.15) becomes 'significant' once the sample is large enough.",
       "p-value-vs-sample-size-same-effect", src="Calculated from the t-distribution for a correlation of r = 0.15; not survey data")
fig, ax = newfig()
items = [("Service quality ↔ satisfaction (r)", "service_quality"), ("Wait time ↔ satisfaction (r)", "wait_time_min"), ("Age ↔ satisfaction (r)", "age")]
for i, (lab, x) in enumerate(items):
    pr = stats.pearsonr(df[x], df.satisfaction); ci = pr.confidence_interval()
    ax.plot([ci.low, ci.high], [i, i], color=BLUE, lw=2.5); ax.plot(pr.statistic, i, "o", color=BLUE, ms=9)
    ptxt = "p < .001" if pr.pvalue < .001 else f"p = {pr.pvalue:.2f}".replace("0.", ".")
    ax.text(ci.high + 0.03, i, f"{pr.statistic:.2f}  [{ci.low:.2f}, {ci.high:.2f}]  {ptxt}", va="center", fontsize=10, color=INK)
ax.axvline(0, color=INK2, lw=1, ls="--"); ax.set_yticks(range(3)); ax.set_yticklabels([i[0] for i in items])
ax.set_xlim(-0.8, 1.75); ax.set_xticks([-0.5, 0, 0.5, 1.0]); ax.set_ylim(-0.6, 2.6); ax.set_xlabel("Correlation with 95% confidence interval"); ax.grid(axis="y", visible=False)
fig.axes[0].set_position([0.33, 0.14, 0.63, 0.68])
finish(fig, ax, "Report the estimate and its interval, not just p", "The interval shows how big the effect might plausibly be.",
       "effect-size-confidence-interval-plot")
print("done")
