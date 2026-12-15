/**
 * Search titles, descriptions and main headings for services, worded the way clients search.
 * These win over the generic text built from the service name. A `meta_title` or `hero_title` set in
 * the database still applies to services not listed here.
 *
 * Wording rule: we support, analyse, edit and coach. Never promise to write academic work for a student.
 */
type ServiceSeo = { title: string; description: string; h1?: string; intro?: string };

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  'phd-thesis-writing-doctoral': {
    title: 'PhD Thesis Help: Analysis, Editing, Viva | Cee Writing',
    description: 'PhD thesis support in Nigeria and abroad: research design, SEM and econometrics, chapter reviews, supervisor corrections and viva preparation. See prices.',
    h1: 'PhD Thesis Support, From Proposal to Viva',
    intro: 'Expert help with design, analysis, chapter reviews, corrections and viva preparation. You stay the author; we help you get every part right.',
  },
  'msc-project-dissertation-writing-postgraduate': {
    title: "Master's Dissertation Help in Nigeria | Cee Writing",
    description: "Master's dissertation support: methodology, literature review, data analysis, editing, supervisor corrections and defence preparation, with clear prices.",
    h1: "Master's Dissertation and MSc Project Support",
    intro: 'Help with methodology, data analysis, editing, supervisor corrections and defence preparation, explained so you can defend every page.',
  },
  'bsc-project-writing-undergraduate': {
    title: 'Final Year Project Help in Nigeria | Cee Writing',
    description: 'Final year project help for Nigerian students: topic, proposal, Chapter 4 data analysis, corrections, referencing and defence preparation. See prices.',
    h1: 'Final Year Project Support for Undergraduates',
    intro: 'From topic and proposal to Chapter 4, corrections and defence. We guide you step by step, so you understand your own project.',
  },
  'data-analysis': {
    title: 'Data Analysis Help for Research in Nigeria | Cee Writing',
    description: 'Data analysis for projects, theses and papers in SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS and EViews. We run it, report it and explain every result.',
    h1: 'Data Analysis Help for Projects, Theses and Papers',
  },
  'statement-of-purpose': {
    title: 'Statement of Purpose Help for Nigerians | Cee Writing',
    description: "Statement of purpose support for master's and PhD applicants. We work from your own story, sharpen the structure and edit until it sounds like you.",
  },
  'scholarship-essay': {
    title: 'Scholarship Essay Review and Coaching | Cee Writing',
    description: 'Honest feedback and coaching on your own scholarship essays for Chevening, Commonwealth, DAAD and more: structure, evidence and clarity. See our prices.',
  },
  'personal-statement': {
    title: 'Personal Statement Help for Admission | Cee Writing',
    description: 'Personal statement support for university admission. We help you choose the right stories, structure them well and edit for clarity. See what is included.',
  },
  'cv-resume-writing': {
    title: 'CV Writing Service in Nigeria | Cee Writing',
    description: 'Professional CV writing in Nigeria for graduates, NYSC members and remote job seekers. Clear, honest and tailored to the role you want. See our prices.',
  },
  'linkedin-optimization': {
    title: 'LinkedIn Profile Optimisation in Nigeria | Cee Writing',
    description: 'Get found by recruiters. We rewrite your LinkedIn headline, About section, experience and skills so employers see what you can do. See what is included.',
  },
  'plagiarism-ai-detection': {
    title: 'Plagiarism Check With Report in Nigeria | Cee Writing',
    description: 'Check your project or paper before you submit. Get a similarity report, a plain explanation of the matches and advice on fixing them properly. See prices.',
  },
};
