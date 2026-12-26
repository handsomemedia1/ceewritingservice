import { money, type ServicePrice } from '@/lib/servicePricing';

/**
 * Search titles, descriptions and main headings for services, worded the way clients search.
 * These win over the generic text built from the service name. A `meta_title` or `hero_title` set in
 * the database still applies to services not listed here.
 *
 * Wording rules:
 * - The search phrase comes first. Title 60 characters or fewer, description 158 or fewer.
 * - Use the words buyers type. Google suggests "thesis writing services in nigeria" and "project writers in
 *   nigeria" far more than "thesis help", so write "writing support": the phrase people search, and still true.
 * - One real number. Write {from} for the lowest price, so it always matches the live price.
 * - We support, analyse, edit and coach. Never promise to write academic work for a student, and
 *   never promise a job, an admission, a grant or a detector score.
 */
type ServiceSeo = { title: string; description: string; h1?: string; intro?: string };

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  'phd-thesis-writing-doctoral': {
    title: 'PhD Thesis Writing Support in Nigeria: Proposal to Viva',
    description: 'PhD thesis writing support: design, SEM, econometrics, chapter reviews, corrections and viva. Prices start from {from}. Send us the part that is holding you.',
    h1: 'PhD Thesis Writing Support in Nigeria',
    intro: 'Help with design, analysis, chapter reviews, corrections and viva preparation. You stay the author; we help you get every part right.',
  },
  'msc-project-dissertation-writing-postgraduate': {
    title: "Master's Thesis Writing Support in Nigeria From {from}",
    description: "Master's thesis and dissertation writing support: research gap, method, data analysis, corrections and defence. From {from}. The first consultation is free.",
    h1: "Master's Thesis and Dissertation Writing Support",
    intro: 'Help with methodology, data analysis, editing, supervisor corrections and defence preparation, explained so you can defend every page.',
  },
  'bsc-project-writing-undergraduate': {
    title: 'Final Year Project Writing Support in Nigeria From {from}',
    description: 'Final year project writing support in simple language: topic, Chapters 1 to 5, data analysis, corrections and defence practice. From {from}. Send us your topic to begin.',
    h1: 'Final Year Project Writing Support in Nigeria',
    intro: 'You write your project, and we guide, correct and explain, from topic and proposal to Chapter 4 and defence. You will understand every page you submit.',
  },
  'data-analysis': {
    title: 'Data Analysis Services for Projects and Theses in Nigeria',
    description: 'Data analysis for projects, theses and papers in SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS and EViews. We run it, report it and explain every result.',
    h1: 'Data Analysis Services for Projects and Theses',
    intro: 'We run the analysis, check it and explain every result, so you can write about it and defend it.',
  },
  'statement-of-purpose': {
    title: 'Statement of Purpose Writing Help in Nigeria From {from}',
    description: "Statement of purpose help for master's and PhD applicants, built from your own story. From {from}, with 7 days of revisions. Send us your course link.",
    h1: 'Statement of Purpose Writing Help for Nigerian Applicants',
    intro: 'Your story already has the answer. We help you find it, structure it and say it clearly for the course you want.',
  },
  'scholarship-essay': {
    title: 'Scholarship Essay Review and Coaching | Cee Writing',
    description: 'Honest feedback and coaching on your own scholarship essays for Chevening, Commonwealth, DAAD and more: structure, evidence and clarity. See our prices.',
    h1: 'Scholarship Essay Review and Coaching',
    intro: 'Your story, your words. We question it, strengthen the evidence and help you answer what the panel is asking.',
  },
  'personal-statement': {
    title: 'Personal Statement Writing Help for Admission | Cee Writing',
    description: 'Personal statement support for university admission. We help you choose the right stories, structure them well and edit for clarity. See what is included.',
    h1: 'Personal Statement Writing Help for University Admission',
    intro: 'We help you choose the right moments, put them in order and connect them to the course you want.',
  },
  'cv-resume-writing': {
    title: 'CV Writing Services in Nigeria From {from} | Cee Writing',
    description: "CV writing services in Nigeria for graduates, NYSC members and remote job seekers. From {from}, with 7 days of revisions. Send us the job you want.",
    h1: 'CV Writing Services in Nigeria',
    intro: 'You did the work. Your CV should show it. We ask the right questions and turn your real experience into a clear CV for the job you want.',
  },
  'cover-letter-writing': {
    title: 'Cover Letter Writing Service in Nigeria From {from}',
    description: 'Cover letters that answer the job advert and sound like you. From {from}, with 7 days of revisions. Send us the advert and your CV to begin.',
    h1: 'Cover Letter Writing Service in Nigeria',
    intro: 'One page that answers the advert and shows why you are worth calling.',
  },
  'linkedin-optimization': {
    title: 'LinkedIn Profile Optimisation in Nigeria | Cee Writing',
    description: 'Get found by recruiters. We rewrite your LinkedIn headline, About section, experience and skills so employers see what you can do. See what is included.',
    h1: 'LinkedIn Profile Optimisation in Nigeria',
    intro: 'A profile with the right words, so recruiters and clients can find you and understand what you do.',
  },
  'plagiarism-ai-detection': {
    title: 'Plagiarism Checker in Nigeria: Report From {from}',
    description: 'Check your project or paper before you submit. Get a similarity report, a plain explanation of the matches and advice on fixing them properly. See prices.',
    h1: 'Plagiarism and AI Check With a Report',
    intro: 'Get the report, understand it and know what to fix before you submit.',
  },
  'business-proposal': {
    title: 'Business Proposal Writing in Nigeria From {from}',
    description: 'Business proposal writing for tenders, partnerships, loans and new clients in Nigeria. From {from}, with 7 days of revisions. Send us the request to begin.',
    h1: 'Business Proposal Writing in Nigeria',
    intro: 'A proposal that puts your client’s problem first, then your solution, your price and your proof.',
  },
  'business-plan': {
    title: 'Business Plan Writers in Nigeria From {from} | Cee Writing',
    description: 'Business plan writers for small and large businesses in Nigeria. From {from} to ₦150,000, with 7 days of revisions. Tell us your idea for an exact price.',
    h1: 'Business Plan Writers in Nigeria',
    intro: 'A plan for a bank, an investor, a grant or yourself, built from your real numbers and written so that you can explain it.',
  },
  'company-profile': {
    title: 'Company Profile Writing in Nigeria From {from}',
    description: 'A company profile that tells clients and partners what you do, who you have done it for and why it matters. From {from}. Message us to see how it works.',
    h1: 'Company Profile Writing in Nigeria',
    intro: 'Tell clients, banks and partners what you do, who you do it for and why they can rely on you.',
  },
  'grant-proposal': {
    title: 'Grant Proposal Writing in Nigeria From {from}',
    description: 'Grant proposal help for NGOs, startups and researchers, matched to the call you are answering. From {from}. Send us the call and your deadline to begin.',
    h1: 'Grant Proposal Writing in Nigeria',
    intro: 'We match your project to the call, then make the problem, the activities, the budget and the results agree.',
  },
  'paraphrasing-rewriting': {
    title: 'Paraphrasing and Rewriting Service: {from} per 1,000 Words',
    description: 'We rewrite unclear or closely copied passages in plain words, with the source still cited. {from} per 1,000 words. Send us a page to begin.',
    h1: 'Paraphrasing and Rewriting Service',
    intro: 'Close or unclear passages written again in plain words, with the meaning and the citation kept.',
  },
  'ai-content-humanizing': {
    title: 'AI Content Editing by a Human: {from} per 1,000 Words',
    description: 'A person edits your AI-sounding draft so it reads clearly and says what you mean. {from} per 1,000 words. Check your school’s AI rule, then send us a page.',
    h1: 'Human Editing for AI-Sounding Drafts',
    intro: 'We edit stiff, general drafts by hand so they read clearly and carry your own meaning. No honest editor can promise a detector score, and you should follow your school’s or employer’s rule on AI.',
  },
  'recommendation-letter-writing': {
    title: 'Recommendation Letter Drafts for Referees From {from}',
    description: 'A recommendation letter draft your referee can check, change and approve before signing. From {from}. Send us the instructions and your achievements.',
    h1: 'Recommendation Letter Drafts for Your Referee',
    intro: 'A draft built from facts your referee can confirm, for them to change, approve and submit.',
  },
  'appeal-letter': {
    title: 'Appeal Letter Writing in Nigeria From {from}',
    description: 'Appeal letters for academic decisions, visa refusals and workplace disputes, with your facts and evidence in order. From {from}. Tell us what happened.',
    h1: 'Appeal Letter Writing in Nigeria',
    intro: 'Say what happened, show the proof and ask for one clear thing.',
  },
  'formal-letter': {
    title: 'Formal Letter Writing in Nigeria From {from}',
    description: 'Resignation, introduction, request and other official letters in the right format and tone. From {from}. Tell us who will read the letter to begin.',
    h1: 'Formal Letter Writing in Nigeria',
    intro: 'Resignation, request, introduction or notice: the right words, in the right tone, for the person who will read them.',
  },
  'professional-email': {
    title: 'Professional Email Writing Help From {from} | Cee Writing',
    description: 'Clear emails for job applications, follow-ups, complaints and clients. From {from}. Tell us who you are writing to and what you want them to do.',
    h1: 'Professional Email Writing Help',
    intro: 'Emails that a busy person can understand and answer quickly.',
  },
  'speech-writing': {
    title: 'Speech Writing Service in Nigeria From {from}',
    description: 'Speeches for weddings, graduations, conferences and companies, written to be spoken in your own voice. From {from}. Tell us the event and the time you have.',
    h1: 'Speech Writing Service in Nigeria',
    intro: 'Words that fit your voice, your audience and your minutes.',
  },
};

/** Puts the live lowest price in place of {from}. Without a price, the phrase around it is removed. */
export function fillPrice(text: string, price: ServicePrice | null): string {
  if (price) return text.replaceAll('{from}', money(price.low, price.currency));
  return text
    .replace(/:? \{from\} per 1,000 Words/g, '')
    .replace(/:? ?(Report )?From \{from\}( |$)/g, '$2')
    .replace(/[^.]*\{from\}[^.]*\.\s?/g, '')
    .trim();
}
