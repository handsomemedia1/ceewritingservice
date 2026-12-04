"""Builds the shared Cee Writing practice dataset and runs every analysis used in Cluster 2.
Run: python build_dataset.py  -> writes ceewriting_customer_survey.csv and results.json
"""
import json
import numpy as np
import pandas as pd
from scipy import stats

rng = np.random.default_rng(2026)
n = 150

def likert_items(latent, k, noise=0.6):
    items = np.clip(np.rint(latent[:, None] + rng.normal(0, noise, (len(latent), k))), 1, 5).astype(int)
    return items

branch = rng.choice(["Ikeja", "Lekki", "Yaba"], size=n, p=[0.36, 0.32, 0.32])
gender = rng.choice(["Female", "Male"], size=n, p=[0.52, 0.48])
age = np.clip(np.rint(rng.normal(31, 8, n)), 18, 64).astype(int)

branch_shift = pd.Series(branch).map({"Ikeja": 0.0, "Lekki": 0.35, "Yaba": -0.25}).to_numpy()
sq_lat = rng.normal(3.45, 0.75, n) + branch_shift * 0.6
price_lat = 0.3 * (sq_lat - 3.45) + rng.normal(3.2, 0.7, n)
wait = np.round(rng.gamma(2.2, 7.5, n) * np.exp(-0.25 * (sq_lat - 3.45)), 1)

sq_items = likert_items(sq_lat, 5)
price_items = likert_items(price_lat, 3)
sat_lat = 0.6 + 0.55 * sq_lat + 0.22 * price_lat - 0.012 * wait + branch_shift * 0.3 + rng.normal(0, 0.55, n)
sat_items = likert_items(sat_lat, 4)

df = pd.DataFrame({"respondent_id": np.arange(1, n + 1), "age": age, "gender": gender, "branch": branch})
for i in range(5):
    df[f"sq{i+1}"] = sq_items[:, i]
for i in range(3):
    df[f"pf{i+1}"] = price_items[:, i]
for i in range(4):
    df[f"sat{i+1}"] = sat_items[:, i]
df["wait_time_min"] = wait
df["service_quality"] = df[[f"sq{i+1}" for i in range(5)]].mean(axis=1).round(2)
df["price_fairness"] = df[[f"pf{i+1}" for i in range(3)]].mean(axis=1).round(2)
df["satisfaction"] = df[[f"sat{i+1}" for i in range(4)]].mean(axis=1).round(2)

p_repeat = 1 / (1 + np.exp(-(-6.0 + 1.75 * df["satisfaction"])))
df["repeat_customer"] = np.where(rng.random(n) < p_repeat, "Yes", "No")
p_rec = 1 / (1 + np.exp(-(-5.5 + 1.6 * df["satisfaction"])))
df["would_recommend"] = np.where(rng.random(n) < p_rec, "Yes", "No")
df["satisfaction_level"] = pd.cut(df["satisfaction"], [0, 2.5, 3.5, 5], labels=["Low", "Moderate", "High"]).astype(str)

df.to_csv("ceewriting_customer_survey.csv", index=False)

R = {}
def r3(x):
    return float(np.round(x, 4))

def alpha(cols):
    X = df[cols].to_numpy(float)
    k = X.shape[1]
    return r3(k / (k - 1) * (1 - X.var(axis=0, ddof=1).sum() / X.sum(axis=1).var(ddof=1)))

R["n"] = n
R["cronbach_alpha"] = {"service_quality": alpha([f"sq{i+1}" for i in range(5)]),
                       "price_fairness": alpha([f"pf{i+1}" for i in range(3)]),
                       "satisfaction": alpha([f"sat{i+1}" for i in range(4)])}
R["descriptives"] = df[["age", "service_quality", "price_fairness", "satisfaction", "wait_time_min"]].describe().round(2).to_dict()
R["counts"] = {c: df[c].value_counts().to_dict() for c in ["gender", "branch", "repeat_customer", "would_recommend", "satisfaction_level"]}
R["normality_shapiro"] = {c: {"W": r3(stats.shapiro(df[c]).statistic), "p": r3(stats.shapiro(df[c]).pvalue)}
                          for c in ["service_quality", "satisfaction", "wait_time_min"]}

def corr_block(x, y):
    pr = stats.pearsonr(df[x], df[y])
    ci = pr.confidence_interval(0.95)
    sr = stats.spearmanr(df[x], df[y])
    return {"pearson_r": r3(pr.statistic), "pearson_p": float(pr.pvalue), "pearson_ci95": [r3(ci.low), r3(ci.high)],
            "r_squared": r3(pr.statistic ** 2), "spearman_rho": r3(sr.statistic), "spearman_p": float(sr.pvalue)}
R["correlation"] = {"service_quality~satisfaction": corr_block("service_quality", "satisfaction"),
                    "wait_time~satisfaction": corr_block("wait_time_min", "satisfaction"),
                    "age~satisfaction": corr_block("age", "satisfaction")}

def ttest_block(group, val, a, b):
    g1 = df.loc[df[group] == a, val]; g2 = df.loc[df[group] == b, val]
    w = stats.ttest_ind(g1, g2, equal_var=False); s = stats.ttest_ind(g1, g2, equal_var=True)
    lev = stats.levene(g1, g2, center="median")
    sp = np.sqrt(((len(g1) - 1) * g1.var() + (len(g2) - 1) * g2.var()) / (len(g1) + len(g2) - 2))
    mw = stats.mannwhitneyu(g1, g2, alternative="two-sided")
    wci = w.confidence_interval(0.95)
    return {"groups": [a, b], "n": [int(len(g1)), int(len(g2))], "mean": [r3(g1.mean()), r3(g2.mean())],
            "sd": [r3(g1.std()), r3(g2.std())], "welch_t": r3(w.statistic), "welch_df": r3(w.df), "welch_p": float(w.pvalue),
            "welch_ci95_diff": [r3(wci.low), r3(wci.high)], "student_t": r3(s.statistic), "student_df": r3(s.df),
            "student_p": float(s.pvalue), "levene_W": r3(lev.statistic), "levene_p": r3(lev.pvalue),
            "cohens_d": r3((g1.mean() - g2.mean()) / sp), "mann_whitney_U": float(mw.statistic), "mann_whitney_p": float(mw.pvalue)}
R["ttest"] = {"satisfaction_by_repeat": ttest_block("repeat_customer", "satisfaction", "Yes", "No"),
              "satisfaction_by_gender": ttest_block("gender", "satisfaction", "Female", "Male")}

def chi_block(a, b, sub=None, correction=True):
    d = df if sub is None else sub
    ct = pd.crosstab(d[a], d[b])
    chi = stats.chi2_contingency(ct, correction=correction)
    exp = chi.expected_freq
    k = min(ct.shape) - 1
    out = {"table": ct.to_dict(), "chi2": r3(chi.statistic), "df": int(chi.dof), "p": float(chi.pvalue),
           "expected": np.round(exp, 2).tolist(), "pct_expected_below5": r3((exp < 5).mean() * 100),
           "min_expected": r3(exp.min()), "cramers_v": r3(np.sqrt(chi.statistic / (ct.to_numpy().sum() * k)))}
    if ct.shape == (2, 2):
        fe = stats.fisher_exact(ct)
        out["fisher_odds_ratio"] = r3(fe.statistic); out["fisher_p"] = float(fe.pvalue)
    return out
lvl_order = ["Low", "Moderate", "High"]
R["chisq"] = {"branch_x_satisfaction_level": chi_block("branch", "satisfaction_level"),
              "repeat_x_recommend_yates": chi_block("repeat_customer", "would_recommend"),
              "repeat_x_recommend_no_correction": chi_block("repeat_customer", "would_recommend", correction=False),
              "pilot_first20_repeat_x_recommend": chi_block("repeat_customer", "would_recommend", sub=df.head(20))}

def ols(ycol, xcols):
    X = np.column_stack([np.ones(n)] + [df[c].to_numpy(float) for c in xcols]); y = df[ycol].to_numpy(float)
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    resid = y - X @ beta; p = X.shape[1]
    sigma2 = resid @ resid / (n - p)
    se = np.sqrt(np.diag(sigma2 * np.linalg.inv(X.T @ X)))
    t = beta / se; pv = 2 * stats.t.sf(np.abs(t), n - p)
    tss = ((y - y.mean()) ** 2).sum(); r2 = 1 - resid @ resid / tss
    adj = 1 - (1 - r2) * (n - 1) / (n - p)
    F = (r2 / (p - 1)) / ((1 - r2) / (n - p)); Fp = stats.f.sf(F, p - 1, n - p)
    tcrit = stats.t.ppf(0.975, n - p)
    names = ["const"] + xcols
    coefs = {nm: {"b": r3(b), "se": r3(s), "t": r3(tt), "p": float(pp), "ci95": [r3(b - tcrit * s), r3(b + tcrit * s)]}
             for nm, b, s, tt, pp in zip(names, beta, se, t, pv)}
    # standardized betas
    sdy = y.std(ddof=1)
    for c in xcols:
        coefs[c]["beta_std"] = r3(coefs[c]["b"] * df[c].std() / sdy)
    vif = {}
    for c in xcols:
        others = [o for o in xcols if o != c]
        if others:
            Xo = np.column_stack([np.ones(n)] + [df[o].to_numpy(float) for o in others])
            bo, *_ = np.linalg.lstsq(Xo, df[c].to_numpy(float), rcond=None)
            ro = df[c].to_numpy(float) - Xo @ bo
            r2o = 1 - ro @ ro / ((df[c] - df[c].mean()) ** 2).sum()
            vif[c] = r3(1 / (1 - r2o))
    dw = float(np.sum(np.diff(resid) ** 2) / np.sum(resid ** 2))
    sh = stats.shapiro(resid)
    return {"coefs": coefs, "r2": r3(r2), "adj_r2": r3(adj), "F": r3(F), "F_df": [p - 1, n - p], "F_p": float(Fp),
            "vif": vif, "durbin_watson": r3(dw), "resid_shapiro_p": r3(sh.pvalue)}
R["regression"] = {"simple": ols("satisfaction", ["service_quality"]),
                   "multiple": ols("satisfaction", ["service_quality", "price_fairness", "wait_time_min"])}

json.dump(R, open("results.json", "w"), indent=2, default=str)
print(json.dumps(R, indent=1, default=str))
