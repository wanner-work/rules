const FOLDERS = {
  tree: `src/
├── components/   React components (.tsx)
│   └── ui/       generated primitives, stays flat
├── hooks/        React hooks
├── methods/      reusable functions
├── interfaces/   shared interfaces
├── types/        unions and Options, not shapes
├── constants/    grouped constant objects
├── contexts/     React contexts
├── enums/        TypeScript enums
├── classes/      plain classes
├── styles/       every stylesheet
└── lib/          vendored code only, never yours`,
  splitTree: `.
├── client/
│   ├── components/
│   │   └── account/UserBadge.tsx
│   ├── hooks/
│   │   └── useCurrentUser.ts
│   └── styles/
│       └── style.css
├── server/
│   ├── methods/
│   │   └── auth/lookupUser.ts
│   └── constants/
│       └── API.ts
└── shared/              optional
    ├── interfaces/
    │   └── UserProfile.ts
    └── types/
        └── UserRole.ts`,
  naming: `
-src/Components/
+src/components/
-src/user_settings/
+src/user-settings/
`,
  styles: `
-src/components/Button.module.css
-src/styles/dashboard.css
+src/styles/style.css
`,
  subfolders: `src/components/
├── auth/
│   ├── LoginForm.tsx
│   └── SignupForm.tsx
└── dashboard/
    ├── charts/
    │   └── RevenueChart.tsx
    └── Overview.tsx`
}

export default FOLDERS
