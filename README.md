# 1. Project Title

## PlacementPath AI

Campus Placement & Skill-Gap Roadmap Planner for the **Build Smarter Ecosystems** hackathon on Hack2skill (H2S).

**Core promise:** Know where you stand, understand what is missing, and follow a realistic roadmap to become placement-ready.

## 2. Chosen Vertical

**Campus**. This individual project focuses on helping students prepare for internship and campus recruitment drives with a measurable, adaptable study plan.

## 3. Problem Identified

Students often prepare from generic lists without knowing how their current skills compare with a target role or how much study time the remaining gaps require. They may spend time on lower-impact topics, misjudge whether their target date is feasible, and practice interviews without seeing the underlying readiness gaps. PlacementPath AI turns a self-assessment into a prioritized plan and makes capacity shortfalls visible.

## 4. Target Audience

- Final-year undergraduate, Computer Science and IT students.
- Students preparing for internships and campus recruitment.
- Fresh graduates preparing for entry-level technical roles.

The product supports four roles: Software Developer (SDE), Full-Stack Web Developer, Data & Analytics Engineer, and QA & Automation Engineer.

## 5. Proposed Solution

Students select a role, company tier, target date and weekly study capacity, then rate six skill areas from 0 to 10. PlacementPath AI returns a weighted readiness score, skill-by-skill gaps, priority ranking, estimated hours, a capacity-limited weekly schedule, unscheduled overflow, and personalized interview prompts. Students can save snapshots and revisit them in Roadmap History.

Three clearly labelled sample profiles make the dashboard immediately explorable. “Assume target reached” is a what-if simulation only; it treats that skill as meeting the benchmark and does not verify proficiency.

## 6. Approach and Logic

### Architecture and workflow

The React/Vite client fetches roles, tiers, skills, benchmark values and presets from `GET /api/benchmarks`. Input changes call the backend preview endpoint after a short debounce. The server is the single source of truth for calculations. Saving a plan calls the generate endpoint; the dashboard can request advice from the advisor endpoint. History and deletion use the saved roadmap API. The frontend does not contain a second scoring or scheduling implementation.

Backend source is in `server/src/`: Express routes and controllers, a pure roadmap engine, advisor engine and provider service, Mongoose model, connection manager, and unified persistence service. Frontend source is in `client/src/`.

### Benchmarks

There are exactly three tiers: Service / Mass Recruiter, Mid-Size Product / Startup, and Tier-1 Product. A centrally maintained configuration defines all 12 role-tier combinations and each of the six skills' integer target (1–10), positive weight and positive hours-per-point. The weights sum to 1 within a `0.000001` tolerance.

**Benchmark values are illustrative planning assumptions.** They are not verified hiring requirements for any actual company and should be tuned with local placement-office evidence before being treated as institution-specific guidance.

### Calculation formulas

- Effective level equals the current rating, or the higher of the rating and target when the user enables the what-if completion toggle.
- Per-skill ratio is `clamp(effectiveLevel / target, 0, 1)`. Readiness is `round(sum(weight × ratio) × 100, 1)`; 85% is the app's readiness indicator threshold.
- Gap is `round(max(0, target − effectiveLevel), 1)`. Required hours are `round(gap × hoursPerPoint, 1)`.
- Nonzero gap priority is `round(weight × gap × 100 / max(1, hoursNeeded), 2)`. Sorting uses descending priority, then descending hours, then stable skill order.
- Available weeks are the ceiling of UTC date-only days remaining divided by seven, with a one-week minimum. Today or past dates are flagged.
- Total capacity is available weeks times weekly hours. Any shortage is reported. Required weekly hours is the ceiling of total estimated hours divided by available weeks.
- Tasks are allocated in priority order, up to each week's capacity. Partial tasks continue in later weeks. Unallocated hours remain in a separate overflow list and are never shown as scheduled.

### Advisor, persistence and API

The advisor tries Gemini first, then OpenAI, and finally the deterministic rule engine. Provider calls have a strict timeout; malformed output, missing credentials and provider errors use the fallback without exposing provider details. Advice is grounded in roadmap data and makes no placement guarantee. Only role, tier, skill gaps, readiness and study capacity are sent; no identity or sensitive profile data is collected.

MongoDB is optional. When configured, Mongoose persists generated plans. Without it, or when its connection is unavailable, a serialized JSON store at `server/data/local-roadmaps.json` is used with atomic replacement. The local file is ignored by Git. The health endpoint reports actual database connection state; the API can remain healthy while MongoDB is offline.

Endpoints:

- `GET /api/health` — application status and actual database connectivity.
- `GET /api/benchmarks` — role, tier, skill, benchmark and preset data.
- `POST /api/roadmap/preview` — validated unsaved live recalculation.
- `POST /api/roadmap/generate` — validate, calculate and save a plan.
- `POST /api/roadmap/advise` — return AI or rule-engine advice.
- `GET /api/roadmaps?page=1&limit=20` — paginated history (maximum 50 per page).
- `DELETE /api/roadmaps/:id` — delete a saved plan.

### Placement workspace modules

The client now uses a shared dashboard shell and these routes: `/dashboard`, `/career-explorer`, `/skill-assessment`, `/roadmap`, `/history`, `/interview-prep`, `/placement-tracker`, `/projects`, `/analytics`, `/resources`, and `/settings`. The profile is a single-user demo profile; there is no sign-in or claim of placement partnerships.

New API routes:

- `GET /api/profile`, `PUT /api/profile` — read and update the demo student profile.
- `GET /api/assessments` — list the deterministic backend assessment areas.
- `GET /api/assessments/:skillId/questions` — fetch questions without correct answers or explanations.
- `POST /api/assessments/attempts`, `GET /api/assessments/attempts` — validate and persist submitted attempts; feedback is returned only after submission.
- `GET|POST /api/tasks`, `PATCH|DELETE /api/tasks/:id` — persist personal study tasks and status.
- `GET|POST /api/applications`, `PATCH|DELETE /api/applications/:id` — manage placement opportunities.
- `GET|POST /api/projects`, `PATCH|DELETE /api/projects/:id` — manage portfolio projects.
- `GET|POST /api/interviews`, `POST /api/interviews/feedback`, `DELETE /api/interviews/:id` — save interview practice and deterministic coaching notes.
- `GET|POST /api/bookmarks`, `DELETE /api/bookmarks/:id` — manage resource bookmarks.

New student entities use `StudentEntity` when MongoDB is connected and mirror to `server/data/student-entities.json` for demo-mode continuity. The JSON writer serializes updates, writes a temporary file and renames it into place. This is suitable for local and single-instance demo use. The dashboard only shows observed records; charts show an empty state when there is not enough persisted history. Assessment feedback is a knowledge-check signal, not a professional certification. Interview feedback uses the configured AI provider when available; otherwise, it reports rule-based coaching and does not claim semantic grading.

### Security and validation

Helmet, configurable CORS, a 32 KB JSON body limit, API rate limiting, field-level request validation, centralized errors, UUID identifiers for fallback records, and environment-based secrets are included. Production errors do not include stack traces. API keys belong only in the server environment, never in Vite variables or source control.

### Testing

Backend tests use Node's built-in test runner and Supertest. They cover benchmark configuration, formulas, input validation, schedule capacity, assessment answer privacy and scoring, feature API CRUD, AI provider response validation and fallback behavior, and JSON persistence. Run `npm test` in `server/`. Client route, shared API service and responsive theme contract tests use Node's built-in runner; run `npm test` in `client/`. Run `npm run build` in `client/` for the production build.

## 7. Technology Stack

- **Frontend:** React 18, Vite, JavaScript, React Router, Axios, Lucide React and Recharts.
- **Backend:** Node.js, Express, Mongoose, dotenv, Helmet, CORS and Express Rate Limit.
- **AI:** Gemini primary, OpenAI secondary, deterministic rule-based fallback.
- **Tests:** Node.js test runner and Supertest.
- **Deployment targets:** Vercel or Netlify for the client; Render or another Node host for the API; MongoDB Atlas when durable shared database storage is desired.

## 8. Deployment Instructions

### Local development

1. Install Node.js 20 or newer.
2. In `server/`, copy `.env.example` to `.env`. Set `PORT=5000`, `CLIENT_URL=http://localhost:5173`; MongoDB and AI keys are optional.
3. Run `npm install` and `npm run dev` in `server/`.
4. In `client/`, copy `.env.example` to `.env`, keep `VITE_API_BASE_URL=http://localhost:5000/api`, then run `npm install` and `npm run dev`.
5. Open `http://localhost:5173`. The dashboard works without MongoDB and without AI credentials.

The root `.env.example` lists backend variables for convenience. `server/.env.example` contains backend-only settings; `client/.env.example` contains only the public API base URL.

### Production deployment

1. Deploy `server/` as a Node web service using `npm install` and `npm start`. Set `NODE_ENV=production`, `CLIENT_URL` to the deployed frontend origin, and optionally `MONGODB_URI`, `GEMINI_API_KEY`, and `OPENAI_API_KEY`. The service binds to `PORT`.
2. Deploy `client/` as a Vite static site with `npm install` and `npm run build`; publish `client/dist`. Set `VITE_API_BASE_URL` to the deployed backend's `/api` URL and rebuild.
3. Configure SPA history fallback to serve `index.html` for client routes such as `/history`.
4. Verify `GET <backend>/api/health`, the dashboard, roadmap generation, advisor fallback and history on the deployed domains. Configure `CLIENT_URL` for every allowed frontend origin.

No public deployment has been performed for this repository. Add the real deployed URL below after publishing and verifying both services.

## 9. How It Works

1. Choose a sample profile or set a role, tier, target date and weekly hours.
2. Rate each skill honestly. The current benchmark target is shown beside it.
3. Review the weighted readiness score, ranked gaps, required hours and realistic week-by-week assignments.
4. Enable a what-if completion only to explore how readiness and workload would change if a skill reached its target.
5. Generate advisor guidance for focused actions and role-specific mock questions.
6. Save the roadmap to history when you want a durable snapshot.

**Demo workflow:** select “Final-Year SDE — 6 Weeks to Product Drive,” lower the DSA or mock interview rating, observe the priority and schedule update, toggle a skill's what-if completion, generate advice, then save and inspect the snapshot in Roadmap History.

## 10. Live Application Link

https://YOUR-DEPLOYED-APPLICATION-URL

This is a placeholder, not a live deployment. Replace it with the verified frontend URL after deployment; also configure its backend API URL and the backend's allowed frontend origin.

## 11. Assumptions and Limitations

- Benchmark targets, weights and hours-per-point are configurable estimates, not employer-endorsed or evidence-verified requirements.
- Readiness depends on self-reported skill levels. A simulated completion is hypothetical and is not independently assessed.
- Estimated study hours and weekly milestones are planning guidance; individual learning rates differ.
- AI providers require server-side keys and internet access. The rule-based advisor remains available without either.
- JSON fallback storage is suitable for local development and single-instance demonstrations. Use MongoDB for shared, durable multi-instance deployment.
- The app does not collect accounts or identify students, and it does not promise interviews or employment.
- Public availability depends on deployment configuration and has not yet been tested against a deployed URL.
