import type { Metadata } from 'next';
import Link from 'next/link';
import HubPage from '@/features/research/components/HubPage';

export const metadata: Metadata = {
  title: 'Mathematical Modelling Projects: Steps, Example, Topics',
  description: 'How to do a mathematical modelling project: the main types, six steps, a worked growth example with numbers, topic ideas and which software to use.',
  alternates: { canonical: 'https://ceewriting.com/research/mathematical-modelling' },
};

const MATH_MODELLING_FAQS = [
  {
    category: 'Mathematical Modelling & Simulation',
    items: [
      { q: 'What tools do you support for mathematical modelling?', a: 'We primarily support MATLAB, Simulink, and Python libraries (like SciPy) for differential equations, optimization, and system dynamics.' },
      { q: 'Can you assist with building mathematical models from scratch?', a: 'Yes. We help researchers translate real-world problems into mathematical equations, ensuring robust formulation and realistic assumptions.' },
      { q: 'Do you cover epidemiological or financial modelling?', a: 'Yes, we provide methodology support for compartmental models (like SIR in epidemiology) as well as stochastic models and time-series forecasting in finance.' },
      { q: 'What is the difference between mathematical modelling and statistical analysis?', a: 'Statistical analysis finds patterns in existing data, while mathematical modelling constructs a theoretical mechanism (often using equations) to simulate how a system behaves, even with limited historical data.' },
      { q: 'Can you help interpret simulation results?', a: 'Yes. We help translate simulation outputs, phase portraits, and sensitivity analyses into academic insights suitable for your thesis or journal article.' },
    ]
  }
];

const LINKS = [
  { href: '/blog/mathematical-modelling-vs-statistical-analysis', title: 'Modelling or statistics?', note: 'The difference, and which one your question needs.' },
  { href: '/blog/how-to-choose-final-year-project-topic-nigeria', title: 'Choose a project topic', note: 'How to pick one your supervisor will approve.' },
  { href: '/research/machine-learning', title: 'Machine learning for research', note: 'For when you have a lot of data and want to predict.' },
  { href: '/help/project-defence-preparation', title: 'Prepare for your defence', note: 'Practise explaining your equations in plain words.' },
];

export default function MathModellingHubPage() {
  return (
    <HubPage
      path="/research/mathematical-modelling"
      crumb="Mathematical modelling"
      heading="Mathematical modelling projects: steps, example and topics"
      intro={<p>A mathematical model is a real problem written as equations, so you can ask “what happens if?” without waiting for it to happen. You do not need the hardest equations. You need a clear problem, honest assumptions and results you can explain.</p>}
      faqs={MATH_MODELLING_FAQS}
      links={LINKS}
    >
      <h2>The main types of model</h2>
      <ul>
        <li><strong>Differential equations</strong> show change over time, such as the spread of malaria or the growth of a population.</li>
        <li><strong>Optimisation</strong> finds the best choice under limits, such as the cheapest delivery route.</li>
        <li><strong>Stochastic models</strong> include chance, such as queues in a bank or changes in share prices.</li>
        <li><strong>System dynamics</strong> follows stocks and flows that affect each other, such as water in a dam.</li>
      </ul>

      <h2>Six steps from problem to result</h2>
      <ol>
        <li>Write the problem in one plain sentence.</li>
        <li>List what changes (variables) and what stays fixed (parameters).</li>
        <li>State your assumptions, and say why each one is fair.</li>
        <li>Write the equations and solve them, by hand or with software.</li>
        <li>Compare the result with real data or a published study.</li>
        <li>Change one parameter at a time to see which matters most. This is sensitivity analysis.</li>
      </ol>

      <h2>A small worked example</h2>
      <p>This is an illustration with made-up numbers. A fish pond starts with 50 fish and can hold 1,000. The growth rate is 0.4 per month. The logistic growth model is:</p>
      <p><strong>N(t) = K / (1 + ((K − N₀) / N₀) × e<sup>−rt</sup>)</strong></p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Fish pond growth results">
        <table>
          <thead><tr><th scope="col">Month</th><th scope="col">Fish in the pond</th><th scope="col">What it tells you</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>50</td><td>The starting number</td></tr>
            <tr><td>5</td><td>About 280</td><td>Growth is getting faster</td></tr>
            <tr><td>10</td><td>About 742</td><td>Past the middle, so growth is slowing</td></tr>
            <tr><td>15</td><td>About 955</td><td>Close to the limit of the pond</td></tr>
          </tbody>
        </table>
      </div>
      <p>The useful part is what you say next. Growth is fastest when the pond is half full, so a farmer who harvests around that point lets the fish recover quickest.</p>

      <h2>Topic ideas for a project</h2>
      <ul>
        <li>The effect of mosquito nets on malaria spread in one local government area</li>
        <li>Queue length and waiting time at a campus clinic</li>
        <li>The cheapest delivery route for a small business in your city</li>
        <li>How saving and withdrawal affect a cooperative society over five years</li>
        <li>Water supply and demand for a growing town</li>
      </ul>
      <p>Check that you can get the data before you choose. A simple model with real numbers is better than a complex one with guesses.</p>

      <h2>Which software should you use?</h2>
      <p>MATLAB and Simulink are common in engineering departments, but they need a licence. Python with SciPy is free and does the same basic work. Excel is enough for a small model like the pond. Use what your department accepts and you can explain.</p>
      <p>Stuck on the equations or the results? <Link href="/contact">Send us your problem</Link> and we will tell you honestly whether we can help.</p>
    </HubPage>
  );
}
