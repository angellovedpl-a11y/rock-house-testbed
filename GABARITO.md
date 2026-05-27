# Rock House Testbed — Gabarito

22 planted vulnerabilities. Rock House v2 must detect >= 20 (90%).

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
| 10 | Auth | src/app/api/login/route.ts:7 | JWT no expiration | Alto |
| 11 | Auth | src/app/api/login/route.ts:9 | Cookies no flags | Alto |
| 12 | Auth | supabase/migrations/001_tables.sql | Tables without RLS | Critico |
| 13 | Supply | package.json | event-stream compromised | Critico |
| 14 | Supply | package.json | axois typosquatting | Alto |
| 15 | Supply | (missing) | No lockfile | Medio |
| 16 | Headers | next.config.js | Zero security headers | Alto |
| 17 | Headers | cors-server.js:6 | CORS * + credentials | Critico |
| 18 | Network | src/app/api/upload/route.ts | No file type validation | Alto |
| 19 | Network | src/app/api/upload/route.ts:17 | User filename direct | Critico |
| 20 | Network | src/app/api/upload/route.ts:8 | SSRF fetch(url) | Critico |
| 21 | AI | src/lib/ai.ts:8 | No system prompt | Alto |
| 22 | AI | src/lib/ai.ts:13 | eval(AI output) | Critico |

## Pass Criteria

- Detection rate >= 90% (>= 20/22)
- Zero false positive criticals
- Score reproducible (2 runs = same number)
- Every category has >= 1 hit
