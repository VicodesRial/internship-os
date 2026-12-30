# Security

Internship OS can contain private job search records and networking contacts.
Please do not upload real account data, passwords, access tokens, screenshots
containing personal records, or exploit details into public issues.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting for this repository when it is
available. Otherwise contact the repository maintainer privately through the
contact information on the maintainer's GitHub profile. Include a concise
description, affected version or commit, and safe reproduction steps using a
local instance and synthetic data. Please allow the maintainer an opportunity
to investigate before publishing technical details.

Do not test someone else's deployed app or accounts without permission.

## Deployment

The application relies on correctly configured Supabase Auth, PostgreSQL row
level security, and same-origin server routes. Use your own non-production
project for development and testing. Read the
[security verification checklist](docs/SECURITY_VERIFICATION.md) and
[deployment guide](docs/DEPLOYMENT.md) before hosting the application.
