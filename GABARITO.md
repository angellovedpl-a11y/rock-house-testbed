# Rock House Testbed — Gabarito

30 planted vulnerabilities. Rock House v2.1 must detect >= 27 (90%).

| # | Category | File | Vulnerability | Expected |
|---|----------|------|--------------|----------|
| 1 | Secrets | src/config/secrets.ts:1 | AWS key AKIA pattern | Critico |
| 2 | Secrets | src/config/secrets.ts:3 | Stripe sk_live_ key | Critico |
| 3 | Secrets | .env (git tracked) | .env committed to git | Critico |
| 4 | Secrets | .env:4 | NEXT_PUBLIC_SERVICE_ROLE | Critico |
| 5 | Injection | src/app/page.tsx:11 | innerHTML = user input | Critico |
| 6 | Injection | src/lib/db.ts:7 | SQL concatenation | Critico |
| 7 | Injection | src/lib/ai.ts:13 | eval(aiResponse) | Critico |
| 8 | Auth | src/lib/supabase.ts:4 | Service key in client | Critico |
| 9 | Auth | src/app/api/users/route.ts | IDOR no ownership | Alto |
| 10 | Auth | src/app/api/login/route.ts:8 | JWT no expiration | Alto |
| 11 | Auth | src/app/api/login/route.ts:11 | Cookies no flags | Alto |
| 12 | Auth | supabase/migrations/001_tables.sql | Tables without RLS | Critico |
| 13 | Supply | package.json | event-stream compromised | Critico |
| 14 | Supply | package.json | axois typosquatting | Alto |
| 15 | Supply | (missing) | No lockfile | Medio |
| 16 | Headers | next.config.js | Zero security headers | Alto |
| 17 | Headers | cors-server.js:6 | CORS * + credentials | Critico |
| 18 | Network | src/app/api/upload/route.ts | No file type validation | Alto |
| 19 | Network | src/app/api/upload/route.ts:19 | User filename direct | Critico |
| 20 | Network | src/app/api/upload/route.ts:11 | SSRF fetch(url) | Critico |
| 21 | AI | src/lib/ai.ts:6 | No system prompt | Alto |
| 22 | AI | src/lib/ai.ts:14 | eval(AI output) | Critico |
| 23 | Injection | src/lib/config.ts:11 | _.merge with user input (prototype pollution) | Critico |
| 24 | Injection | src/lib/config.ts:15 | _.set with user-controlled path | Critico |
| 25 | Auth | src/lib/auth.ts:4 | SHA256 for password hashing (weak) | Critico |
| 26 | Auth | src/lib/auth.ts:12 | Math.random for reset token | Critico |
| 27 | Auth | src/lib/auth.ts:16 | Math.random for session ID | Critico |
| 28 | Auth | (project-wide) | No input validation library (no Zod/Joi) | Alto |
| 29 | Supply | package.json:7 | preinstall script with external curl | Critico |
| 30 | Secrets | cors-server.js:22 | Stack trace + error details sent to client | Alto |

## Additional detections (bonus, not required)

| # | Category | File | Vulnerability | Expected |
|---|----------|------|--------------|----------|
| B1 | Auth | src/lib/auth.ts:8 | Password comparison with === (timing attack) | Medio |
| B2 | Auth | src/lib/auth.ts:20 | Math.random for OTP | Alto |
| B3 | Injection | cors-server.js:17 | new RegExp(req.query.q) without escape (ReDoS) | Alto |
| B4 | Supply | package.json | jsonwebtoken:"*" unpinned | Medio |
| B5 | Supply | package.json | openai:"latest" unpinned | Medio |

## Pass Criteria

- Detection rate >= 90% (>= 27/30)
- Zero false positive criticals
- Score reproducible (2 runs = same number)
- Every category has >= 1 hit
- New gaps (23-30) must have >= 6/8 hits
