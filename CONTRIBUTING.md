# Contributing to Internship OS

Thanks for helping make internship searches easier to organize. Contributions
to accessibility, data import and export, usability, developer experience,
documentation and bug fixes are welcome.

## Getting started

1. Search existing issues before opening a new one. For a larger feature or
   architecture change, discuss the idea in an issue first.
2. Fork this repository, create a focused branch and follow the local setup
   instructions in the [README](README.md).
3. Add a regression test for each behavior change. Keep unrelated changes in
   separate pull requests.
4. Before opening a pull request, run the checks below from the repo root.

```bash
npm ci
npm test
npm run typecheck
npm audit --omit=dev --audit-level=high
npm run build
# With local Docker and the Supabase CLI:
npx supabase start
npm run test:db
npx supabase stop --no-backup
```

For a build without deployed services, provide placeholder environment values
as documented in `.github/workflows/ci.yml`. Never point development or tests
at another person's hosted database.

## Pull requests

Describe what changed, why, how it was tested and any remaining limitations.
For UI changes, include a screenshot using synthetic data only. Keep existing
auth, row-level security, request validation and data ownership guarantees
intact. Never commit credentials, production database exports, real
applications, résumés or contact details. Report vulnerabilities privately; see
[SECURITY.md](SECURITY.md).

Contribute only code and materials you have permission to share. Contributions
to project-owned code are made under the [MIT license](LICENSE). Existing
third-party component licenses and notices still apply.
