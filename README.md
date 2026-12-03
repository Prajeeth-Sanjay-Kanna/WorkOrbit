# WorkOrbit 2.0
A recruitment portal with applicant and recruiter workflows. React/Vite, Express, MySQL and Prisma. This is a local portfolio application.

## Windows setup
Install Node.js 22 LTS and MySQL 8 (or Docker Desktop). Extract the ZIP and open Workorbit in VS Code. For Docker, run `docker compose up -d` from the root. Alternatively create an empty MySQL database and user and adjust DATABASE_URL below. Do not point this project at an existing production database.

Terminal 1 (PowerShell):
```powershell
cd server
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Paste the generated secret into JWT_SECRET in server/.env. Then run:
```powershell
npm ci
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```
The seed is optional, non-destructive and intended only for a fresh local demo database. Existing databases containing duplicate applications must be cleaned manually before adding the unique constraint. Do not accept destructive schema changes without a backup. Historical migrations from the original project are retained; use db push for this local demo.

Terminal 2 (from project root):
```powershell
cd client
npm ci
npm run dev
```
Open http://localhost:5173. API health: http://localhost:4000/health.

Demo accounts (only after seeding): recruiter@example.com / recruiter123; applicant@example.com / applicant123. Never deploy these credentials publicly.

## Architecture
React → Axios (Bearer JWT) → Express validation and authorization → Prisma → MySQL. Passwords are hashed with bcrypt. Tokens expire after eight hours. Server derives user identity from verified token and checks database role and ownership. Public jobs omit private profile fields. Application uniqueness is enforced by a composite database constraint.

## Verification checklist
1. Register an applicant and recruiter; log in as recruiter and post a job.
2. Log in as applicant, search and apply with a cover letter; check status in dashboard.
3. Submit the same application again: expect HTTP 409.
4. As recruiter accept the application; applicant sees ACCEPTED.
5. Close the job; public listings should no longer show it. Reopen from recruiter dashboard.
6. Without a token, GET /applications should return 401. Applicant POST /jobs should return 403. A second recruiter cannot update the first recruiter's applications or jobs.
7. Inspect GET /jobs and GET /jobs/:id: no password hashes or applicant details.
8. Run `npm run build` in client.

## Limitations
JWT is stored in localStorage for simplicity; a public deployment should use hardened session storage, HTTPS, rate limiting, recruiter verification and security review. Recruiter registration is open in this demo. Resume links are optional; no file upload. Search is client-side, intended for small datasets. No production deployment or database integration tests were run in the packaging environment. Original .env and Git history were excluded; rotate any credentials previously committed or shared.
