# Security Audit — Example Findings

Use this format and severity labels when writing the audit report.

## Example 1: Hardcoded secret

**Severity:** Critical  
**Location:** `config/db.js` (line 12)  
**Finding:** Database password is hardcoded in source.  
**Recommendation:** Move to environment variable or secrets manager; add `config/db.js` to `.gitignore` if it ever held secrets and rotate the credential.

---

## Example 2: Missing auth on mutation

**Severity:** High  
**Location:** `routes/admin/users.ts` — `DELETE /admin/users/:id`  
**Finding:** Endpoint modifies user data but has no authentication or authorization check.  
**Recommendation:** Add auth middleware and ensure only admins (or authorized roles) can call this route.

---

## Example 3: Dependency vulnerability

**Severity:** High  
**Location:** `package.json` — `lodash` 4.17.15  
**Finding:** Known prototype pollution (e.g. CVE-2020-8203) in this version.  
**Recommendation:** Upgrade to a patched version (e.g. 4.17.21+) and run tests.

---

## Example 4: Weak input validation

**Severity:** Medium  
**Location:** `api/upload.ts` — file upload handler  
**Finding:** Filename and size are not validated; risk of path traversal or DoS via large files.  
**Recommendation:** Validate extension and MIME type against an allowlist; enforce max file size and sanitize stored filenames.

---

Use the same structure (Severity, Location, Finding, Recommendation) for all findings so the report is consistent.
