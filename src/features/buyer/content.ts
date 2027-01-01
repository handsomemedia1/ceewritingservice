/**
 * Pages written for people who need help (buyers), as opposed to the guides written for people
 * learning to do the work themselves. Each page answers one search a student actually types:
 * a piece of software ("SPSS data analysis help") or a situation ("supervisor corrections").
 *
 * Wording rule: we analyse, explain, edit, check and coach. The student's data, ideas and
 * understanding stay theirs. Never promise to invent data or to "beat" a checker.
 */

import type { ClientQuote } from '@/features/services/content';
import { HIRE_PAGES } from './hire';
import { SECTION_PAGES } from './sections';

export { HIRE_PAGES, SECTION_PAGES };

export type Faq = { q: string; a: string };

export type BuyerPage = {
  slug: string;
  kind: 'software' | 'problem' | 'hire' | 'section';
  /** Full path of the page. */
  path: string;
  /** Short name used in lists, breadcrumbs and the WhatsApp message. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  /** "Sound familiar?" — the situations that bring people here. */
  signs: string[];
  /** What we do, step by step or item by item. */
  work: { title: string; desc: string }[];
  workHeading: string;
  deliverables: string[];
  sendUs: string[];
  /** Short true facts under the hero buttons. */
  facts?: string[];
  /** Breadcrumb label of a section page. */
  crumb?: string;
  /** "Which one are you?": one card for each service in a section, with its live price, or a link to a guide. */
  choicesEyebrow?: string;
  choicesHeading?: string;
  choices?: {
    service?: string;
    href?: string;
    title: string;
    degrees: string;
    problem: string;
    help: string;
    /** Button label. Leave out when the work has no page of its own; the WhatsApp button stays. */
    link?: string;
    /** What the WhatsApp message says, when it is not the link label or the page name. */
    topic?: string;
  }[];
  /** Two-column comparisons, shown after the work list. Say where any figure came from. */
  tables?: { eyebrow: string; heading: string; intro: string; head: [string, string]; rows: [string, string][]; note?: string; source?: { href: string; label: string } }[];
  /** Where we work and how, for pages that answer "near me" searches. */
  areas?: { name: string; how: string; detail: string }[];
  faqs: Faq[];
  /** Service whose live price is shown. Omit when the price depends on the job. */
  priceService?: string;
  /** Asks the price in the words people search. Answered with the live price of priceService. */
  priceQuestion?: string;
  /** Shows the sample analysis. */
  showSample?: boolean;
  /** Shown instead of a price when there is no priceService. */
  priceNote?: string;
  /** A published client quote that fits this page. When set, unrelated stories are not shown. */
  quote?: ClientQuote;
  /** Matching testimonial services. */
  testimonials: string[];
  /** Only show stories from clients at these levels. */
  testimonialLevels?: string[];
  /** Slugs of other buyer pages to suggest. */
  related: string[];
  /** Existing services to link. */
  services: { slug: string; label: string }[];
};

const DATA_SERVICE = { slug: 'data-analysis', label: 'Data Analysis service' };

const SHARED_ANALYSIS_DELIVERABLES = [
  'Results tables and figures formatted for your chapter (APA style unless your department uses another)',
  'A plain-language explanation of every result: what it shows and what it means for your hypothesis or research question',
  'Short notes on the assumptions checked, so you can answer "why did you use this test?"',
  'One round of questions answered after delivery, plus revisions within 7 days',
];

export const SOFTWARE_PAGES: BuyerPage[] = [
  {
    slug: 'spss',
    kind: 'software',
    path: '/services/data-analysis/spss',
    name: 'SPSS data analysis',
    metaTitle: 'SPSS Data Analysis Services in Nigeria: Prices and Sample',
    metaDescription:
      'SPSS data analysis for your project or thesis: clean data, the right tests, APA tables and every result explained. See a sample and the price in naira.',
    eyebrow: 'Data analysis · SPSS',
    h1: 'SPSS data analysis services in Nigeria',
    lead: 'Send us your data and your research questions. We run the right tests in SPSS, build the tables your chapter needs and explain every result so you can write about it and defend it.',
    intro: [
      'SPSS is the package most Nigerian departments expect for questionnaire-based projects, from final-year BSc work to MSc dissertations. The software is easy to open and easy to get wrong: a test that does not match the hypothesis, Likert items that were never reverse-coded, or pages of output with no idea which numbers to report.',
      'We work from your objectives, not from a list of tests. Each research question or hypothesis is matched to the analysis that actually answers it, the assumptions are checked, and the results are written up in the format your supervisor expects.',
    ],
    signs: [
      'Your questionnaire data is in Excel or Google Forms and you have not started the analysis',
      'You are not sure which test answers each hypothesis',
      'You have SPSS output but do not know what to report or how to interpret it',
      'Your supervisor asked for reliability, normality or assumption checks you did not do',
    ],
    workHeading: 'Analyses we run in SPSS',
    work: [
      { title: 'Cleaning and coding', desc: 'Importing from Excel or Google Forms, coding responses, reverse-scoring negatively worded Likert items and handling missing data.' },
      { title: 'Descriptive statistics', desc: 'Frequencies, percentages, means and standard deviations for respondent profiles and every scale.' },
      { title: 'Reliability and validity', desc: "Cronbach's alpha for each construct and exploratory factor analysis (KMO, Bartlett's test, loadings) where your design calls for it." },
      { title: 'Group comparisons', desc: 'Independent and paired t-tests, one-way ANOVA with post-hoc tests, and chi-square tests of independence.' },
      { title: 'Relationships and prediction', desc: 'Pearson and Spearman correlation, multiple linear regression and binary logistic regression, with the diagnostics reported.' },
      { title: 'Non-parametric alternatives', desc: 'Mann-Whitney U, Kruskal-Wallis and Wilcoxon tests when your data does not meet the assumptions.' },
    ],
    deliverables: [
      'Your cleaned dataset (.sav) and the SPSS output file (.spv)',
      'The syntax file, so every result can be re-run and checked',
      ...SHARED_ANALYSIS_DELIVERABLES,
    ],
    sendUs: [
      'Your raw data (Excel, CSV, Google Forms export or .sav)',
      'Your questionnaire',
      'Your objectives, research questions and hypotheses (usually in Chapter 1)',
      'Chapter 3, or a note of the analysis your supervisor approved',
      'Your deadline',
    ],
    faqs: [
      { q: 'I entered my data in Excel. Can you still use SPSS?', a: 'Yes. We import it, check the coding against your questionnaire and fix inconsistencies before any test is run. You receive the data back as a clean SPSS file.' },
      { q: 'Do I need SPSS installed to use what you send?', a: 'No. Alongside the .sav and .spv files you get the tables and explanations in Word, so you can paste them into your chapter. The SPSS files are there if your supervisor wants to see the output.' },
      { q: 'Which SPSS test should I use for my hypotheses?', a: 'It depends on what each variable measures (categories, ranks or scores) and how many groups you compare. Our free statistical test selector gives a first answer; in the consultation we confirm it against your actual data.' },
      { q: 'Will you change my data to get significant results?', a: 'No. We never invent, delete or alter responses to change a result. A non-significant finding is still a finding, and we show you how to report and discuss it properly.' },
    ],
    priceQuestion: 'How much does SPSS data analysis cost in Nigeria?',
    showSample: true,
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['chapter-4-data-analysis', 'questionnaire-design-and-analysis', 'amos', 'stata'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'stata',
    kind: 'software',
    path: '/services/data-analysis/stata',
    name: 'Stata data analysis',
    metaTitle: 'Stata Data Analysis Help: Panel Data | Cee Writing',
    metaDescription:
      'Stata help for economics, finance and health research: panel data, fixed and random effects, logit, probit and diagnostics, with do-files and write-ups.',
    eyebrow: 'Data analysis · Stata',
    h1: 'Stata data analysis help',
    lead: 'Econometrics and applied statistics in Stata for economics, finance, accounting and public health research, with a do-file you can re-run and results you can explain.',
    intro: [
      'Stata is the standard for panel data and applied econometrics: firm-level data from annual reports, country data from the World Bank, or household and health surveys with sampling weights. Most of the difficulty is not the command itself but choosing the right estimator and showing that it is valid.',
      'We set up your data, run the estimators your study needs, carry out the diagnostic tests examiners ask about, and write the results up so each coefficient is interpreted in the terms of your research question.',
    ],
    signs: [
      'You have panel data and need to choose between pooled OLS, fixed effects and random effects',
      'Your supervisor asked for a Hausman test, robust standard errors or diagnostic tests',
      'Your outcome is yes/no and you need logit or probit with marginal effects',
      'You have Stata output but cannot interpret the coefficients',
    ],
    workHeading: 'Analyses we run in Stata',
    work: [
      { title: 'Panel data', desc: 'Pooled OLS, fixed and random effects, the Hausman test, and GMM where your model has a lagged dependent variable.' },
      { title: 'Regression with diagnostics', desc: 'OLS with tests for heteroskedasticity, multicollinearity (VIF), autocorrelation and normality of residuals, and robust or clustered standard errors.' },
      { title: 'Binary and count outcomes', desc: 'Logit and probit with marginal effects, ordered models, and Poisson or negative binomial regression.' },
      { title: 'Causal designs', desc: 'Instrumental variables (2SLS), difference-in-differences and propensity score matching, with the assumptions discussed.' },
      { title: 'Survey data', desc: 'Weighted estimates using svy commands for DHS-style and household survey datasets.' },
      { title: 'Time series', desc: 'Unit root tests, ARDL and cointegration for country-level data such as CBN or World Bank series.' },
    ],
    deliverables: [
      'A commented do-file and the log file of every result',
      'Your merged and cleaned dataset (.dta), saved for an older Stata version if you need it',
      ...SHARED_ANALYSIS_DELIVERABLES,
    ],
    sendUs: [
      'Your dataset, or the list of variables and sources if it still needs assembling',
      'Your objectives and hypotheses',
      'The model specification in your Chapter 3, if you have one',
      'Your deadline',
    ],
    faqs: [
      { q: 'I have not collected my secondary data yet. Can you help?', a: 'We can advise on public sources, such as the World Bank World Development Indicators, the CBN Statistical Bulletin or company annual reports, and on how to structure the dataset. The variables and period should still be agreed with your supervisor.' },
      { q: 'Fixed effects or random effects: which should I use?', a: 'The Hausman test is the usual starting point, but the choice also depends on your data and what your research question needs. We run the tests and explain the decision in a way you can defend.' },
      { q: 'My school uses EViews, not Stata. Does that matter?', a: 'Tell us in the consultation. If your department expects a particular package we use it, so your output matches what your supervisor knows.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['eviews', 'r', 'chapter-4-data-analysis', 'spss'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'r',
    kind: 'software',
    path: '/services/data-analysis/r',
    name: 'R data analysis',
    metaTitle: 'R Programming Help for Research and Statistics | Cee Writing',
    metaDescription:
      'Help with R for your thesis or paper: regression, mixed models, SEM with lavaan, survival analysis, ggplot2 charts and reproducible reports.',
    eyebrow: 'Data analysis · R',
    h1: 'R data analysis help',
    lead: 'Statistical analysis in R with clean, commented code, publication-quality charts and a reproducible report your supervisor or reviewers can re-run.',
    intro: [
      'R is free, powerful and unforgiving: one wrong data type or package version and the analysis stops. It is the language of choice for many postgraduate programmes, public health and biological sciences, and journals that expect reproducible code.',
      'We write the analysis as a script you can follow line by line, comment what each step does and why, and produce charts that are ready for a thesis or journal submission.',
    ],
    signs: [
      'Your programme or journal expects the analysis in R and you are new to it',
      'Your code throws errors you cannot fix',
      'You need mixed-effects, survival or structural equation models',
      'Your charts are not good enough for publication',
    ],
    workHeading: 'Analyses we run in R',
    work: [
      { title: 'Data preparation', desc: 'Importing, reshaping and cleaning data with the tidyverse, including merging several files and recoding variables.' },
      { title: 'Regression and GLMs', desc: 'Linear, logistic, Poisson and negative binomial models with diagnostics and clear coefficient tables.' },
      { title: 'Mixed-effects models', desc: 'Multilevel models with lme4 for repeated measures, students within schools or patients within hospitals.' },
      { title: 'SEM and CFA', desc: 'Confirmatory factor analysis and structural equation models with lavaan, including fit indices and mediation.' },
      { title: 'Survival and time series', desc: 'Kaplan-Meier curves and Cox regression; ARIMA and forecasting for time-ordered data.' },
      { title: 'Charts and reports', desc: 'ggplot2 figures at print resolution and R Markdown or Quarto reports that rebuild every table from the data.' },
    ],
    deliverables: [
      'A commented R script or R Markdown / Quarto file that runs from start to finish',
      'High-resolution figures (PNG and PDF)',
      ...SHARED_ANALYSIS_DELIVERABLES,
    ],
    sendUs: [
      'Your data file(s)',
      'Your research questions and planned analysis',
      'Any code you have already written, even if it does not work',
      'Journal or department requirements for figures and tables',
      'Your deadline',
    ],
    faqs: [
      { q: 'Can you fix my existing R code instead of starting again?', a: 'Yes. Send the script and the error message. Often the fix is small, and we explain what went wrong so it does not happen again.' },
      { q: 'Will the code run on my computer?', a: 'We list the packages and versions used, and the script installs anything missing. If it does not run on your machine, we help you fix it.' },
      { q: 'Can you teach me while doing the analysis?', a: 'Yes. Many clients ask for a walkthrough call where we go through the script together, so you understand and can modify it yourself.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['python', 'stata', 'amos', 'chapter-4-data-analysis'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'python',
    kind: 'software',
    path: '/services/data-analysis/python',
    name: 'Python data analysis',
    metaTitle: 'Python Data Analysis Help for Research | Cee Writing',
    metaDescription:
      'Python help for research: cleaning with pandas, statistics with statsmodels, machine learning with scikit-learn, and notebooks you can run and explain.',
    eyebrow: 'Data analysis · Python',
    h1: 'Python data analysis help',
    lead: 'Statistics, machine learning and text analysis in Python, delivered as a notebook that runs from top to bottom, with every step explained.',
    intro: [
      'Computer science, engineering and data science projects increasingly expect Python: a large dataset to clean, a prediction model to build and evaluate, or thousands of tweets or reviews to analyse.',
      'The hard part is usually not writing code but doing it properly: splitting data correctly, avoiding leakage, choosing honest evaluation metrics and explaining what the model actually learned. That is where we focus.',
    ],
    signs: [
      'Your project needs a machine learning model and you are not sure how to evaluate it',
      'Your dataset is too large or messy for Excel',
      'You need sentiment or text analysis on reviews, tweets or survey comments',
      'Your notebook runs but you cannot explain the results',
    ],
    workHeading: 'Analyses we run in Python',
    work: [
      { title: 'Cleaning large datasets', desc: 'pandas pipelines for merging, reshaping, handling missing values and engineering features.' },
      { title: 'Statistical models', desc: 'Regression, hypothesis tests and time-series models with statsmodels and SciPy, reported like a statistics chapter.' },
      { title: 'Machine learning', desc: 'Classification, regression and clustering with scikit-learn, with train/test splits, cross-validation and honest metrics.' },
      { title: 'Text analysis', desc: 'Cleaning text, sentiment analysis, topic modelling and word-frequency analysis for qualitative or social media data.' },
      { title: 'Model explanation', desc: 'Feature importance, confusion matrices and plain-language summaries of what drives predictions.' },
      { title: 'Visualisation', desc: 'Clear charts with matplotlib and seaborn, ready for a report or presentation.' },
    ],
    deliverables: [
      'A Jupyter or Google Colab notebook that runs top to bottom, with comments',
      'A list of required packages, and any trained model files',
      ...SHARED_ANALYSIS_DELIVERABLES,
    ],
    sendUs: [
      'Your dataset, or a link to it',
      'Your project objectives and what the model should predict or explain',
      'Any existing code',
      'Your deadline',
    ],
    faqs: [
      { q: 'Do I need to install Python?', a: 'No. We can deliver a Google Colab notebook that runs in your browser. If your project requires a local setup, we tell you exactly what to install.' },
      { q: 'Can you build a machine learning model for my final-year project?', a: 'We help you build and evaluate it properly, and explain every step so you can present it. The project, its question and its write-up remain yours.' },
      { q: 'My model has 99% accuracy. Is that good?', a: 'Often it is a warning sign: data leakage or an imbalanced dataset. We check for both and report metrics that reflect real performance.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['r', 'chapter-4-data-analysis', 'spss', 'project-defence-preparation'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'nvivo',
    kind: 'software',
    path: '/services/data-analysis/nvivo',
    name: 'NVivo qualitative analysis',
    metaTitle: 'NVivo Data Analysis Services for Theses | Cee Writing',
    metaDescription:
      'Help with interviews and focus groups: coding in NVivo, thematic analysis, codebooks and a findings chapter built on your participants’ own words.',
    eyebrow: 'Data analysis · NVivo',
    h1: 'NVivo and qualitative data analysis help',
    lead: 'From interview transcripts to clear, well-evidenced themes. We code your data in NVivo, build the codebook and show how each theme is supported by what participants said.',
    intro: [
      'Qualitative research generates a lot of text and very little guidance on what to do with it. Students often end up with themes that are really just interview questions, or quotes with no analysis around them, and supervisors notice.',
      'We follow an established approach, usually Braun and Clarke’s reflexive thematic analysis, and keep an audit trail from transcript to code to theme, so your findings chapter is easy to defend.',
    ],
    signs: [
      'You have many pages of interview or focus-group transcripts and no themes yet',
      'Your supervisor says your themes are just topics or interview questions',
      'You need to show how you coded the data, not just the result',
      'You are not sure how to present quotes in the findings chapter',
    ],
    workHeading: 'What the analysis covers',
    work: [
      { title: 'Setting up the project', desc: 'Importing transcripts into NVivo with participant attributes (age, role, location) so you can compare groups.' },
      { title: 'Coding', desc: 'Inductive, deductive or mixed coding, depending on your framework, with every code defined.' },
      { title: 'Developing themes', desc: 'Grouping codes into themes and sub-themes, then reviewing them against the full dataset.' },
      { title: 'Comparisons and queries', desc: 'Framework matrices, word frequency and coding comparisons across participant groups.' },
      { title: 'Theme map', desc: 'A visual map of themes and how they relate, ready for your chapter.' },
      { title: 'Findings write-up support', desc: 'Selecting strong quotes and showing how to analyse them rather than just list them.' },
    ],
    deliverables: [
      'The NVivo project file with all coding',
      'A codebook: every code, its definition and an example quote',
      'A theme map and a table of themes, sub-themes and supporting quotes',
      'A short methods note describing the analysis steps, for your methodology chapter',
      'One round of questions answered after delivery, plus revisions within 7 days',
    ],
    sendUs: [
      'Your transcripts (Word or PDF), with names removed or replaced',
      'Your research questions and interview guide',
      'Your theoretical framework, if you use one',
      'Your deadline',
    ],
    faqs: [
      { q: 'I only have audio recordings. Can you still help?', a: 'Tell us how many recordings and how long they are. We will discuss the options for getting accurate transcripts before the analysis starts.' },
      { q: 'Do I have to use NVivo?', a: 'No. If your department does not require it, the same analysis can be done with a structured coding spreadsheet. We use NVivo when it helps or is expected.' },
      { q: 'How do you protect participants’ confidentiality?', a: 'We ask for transcripts with names replaced, keep files private and never share them. If something identifying slipped through, we flag it for you to anonymise.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['chapter-4-data-analysis', 'supervisor-corrections', 'spss', 'project-defence-preparation'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'smartpls',
    kind: 'software',
    path: '/services/data-analysis/smartpls',
    name: 'SmartPLS (PLS-SEM) analysis',
    metaTitle: 'SmartPLS Data Analysis Services: PLS-SEM | Cee Writing',
    metaDescription:
      'SmartPLS help for PLS-SEM: outer loadings, AVE, HTMT, bootstrapped paths, R², f², mediation and moderation, reported to current guidelines.',
    eyebrow: 'Data analysis · SmartPLS',
    h1: 'SmartPLS (PLS-SEM) analysis help',
    lead: 'PLS-SEM in SmartPLS for survey-based research: measurement model, structural model, mediation and moderation, reported the way reviewers and examiners expect.',
    intro: [
      'PLS-SEM has become the default for management, marketing, information systems and education research built on questionnaires with several constructs. It is also easy to report badly: missing HTMT, AVE below the threshold, or path coefficients without bootstrapped confidence intervals.',
      'We assess your measurement model first, fix what can legitimately be fixed, then test your hypotheses in the structural model and report everything in the standard sequence used in published PLS-SEM studies.',
    ],
    signs: [
      'Your questionnaire has several constructs and your supervisor wants SEM',
      'Your HTMT values are too high or your AVE is below 0.50',
      'You need to test mediation or moderation',
      'Reviewers asked for f², Q² or PLSpredict',
    ],
    workHeading: 'What the analysis covers',
    work: [
      { title: 'Measurement model', desc: "Outer loadings, Cronbach's alpha, composite reliability and AVE for convergent validity." },
      { title: 'Discriminant validity', desc: 'HTMT ratios and the Fornell-Larcker criterion, with fixes when items cross-load.' },
      { title: 'Structural model', desc: 'Bootstrapped path coefficients with t-values, p-values and confidence intervals for every hypothesis.' },
      { title: 'Model quality', desc: 'R², f² effect sizes, collinearity (VIF), and Q² or PLSpredict for predictive relevance.' },
      { title: 'Mediation and moderation', desc: 'Specific indirect effects and interaction terms, with clear interpretation.' },
      { title: 'Advanced options', desc: 'Multi-group analysis (MGA) and importance-performance map analysis (IPMA) when your study needs them.' },
    ],
    deliverables: [
      'The SmartPLS project file',
      'Measurement and structural model tables in the standard reporting order',
      'A model diagram with path coefficients and R² values',
      ...SHARED_ANALYSIS_DELIVERABLES.slice(1),
    ],
    sendUs: [
      'Your data (Excel or CSV)',
      'Your questionnaire showing which items belong to which construct',
      'Your conceptual model and hypotheses',
      'Your deadline',
    ],
    faqs: [
      { q: 'Should I use SmartPLS or AMOS?', a: 'SmartPLS (PLS-SEM) suits prediction-focused studies, smaller samples and complex models. AMOS (CB-SEM) suits theory testing where overall model fit matters. We recommend one in the consultation based on your study.' },
      { q: 'Can you delete items to improve my results?', a: 'Items can be dropped only for documented measurement reasons, such as low loadings, and we report every change. We do not remove items just to make a hypothesis significant.' },
      { q: 'What sample size do I need?', a: 'It depends on your model. A common approach is the inverse square root method or a power analysis. We can check your sample before you start.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['amos', 'questionnaire-design-and-analysis', 'spss', 'chapter-4-data-analysis'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'amos',
    kind: 'software',
    path: '/services/data-analysis/amos',
    name: 'AMOS (CFA and SEM) analysis',
    metaTitle: 'AMOS Help: CFA, Model Fit and SEM | Cee Writing',
    metaDescription:
      'AMOS help for CFA and SEM: model fit (CFI, TLI, RMSEA, SRMR), validity, structural paths and bootstrapped mediation, clearly reported and explained.',
    eyebrow: 'Data analysis · AMOS',
    h1: 'AMOS (CFA and SEM) analysis help',
    lead: 'Confirmatory factor analysis and covariance-based SEM in AMOS, with model fit you can justify and results reported clearly.',
    intro: [
      'AMOS is often the package supervisors ask for when a study tests an established theory: first a confirmatory factor analysis to show the measures work, then a structural model to test the hypotheses.',
      'Poor model fit is the most common problem. We diagnose why the model does not fit, make only changes that can be defended, and report the fit indices and validity evidence examiners look for.',
    ],
    signs: [
      'Your supervisor wants CFA before the structural model',
      'Your model fit indices are below the accepted thresholds',
      'You need convergent and discriminant validity evidence',
      'You need to test mediation with bootstrapping',
    ],
    workHeading: 'What the analysis covers',
    work: [
      { title: 'Confirmatory factor analysis', desc: 'Standardised loadings, composite reliability, AVE and discriminant validity for each construct.' },
      { title: 'Model fit', desc: 'Chi-square/df, CFI, TLI, RMSEA and SRMR, with any modification justified by theory.' },
      { title: 'Structural model', desc: 'Path coefficients, significance and squared multiple correlations for each hypothesis.' },
      { title: 'Mediation', desc: 'Indirect effects with bootstrapped confidence intervals.' },
      { title: 'Group comparisons', desc: 'Multi-group analysis and measurement invariance when you compare groups.' },
      { title: 'Data screening', desc: 'Missing data, outliers and multivariate normality checked before modelling.' },
    ],
    deliverables: [
      'The AMOS model file (.amw) and output',
      'CFA, validity, fit and path tables in the standard reporting order',
      'A model diagram with standardised estimates',
      ...SHARED_ANALYSIS_DELIVERABLES.slice(1),
    ],
    sendUs: [
      'Your data (SPSS .sav, Excel or CSV)',
      'Your questionnaire showing which items belong to which construct',
      'Your conceptual model and hypotheses',
      'Your deadline',
    ],
    faqs: [
      { q: 'My model fit is poor. Can it be fixed?', a: 'Often, yes: problem items, correlated errors that theory supports, or a construct that should be split. Every change is documented. If the model genuinely does not fit, we explain how to report and discuss that honestly.' },
      { q: 'Should I use AMOS or SmartPLS?', a: 'AMOS (CB-SEM) suits theory testing where overall fit matters; SmartPLS (PLS-SEM) suits prediction, smaller samples and complex models. We help you choose in the consultation.' },
      { q: 'I do not have AMOS. Is that a problem?', a: 'No. You receive the tables, diagrams and explanations in Word, plus the AMOS files for your supervisor.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['smartpls', 'spss', 'questionnaire-design-and-analysis', 'chapter-4-data-analysis'],
    services: [DATA_SERVICE],
  },
  {
    slug: 'eviews',
    kind: 'software',
    path: '/services/data-analysis/eviews',
    name: 'EViews econometric analysis',
    metaTitle: 'EViews Data Analysis Help: ARDL and VECM | Cee Writing',
    metaDescription:
      'EViews help for economics and finance projects: unit root tests, ARDL, Johansen cointegration, VECM, Granger causality, GARCH and diagnostics.',
    eyebrow: 'Data analysis · EViews',
    h1: 'EViews econometric analysis help',
    lead: 'Time-series econometrics in EViews for economics, banking, finance and accounting projects, from unit root tests to ARDL, VECM and GARCH.',
    intro: [
      'Many economics and finance projects in Nigerian universities study how variables such as inflation, exchange rates, interest rates, oil prices and GDP move together over time, often using CBN Statistical Bulletin or World Bank data. EViews is the usual tool.',
      'The sequence matters: test for stationarity, choose the model the results point to, check the diagnostics, and only then interpret. We follow that sequence and explain each decision so you can defend it.',
    ],
    signs: [
      'You have annual or quarterly data and do not know whether to use ARDL, Johansen or VAR',
      'Your unit root results are mixed and you are not sure what they mean',
      'Your supervisor asked for diagnostic or stability tests',
      'You have EViews output but cannot interpret the long-run and short-run results',
    ],
    workHeading: 'Analyses we run in EViews',
    work: [
      { title: 'Stationarity', desc: 'ADF and Phillips-Perron unit root tests, with the order of integration of every variable.' },
      { title: 'ARDL bounds test', desc: 'Long-run and short-run estimates and the error correction term when variables are a mix of I(0) and I(1).' },
      { title: 'Johansen cointegration and VECM', desc: 'Cointegrating relationships and adjustment to equilibrium when all variables are I(1).' },
      { title: 'Causality and dynamics', desc: 'Granger causality, VAR, impulse responses and variance decomposition.' },
      { title: 'Volatility', desc: 'ARCH and GARCH models for stock returns, exchange rates and other financial series.' },
      { title: 'Diagnostics', desc: 'Serial correlation LM, heteroskedasticity, normality, Ramsey RESET and CUSUM stability tests.' },
    ],
    deliverables: [
      'The EViews workfile (.wf1) with every estimate',
      'Results tables for unit root, model, and diagnostic tests',
      ...SHARED_ANALYSIS_DELIVERABLES.slice(1),
    ],
    sendUs: [
      'Your data in Excel, or the variables, period and sources you plan to use',
      'Your objectives and hypotheses',
      'The model in your Chapter 3, if you have one',
      'Your deadline',
    ],
    faqs: [
      { q: 'Should I use ARDL or Johansen cointegration?', a: 'It depends on the unit root results. ARDL works when variables are a mix of I(0) and I(1); Johansen needs all variables to be I(1). We run the tests first and choose from the evidence.' },
      { q: 'Can you help me get the data?', a: 'We can point you to the right tables in public sources such as the CBN Statistical Bulletin and the World Bank. The variables and period should be agreed with your supervisor.' },
      { q: 'Can the same analysis be done in Stata?', a: 'Yes. If your department expects Stata or R, tell us and we use that instead.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis'],
    related: ['stata', 'chapter-4-data-analysis', 'r', 'supervisor-corrections'],
    services: [DATA_SERVICE],
  },
];

export const PROBLEM_PAGES: BuyerPage[] = [
  {
    slug: 'chapter-4-data-analysis',
    kind: 'problem',
    path: '/help/chapter-4-data-analysis',
    name: 'Chapter 4 data analysis',
    metaTitle: 'Chapter 4 Data Analysis Help in Nigeria | Cee Writing',
    metaDescription:
      'Data collected but stuck on Chapter 4? We match each research question to the right test, run the analysis and explain every result. Free consultation.',
    eyebrow: 'Help with · Chapter 4',
    h1: 'Stuck on Chapter 4? Get help with your data analysis',
    lead: 'You have collected your data. Now it has to become tables, tests and interpretation that answer your research questions. We do the analysis with you and explain every result so you can present and defend it.',
    intro: [
      'Chapter 4 is where most projects stall. The data is in, the deadline is close, and the chapter needs the right test for each hypothesis, correctly formatted tables and an interpretation that links back to your objectives.',
      'We start from your research questions and hypotheses, choose the analysis that answers each one, run it in the software your department expects (SPSS, Stata, EViews, R, Python, SmartPLS, AMOS or NVivo) and explain what every number means.',
    ],
    signs: [
      'Your data is collected but the analysis has not started',
      'You do not know which test answers each research question or hypothesis',
      'Your supervisor returned Chapter 4 saying the analysis is wrong or incomplete',
      'You have tables but cannot write the interpretation',
    ],
    workHeading: 'How we help',
    work: [
      { title: '1. Match questions to tests', desc: 'Each research question and hypothesis is paired with the analysis that answers it, and we explain why.' },
      { title: '2. Prepare the data', desc: 'Cleaning, coding, reverse-scoring and checking for missing values and outliers.' },
      { title: '3. Run the analysis', desc: 'Descriptive statistics, reliability, then the tests for each hypothesis, with assumptions checked.' },
      { title: '4. Tables and figures', desc: 'Formatted for your chapter in APA style or your department’s format.' },
      { title: '5. Interpretation', desc: 'What each result shows, whether each hypothesis is supported, and how it links to your objectives.' },
      { title: '6. Walkthrough', desc: 'A call or voice notes going through the results, so you can explain them to your supervisor and panel.' },
    ],
    deliverables: [
      'All analysis output and data files in the software used',
      ...SHARED_ANALYSIS_DELIVERABLES,
    ],
    sendUs: [
      'Chapter 1 (or your objectives, research questions and hypotheses)',
      'Chapter 3 (methodology)',
      'Your raw data and your questionnaire or interview guide',
      'Your department’s format, if it has one',
      'Your deadline',
    ],
    faqs: [
      { q: 'I have not collected my data yet. Can you still help?', a: 'Yes, but the data must be real and collected by you. We can help design the questionnaire, plan the sample and set up the form so the analysis is straightforward later. We never invent or alter data.' },
      { q: 'Which software will you use?', a: 'Whatever your department expects. Most undergraduate questionnaire projects use SPSS; economics often uses EViews or Stata; qualitative work uses NVivo or a coding framework.' },
      { q: 'Will you also help with Chapter 5?', a: 'We can review and edit your discussion draft and show how each finding links to the literature, so the discussion is consistent with your results.' },
      { q: 'How quickly can you deliver?', a: 'It depends on the size of the dataset and the number of hypotheses. Tell us your deadline in your first message and we confirm what is realistic before you commit.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis', 'Thesis or Dissertation'],
    related: ['spss', 'questionnaire-design-and-analysis', 'supervisor-corrections', 'project-defence-preparation'],
    services: [DATA_SERVICE, { slug: 'bsc-project-writing-undergraduate', label: 'Undergraduate project support' }, { slug: 'msc-project-dissertation-writing-postgraduate', label: 'MSc dissertation support' }],
  },
  {
    slug: 'supervisor-corrections',
    kind: 'problem',
    path: '/help/supervisor-corrections',
    name: 'Supervisor corrections',
    metaTitle: 'Thesis and Project Corrections Help | Cee Writing',
    metaDescription:
      'Chapter returned with corrections? We explain every comment, build a correction plan and help you fix method, analysis, structure and referencing.',
    eyebrow: 'Help with · Corrections',
    h1: 'Help with supervisor corrections',
    lead: 'Your chapter came back covered in comments. We go through every one with you, explain what your supervisor is asking for, and help you fix it properly before you resubmit.',
    intro: [
      'Corrections are normal, but they can be hard to act on. Comments are often brief ("rework this", "not clear", "wrong test") and it is not always obvious what would satisfy them, especially with a resubmission date already set.',
      'We turn the comments into a clear correction plan, fix the problems in the methodology, analysis, structure, referencing and language, and make sure every comment has been addressed before the chapter goes back.',
    ],
    signs: [
      'A chapter came back with many comments and a short resubmission date',
      'Some comments are vague and you are not sure what is expected',
      'Your supervisor says the methodology or analysis is wrong',
      'You have corrections after your defence or viva',
    ],
    workHeading: 'How we help',
    work: [
      { title: 'Read every comment', desc: 'We explain what each comment means and what a good response looks like.' },
      { title: 'Correction plan', desc: 'A table of each comment, the action needed and where it goes in the document. Useful to send back with your resubmission.' },
      { title: 'Methodology and analysis', desc: 'Fixing the design, sampling, choice of test or interpretation when that is what was flagged.' },
      { title: 'Structure and argument', desc: 'Reorganising sections, tightening the problem statement and linking objectives, methods and findings.' },
      { title: 'Referencing and formatting', desc: 'Citations, reference list and layout brought in line with your department’s style.' },
      { title: 'Final check', desc: 'Every comment ticked off before you resubmit.' },
    ],
    deliverables: [
      'A correction plan (comment, action, location)',
      'Your corrected chapter with changes tracked, so you can see and understand each one',
      'Explanations of the main changes, so you can discuss them with your supervisor',
      'Revisions within 7 days if your supervisor returns further comments on the same issues',
    ],
    sendUs: [
      'The returned draft with comments (Word or PDF), or photos of handwritten comments',
      'Any written feedback or minutes from your defence',
      'Your department’s guidelines',
      'Your resubmission date',
    ],
    faqs: [
      { q: 'How much does it cost?', a: 'It depends on how many chapters are involved and how deep the corrections go. Send the commented draft and we quote before any work starts. The consultation is free.' },
      { q: 'The comments are handwritten. Can you read them?', a: 'Send clear photos. If any are unclear, we flag them so you can confirm with your supervisor.' },
      { q: 'Will my supervisor notice a different writing style?', a: 'Changes are tracked so you can see each one and adjust it to your own voice. You should understand and agree with every change before resubmitting.' },
    ],
    priceNote: 'Quoted after we see the comments',
    testimonials: ['Thesis or Dissertation', 'Editing and Proofreading', 'Research Proposal'],
    related: ['chapter-4-data-analysis', 'project-defence-preparation', 'reduce-turnitin-similarity', 'spss'],
    services: [{ slug: 'msc-project-dissertation-writing-postgraduate', label: 'MSc dissertation support' }, { slug: 'bsc-project-writing-undergraduate', label: 'Undergraduate project support' }, { slug: 'phd-thesis-writing-doctoral', label: 'PhD thesis support' }],
  },
  {
    slug: 'reduce-turnitin-similarity',
    kind: 'problem',
    path: '/help/reduce-turnitin-similarity',
    name: 'High Turnitin similarity',
    metaTitle: 'High Turnitin Score? Fix It the Right Way | Cee Writing',
    metaDescription:
      'Similarity score above your limit? We go through every match with you and fix it with proper paraphrasing, quotation and citation. No tricks.',
    eyebrow: 'Help with · Plagiarism score',
    h1: 'High Turnitin similarity? Reduce it the right way',
    lead: 'If your similarity score is above your department’s limit, we find out why, fix it with proper paraphrasing, quotation and citation, and recheck it before you submit.',
    intro: [
      'A high similarity score does not always mean plagiarism. It can come from properly quoted text, the reference list, standard phrases, or an earlier draft of your own work. But it can also come from paraphrasing that stays too close to the source or citations that are missing.',
      'We go through the report match by match, sort out which ones matter and fix those properly. We do not use tricks such as swapped characters, hidden text or spinning tools: universities look for them and treat them as misconduct.',
    ],
    signs: [
      'Your similarity score is above the limit your department or journal allows',
      'You do not know which matches in the report actually matter',
      'Your literature review is too close to the sources you read',
      'Your work was flagged by an AI detector and you need to understand the report',
    ],
    workHeading: 'How we help',
    work: [
      { title: '1. Check', desc: 'We run a similarity and AI check and share the full report with you.' },
      { title: '2. Sort the matches', desc: 'Each match is marked as fine (quoted and cited, references, common phrases), needs a citation, or needs rewriting.' },
      { title: '3. Rewrite properly', desc: 'Flagged passages are paraphrased in your voice, keeping the meaning and the citation.' },
      { title: '4. Fix citations', desc: 'Missing in-text citations and reference entries added in your required style.' },
      { title: '5. Recheck', desc: 'A new report so you can see the result before you submit.' },
    ],
    deliverables: [
      'The original and final similarity reports',
      'Your revised document with changes tracked',
      'A short note on which matches were left and why they are acceptable',
    ],
    sendUs: [
      'Your document (Word preferred)',
      'Your existing similarity report, if you have one',
      'Your department or journal’s similarity limit',
      'Your referencing style and deadline',
    ],
    faqs: [
      { q: 'Can you guarantee a specific percentage?', a: 'We work to the limit you give us and recheck before delivery. What cannot be reduced honestly, such as correctly quoted text your department counts, we explain so you can discuss it with your supervisor.' },
      { q: 'Do you use tools that trick Turnitin?', a: 'No. Character swapping, hidden text and spinning tools are detected and treated as academic misconduct. We rewrite and cite properly, which is the only fix that holds up.' },
      { q: 'How much does rewriting cost?', a: 'The check itself is a small fixed fee. Rewriting is priced per 1,000 words of flagged text, so you only pay for what needs work. We confirm the amount after the first check.' },
    ],
    priceService: 'plagiarism-ai-detection',
    testimonials: ['Plagiarism and AI Check', 'Editing and Proofreading'],
    related: ['plagiarism-and-ai', 'supervisor-corrections', 'project-defence-preparation', 'chapter-4-data-analysis'],
    services: [{ slug: 'plagiarism-ai-detection', label: 'Plagiarism & AI check' }, { slug: 'paraphrasing-rewriting', label: 'Paraphrasing & rewriting' }],
  },
  {
    slug: 'project-defence-preparation',
    kind: 'problem',
    path: '/help/project-defence-preparation',
    name: 'Project defence preparation',
    metaTitle: 'Project and Thesis Defence Preparation | Cee Writing',
    metaDescription:
      'Defence coming up? Get slides built from your own work, likely panel questions, a plain explanation of your methods and results, and a mock defence.',
    eyebrow: 'Help with · Defence',
    h1: 'Project and thesis defence preparation',
    lead: 'Walk into your defence knowing your work. We build your slides, prepare you for the panel’s likely questions and run a mock defence, so you can explain your methodology and results with confidence.',
    intro: [
      'Most defence panels ask the same kinds of questions: why this topic, why this method, why this sample, why this test, what the results mean and what you would do differently. Students who struggle usually know their work but have never had to explain it out loud.',
      'We prepare you from your own project: slides that tell its story clearly, the questions your panel is likely to ask about it, and practice answering them.',
    ],
    signs: [
      'Your defence date is set and your slides are not ready',
      'You cannot confidently explain why you chose your methodology or statistical test',
      'You worry about questions on your results or limitations',
      'You have post-defence corrections to make',
    ],
    workHeading: 'How we help',
    work: [
      { title: 'Defence slides', desc: 'A clear PowerPoint built from your chapters, fitted to your department’s time limit.' },
      { title: 'Likely questions', desc: 'Questions your panel is likely to ask about your topic, method, analysis and findings, with answers based on your work.' },
      { title: 'Methods and results explained', desc: 'Your design, sampling and statistics explained in plain language, so you can answer follow-up questions.' },
      { title: 'Mock defence', desc: 'A practice session by call where you present and we ask the panel’s questions.' },
      { title: 'Corrections afterwards', desc: 'Help working through the panel’s corrections once the defence is done.' },
    ],
    deliverables: [
      'Your defence slides (PowerPoint)',
      'A list of likely questions with suggested answers',
      'A one-page summary of your study to revise from',
      'A mock defence session',
    ],
    sendUs: [
      'Your complete project, dissertation or thesis',
      'Your department’s time limit and slide guidelines',
      'Your defence date',
    ],
    faqs: [
      { q: 'How early should I start preparing?', a: 'Ideally one to two weeks before the defence, so there is time for a mock session and to refine your answers. We can still help with a shorter timeline.' },
      { q: 'You did not help with my project. Can you still prepare me?', a: 'Yes. We read your work first and prepare you from it, whoever supported the research.' },
      { q: 'How much does it cost?', a: 'It depends on the length of the work and whether you want a mock defence. Tell us your level and defence date and we quote before any work starts.' },
    ],
    priceNote: 'Quoted from your level and defence date',
    testimonials: ['Thesis or Dissertation', 'Data Analysis'],
    related: ['supervisor-corrections', 'chapter-4-data-analysis', 'nvivo', 'spss'],
    services: [{ slug: 'bsc-project-writing-undergraduate', label: 'Undergraduate project support' }, { slug: 'msc-project-dissertation-writing-postgraduate', label: 'MSc dissertation support' }, { slug: 'phd-thesis-writing-doctoral', label: 'PhD thesis support' }],
  },
  {
    slug: 'questionnaire-design-and-analysis',
    kind: 'problem',
    path: '/help/questionnaire-design-and-analysis',
    name: 'Questionnaire design and analysis',
    metaTitle: 'Questionnaire Design and Analysis Help | Cee Writing',
    metaDescription:
      'Get a questionnaire that measures your objectives: validated scales, Likert design, pilot reliability testing, Google Forms setup and the analysis.',
    eyebrow: 'Help with · Questionnaires',
    h1: 'Questionnaire design and analysis help',
    lead: 'A good questionnaire makes Chapter 4 easy; a weak one makes it impossible. We help you build one that measures your objectives, test it, and analyse the responses.',
    intro: [
      'Many analysis problems start with the questionnaire: items that do not match the objectives, constructs measured with a single question, double-barrelled questions, or response options that cannot be analysed the way the hypotheses need.',
      'We build your instrument from your objectives and the literature, adapting validated scales where they exist and citing them, then help you pilot it, check its reliability and analyse the final data.',
    ],
    signs: [
      'You need a questionnaire before you can collect data',
      'Your supervisor says your items do not measure your objectives',
      'You need to show validity and reliability (pilot test, Cronbach’s alpha)',
      'Your Google Forms responses are messy and hard to analyse',
    ],
    workHeading: 'How we help',
    work: [
      { title: 'Map objectives to items', desc: 'Every objective and hypothesis is linked to the questions that measure it.' },
      { title: 'Validated scales', desc: 'Adapting established, cited scales where they exist, so your measures are defensible.' },
      { title: 'Response format', desc: 'Likert scales, demographics and coding planned around the analysis you will run.' },
      { title: 'Pilot and reliability', desc: "Analysing your pilot data with Cronbach's alpha and item checks, and fixing weak items." },
      { title: 'Online form', desc: 'Setting up Google Forms so responses export cleanly for analysis.' },
      { title: 'Analysis', desc: 'Once you have collected your data, the full analysis for your results chapter.' },
    ],
    deliverables: [
      'Your questionnaire in Word, with each section linked to an objective',
      'A table of the scales adapted and their sources',
      'A pilot reliability report',
      'A ready-to-share online form, if you want one',
    ],
    sendUs: [
      'Your topic, objectives, research questions and hypotheses',
      'Your target respondents and planned sample size',
      'Any draft questionnaire or scales you have found',
      'Your deadline',
    ],
    faqs: [
      { q: 'Will you collect the responses for me?', a: 'No. Data collection has to be done by you, with your real respondents. We help you design and set up the instrument, then analyse what you collect.' },
      { q: 'How many respondents do I need?', a: 'It depends on your population and analysis. We can calculate a sample size (for example with the Taro Yamane or Krejcie and Morgan approach often used in Nigerian projects) and explain it for your Chapter 3.' },
      { q: 'Can you help with interview guides too?', a: 'Yes. For qualitative studies we help structure the interview guide and later analyse the transcripts.' },
    ],
    priceService: 'data-analysis',
    testimonials: ['Data Analysis', 'Research Proposal'],
    related: ['chapter-4-data-analysis', 'spss', 'smartpls', 'nvivo'],
    services: [DATA_SERVICE],
  },
];

export const ALL_BUYER_PAGES = [...SECTION_PAGES, ...PROBLEM_PAGES, ...SOFTWARE_PAGES, ...HIRE_PAGES];

export function findBuyerPage(slug: string, kind: BuyerPage['kind']): BuyerPage | undefined {
  return ALL_BUYER_PAGES.find((p) => p.kind === kind && p.slug === slug);
}

export function buyerPageBySlug(slug: string): BuyerPage | undefined {
  return ALL_BUYER_PAGES.find((p) => p.slug === slug);
}
