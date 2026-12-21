import type { FAQ, ProcessStep, TrustIndicator } from './types';

/**
 * What makes each service page different from the others. A page without an entry here shows only
 * the short shared text, so write an entry before promoting a service.
 *
 * Rules: facts and prices must be real; examples are labelled as illustrations; we support, analyse,
 * edit and coach academic work and never offer to write it for the student.
 */
export type ClientQuote = { text: string; name: string; detail: string };

export type ServiceContent = {
  overviewHeading: string;
  overview: string[];
  /** Price guide by type of job. Only for services whose range needs explaining. */
  priceGuide?: { name: string; price: string; note: string }[];
  /** A short before and after. Always shown with a label saying it is an illustration. */
  example?: { before: string; after: string; why: string };
  audience: string[];
  deliverables: string[];
  process: ProcessStep[];
  sendUs: string[];
  trust: TrustIndicator[];
  faqs: FAQ[];
  /** A published client quote for this exact service. */
  quote?: ClientQuote;
  guides: { href: string; label: string }[];
};

const steps = (...items: [string, string][]): ProcessStep[] => items.map(([title, desc], i) => ({ step: i + 1, title, desc }));

const PRIVATE: TrustIndicator = { icon: 'lock', title: 'Your files stay private', desc: 'We use your documents only for your work, and you can ask us to delete them afterwards.' };
const REVISIONS: TrustIndicator = { icon: 'check', title: '7 days of revisions', desc: 'If something does not match what we agreed, tell us within 7 days of delivery and we correct it at no extra cost.' };

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  'cv-resume-writing': {
    overviewHeading: 'A recruiter should not have to search for your value',
    overview: [
      'Many good people send out CV after CV and hear nothing. Often the experience is there, but the CV hides it: a long objective, a list of duties, and the best result buried on page two.',
      'We start by asking what you did, how you did it and what changed because of it. Then we arrange the answers around the job you want. We keep the layout simple, so that both a person and the software many employers use can read it.',
    ],
    example: {
      before: 'Responsible for handling customers and sales in the shop.',
      after: 'Served about 40 customers a day, kept the daily sales record and reduced stock errors by checking deliveries each morning.',
      why: 'The second line shows the size of the work, the task and the result. We only write a number when you can defend it in an interview.',
    },
    audience: ['Fresh graduates', 'Corps members finishing NYSC', 'Professionals changing jobs', 'Remote and overseas job seekers'],
    deliverables: [
      'A CV written around the job or field you choose',
      'An editable Word file and a PDF ready to send',
      'Clear headings and a simple layout that hiring software can read',
      'A short note on what we changed and how to adjust it for the next job',
    ],
    process: steps(
      ['Tell us the job', 'Send your present CV and one advert you would like to apply for.'],
      ['Answer our questions', 'We ask about results, tools, projects and any gap, by chat, call or voice note.'],
      ['Read the draft', 'You check that every line is true and sounds like you.'],
      ['Start applying', 'You receive the final files, with 7 days for revisions.'],
    ),
    sendUs: ['Your present CV, or your details in a voice note', 'One or two job adverts you like', 'Your certificates and dates of work', 'The date you need it'],
    trust: [
      { icon: 'eye', title: 'Only what is true', desc: 'We will not add a job, a skill or a grade you do not have. You are the one who will sit in the interview.' },
      REVISIONS,
      PRIVATE,
    ],
    faqs: [
      { question: 'I have no work experience. Can you still write my CV?', answer: 'Yes. We look at your SIWES, NYSC, final year project, volunteer work and personal projects, then show the skills an employer can use.' },
      { question: 'Will the CV pass an ATS?', answer: 'We use standard headings, plain formatting and words from the advert that truly describe you, so hiring software can read the CV. No honest writer can promise that a particular employer will select you.' },
      { question: 'Can you write a CV for jobs abroad?', answer: 'Yes. The length, photo and personal details that are normal in Nigeria are not normal everywhere. Tell us the country and we adjust the CV to it.' },
      { question: 'Do you also write the cover letter?', answer: 'Yes, as a separate service. Ask for both together and we will give you one price before we start.' },
    ],
    quote: {
      text: 'I needed a CV for a competitive internship. The CV they built for me was completely different from what I submitted before — professional, clean, and targeted. I got the role.',
      name: 'Emmanuel T.', detail: 'Undergraduate, Lagos · CV writing',
    },
    guides: [
      { href: '/blog/nigerian-cv-rejected', label: 'Why Nigerian CVs get rejected' },
      { href: '/blog/your-nysc-is-ending-the-ultimate-guide-to-upgrading-your-cv-for-the-job-market', label: 'Upgrading your CV after NYSC' },
      { href: '/services/cover-letter-writing', label: 'Cover letter writing' },
      { href: '/services/linkedin-optimization', label: 'LinkedIn profile' },
    ],
  },

  'statement-of-purpose': {
    overviewHeading: 'The committee is asking one question: why you, for this course?',
    overview: [
      'A statement of purpose is weak when you could change the name of the university and nobody would notice. "I have always been passionate about this field" tells the reader nothing about you.',
      'We help you find the experience that led you here, connect it to the course, and say what you will do with it. The facts and the story come from you. We question, structure and edit until the statement is clear and still sounds like you.',
    ],
    example: {
      before: 'I have always had a strong passion for public health since childhood.',
      after: 'During my service year in a primary health centre, I recorded 60 missed vaccinations in one month. I want to learn how to design a system that finds those children earlier.',
      why: 'The second version gives the reader a place, a problem and a reason for the course.',
    },
    audience: ['Master’s applicants', 'PhD applicants', 'Applicants with a low grade or a study gap', 'People changing field'],
    deliverables: [
      'A clear outline built from your own experience',
      'A structured and edited statement within the word limit',
      'Comments that explain the main changes',
      'A final check against the instructions of the programme',
    ],
    process: steps(
      ['Share the programme', 'Send the course page, the instructions and the word limit.'],
      ['Tell your story', 'We ask questions about your studies, work and plans. Rough answers are fine.'],
      ['Shape it together', 'We build the structure and send you a draft to correct.'],
      ['Final check', 'We check the length, the instructions and the details of the course before you submit.'],
    ),
    sendUs: ['The course link and its instructions', 'Your CV and transcript', 'Any draft you have, even a rough one', 'Your deadline'],
    trust: [
      { icon: 'document', title: 'Within the rules', desc: 'If a school or scholarship does not allow writing help, tell us. We coach you and you write.' },
      REVISIONS,
      PRIVATE,
    ],
    faqs: [
      { question: 'What is the difference between a statement of purpose and a personal statement?', answer: 'A statement of purpose looks at your academic and career plan. A personal statement usually gives more room to your background and character. Schools use the names differently, so we follow the instructions of the programme.' },
      { question: 'Can I use one statement for five schools?', answer: 'You can keep the same story, but the part about the course must change for each school. Tell us how many schools you have, and we will price the extra versions with you before we start.' },
      { question: 'My grade is low. Should I mention it?', answer: 'Sometimes. If there is a real reason and proof that you have improved, two or three honest sentences are enough. We help you decide.' },
      { question: 'Will you use AI to write my statement?', answer: 'No. It is built from your own answers and edited by a person. A general AI draft often sounds like everybody else, and some programmes do not accept it.' },
    ],
    quote: {
      text: 'The readiness check highlighted that my leadership examples were too vague. After the editing session, my SOP was transformed. I got the Chevening scholarship.',
      name: 'Tunde B.', detail: 'Chevening Scholar, 2024 · SOP and scholarship editing',
    },
    guides: [
      { href: '/blog/sop-vs-personal-statement-nigeria-masters', label: 'SOP or personal statement?' },
      { href: '/blog/scholarship-deadlines-january-march-2027-nigerians', label: 'Scholarship deadlines, January to March 2027' },
      { href: '/scholarship-check', label: 'Free scholarship readiness check' },
      { href: '/services/scholarship-essay', label: 'Scholarship essay coaching' },
    ],
  },

  'business-proposal': {
    overviewHeading: 'A proposal must make it easy to say yes',
    overview: [
      'The person reading your proposal wants to know four things: do you understand our problem, what will you do, how much will it cost, and why should we trust you? Many proposals spend three pages on the history of the company before they answer the first one.',
      'We put the client’s problem first, then your solution, your price and your proof. Whether it is for a tender, a partnership, a loan or a new customer, the reader should be able to decide without calling you to explain.',
    ],
    example: {
      before: 'We are a leading company with years of experience in cleaning services.',
      after: 'Your three branches open at 8 a.m. Our team will finish each one before 7.30 a.m., and one supervisor will send you a daily report.',
      why: 'The first line talks about the seller. The second one solves the buyer’s problem.',
    },
    audience: ['Small business owners', 'Contractors answering a tender', 'Startups looking for partners', 'Service companies pitching a client'],
    deliverables: [
      'A proposal written for one named reader or call',
      'A clear scope, timeline and price section',
      'A short summary the decision maker can read first',
      'An editable file and a PDF ready to send',
    ],
    process: steps(
      ['Tell us who will read it', 'Send the request, the advert or the message from the client.'],
      ['Give us the facts', 'We ask about your offer, your price, your team and past work.'],
      ['Review the draft', 'You check the figures and promises, because you will have to keep them.'],
      ['Send it', 'You receive the final files, with 7 days for revisions.'],
    ),
    sendUs: ['The tender, advert or client request', 'What you want to offer and your price', 'Your company profile or registration details', 'The submission date'],
    trust: [
      { icon: 'eye', title: 'No empty promises', desc: 'We will not claim a contract, a client or a licence you do not have. The buyer may ask for proof.' },
      REVISIONS,
      { icon: 'lock', title: 'Your business stays private', desc: 'We do not share your prices, clients or plans, and we do not reuse your proposal for another business.' },
    ],
    faqs: [
      { question: 'Do I need a business proposal or a business plan?', answer: 'A proposal asks one reader to buy, partner or approve something. A business plan explains how the whole business will work and make money. A bank or an investor usually wants the plan.' },
      { question: 'Can you help me answer a tender?', answer: 'Yes. Send the full tender document early. We follow its order and tell you which certificates or figures you must supply yourself.' },
      { question: 'Can you guarantee that I will win the contract?', answer: 'No, and nobody honest can. We can make sure your offer is clear, complete and easy to compare.' },
      { question: 'How long should a business proposal be?', answer: 'As long as the reader’s questions require. A small service may need two or three pages. A tender will need more, and it often sets its own limit.' },
    ],
    guides: [
      { href: '/services/business-plan', label: 'Business plan writing' },
      { href: '/services/company-profile', label: 'Company profile' },
      { href: '/services/grant-proposal', label: 'Grant proposal' },
      { href: '/blog/best-business-writing-services-nigeria', label: 'How to choose a business writer' },
    ],
  },

  'business-plan': {
    overviewHeading: 'Will this business work? Your plan must answer that',
    overview: [
      'A bank, an investor or a grant panel is not looking for big grammar. They want to see who will buy from you, what it costs to serve them, how much money you need and how the business will pay it back or grow.',
      'We ask you those questions first, then turn the answers into a plan you can explain by yourself. If a figure does not make sense, we tell you before the bank does.',
    ],
    priceGuide: [
      { name: 'Small or medium-sized business', price: 'From ₦50,000', note: 'For example a shop, a food business, a farm, a salon or an online store. Many plans cost more than the starting price, depending on the detail.' },
      { name: 'Larger business', price: 'From ₦100,000', note: 'For businesses with more branches, products, staff or funding. The usual range goes up to ₦150,000.' },
    ],
    example: {
      before: 'There is a huge market for food in Nigeria, so we will make a lot of profit.',
      after: 'There are four offices within a ten-minute walk of the shop. If we sell 50 lunches a day at ₦2,500, daily sales will be ₦125,000 before costs.',
      why: 'The reader can check the second statement. The first one is only a hope.',
    },
    audience: ['New business owners', 'Small businesses that want a loan', 'Startups speaking to investors', 'Grant and competition applicants'],
    deliverables: [
      'A summary the bank or investor can read first',
      'Your market, customers, competitors and prices',
      'How the business will run: people, place, suppliers and risks',
      'Cost, sales and profit estimates built from figures you supply or agree with',
      'An editable file and a PDF',
    ],
    process: steps(
      ['Tell us the idea', 'Explain the business and who will read the plan: a bank, an investor, a grant or you.'],
      ['Agree the price', 'We look at the size of the business and give you the exact price before any work starts.'],
      ['Work through the numbers', 'We ask about costs, prices and customers, and show you where the evidence is weak.'],
      ['Review and use it', 'You check the plan until you can explain it, with 7 days for revisions after delivery.'],
    ),
    sendUs: ['What the business sells and where', 'Who the plan is for, and any form or template they gave you', 'Your costs, prices and any past sales', 'The amount you need and your deadline'],
    trust: [
      { icon: 'eye', title: 'Numbers you can defend', desc: 'Estimates are marked as estimates. We do not invent sales, customers or licences to make a plan look bigger.' },
      { icon: 'lock', title: 'Your idea stays yours', desc: 'We do not share your plan or sell the same plan to another person.' },
      REVISIONS,
    ],
    faqs: [
      { question: 'How much does it cost to write a business plan in Nigeria?', answer: 'At Cee Writing, a business plan costs between ₦50,000 and ₦150,000. Small and medium-sized businesses start from ₦50,000 and larger businesses start from ₦100,000. The type of business and the detail needed decide the exact price, which we confirm before we start.' },
      { question: 'Do you write business plans for people in Lagos and Abuja?', answer: 'Yes. We work online with clients in Lagos, Abuja, Port Harcourt and across Nigeria. In Ibadan, we can also meet you by appointment.' },
      { question: 'I only have an idea. Can I still get a plan?', answer: 'Yes. You will need to find some real figures, such as rent, equipment and the prices other sellers charge. We tell you exactly what to look for.' },
      { question: 'Will the plan get me a loan or a grant?', answer: 'Nobody can promise that. The lender or funder decides. A clear plan with honest figures helps them understand the business and helps you answer their questions.' },
      { question: 'What is the difference between a business plan and a business proposal?', answer: 'A plan explains how the whole business will work. A proposal asks one person or company to buy, partner or approve something.' },
    ],
    guides: [
      { href: '/services/business-proposal', label: 'Business proposal' },
      { href: '/services/company-profile', label: 'Company profile' },
      { href: '/services/grant-proposal', label: 'Grant proposal' },
      { href: '/blog/best-business-writing-services-nigeria', label: 'How to choose a business writer' },
    ],
  },

  'phd-thesis-writing-doctoral': {
    overviewHeading: 'You know your topic. You may be stuck on one part of the thesis',
    overview: [
      'Doctoral work usually stops in a few places: the design does not match the questions, the model will not behave, one chapter keeps coming back, or the examiners have sent four pages of corrections.',
      'You do not have to hand over the whole thesis to get help. Start with the part that is holding you. We question the design the way an examiner would, check or run the analysis, review the argument and prepare you for the viva. You remain the author, and the thinking stays yours.',
    ],
    audience: ['PhD candidates at any stage', 'Researchers using SEM or econometrics', 'Candidates with major corrections', 'Nigerian researchers studying abroad'],
    deliverables: [
      'Written comments on argument, method and evidence, not only grammar',
      'Analysis output, syntax or code where the software allows it, with an explanation',
      'A correction table that answers each comment from your supervisor or examiner',
      'Likely viva questions from your own thesis, and a mock viva',
    ],
    process: steps(
      ['Name the problem', 'Send the page, the model or the comment that is holding you.'],
      ['Start small', 'We can begin with one piece, such as your research questions, so you can judge how we work.'],
      ['Work through it', 'We review or analyse and explain the reason for every suggestion.'],
      ['Defend it', 'We question you on your own choices until you can answer without notes.'],
    ),
    sendUs: ['Your stage and your university’s guideline', 'The chapter, data or comments concerned', 'Your research questions and framework', 'Your next submission or viva date'],
    trust: [
      { icon: 'document', title: 'You stay the author', desc: 'We do not write a thesis for you to submit. Check your university’s rule on third-party help and share it with us.' },
      { icon: 'lock', title: 'Unpublished work protected', desc: 'Your data, ideas and drafts are used only for your support.' },
      REVISIONS,
    ],
    faqs: [
      { question: 'Can you help with only one chapter?', answer: 'Yes. Many candidates come with one chapter, one analysis or one set of corrections. The price depends on that part, not on the whole thesis.' },
      { question: 'Which methods and software do you support?', answer: 'We work with SmartPLS, AMOS, Stata, EViews, R, Python, SPSS and NVivo, covering survey research, structural equation models, panel and time series data, and qualitative analysis.' },
      { question: 'Will my supervisor object?', answer: 'Universities have different rules. Many accept statistical advice, proofreading and training, sometimes with an acknowledgement. Ask your supervisor or graduate school when you are not sure.' },
      { question: 'Can you help me prepare for my viva?', answer: 'Yes. We build questions from your own thesis, hold a mock viva and go back over the answers that were not clear.' },
      { question: 'Do you support candidates outside Nigeria?', answer: 'Yes. We work online with researchers in Nigeria and abroad.' },
    ],
    guides: [
      { href: '/hire/phd-research-support', label: 'PhD research support team' },
      { href: '/blog/how-to-defend-research-methodology-chapter', label: 'How to defend your methodology' },
      { href: '/blog/spss-vs-r-vs-python-for-phd-research', label: 'Choosing PhD analysis software' },
      { href: '/help/supervisor-corrections', label: 'Help with corrections' },
    ],
  },

  'msc-project-dissertation-writing-postgraduate': {
    overviewHeading: 'A master’s dissertation must show judgement, not only effort',
    overview: [
      'At master’s level, "I read many papers" is not enough. Your supervisor wants to know what is missing in those papers, why your method fits the gap, and what your results add.',
      'Many students are also working full time, so three months disappear quickly. Bring the dissertation at the stage it has reached. We help you find the gap, choose a method you can defend, analyse your real data and answer the corrections one by one.',
    ],
    audience: ['MSc, MA and MBA students', 'Working professionals with little time', 'Students stuck on methodology', 'Students with a returned draft'],
    deliverables: [
      'Comments and tracked changes on the chapters you send',
      'A plan that links your questions, data and method',
      'Data analysis with tables and an explanation of every result',
      'A list of corrections with the action for each one',
      'Practice questions for your defence',
    ],
    process: steps(
      ['Show us the stage', 'Send your topic, proposal or draft and the school guideline.'],
      ['Get a realistic plan', 'We tell you what can be done well before your deadline, and the price.'],
      ['Improve it chapter by chapter', 'You write and decide. We review, analyse and explain.'],
      ['Prepare to defend', 'We go through the choices the panel is likely to question.'],
    ),
    sendUs: ['Your topic and department guideline', 'Your latest draft', 'Your data or questionnaire, if you have reached that stage', 'Your supervisor’s comments and your deadline'],
    trust: [
      { icon: 'document', title: 'Your dissertation, your work', desc: 'We guide, review, edit and analyse. We do not produce a dissertation for you to submit as your own.' },
      { icon: 'eye', title: 'Real data only', desc: 'We never invent respondents or results. If the data is not enough, we tell you early.' },
      PRIVATE,
    ],
    faqs: [
      { question: 'Can you help me find a research gap?', answer: 'Yes. We show you how to compare recent studies by place, method, sample and finding, so that the gap comes from your reading and you can explain it.' },
      { question: 'I am working full time. How does the support fit?', answer: 'You can send voice notes and files after work, and we agree a plan by chapter. Tell us your final submission date first so we do not plan more than the time allows.' },
      { question: 'Can you help with only the data analysis?', answer: 'Yes. In that case, see our data analysis service, which has its own price.' },
      { question: 'My supervisor returned the whole draft. What should I do?', answer: 'Send us the comments before you change anything. We group them, explain what each one means and decide with you which to answer first.' },
    ],
    guides: [
      { href: '/blog/masters-dissertation-proposal', label: 'Writing a dissertation proposal' },
      { href: '/blog/identify-research-gap-masters-thesis', label: 'Finding a research gap' },
      { href: '/blog/choose-research-design-masters-thesis', label: 'Choosing a research design' },
      { href: '/services/data-analysis', label: 'Data analysis service' },
    ],
  },

  'bsc-project-writing-undergraduate': {
    overviewHeading: 'Your first project should not be a guessing game',
    overview: [
      'Nobody taught you how to do a project. You were given a topic, a supervisor who is always busy and a deadline. Then your friend sent you a "sample" and told you to change the name.',
      'Please do not submit somebody else’s project. The panel will ask you why you chose that sample size, and the sample will not be there to answer. We explain each chapter in simple language, check what you have written, analyse your real data and help you practise for the defence.',
    ],
    audience: ['Final year degree students', 'HND and ND students', 'Students with a rejected topic', 'Students waiting for defence'],
    deliverables: [
      'A topic check: is it clear, small enough and possible with the data you can get?',
      'Chapter by chapter comments in simple language',
      'Chapter 4 tables and a plain explanation of each result',
      'References that match your citations and your department’s style',
      'Likely defence questions and a practice session',
    ],
    process: steps(
      ['Send your topic', 'Add your department guideline and say which chapter you have reached.'],
      ['Know what to do next', 'We explain the next step, the time it needs and the price.'],
      ['Work and get feedback', 'You write each part, and we correct and explain it.'],
      ['Practise your defence', 'We ask you the questions a panel may ask about your own project.'],
    ),
    sendUs: ['Your topic, approved or not', 'Your department’s project guideline', 'Any chapter or questionnaire you already have', 'Your supervisor’s comments and submission date'],
    trust: [
      { icon: 'document', title: 'You can defend it', desc: 'We support you to do the project. We do not sell ready-made projects to submit as yours.' },
      { icon: 'eye', title: 'No invented data', desc: 'We analyse the answers your respondents gave. We do not fill in questionnaires for you.' },
      REVISIONS,
    ],
    faqs: [
      { question: 'How much does final year project help cost?', answer: 'The price range is at the top of this page. It depends on the chapters you need help with and your deadline. If you only need Chapter 4, ask for the data analysis price.' },
      { question: 'Can you help me choose a topic?', answer: 'Yes. Tell us your department, what interests you and the people or records you can reach. We help you turn that into two or three topics to take to your supervisor.' },
      { question: 'My topic was rejected. Can you help?', answer: 'Yes. Send the topic and the reason your supervisor gave. A rejected topic is often too broad, already overused or impossible to measure, and it can sometimes be repaired.' },
      { question: 'Can you help if my defence is next week?', answer: 'Yes, with preparation. We go through your own project, list likely questions and practise the answers. We cannot safely replace months of work in one week, and we will tell you so.' },
    ],
    guides: [
      { href: '/blog/how-to-choose-final-year-project-topic-nigeria', label: 'Choosing a project topic' },
      { href: '/blog/final-year-project-nigeria-guide', label: 'Chapters one to five explained' },
      { href: '/blog/how-to-write-chapter-4-results', label: 'Writing Chapter 4' },
      { href: '/help/project-defence-preparation', label: 'Defence preparation' },
    ],
  },
};
