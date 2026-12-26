/**
 * Longer answers for the glossary terms Google already shows most (Search Console, December 2026).
 * Each heading answers a question people type. Add a term here only when it earns impressions.
 */
export type GlossarySection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { columns: string[]; rows: string[][] };
};

export type GlossaryExtra = {
  title: string;
  description: string;
  sections: GlossarySection[];
  relatedTerms: string[];
  links: { href: string; label: string }[];
};

export const GLOSSARY_MORE: Record<string, GlossaryExtra> = {
  'probability-sampling': {
    title: 'Probability Sampling: Types, Examples and Advantages',
    description: 'Probability sampling gives every member of a population a known chance of selection. See the 5 types, a worked example, advantages and disadvantages.',
    sections: [
      {
        heading: 'What are the types of probability sampling?',
        paragraphs: ['There are five common types. They all use random selection, but they apply it in different ways.'],
        table: {
          columns: ['Type', 'How you select', 'Use it when'],
          rows: [
            ['Simple random', 'Number everybody on the list, then draw numbers at random', 'You have a full list and the group is fairly similar'],
            ['Systematic', 'Pick a random start, then take every kth person on the list', 'The list is long and has no repeating pattern'],
            ['Stratified', 'Divide the population into groups, then sample at random inside each one', 'Groups such as faculty or gender matter to your study'],
            ['Cluster', 'Select whole groups at random, such as schools, then study everyone in them', 'People are spread out and you have no single list'],
            ['Multistage', 'Select in steps: states, then schools, then students', 'The study covers a wide area'],
          ],
        },
      },
      {
        heading: 'Probability sampling example',
        paragraphs: [
          'A made-up example: a university faculty has 2,000 students in four departments, with 800, 600, 400 and 200 students. The researcher wants a sample of 200, which is 10% of the population.',
          'With proportionate stratified sampling, 10% is taken from each department: 80, 60, 40 and 20 students. Names are drawn at random from each departmental list. Every student has the same known chance, and no department is left out.',
        ],
      },
      {
        heading: 'What are the advantages and disadvantages of probability sampling?',
        table: {
          columns: ['Advantages', 'Disadvantages'],
          rows: [
            ['It reduces selection bias', 'It needs a list of the population or of its groups'],
            ['You can calculate a margin of error', 'It takes more time and money'],
            ['Results can be generalised to the population you sampled from', 'People who refuse to answer can still bias the result'],
          ],
        },
      },
      {
        heading: 'What is the difference between probability and non-probability sampling?',
        paragraphs: [
          'In probability sampling, chance decides who is selected and you know each person’s chance. In non-probability sampling, such as convenience or purposive sampling, the researcher’s judgement or access decides.',
          'A common mistake in projects is to write "simple random sampling" after sharing a Google Form in WhatsApp groups. That is convenience sampling. Name what you really did, and explain its limits.',
        ],
      },
    ],
    relatedTerms: ['non-probability-sampling', 'simple-random-sampling', 'stratified-sampling', 'systematic-sampling', 'cluster-sampling', 'sampling-frame', 'population'],
    links: [
      { href: '/blog/cochran-sample-size-formula', label: 'Calculate your sample size with Cochran’s formula' },
      { href: '/help/questionnaire-design-and-analysis', label: 'Get help with your questionnaire and sampling' },
    ],
  },
  'research-objective': {
    title: 'Research Objectives: Meaning, Examples and How to Write',
    description: 'Research objectives are the specific steps a study takes to reach its aim. See the difference between aim and objectives, examples and verbs to use.',
    sections: [
      {
        heading: 'What is the difference between the aim and objectives of research?',
        paragraphs: ['The aim is the one broad thing the study wants to achieve. The objectives are the smaller, specific steps that get you there. Most student projects have one aim and three to five objectives.'],
        table: {
          columns: ['', 'Example'],
          rows: [
            ['Topic', 'Mobile banking and customer satisfaction in Ibadan'],
            ['Aim', 'To examine how mobile banking affects customer satisfaction in Ibadan'],
            ['Objective 1', 'To identify the mobile banking services customers use most'],
            ['Objective 2', 'To determine the relationship between ease of use and customer satisfaction'],
            ['Objective 3', 'To compare satisfaction between customers under 35 and those aged 35 and above'],
          ],
        },
      },
      {
        heading: 'How do you write research objectives?',
        list: [
          'Start from your aim and ask what you must find out first, second and third.',
          'Begin each objective with "to" and one action verb.',
          'Name the variable, the people and the place.',
          'Check that you can collect data for it. If you cannot, change it now.',
          'Match each objective to one research question and one method of analysis.',
        ],
      },
      {
        heading: 'Which verbs should you use for research objectives?',
        table: {
          columns: ['What you want to do', 'Verbs', 'Analysis that often follows'],
          rows: [
            ['Describe something', 'identify, describe, assess', 'Frequencies, percentages and means'],
            ['Compare groups', 'compare, differentiate', 't-test or ANOVA'],
            ['Find a relationship', 'determine the relationship, examine the association', 'Correlation or chi-square'],
            ['Predict or explain', 'predict, estimate the effect', 'Regression'],
            ['Understand experience', 'explore, understand', 'Thematic analysis of interviews'],
          ],
        },
        paragraphs: ['Avoid "to know", "to study" and "to look at". Nobody can tell when you have finished doing them.'],
      },
    ],
    relatedTerms: ['research-question', 'research-hypothesis', 'research-gap'],
    links: [
      { href: '/blog/how-to-write-chapter-one-of-a-project', label: 'How to write Chapter One' },
      { href: '/services/bsc-project-writing-undergraduate', label: 'Final year project writing support' },
    ],
  },
  population: {
    title: 'Population in Research: Definition, Types and Examples',
    description: 'In research, the population is the whole group you want to draw a conclusion about. See target, accessible and study population with clear examples.',
    sections: [
      {
        heading: 'What are the types of population in research?',
        paragraphs: ['The words are not used the same way in every textbook, so define yours in Chapter Three. This is a common way to separate them, using a study of nurses.'],
        table: {
          columns: ['Term', 'Meaning', 'Example'],
          rows: [
            ['Target population', 'Everybody you want the conclusion to apply to', 'All nurses in public hospitals in Oyo State'],
            ['Accessible (study) population', 'The part you can realistically reach', 'Nurses in the three public hospitals that gave permission'],
            ['Sampling frame', 'The actual list you select from', 'The staff lists of those three hospitals'],
            ['Sample', 'The people who are selected and take part', '150 nurses from those lists'],
          ],
        },
      },
      {
        heading: 'How do you write the population of the study in Chapter Three?',
        paragraphs: [
          'State who they are, where they are, when you counted them, how many they are and where the number came from.',
          'A made-up example: "The population of this study comprised all 412 registered nurses working full time in three public hospitals in Ibadan as at March 2026. The figure was obtained from the hospitals’ human resources units."',
        ],
      },
      {
        heading: 'What if you do not know the size of the population?',
        paragraphs: ['Say so. For a large or unknown population, many students use Cochran’s formula to estimate a sample size, because it does not need the population figure. Do not invent a number. A supervisor may ask for the source.'],
      },
      {
        heading: 'What is the difference between a population and a sample?',
        paragraphs: ['The population is the whole group you want to know about. The sample is the smaller part you collect data from. You study the sample so that you can say something about the population.'],
      },
    ],
    relatedTerms: ['sample', 'sampling', 'sampling-frame', 'probability-sampling', 'non-probability-sampling'],
    links: [
      { href: '/blog/cochran-sample-size-formula', label: 'Calculate your sample size with Cochran’s formula' },
      { href: '/blog/research-methodology-chapter', label: 'How to write the methodology chapter' },
    ],
  },
};
