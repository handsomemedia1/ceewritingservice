import { PRIVATE, REVISIONS, steps, type ServiceContent } from './contentShared';

/** Career, letter, business, application and text-checking services. Same rules as content.ts. */
export const MORE_SERVICE_CONTENT: Record<string, ServiceContent> = {
  'data-analysis': {
    overviewHeading: 'Your results are only useful when you can explain them',
    overview: [
      'You have collected the questionnaires. Now you are looking at rows of numbers, your supervisor is asking for Chapter 4, and somebody in the group chat says, "Just run regression."',
      'We start from your objectives. Each question is matched to a test that can answer it, the assumptions are checked, and every table comes with an explanation in plain language. If the result is not significant, we show you how to report it honestly.',
    ],
    example: {
      before: 'The p-value is 0.03, therefore the hypothesis is accepted.',
      after: 'Students who studied in groups scored higher on average than those who studied alone, and the difference was statistically significant (p = 0.03).',
      why: 'The second version says what was found, not only what the software printed.',
    },
    audience: ['Final year and master’s students', 'PhD candidates', 'Lecturers writing papers', 'NGOs and businesses with survey data'],
    deliverables: [
      'Your cleaned data and a list of every change made',
      'The full output, with syntax or code where the software allows it',
      'Tables and charts in the style your department uses',
      'A plain explanation of each result and why that test was used',
    ],
    process: steps(
      ['Send the data and objectives', 'Include the questionnaire, so we know what each column means.'],
      ['Agree the tests', 'We tell you which analysis answers each objective, and the price.'],
      ['We run and check', 'The data is cleaned, assumptions are tested and the results are written up.'],
      ['You learn the results', 'We take you through them until you can answer your panel.'],
    ),
    sendUs: ['Your data in Excel, CSV, Google Forms or the software’s own format', 'Your questionnaire or codebook', 'Your objectives and hypotheses', 'Chapter 3, if it is ready, and your deadline'],
    trust: [
      { icon: 'eye', title: 'Real responses only', desc: 'We never invent respondents or change answers to make a result significant.' },
      { icon: 'document', title: 'Work you can check', desc: 'You receive the files behind the tables, so another person can repeat the analysis.' },
      PRIVATE,
    ],
    faqs: [
      { question: 'Which software should I use?', answer: 'Use the one your department accepts and your method needs. SPSS suits most surveys, Stata and EViews suit econometrics, SmartPLS and AMOS suit structural models, and NVivo suits interviews. We help you choose.' },
      { question: 'What if my result is not significant?', answer: 'It is still a result. We help you report it properly and discuss possible reasons, such as sample size or measurement.' },
      { question: 'My questionnaires are on paper. Can you still help?', answer: 'Yes. Number them and message us first. In Ibadan you can hand them over by appointment. Elsewhere, clear scans may work, and we price the data entry with you before we start.' },
      { question: 'Can you explain the analysis on a call?', answer: 'Yes. We can use a call or voice notes, so you can listen again before your defence.' },
    ],
    guides: [
      { href: '/help/chapter-4-data-analysis', label: 'Stuck on Chapter 4?' },
      { href: '/blog/how-to-choose-the-right-statistical-test', label: 'Choosing the right statistical test' },
      { href: '/tools/statistical-test-selector', label: 'Free statistical test selector' },
      { href: '/hire/data-analyst-nigeria', label: 'Hire a data analyst' },
    ],
  },

  'cover-letter-writing': {
    overviewHeading: 'Do not make the employer read your CV twice',
    overview: [
      '"I am writing to apply for the above position. Attached is my CV." The employer already knows that. A cover letter should tell them what the CV cannot: why this job, and which part of your experience solves their problem.',
      'We read the advert, pick the two or three things that matter most to that employer, and show where you have done them before. One page is normally enough.',
    ],
    example: {
      before: 'I am a hardworking person and I will add value to your organisation.',
      after: 'Your advert asks for someone who can calm unhappy customers. At my last job, I handled the complaints desk and kept a record of how each case was closed.',
      why: 'The second version answers a line in the advert with something the employer can ask about.',
    },
    audience: ['Graduates applying for a first job', 'People changing career', 'Applicants with a gap to explain', 'Remote job seekers'],
    deliverables: ['A one-page letter written for one advert', 'A shorter version for email or an application box', 'An editable file and a PDF', 'Notes on which lines to change for another job'],
    process: steps(
      ['Send the advert', 'A link or screenshot is fine, with your present CV.'],
      ['Tell us why you want it', 'A two-minute voice note often gives us the best line.'],
      ['Check the draft', 'You confirm that each claim is true and sounds like you.'],
      ['Apply', 'You receive both versions, ready to send.'],
    ),
    sendUs: ['The job advert', 'Your CV', 'One achievement you are proud of', 'The closing date'],
    trust: [{ icon: 'eye', title: 'One job, one letter', desc: 'We do not change the company name on an old letter and call it new.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'Do employers still read cover letters?', answer: 'Some do and some do not. If the advert asks for one, leaving it out can end your application. If it is optional, a short and specific letter can still help you explain something the CV cannot.' },
      { question: 'What if I do not know the hiring manager’s name?', answer: 'We look at the advert and the company page. If there is no name, "Dear Hiring Manager" is fine. Guessing a name is worse.' },
      { question: 'Can I use the same letter for many jobs?', answer: 'You can keep the structure, but the reason for the job and the main example must change. We show you which lines those are.' },
    ],
    guides: [
      { href: '/services/cv-resume-writing', label: 'CV writing' },
      { href: '/blog/nigerian-cv-rejected', label: 'Why Nigerian CVs get rejected' },
      { href: '/services/linkedin-optimization', label: 'LinkedIn profile' },
      { href: '/job-alerts', label: 'Free job alerts' },
    ],
  },

  'linkedin-optimization': {
    overviewHeading: 'Recruiters cannot contact a person they cannot find',
    overview: [
      'Many profiles say "Student at University of..." three years after graduation, or "Seeking opportunities" and nothing else. A recruiter searching for an accountant in Abuja will not type "seeking opportunities".',
      'We rewrite your profile with the job title, skills and proof people search for. Your CV answers one employer. Your LinkedIn profile speaks to many, so it needs its own words.',
    ],
    example: {
      before: 'Seeking new opportunities | Hardworking graduate',
      after: 'Accountant | Payroll, tax filing and QuickBooks | Helping small businesses keep clean books',
      why: 'A headline should carry the words a recruiter would search for, as long as they are true.',
    },
    audience: ['Job seekers', 'Freelancers and consultants', 'Professionals with an empty profile', 'Founders who want to be taken seriously'],
    deliverables: ['A new headline and About section', 'Rewritten experience entries', 'A list of skills to add, in order', 'Advice on your photo, banner and custom link', 'Steps to update everything yourself'],
    process: steps(
      ['Share your profile link', 'Tell us the job or client you want to attract.'],
      ['Talk about your work', 'We ask for results, tools and projects that are missing from the page.'],
      ['Approve the words', 'You read each section before it goes up.'],
      ['Update the page', 'You paste it in with our guide, so your password stays with you.'],
    ),
    sendUs: ['Your LinkedIn link', 'Your CV', 'Two or three job titles you want', 'Any certificate or project you can show'],
    trust: [{ icon: 'lock', title: 'We do not need your password', desc: 'You update the profile yourself with our guide. Please do not send anybody your login.' }, REVISIONS, { icon: 'eye', title: 'No fake endorsements', desc: 'We do not sell connections, followers or recommendations.' }],
    faqs: [
      { question: 'What is the difference between my CV and my LinkedIn profile?', answer: 'A CV is short and made for one job. A profile is public, can be searched and may show more of your personality, projects and recommendations.' },
      { question: 'Will recruiters message me after the update?', answer: 'We cannot promise that. A clear profile makes it easier to find and understand you. Applying, posting and connecting with people in your field also matter.' },
      { question: 'I am employed. Will my boss see the changes?', answer: 'You can turn off sharing of profile updates before you edit. We show you how, but remember that the profile itself is public.' },
    ],
    guides: [
      { href: '/services/cv-resume-writing', label: 'CV writing' },
      { href: '/services/cover-letter-writing', label: 'Cover letters' },
      { href: '/blog/your-nysc-is-ending-the-ultimate-guide-to-upgrading-your-cv-for-the-job-market', label: 'Job search after NYSC' },
      { href: '/hire/professional-writers-nigeria', label: 'Hire a professional writer' },
    ],
  },

  'scholarship-essay': {
    overviewHeading: 'The panel has read "I want to give back to my country" many times',
    overview: [
      'That sentence may be true, but it does not separate you from anyone. A panel wants to see what you have already done, what you learned and what you will do next, in the exact order the question asks.',
      'We coach you on your own essays. You write, and we question the weak parts, point to missing evidence and help you cut what does not answer the question. This keeps you within the rules of scholarships that do not allow others to write for you.',
    ],
    example: {
      before: 'I am a natural leader and I have led many people.',
      after: 'When our department had no past questions, I asked twelve classmates to collect them, set a deadline and shared one folder with the whole class.',
      why: 'A small true story with a problem, an action and a result is stronger than a big claim.',
    },
    audience: ['Chevening applicants', 'Commonwealth and DAAD applicants', 'Erasmus Mundus applicants', 'People rejected in a past year'],
    deliverables: ['Comments on each essay, line by line', 'A list of stories that fit each question', 'A check against the scoring points the scholarship has published', 'A second read after you revise'],
    process: steps(
      ['Send the questions', 'Add your drafts, or your notes if you have not started.'],
      ['Choose your stories', 'We ask about your work and service, and match each story to a question.'],
      ['Write and revise', 'You write in your own words. We comment on structure and evidence.'],
      ['Final read', 'We check the word limit and that every part of the question is answered.'],
    ),
    sendUs: ['The scholarship link and essay questions', 'Your drafts or rough notes', 'Your CV', 'The closing date'],
    trust: [{ icon: 'document', title: 'Your words, your award', desc: 'We coach and edit within the scholarship’s rules. We do not invent leadership stories.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'Can you write the essays for me?', answer: 'No. Many scholarships require your own work, and you may be interviewed on it. We help you find the right stories and make your draft clear.' },
      { question: 'I was rejected last year. Can you tell me why?', answer: 'We cannot see the panel’s notes, but we can read your old essays against the published criteria and show you where the evidence was thin.' },
      { question: 'How early should I start?', answer: 'Give yourself several weeks if you can. A good essay normally needs more than one draft, and your referees need time too.' },
      { question: 'Can you help me prepare for the interview?', answer: 'Yes. Ask us about interview practice when you send your essays, and we will agree the scope with you.' },
    ],
    quote: {
      text: 'Their scholarship checker identified my exact gaps. Their team polished my essays to perfection. I won the Erasmus scholarship. I don\'t think I\'d have made it without them.',
      name: 'Sarah M.', detail: 'Erasmus Mundus recipient · scholarship application',
    },
    guides: [
      { href: '/scholarship-check', label: 'Free scholarship readiness check' },
      { href: '/blog/scholarship-deadlines-january-march-2027-nigerians', label: 'Deadlines, January to March 2027' },
      { href: '/blog/scholarships-for-nigerian-students-abroad-the-difference-between-those-who-win-and-those-who-don-t', label: 'Who wins scholarships and why' },
      { href: '/services/statement-of-purpose', label: 'Statement of purpose' },
    ],
  },

  'personal-statement': {
    overviewHeading: 'Your life is not a list. Choose the part that explains you',
    overview: [
      'Some applicants start from primary school and use all the space before they reach the course. Others write about their parents for two paragraphs. The admissions officer is still asking, "But who are you, and why this subject?"',
      'We help you choose one or two moments that shaped your interest, then connect them to what you have read, done or built. For UK undergraduate applications, we follow the question format that UCAS now uses.',
    ],
    example: {
      before: 'Ever since I was a child, I have wanted to be a nurse.',
      after: 'When my grandmother came home from hospital, nobody could read her drug chart. I made a simple one with pictures. That week, I started reading about patient care.',
      why: 'One clear moment shows the interest without the word "passion".',
    },
    audience: ['Undergraduate applicants', 'Applicants to the UK through UCAS', 'Master’s applicants asked for a personal statement', 'Mature students returning to school'],
    deliverables: ['A plan showing which story goes where', 'An edited statement within the character or word limit', 'Comments on tone, detail and repetition', 'A last check of the school’s instructions'],
    process: steps(
      ['Show us the instructions', 'Limits and questions differ, so we begin there.'],
      ['Tell us the moments', 'Send voice notes about school, work, family duties or projects.'],
      ['Build the statement', 'We help you put the moments in order and connect them to the course.'],
      ['Read it aloud', 'You listen for any line that does not sound like you, and we fix it.'],
    ),
    sendUs: ['The course and school', 'The word or character limit', 'Your results and activities', 'Any draft you have written'],
    trust: [{ icon: 'eye', title: 'Never copied', desc: 'UCAS checks statements for similarity. We start from your own life, never from a sample.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'Is a personal statement the same as a statement of purpose?', answer: 'Not always. A personal statement gives more room to your background and motivation. A statement of purpose gives more room to your academic and career plan. The school’s instructions decide.' },
      { question: 'Can I mention family problems or illness?', answer: 'Yes, if it explains something important and you are comfortable sharing it. Keep it short, and spend more words on what you did next.' },
      { question: 'Can I send one statement to different courses?', answer: 'It is risky if the courses are very different, because the statement will sound general. We can help you find the link or prepare separate versions where the system allows it.' },
    ],
    guides: [
      { href: '/blog/sop-vs-personal-statement-nigeria-masters', label: 'SOP or personal statement?' },
      { href: '/services/statement-of-purpose', label: 'Statement of purpose' },
      { href: '/blog/great-scholarships-2027-nigeria', label: 'GREAT Scholarships 2027' },
      { href: '/services/recommendation-letter-writing', label: 'Recommendation letter drafts' },
    ],
  },

  'recommendation-letter-writing': {
    overviewHeading: 'Your lecturer said, "Write it and bring it for me"',
    overview: [
      'It happens often. The referee is busy and asks you for a draft. The danger is writing ten sweet adjectives that could describe any student, or worse, something the referee never saw you do.',
      'We help you prepare a draft from facts your referee can confirm: the course they taught you, the project they supervised, the result they remember. They must read it, change what they like and approve it. The letter is theirs once they sign or submit it.',
    ],
    example: {
      before: 'She is brilliant, dedicated, hardworking and of good character.',
      after: 'In my research methods class of 80 students, she was one of the few who redesigned her questionnaire after the pilot study instead of defending the first version.',
      why: 'Only the person who taught her could say the second line, and that makes it believable.',
    },
    audience: ['Scholarship applicants', 'Master’s and PhD applicants', 'Job applicants', 'Lecturers and managers with many requests'],
    deliverables: ['A draft for your referee to review', 'A one-page fact sheet they can use instead of the draft', 'A polite message you can send with the request', 'A check of the format the school asks for'],
    process: steps(
      ['Confirm with your referee', 'They must agree to receive a draft before we begin.'],
      ['List the facts', 'Send courses, dates, projects and results they know about.'],
      ['Prepare the draft', 'We write it plainly, leaving space for their own opinion.'],
      ['They decide', 'The referee edits, approves and submits it themselves.'],
    ),
    sendUs: ['The school or scholarship instructions', 'How the referee knows you and for how long', 'Two or three things they saw you do', 'Your CV and deadline'],
    trust: [{ icon: 'eye', title: 'Approved by the referee', desc: 'We do not sign, submit or create an email address for a referee. Doing that can cancel your application.' }, { icon: 'document', title: 'Rules first', desc: 'If a programme says applicants may not see or draft the letter, we prepare only the fact sheet.' }, PRIVATE],
    faqs: [
      { question: 'Is it allowed to draft my own recommendation letter?', answer: 'Some referees ask for a draft, but some programmes forbid applicants from taking part. Read the instructions first. When it is not allowed, give the referee a fact sheet and let them write.' },
      { question: 'Can you sign or send it for me?', answer: 'No. Only the referee can sign or submit the letter.' },
      { question: 'Who should I choose as a referee?', answer: 'Choose the person who knows your work best, not the person with the biggest title. A professor who does not remember you will write a weak letter.' },
    ],
    guides: [
      { href: '/services/scholarship-essay', label: 'Scholarship essay coaching' },
      { href: '/services/statement-of-purpose', label: 'Statement of purpose' },
      { href: '/blog/erasmus-mundus-scholarship-2027', label: 'Erasmus Mundus 2027' },
      { href: '/services/cv-resume-writing', label: 'CV writing' },
    ],
  },

  'company-profile': {
    overviewHeading: 'Can a stranger say what your company does after one paragraph?',
    overview: [
      'Many company profiles open with vision, mission and "a leading provider of world-class solutions". After one page, the reader still does not know whether you sell cement or software.',
      'We begin with what you do, who you do it for and proof that you have done it. The vision can come later. A client, a bank or a government office should find what they need without phoning you.',
    ],
    example: {
      before: 'We are a dynamic, multifaceted company poised to deliver excellence.',
      after: 'We install and repair solar systems for homes and small clinics in Oyo State, and we return after three months to check each one.',
      why: 'The second version tells the reader the work, the customer, the place and the promise.',
    },
    audience: ['Newly registered companies', 'Contractors registering as vendors', 'Family businesses going formal', 'Companies replacing an old profile'],
    deliverables: ['The full text of your profile, in sections', 'A one-paragraph version for email and social media', 'A one-page version for quick introductions', 'A list of the photos and certificates to add'],
    process: steps(
      ['Tell us about the business', 'We ask how it started, what you sell and who pays you.'],
      ['Collect the proof', 'Past projects, licences, equipment and team, with permission to mention clients.'],
      ['Read the draft', 'You check names, dates and figures.'],
      ['Share it', 'You receive the long and short versions in editable form.'],
    ),
    sendUs: ['Your registration name and date', 'Your services or products', 'Past clients or projects you may name', 'Your old profile or website, if any'],
    trust: [{ icon: 'eye', title: 'Proof before praise', desc: 'We do not add awards, clients or years of experience you cannot show.' }, REVISIONS, { icon: 'lock', title: 'Private business details', desc: 'We use your records only for your profile.' }],
    faqs: [
      { question: 'My company is new. What will the profile say?', answer: 'It can speak about the experience of the team, the equipment you have, the way you work and the first jobs you have done. A new company does not need to pretend to be old.' },
      { question: 'Is the design included?', answer: 'We write the text and arrange it clearly in an editable document. If you need a designed brochure, tell us before we start, so we can say what is possible and the price.' },
      { question: 'How is it different from a business proposal?', answer: 'A profile introduces the company to anyone. A proposal asks one reader to approve one job. Many clients send both.' },
    ],
    guides: [
      { href: '/services/business-proposal', label: 'Business proposal' },
      { href: '/services/business-plan', label: 'Business plan' },
      { href: '/blog/best-business-writing-services-nigeria', label: 'Choosing a business writer' },
      { href: '/hire/professional-writers-nigeria', label: 'Hire a professional writer' },
    ],
  },

  'grant-proposal': {
    overviewHeading: 'A funder pays for a change, not for a good heart',
    overview: [
      '"We want to empower youths" is a wish. A funder will ask: which youths, how many, doing what, for how long, and how will you know that it worked?',
      'We read the call first. If your project does not fit it, we tell you before you pay for a full proposal. If it fits, we help you connect the problem, the activities, the budget and the results, so that each part supports the others.',
    ],
    example: {
      before: 'We will train many women and reduce poverty in the community.',
      after: 'We will train 60 women traders in Oyo town to keep daily sales records, then visit each of them after three months to see who is still doing it.',
      why: 'The funder can count the second one, cost it and check it.',
    },
    audience: ['NGOs and community groups', 'Startups applying to grant programmes', 'Researchers seeking funding', 'Schools and faith organisations with a project'],
    deliverables: ['A yes or no on whether you fit the call, with reasons', 'The problem, objectives, activities and expected results', 'A budget table that matches the activities', 'A simple plan for measuring results', 'A checklist of documents to attach'],
    process: steps(
      ['Send the call', 'We check who can apply, the amount and the deadline.'],
      ['Test the idea', 'We ask the questions a reviewer would ask.'],
      ['Build the proposal', 'You supply the local facts and costs. We shape them to the funder’s form.'],
      ['Check before you submit', 'We compare every section with the instructions.'],
    ),
    sendUs: ['The call for proposals', 'Your registration documents and past work', 'The project idea and location', 'Real costs, or quotes from suppliers'],
    trust: [{ icon: 'eye', title: 'No invented beneficiaries', desc: 'Figures must come from you or a source we can cite. Funders may visit.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'Can you guarantee the grant?', answer: 'No. The funder decides, and good projects are also turned down. We make sure yours is complete, clear and matched to the call.' },
      { question: 'Do you take a percentage if we win?', answer: 'No. We agree a fixed price for the writing. Many funders do not accept success fees.' },
      { question: 'Our NGO is not registered. Can we apply?', answer: 'It depends on the call. Many funders ask for registration, and some accept a partner organisation. We check the rules with you first.' },
      { question: 'Can you help with a research grant?', answer: 'Yes. We help with aims, method, work plan and budget. The research idea remains yours.' },
    ],
    guides: [
      { href: '/services/business-plan', label: 'Business plan' },
      { href: '/services/company-profile', label: 'Organisation profile' },
      { href: '/hire/phd-research-support', label: 'Research support' },
      { href: '/researchers-hub/publishing-collaboration', label: 'Find research collaborators' },
    ],
  },

  'paraphrasing-rewriting': {
    overviewHeading: 'Changing five words is not paraphrasing',
    overview: [
      'You read a paragraph, replace "important" with "significant", and the report still shows a match. That is because the sentence is still the author’s sentence.',
      'Real paraphrasing means understanding the idea, closing the page and saying it in a new way, then citing the author. That is what we do with the passages you send. The meaning stays, the citation stays, and the wording becomes clear.',
    ],
    example: {
      before: 'Employee motivation is a significant determinant of organisational productivity (Bello, 2020).',
      after: 'Bello (2020) found that staff who feel motivated tend to get more done at work.',
      why: 'The idea still belongs to the author, so the citation remains. This reference is made up for the illustration.',
    },
    audience: ['Students with close matches in a draft', 'Researchers revising a paper', 'Bloggers with old articles', 'Writers whose English needs a clearer flow'],
    deliverables: ['The rewritten text with changes visible', 'Citations kept in the right place', 'A note on any passage better left as a quotation', 'Questions where the original meaning is not clear'],
    process: steps(
      ['Send one page', 'We look at it and count the words that need work.'],
      ['Agree the price', 'You pay per 1,000 words, so you do not pay for clean pages.'],
      ['We rewrite', 'Each passage is read for meaning first, then written again.'],
      ['You compare', 'You check that the meaning is still correct in your field.'],
    ),
    sendUs: ['The text in Word', 'The similarity report, if you have one', 'The sources you used', 'Your referencing style and deadline'],
    trust: [{ icon: 'eye', title: 'No spinning software', desc: 'Word-swapping tools produce strange sentences and can be treated as misconduct.' }, { icon: 'document', title: 'Credit stays', desc: 'We never remove a citation to hide where an idea came from.' }, REVISIONS],
    faqs: [
      { question: 'Do I still need to cite after paraphrasing?', answer: 'Yes. The words are new, but the idea belongs to the author. Without the citation, it can still be plagiarism.' },
      { question: 'Will this bring my similarity score down?', answer: 'Properly rewritten passages usually match less, but no one can promise an exact figure. Quotes, references and common phrases may still appear in the report.' },
      { question: 'Does my school allow it?', answer: 'Schools differ on editing help. Check your handbook or ask your supervisor. If it is not allowed, we can teach you the method with your own paragraphs instead.' },
    ],
    guides: [
      { href: '/help/reduce-turnitin-similarity', label: 'High similarity score?' },
      { href: '/blog/plagiarism-academic-research', label: 'What counts as plagiarism' },
      { href: '/services/plagiarism-ai-detection', label: 'Get a similarity report' },
      { href: '/blog/literature-review-published', label: 'From summary to synthesis' },
    ],
  },

  'plagiarism-ai-detection': {
    overviewHeading: 'Know what is in the report before your supervisor does',
    overview: [
      'A score of 24% can be fine and a score of 9% can be a problem. It depends on what is matching. A long reference list is not the same as one full page copied from a website.',
      'We run the check, send you the report and explain it. You will know which matches to ignore, which ones need a citation and which ones must be rewritten. An AI score is only an estimate, so we treat it as a question to look into, not as proof.',
    ],
    example: {
      before: '"My score is 24%. I am finished."',
      after: '14% is the reference list and a quoted definition. The other 10% is one section of Chapter Two that needs rewriting and two missing citations.',
      why: 'The second student knows what to do tonight.',
    },
    audience: ['Students about to submit', 'Authors sending a paper to a journal', 'Supervisors checking a draft', 'Writers checking work they paid for'],
    deliverables: ['The full similarity report', 'The AI indicator, where it is available for your document', 'An explanation of the main matches', 'A short list of what to fix first'],
    process: steps(
      ['Send the document', 'Word is preferred. Tell us your school’s limit.'],
      ['We run the check', 'The file is checked without being offered to anyone else.'],
      ['Read it together', 'We mark the matches as fine, cite or rewrite.'],
      ['Fix and recheck', 'You can correct it yourself or ask us for help.'],
    ),
    sendUs: ['Your document', 'Your school or journal’s limit', 'Whether references should be excluded', 'Your submission date'],
    trust: [{ icon: 'lock', title: 'Your draft stays yours', desc: 'We do not share, sell or publish the document you send for checking.' }, { icon: 'eye', title: 'An honest reading', desc: 'We tell you what the report shows, including the parts that are not good news.' }, { icon: 'document', title: 'No tricks', desc: 'We do not hide text or swap letters to fool a checker.' }],
    faqs: [
      { question: 'What similarity score is acceptable in Nigeria?', answer: 'There is no single number for every school. Your department or postgraduate school sets its own limit, so check the handbook. The type of match also matters, not only the total.' },
      { question: 'Will checking my work cause it to match itself later?', answer: 'That can happen when a file is saved in a repository. Tell us that your final submission is still coming, and ask us how the check will be stored before you send it.' },
      { question: 'The AI score is high, but I wrote it myself. What can I do?', answer: 'AI detectors make mistakes. Keep your drafts, notes and version history, and be ready to explain your work. We can go through the report with you.' },
      { question: 'Can you reduce the score for me?', answer: 'We can rewrite and cite the passages that need it, as a separate service. We work properly, passage by passage, without tricks.' },
    ],
    guides: [
      { href: '/blog/don-t-submit-that-project-until-you-read-this-a-guide-to-getting-your-turnitin-check-in-nigeria', label: 'Getting a Turnitin check in Nigeria' },
      { href: '/help/reduce-turnitin-similarity', label: 'Reduce similarity the right way' },
      { href: '/blog/plagiarism-academic-research', label: 'What counts as plagiarism' },
      { href: '/services/paraphrasing-rewriting', label: 'Paraphrasing and rewriting' },
    ],
  },

  'ai-content-humanizing': {
    overviewHeading: 'The draft is correct, but nobody lives inside it',
    overview: [
      'You asked a chatbot for an article and it gave you clean grammar, long lists and no opinion. Your reader can feel it. There is no example, no place, no person and nothing you really believe.',
      'A person on our team reads the draft, asks you what you mean, removes the empty lines and puts in your own facts and examples. This suits business, website and personal writing. For school work, follow your school’s rule on AI. We will not help you present AI writing as your own where that is not allowed.',
    ],
    example: {
      before: 'In today’s fast-paced world, effective communication is crucial for business success.',
      after: 'Last month, a customer cancelled because nobody answered her message for two days. That is what poor communication costs.',
      why: 'The first line can open any article. The second belongs to one business.',
    },
    audience: ['Business owners with website text', 'Bloggers and newsletter writers', 'Professionals with reports or posts', 'Students whose school allows this kind of editing'],
    deliverables: ['An edited text that says what you mean', 'Empty and repeated lines removed', 'Questions or notes where a fact needs proof', 'Changes shown, so you can learn from them'],
    process: steps(
      ['Send a page', 'Tell us who will read it and where it will appear.'],
      ['Answer a few questions', 'Your own examples are what make it human.'],
      ['We edit by hand', 'A person rewrites the weak parts and checks the facts with you.'],
      ['You approve', 'You read it aloud and change anything that is not you.'],
    ),
    sendUs: ['The draft', 'Who it is for and where it will be used', 'Two or three real examples from your work', 'Any AI rule from your school or employer'],
    trust: [{ icon: 'eye', title: 'No detector promise', desc: 'Detectors disagree with one another and change often. Nobody can honestly promise a score.' }, { icon: 'document', title: 'Facts checked with you', desc: 'AI tools can invent sources. We ask you to confirm claims and remove what cannot be supported.' }, REVISIONS],
    faqs: [
      { question: 'Will it pass an AI detector?', answer: 'We cannot promise that, and you should be careful with anybody who does. We edit for clear, honest writing with your own meaning.' },
      { question: 'Can you do this for my thesis or assignment?', answer: 'Only within your school’s rules. If you may not use AI, the safe answer is to write from your own notes. We can guide you and review your draft.' },
      { question: 'Do you edit with another AI tool?', answer: 'No. A person does the editing. Passing a draft through another tool usually changes the words without adding any meaning.' },
    ],
    guides: [
      { href: '/services/paraphrasing-rewriting', label: 'Paraphrasing and rewriting' },
      { href: '/services/plagiarism-ai-detection', label: 'Plagiarism and AI check' },
      { href: '/help/reduce-turnitin-similarity', label: 'Flagged by a checker?' },
      { href: '/hire/professional-writers-nigeria', label: 'Hire a professional writer' },
    ],
  },

  'appeal-letter': {
    overviewHeading: 'Anger is understandable. Evidence is what they can act on',
    overview: [
      'You missed an exam because you were ill, your visa was refused, or your employer took a decision that was not fair. The first letter most people write is full of pain, and the reason is hidden in the last paragraph.',
      'We help you say what happened, which rule or reason you are answering, what proof you have and exactly what you want them to do. Respectful does not mean weak. Clear is stronger than loud.',
    ],
    example: {
      before: 'Please have mercy on me. This decision has destroyed my life.',
      after: 'I missed the exam on 4 May because I was admitted to hospital from 3 to 6 May. The medical report is attached. I am asking to sit the paper at the next opportunity.',
      why: 'The officer can check the dates, open the document and answer the request.',
    },
    audience: ['Students appealing a school decision', 'Applicants after a visa refusal', 'Workers challenging a decision', 'Parents writing on behalf of a child'],
    deliverables: ['A letter that answers the stated reason', 'A timeline of what happened', 'A list of the documents to attach', 'An editable file and a PDF'],
    process: steps(
      ['Send the decision', 'We read the exact reason and the time allowed for an appeal.'],
      ['Tell us what happened', 'Give dates and names. A voice note is fine.'],
      ['Match proof to points', 'We show you which claims have evidence and which do not.'],
      ['Check and send', 'You confirm that every line is true, then sign and submit it.'],
    ),
    sendUs: ['The letter or email with the decision', 'What happened, with dates', 'Medical, school, travel or work documents', 'The deadline for the appeal'],
    trust: [{ icon: 'eye', title: 'The truth only', desc: 'We will not create an illness, a document or a story. A false claim can make things worse.' }, { icon: 'lock', title: 'Handled quietly', desc: 'Appeals can be personal. We use what you tell us only for your letter.' }, REVISIONS],
    faqs: [
      { question: 'Can you guarantee that the appeal will succeed?', answer: 'No. The school, embassy or employer decides. We help you answer their reason clearly and attach the right proof.' },
      { question: 'Do I need a lawyer?', answer: 'Perhaps, if it concerns immigration, dismissal, money or a court. We are writers, not lawyers, so we do not give legal advice. We will tell you when a matter sounds like one for a lawyer.' },
      { question: 'I have only two days left. Can you help?', answer: 'Message us immediately with the decision and the deadline. We will tell you honestly whether we can finish in time before you pay.' },
    ],
    guides: [
      { href: '/services/formal-letter', label: 'Formal letters' },
      { href: '/services/professional-email', label: 'Professional emails' },
      { href: '/blog/asuu-strike-gap-german-university-application', label: 'Explaining an ASUU strike gap' },
      { href: '/contact', label: 'Contact us' },
    ],
  },

  'formal-letter': {
    overviewHeading: 'One wrong tone can close a door you may need again',
    overview: [
      'People remember how you left a job, how you asked for money and how you introduced yourself. A resignation letter written in anger stays in the file. A request with no clear request gets no answer.',
      'Tell us who will read the letter and what you want to happen after they read it. We put the purpose in the first lines, keep the right level of respect and use a layout that offices in Nigeria recognise.',
    ],
    example: {
      before: 'I am tired of this company, so I am leaving from today.',
      after: 'Please accept this letter as notice of my resignation. My last working day will be 31 March, and I will hand over my open files before then.',
      why: 'The second letter protects your reference and answers the questions HR will ask.',
    },
    audience: ['Employees resigning or requesting leave', 'Business owners writing to a bank or agency', 'Associations and churches', 'Landlords, tenants and residents'],
    deliverables: ['A complete letter with address, date, subject and closing', 'The right level of formality for the reader', 'A shorter email version, if you need one', 'An editable file and a PDF'],
    process: steps(
      ['Name the reader', 'A manager, a bank, an agency or a school each expects something different.'],
      ['Say what you want', 'One letter should carry one main request.'],
      ['Check the draft', 'You confirm names, dates and reference numbers.'],
      ['Print or send', 'You sign it and keep a copy for your records.'],
    ),
    sendUs: ['Who the letter is going to', 'What happened and what you want', 'Names, dates and reference numbers', 'Any letter you are replying to'],
    trust: [{ icon: 'document', title: 'You sign it', desc: 'We do not sign letters for you or write in another person’s name without their consent.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'Which formal letters can you write?', answer: 'Resignation, introduction, request, complaint, invitation, permission, acceptance and notice letters. If yours is not on this list, describe it on WhatsApp.' },
      { question: 'Is a formal letter different from an appeal letter?', answer: 'Yes. An appeal asks somebody to change a decision and normally needs evidence. We have a separate service for it.' },
      { question: 'Can you write an employment or reference letter for a company that did not employ me?', answer: 'No. We do not write false employment letters or any document meant to deceive a bank, an embassy or an employer.' },
    ],
    guides: [
      { href: '/services/appeal-letter', label: 'Appeal letters' },
      { href: '/services/professional-email', label: 'Professional emails' },
      { href: '/services/cover-letter-writing', label: 'Cover letters' },
      { href: '/services/business-proposal', label: 'Business proposals' },
    ],
  },

  'professional-email': {
    overviewHeading: 'If they must scroll to find your request, you have lost them',
    overview: [
      'A subject line that says "Good morning". Four paragraphs of greeting. The request at the bottom. Then you wonder why nobody has replied since Monday.',
      'We write emails that a busy person can answer from their phone: a subject that says what it is, one clear request, the facts they need and a polite ending. We can also give you a follow-up, because silence does not always mean no.',
    ],
    example: {
      before: 'Subject: Good morning sir',
      after: 'Subject: Request for a transcript by 12 June, matric no. 123456',
      why: 'The person knows the matter, the date and the file before opening the message.',
    },
    audience: ['Applicants writing to professors or employers', 'Freelancers chasing payment', 'Customers with a complaint', 'Small businesses writing to clients'],
    deliverables: ['A subject line and a short email', 'A follow-up message to send later', 'Advice on when to send it and whom to copy', 'Wording you can reuse for similar emails'],
    process: steps(
      ['Paste the thread', 'Remove private details you do not want us to see.'],
      ['State the goal', 'Tell us what you want them to do after reading.'],
      ['Read the draft', 'You check the names and make sure it sounds like you.'],
      ['Press send', 'You send it from your own address.'],
    ),
    sendUs: ['Who you are writing to', 'What you want from them', 'Any earlier messages', 'Attachments you plan to include'],
    trust: [{ icon: 'lock', title: 'Your account stays with you', desc: 'We never ask for your email password. You send the message yourself.' }, REVISIONS, { icon: 'eye', title: 'Firm, not rude', desc: 'We can write a strong complaint without words you may regret.' }],
    faqs: [
      { question: 'Can you help me email a professor for supervision?', answer: 'Yes. We help you mention their work accurately, explain your idea in a few lines and ask one clear question. You must have read the work you mention.' },
      { question: 'How long should a professional email be?', answer: 'Short enough to answer from a phone. If there is a lot of detail, put it in an attachment and keep the request in the email.' },
      { question: 'How soon should I follow up?', answer: 'It depends on the matter. For many work emails, a polite reminder after about a week is reasonable. We write it for you, so you do not have to think about the tone.' },
    ],
    guides: [
      { href: '/services/formal-letter', label: 'Formal letters' },
      { href: '/services/cover-letter-writing', label: 'Cover letters' },
      { href: '/services/appeal-letter', label: 'Appeal letters' },
      { href: '/blog/cambridge-phd-applications-2027', label: 'Applying for a PhD' },
    ],
  },

  'speech-writing': {
    overviewHeading: 'A speech is written for the ear, not for the eye',
    overview: [
      'You have seen it. A man stands up at a wedding, unfolds four pages and starts from the day the groom was born. By page two, people are looking for the small chops.',
      'We write for your mouth and your minutes. Short sentences, one main idea, a story the audience can see, and an ending you can say while looking at them. Tell us how you talk, and we will keep it close to that.',
    ],
    example: {
      before: 'It is with a deep sense of joy and responsibility that I stand before this august gathering.',
      after: 'I have known Tunde for fifteen years. He has been on time once. Today.',
      why: 'The room is listening after the second one. The story is made up, but yours should be real.',
    },
    audience: ['Best men, parents and friends of the couple', 'Valedictorians and class speakers', 'Directors and association leaders', 'People giving a tribute'],
    deliverables: ['A speech that fits your time', 'Marks for pauses and emphasis', 'A small card version with only the key points', 'A list of names to practise'],
    process: steps(
      ['Tell us the event', 'Who will be there, how long you have and who speaks before you.'],
      ['Share the stories', 'Send voice notes. We listen for how you speak.'],
      ['Read it aloud', 'You time it and mark any line that is hard to say.'],
      ['Practise', 'We adjust the lines, and you rehearse with the card.'],
    ),
    sendUs: ['The event, date and audience', 'Your time limit', 'Two or three true stories', 'Names, titles and anything you must not mention'],
    trust: [{ icon: 'eye', title: 'Nothing to embarrass you', desc: 'We ask what should stay private and leave out jokes that can hurt someone.' }, REVISIONS, PRIVATE],
    faqs: [
      { question: 'How many words is a five-minute speech?', answer: 'About 600 to 700 words for most speakers, and fewer if you pause for laughter or translation. Read it aloud with a timer to be sure.' },
      { question: 'Can you write in Yoruba or pidgin?', answer: 'We write in English. If you want some lines in another language, tell us what you wish to say and we will find the right place for them in the speech.' },
      { question: 'I am shy. Can you make it easy to deliver?', answer: 'Yes. We keep the sentences short, put the easiest story first and give you a card with key points instead of a full page.' },
    ],
    guides: [
      { href: '/blog/best-business-writing-services-nigeria', label: 'Business writing services' },
      { href: '/hire/professional-writers-nigeria', label: 'Hire a professional writer' },
      { href: '/services/formal-letter', label: 'Formal letters' },
      { href: '/writing-services-ibadan', label: 'Meet us in Ibadan' },
    ],
  },
};
