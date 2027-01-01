/**
 * Sends each article's readers to the help page that matches what they were reading, instead of
 * the general services page. Rules are checked in order, most specific first.
 */
export type HelpLink = { href: string; label: string; text: string };

const L = {
  spss: { href: '/services/data-analysis/spss', label: 'SPSS data analysis help', text: 'The right tests, APA tables and every result explained.' },
  r: { href: '/services/data-analysis/r', label: 'Help with R for research', text: 'Regression, mixed models, charts and reproducible reports.' },
  python: { href: '/services/data-analysis/python', label: 'Python data analysis help', text: 'Cleaning, statistics and machine learning for research projects.' },
  stata: { href: '/services/data-analysis/stata', label: 'Stata and panel data help', text: 'Fixed and random effects, diagnostics and clear write-ups.' },
  eviews: { href: '/services/data-analysis/eviews', label: 'EViews time series help', text: 'Unit root, ARDL, cointegration, VECM and GARCH.' },
  smartpls: { href: '/services/data-analysis/smartpls', label: 'SmartPLS and PLS-SEM help', text: 'Measurement model, structural model, mediation and moderation.' },
  amos: { href: '/services/data-analysis/amos', label: 'AMOS and CFA help', text: 'Model fit, validity and structural paths, clearly reported.' },
  nvivo: { href: '/services/data-analysis/nvivo', label: 'NVivo and qualitative analysis help', text: 'Coding, themes and a findings chapter you can defend.' },
  chapter4: { href: '/help/chapter-4-data-analysis', label: 'Help with Chapter 4', text: 'From raw data to results you can explain to your supervisor.' },
  corrections: { href: '/help/supervisor-corrections', label: 'Help with supervisor corrections', text: 'We explain every comment and help you fix it properly.' },
  similarity: { href: '/help/reduce-turnitin-similarity', label: 'High similarity score?', text: 'Fix it the right way, with proper paraphrasing and citation.' },
  defence: { href: '/help/project-defence-preparation', label: 'Prepare for your defence', text: 'Slides, likely questions and a mock defence.' },
  questionnaire: { href: '/help/questionnaire-design-and-analysis', label: 'Questionnaire design and analysis', text: 'Questions that measure your objectives, and reliability testing.' },
  phd: { href: '/services/phd-thesis-writing-doctoral', label: 'PhD thesis support', text: 'Design, analysis, chapter reviews and viva preparation.' },
  masters: { href: '/services/msc-project-dissertation-writing-postgraduate', label: "Master's dissertation support", text: 'Methodology, analysis, editing and corrections.' },
  bsc: { href: '/services/bsc-project-writing-undergraduate', label: 'Final year project support', text: 'From topic and proposal to corrections and defence.' },
  sop: { href: '/services/statement-of-purpose', label: 'Statement of purpose support', text: 'Your own story, better structured and clearly written.' },
  essay: { href: '/services/scholarship-essay', label: 'Scholarship essay coaching', text: 'Honest feedback on your own draft before you submit.' },
  cv: { href: '/services/cv-resume-writing', label: 'CV writing', text: 'A clear, honest CV tailored to the role you want.' },
  linkedin: { href: '/services/linkedin-optimization', label: 'LinkedIn profile optimisation', text: 'Help recruiters find you and see what you can do.' },
  plan: { href: '/services/business-plan', label: 'Business plan writing', text: 'A plan built from your real numbers, which you can explain.' },
  profile: { href: '/services/company-profile', label: 'Company profile writing', text: 'What you do, who you do it for and the proof.' },
  proposal: { href: '/services/business-proposal', label: 'Business proposal writing', text: 'The client’s problem first, then your price and your proof.' },
  help: { href: '/help', label: 'Stuck on something else?', text: 'Choose your situation or your software and start there.' },
} satisfies Record<string, HelpLink>;

type Key = keyof typeof L;

const BUSINESS: RegExp = /\b(business|company profile|grant proposals?|tender|investors?|tony elumelu|entrepreneurs?|government contracts?|bank of industry|boi)\b/;
const CAREER: RegExp = /\b(ats|cv|resume|linkedin|remote|nysc|freelanc|job|jobs|career|portfolio|employer)\b/;
const ADMISSIONS: RegExp = /\b(scholarships?|stipendium|visa|study abroad|third class|potential phd supervisor|fellowship|chevening|commonwealth|sop|statement of purpose|personal statement|motivationsschreiben|ausbildung|admission|applications?|german|recommendation|cgpa|gpa)\b/;

const RULES: [RegExp, Key[]][] = [
  [/\b(smartpls|pls|htmt|mediation|moderation|common method bias)\b/, ['smartpls', 'amos']],
  [/\b(amos|cfa|efa|sem|structural equation|factor analysis)\b/, ['amos', 'smartpls']],
  [/\b(eviews|ardl|johansen|cointegration|garch|granger|unit root|time series)\b/, ['eviews', 'stata']],
  [/\b(stata|panel data|econometrics?|fixed effects)\b/, ['stata', 'eviews']],
  [/\b(nvivo|thematic|interviews?|coding|trustworthiness|saturation)\b/, ['nvivo']],
  [/\b(spss|anova|t test|chi square|pearson|spearman|normality)\b/, ['spss']],
  [/\b(python|pandas|matplotlib|seaborn|machine learning)\b/, ['python']],
  [/\b(in r|rstudio|r vs|vs r)\b/, ['r']],
  [/\b(turnitin|plagiarism|similarity|paraphras\w*|chatgpt|referencing|apa)\b/, ['similarity']],
  [/\b(defen[cs]e|defend|defending|viva)\b/, ['defence']],
  [/\b(supervisor comments|reviewer comments|corrections?)\b/, ['corrections']],
  [/\b(questionnaires?|survey|likert|cronbachs?|reliability|data collection|collect data)\b/, ['questionnaire']],
  [/\b(statistical|statistics|regression|p values?|analys\w+|results|chapter 4|sample size)\b/, ['chapter4']],
];

const LEVELS: [RegExp, Key][] = [
  [/\b(phd|doctoral|journal|gets published|reviewer)\b/, 'phd'],
  [/\b(masters?|msc|postgraduate)\b/, 'masters'],
  [/\b(undergraduate|final year|bsc|beginners?|first research|first study|project)\b/, 'bsc'],
];

/** The service section pages. Every article shows one, after its more specific links. */
const SECTIONS = {
  academic: { href: '/services/academic-writing', label: 'Academic writing services', text: 'Support for BSc, MSc and PhD work, with prices in naira.' },
  plagiarism: { href: '/services/plagiarism-and-ai', label: 'Plagiarism and AI help', text: 'Check your work, understand the report and fix it properly.' },
  scholarship: { href: '/services/scholarship-and-admission', label: 'Scholarship and admission help', text: 'Statements, essays and letters built from your own story.' },
  career: { href: '/services/cv-and-career', label: 'Job application help', text: 'CV, cover letter, LinkedIn and emails, with prices in naira.' },
  publication: { href: '/services/journal-publication', label: 'Journal publication services', text: 'Turn your research into a paper and choose where to send it.' },
  business: { href: '/services/business-writing', label: 'Business writing services', text: 'Business plans, proposals, company profiles and grants.' },
} satisfies Record<string, HelpLink>;

const PLAGIARISM: RegExp = /\b(turnitin|plagiarism|similarity|paraphras\w*|chatgpt|using ai|ai (detect\w*|writing|tools?|content))\b/;

const PUBLICATION: RegExp = /\b(journals?|gets published|literature review published|co authors?|peer review\w*|predatory|manuscripts?)\b/;

function sectionForArticle(main: string): HelpLink {
  if (BUSINESS.test(main)) return SECTIONS.business;
  if (/\bausbildung\b/.test(main)) return SECTIONS.career;
  if (ADMISSIONS.test(main)) return SECTIONS.scholarship;
  if (CAREER.test(main)) return SECTIONS.career;
  if (PLAGIARISM.test(main)) return SECTIONS.plagiarism;
  if (PUBLICATION.test(main)) return SECTIONS.publication;
  return SECTIONS.academic;
}

/** Up to three specific links plus the section page, always different pages. The title and slug decide; tags only break ties. */
export function helpForArticle(slug: string, title: string, tags?: string[] | null): HelpLink[] {
  const clean = (s: string) => ` ${s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ')} `;
  const main = clean(`${slug} ${title}`);
  const all = `${main}${clean((tags ?? []).join(' '))}`;

  let keys: Key[] = [];
  if (BUSINESS.test(main)) keys = ['plan', 'profile', 'proposal'];
  else if (CAREER.test(main) && !ADMISSIONS.test(main)) keys = ['cv', 'linkedin'];
  else if (ADMISSIONS.test(main)) keys = /\b(phd|doctoral|fellowship)\b/.test(main) ? ['sop', 'phd', 'essay'] : ['sop', 'essay', 'cv'];
  else {
    for (const [rule, add] of RULES) if (rule.test(main)) keys.push(...add);
    const level = LEVELS.find(([rule]) => rule.test(main)) ?? LEVELS.find(([rule]) => rule.test(all));
    const unique = [...new Set(keys)].slice(0, level ? 2 : 3);
    keys = level ? [...unique, level[1]] : unique;
    if (keys.length < 3) keys.push(level?.[1] === 'phd' || level?.[1] === 'masters' ? 'corrections' : 'chapter4');
    if (new Set(keys).size < 3) keys.push('help');
  }
  return [...[...new Set(keys)].slice(0, 3).map((key) => L[key]), sectionForArticle(main)];
}
