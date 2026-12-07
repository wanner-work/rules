import type ProblemTree from '@/interfaces/landing/ProblemTree'

const PROBLEM: {
  title: string
  description: string
  trees: ProblemTree[]
} = {
  title: 'Agents put code anywhere.',
  description:
    'Every prompt invents a new place and a new pattern. A few days later, nobody knows where anything lives.',
  trees: [
    {
      label: 'Without rules',
      code: `src/
├── utils.ts  14 helpers
├── helpers/
│   └── formatDate.js
├── Components/
│   └── Dashboard.tsx  4 components
├── hooks.ts  3 hooks
├── types.ts
├── lib/api/useUser.tsx
└── Dashboard.css`
    },
    {
      label: 'With rules',
      code: `src/
├── components/
│   └── dashboard/
│       ├── Overview.tsx
│       └── RevenueChart.tsx
├── hooks/
│   └── useUser.ts
├── methods/
│   └── formatDate.ts
├── interfaces/
│   └── User.ts
└── styles/
    └── dashboard.css`
    }
  ]
}

export default PROBLEM
