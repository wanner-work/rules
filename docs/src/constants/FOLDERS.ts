const FOLDERS = {
  tree: `src/
├── components/   React components (.tsx)
│   └── ui/       generated primitives, stays flat
├── hooks/        React hooks
├── methods/      reusable functions
├── interfaces/   shared interfaces
├── types/        type aliases and Options
├── constants/    grouped constant objects
├── contexts/     React contexts
├── enums/        TypeScript enums
├── classes/      plain classes
├── styles/       every stylesheet
└── lib/          vendored code, ignore it`,
  naming: `
-src/Components/
+src/components/
-src/user_settings/
+src/user-settings/
`,
  styles: `
-src/components/Button.module.css
+src/styles/button.css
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
