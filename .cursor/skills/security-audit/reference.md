# Security Audit — Reference

Use this when the agent needs the full checklist or search patterns for a security audit.

## Dependencies

- Run the stack’s audit command (e.g. `npm audit`, `yarn audit`, `pip audit`, `cargo audit`).
- Prefer `--production` or equivalent when applicable so dev-only deps don’t dominate.
- Treat **critical** and **high** as must-address; **medium** as address when possible; **low** as optional.

## Secrets and credentials

Search for:

- Patterns: `password\s*=\s*['\"]`, `api[_-]?key\s*=\s*['\"]`, `secret\s*=\s*['\"]`, `token\s*=\s*['\"]`, AWS/GC keys, connection strings with credentials.
- File extensions: `.env`, `.yml`, `.yaml`, `.json`, `.ts`, `.js`, `.py` (exclude `node_modules`, `.git`, lockfiles, and generated files when appropriate).
- If the project uses a secrets manager or env-only config, note that and still flag any hardcoded values in code or committed config.

## Auth and authorization

- List entry points (login, API routes, admin routes).
- For each sensitive route: is there an auth check? Is there an authorization check (e.g. role, resource ownership)?
- Flag public endpoints that mutate data or return sensitive data without auth.

## Input validation and injection

- Identify all external inputs: query params, body, headers, file uploads, URL path params.
- For each: is there validation (type, length, allowlist)? Is the value used in queries, commands, or HTML without sanitization?
- Note risk level: SQL/NoSQL injection, command injection, XSS, path traversal, SSRF.

## Reporting

- **Critical** — Active vulnerability or exposed secrets; fix before deploy.
- **High** — Missing auth on sensitive action, or high-likelihood injection; fix soon.
- **Medium** — Weak validation, missing authorization checks, or outdated high/critical deps; plan a fix.
- **Low** — Best-practice improvements, outdated medium/low deps; optional.

For each finding: severity, location (file/area), one-line description, and a short recommendation.
