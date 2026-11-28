import { contact } from './portfolio'

type ResearchNote = {
  title: string
  description: string
}

const publicationLabels = {
  published: 'Published paper',
  preprint: 'Preprint',
  ongoing: 'Ongoing research',
} as const

type ResearchPublication = {
  status: keyof typeof publicationLabels
  venue?: string
  year?: number
}

export function formatResearchPublication(publication: ResearchPublication) {
  return [publicationLabels[publication.status], publication.venue, publication.year].filter(Boolean).join(' · ')
}

export type ResearchFindings = {
  context?: string
  highlight?: { value: string; label: string; description: string }
  summary?: string
  comparison?: {
    caption: string
    beforeLabel: string
    afterLabel: string
    rows: readonly { measure: string; before: number; after: number }[]
  }
  source?: { href: string; label: string; prefix?: string; suffix?: string; note?: string }
}

export type ResearchWork = {
  id: string
  title: string
  topic: string
  context?: string
  description?: string
  authors?: readonly string[]
  publication?: ResearchPublication
  abstract?: string
  topics?: readonly string[]
  motivation?: string
  methodology?: {
    overview?: string
    steps?: readonly (ResearchNote & { label?: string })[]
    note?: ResearchNote
  }
  findings?: ResearchFindings
  technologies?: readonly string[]
  toolsNote?: string
  materialsIntro?: string
  materials?: readonly ResearchNote[]
  links?: readonly { label: string; href: string }[]
}

export const researchWorks: readonly ResearchWork[] = [
  {
    id: 'algoverse-monitoring',
    context: 'AlgoVerse',
    title: 'LLM Monitoring and Audit-Budget Calibration',
    topic: 'LLM safety monitoring',
    description: 'Evaluating and calibrating LLM monitoring systems for code-backdoor tasks.',
    publication: { status: 'ongoing' },
    abstract: 'I developed a Python research framework to evaluate how distribution shifts affect LLM safety monitoring, audit budgets, and backdoor detection. The work investigates how monitoring systems behave on code-backdoor tasks and how calibration changes the balance between auditing demands and detection.',
    topics: ['LLM monitoring', 'Code-backdoor tasks', 'Audit-budget calibration'],
    motivation: 'A monitoring system’s decisions determine what receives further review. For code-backdoor tasks, the research question is how to evaluate those decisions and calibrate monitoring when the available audit budget is constrained.',
    methodology: {
      overview: 'A comparison of monitoring and audit-threshold behavior under distribution shift.',
      steps: [
        {
          label: 'Evaluation design',
          title: 'Methods & monitors',
          description: 'Implemented four audit-threshold methods and evaluated two LLM monitors across 1,000 paired trials.',
        },
        {
          label: 'Statistical evaluation',
          title: 'Bootstrap analysis',
          description: 'Used 2,000 task-clustered bootstrap replicates as part of the evaluation.',
        },
      ],
      note: {
        title: 'Full experiment protocol',
        description: 'Dataset identifiers, model and monitor names, threshold definitions, and reproducibility instructions still need to be added.',
      },
    },
    findings: {
      context: 'Solution-length distribution shift',
      highlight: {
        value: '5.2×',
        label: 'average audit-budget overrun',
        description: ', with budget violations in all 1,000 trials, was reported in the evaluated setting.',
      },
      comparison: {
        caption: 'Reported conservative-calibration trade-off',
        beforeLabel: 'Before',
        afterLabel: 'Conservative calibration',
        rows: [
          { measure: 'Budget violations', before: 100, after: 1.3 },
          { measure: 'Backdoor detection', before: 91, after: 37 },
        ],
      },
      source: {
        href: contact.resumeUrl,
        label: 'resume',
        prefix: 'These results are summarized in my ',
        suffix: '.',
        note: 'They describe the reported experimental setting; full configurations, artifacts, and analysis are still to be linked.',
      },
    },
    technologies: ['Python', 'LLM monitors', 'Audit-threshold methods', 'Task-clustered bootstrap', 'Statistical evaluation'],
    toolsNote: 'Specific libraries, model providers, and compute setup will be documented with the experiment protocol.',
    materialsIntro: 'Space for supporting evidence and a more detailed write-up.',
    materials: [
      { title: 'Charts & diagrams', description: 'Actual evaluation plots and methodology diagrams will be added when available.' },
      { title: 'Paper or research write-up', description: 'A paper or write-up link has not been provided. No publication is claimed.' },
    ],
  },
  {
    id: 'llm-debate',
    context: 'AlgoVerse',
    title: 'A Debate-Driven Experiment on LLM Hallucinations and Accuracy',
    topic: 'Multi-agent debate and LLM hallucinations',
    authors: ['Ray Li', 'Tanishka Bagade', 'Kevin Martinez', 'Flora Yasmin', 'Grant Ayala', 'Michael Lam', 'Kevin Zhu'],
    publication: { status: 'preprint', venue: 'arXiv', year: 2024 },
    abstract: 'The study tests how language models handle misinformation during a group debate. Multiple GPT-4o mini instances answer TruthfulQA questions, with one assigned to introduce plausible errors. The experiments compare the resulting accuracy with a baseline and examine how performance varies by question category.',
    motivation: 'The authors asked whether exposure to a convincing incorrect answer would lead the other models to justify their reasoning more carefully and improve factual accuracy.',
    topics: ['LLM hallucinations', 'Multi-agent debate', 'TruthfulQA'],
    methodology: {
      steps: [
        {
          title: 'Debate setup',
          description: 'The experiments compared groups of three, four, and five GPT-4o mini instances. Each group included one model assigned to give plausible incorrect answers, and a moderator selected the final answer after two rounds.',
        },
        {
          title: 'Benchmark evaluation',
          description: 'The study evaluated multiple-choice answers on TruthfulQA and reported accuracy overall and by question category.',
        },
      ],
    },
    findings: {
      context: 'TruthfulQA benchmark',
      summary: 'The five-participant debate reached 78.93% overall accuracy, compared with a 61.94% baseline. Results varied by question category.',
      comparison: {
        caption: 'Reported overall TruthfulQA accuracy',
        beforeLabel: 'Baseline',
        afterLabel: 'Five-participant debate',
        rows: [{ measure: 'Overall accuracy', before: 61.94, after: 78.93 }],
      },
      source: {
        href: 'https://arxiv.org/html/2410.19485v1',
        label: 'arXiv preprint, Table 1',
        prefix: 'Results from ',
        suffix: '.',
      },
    },
    technologies: ['GPT-4o mini', 'TruthfulQA', 'Multi-agent debate'],
    materials: [
      {
        title: 'Poster presentation',
        description: 'Presented at the 2024 SoCal NLP Symposium at UC San Diego, as documented in the résumé.',
      },
    ],
    links: [
      { label: 'View preprint on arXiv', href: 'https://arxiv.org/abs/2410.19485' },
      { label: 'Read PDF', href: 'https://arxiv.org/pdf/2410.19485' },
    ],
  },
]
