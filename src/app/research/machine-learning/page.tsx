import type { Metadata } from 'next';
import Link from 'next/link';
import HubPage from '@/features/research/components/HubPage';

export const metadata: Metadata = {
  title: 'Machine Learning for Research: A Guide for Students',
  description: 'When machine learning suits a thesis and when a simple test is better. The steps, four common methods in plain words, and mistakes examiners notice.',
  alternates: { canonical: 'https://ceewriting.com/research/machine-learning' },
};

const MACHINE_LEARNING_FAQS = [
  {
    category: 'Machine Learning & Predictive Analysis',
    items: [
      { q: 'What machine learning frameworks do you support?', a: 'We primarily support Python-based frameworks including Scikit-learn for traditional ML, and TensorFlow and PyTorch for deep learning models.' },
      { q: 'Can you help design predictive models for my PhD?', a: 'Yes. We assist in structuring the methodology, selecting the right algorithms (e.g., Random Forests, SVM, Neural Networks), and validating the models against your dataset.' },
      { q: 'Do you help with Natural Language Processing (NLP)?', a: 'Yes, we provide methodology support for NLP tasks such as sentiment analysis, topic modeling, and text classification using modern transformer architectures.' },
      { q: 'How does ML differ from traditional statistical modelling?', a: 'Traditional statistics focuses on inference (understanding relationships between variables), whereas machine learning prioritizes prediction and pattern recognition in large, complex datasets.' },
      { q: 'Can you write the code for my model?', a: 'We provide comprehensive guidance on model architecture and script structuring. If you need bespoke execution, our consultants can provide specialized coding services.' },
    ]
  }
];

const LINKS = [
  { href: '/blog/machine-learning-social-science-research', title: 'Machine learning in social science', note: 'A practical guide for PhD students.' },
  { href: '/blog/python-regression-analysis-research-data', title: 'Python regression, step by step', note: 'The best place to start before any advanced model.' },
  { href: '/tools/statistical-test-selector', title: 'Which test should I use?', note: 'Answer three questions if you are testing a hypothesis.' },
  { href: '/services/data-analysis/python', title: 'Python data analysis support', note: 'We build the model with you and explain every result.' },
];

export default function MachineLearningHubPage() {
  return (
    <HubPage
      path="/research/machine-learning"
      crumb="Machine learning"
      heading="Machine learning for research: when to use it and how"
      intro={<p>Your supervisor says “add machine learning” and you are not sure why. Start with your question, not the software. If you want to <strong>predict</strong> something, machine learning may help. If you want to <strong>explain</strong> why something happens, a normal statistical test is often the better choice.</p>}
      faqs={MACHINE_LEARNING_FAQS}
      links={LINKS}
    >
      <h2>Do you need machine learning at all?</h2>
      <p>Ask what your objective says. “To predict which students may drop out” is a prediction question. “To examine the effect of family income on dropping out” is an explanation question, and logistic regression will usually answer it more clearly.</p>
      <p>Size matters too. With 150 questionnaires, a complex model can memorise your data instead of learning from it. This is called overfitting. The model looks excellent on your data and fails on new data.</p>

      <h2>Four common methods in plain words</h2>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Common machine learning methods">
        <table>
          <thead><tr><th scope="col">Method</th><th scope="col">What it does</th><th scope="col">Good for</th></tr></thead>
          <tbody>
            <tr><td>Logistic regression</td><td>Gives the chance that something is yes or no</td><td>A simple first model you can explain</td></tr>
            <tr><td>Random forest</td><td>Combines the votes of many decision trees</td><td>Tables with many different variables</td></tr>
            <tr><td>K-means clustering</td><td>Puts similar cases into groups</td><td>Finding types of customers or respondents</td></tr>
            <tr><td>Neural network</td><td>Learns complex patterns in layers</td><td>Images, sound, text and very large data</td></tr>
          </tbody>
        </table>
      </div>

      <h2>The steps your methodology chapter should show</h2>
      <ol>
        <li><strong>State the prediction.</strong> Name what you are predicting and what you are using to predict it.</li>
        <li><strong>Clean the data.</strong> Say what you did with missing values and why.</li>
        <li><strong>Split it before training.</strong> Keep some data hidden, often about 20 percent, for the final test.</li>
        <li><strong>Start simple.</strong> Fit a basic model first, so you can show whether the complex one is really better.</li>
        <li><strong>Test once on the hidden data.</strong> Report that score, not the training score.</li>
      </ol>

      <h2>The mistake examiners notice first</h2>
      <p>Accuracy alone can mislead. Imagine 1,000 loan customers, and only 50 do not pay back. A model that says “everyone will pay” is 95 percent accurate, and it has found none of the 50 people you care about. Report precision and recall as well, and explain them in words.</p>
      <p>Also explain which variables mattered. “The computer said so” will not survive your defence. If you want a second pair of eyes on your model, see our <Link href="/services/data-analysis">data analysis service and prices</Link>.</p>
    </HubPage>
  );
}
