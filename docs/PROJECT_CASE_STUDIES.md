# Project Case Studies

Short, interview-friendly notes on the problem, implementation, validation, and limitations of selected projects. These are intentionally written without invented performance metrics or claims of production scale.

## GymSense AI

### Problem
Workout logs can show completed sessions but do not always provide immediate movement-cycle estimates or a simple view of progress. GymSense AI is an experimental browser-based tracking prototype.

### Implementation
- React + Vite frontend with a FastAPI backend and PostgreSQL persistence.
- Browser-based MediaPipe pose landmarks provide joint-angle proxies for an exercise catalogue of 36 movements.
- Debounced angle-phase logic estimates repetitions; a separate timer estimates eligible hold duration.
- Landmark visibility indicators, neutral angle-threshold cues, and exercise-specific camera placement guidance.
- Account authentication, session APIs, Alembic migrations, Docker deployment, and GitHub Actions checks.

### Validation and evidence
- Frontend production build and unit tests passed in GitHub Actions.
- Backend migration, API/security, container smoke, and vision unit tests passed in GitHub Actions.
- Public website smoke test passed; the API readiness endpoint reported the service ready and database reachable.
- [Source repository](https://github.com/parthalti/GymSense-AI) · [Live preview](https://gymsense-ai-tpbv.onrender.com)

### Important limitations
The catalogue is not 36 separately trained or validated models. Rep counts and hold durations are experimental estimates from shared pose-angle proxies. The app does not automatically identify the exercise being performed and does not verify complete technique, equipment setup, load, balance, or safety. Public smoke tests do not replace a full authenticated camera/workout test.

### Next improvements
Capture a consent-safe product demo using a test account, document per-exercise limitations, and keep any accuracy claims tied to a properly validated evaluation.

## FlowSight

### Problem
Traffic dashboards can make model outputs look authoritative even when the underlying data is synthetic. FlowSight is an educational interface for exploring traffic-like scenarios and understanding what several simple ML methods return.

### Implementation
- React + Vite interface with a Flask API.
- A reproducible 2,400-observation synthetic dataset generated with NumPy and pandas.
- Scikit-learn workflows for K-Means grouping, KNN nearest-observation retrieval, decision-tree explanations, and linear-model contributions.
- Validated scenario inputs, comparable-record analysis, lane-scenario comparison, and JSON export.
- OpenStreetMap road context through a public Overpass endpoint when that service responds.

### Validation and evidence
- Backend unit tests and frontend helper tests run through GitHub Actions.
- Production frontend build is part of CI.
- Source, setup instructions, API endpoints, and limitations are documented in the [FlowSight repository](https://github.com/parthalti/FlowSight).

### Important limitations
Traffic observations are simulated. OpenStreetMap supplies road context, not live traffic or congestion. Model explanations describe this demonstration dataset and should not be treated as causal evidence or used for real traffic decisions.

### Next improvements
Add a reproducible example walkthrough, test map-service failure states, and capture a short demo using clearly labelled synthetic scenarios.

## RAMS Hospital

### Problem
Hospital resource workflows need to prevent conflicting allocations and make decisions auditable rather than relying on frontend-only checks.

### Implementation
- React + TypeScript frontend; Express + TypeScript API.
- PostgreSQL with Prisma for persisted entities and relationships.
- Bed/admission workflows with transactional availability re-checks to prevent double allocation.
- Operating-theatre interval conflict detection and an administrator-controlled emergency override workflow.
- Backend role authorization, duty rosters, configurable occupancy alerts, and audit logging.
- Jest/Supertest integration tests and a GitHub Actions workflow for backend checks and frontend build.

### Validation and evidence
- Jest tests cover interval-overlap behavior and critical backend rules.
- GitHub Actions checks the backend build/tests and frontend build; inspect the [Actions history](https://github.com/parthalti/RAMS-Hospital/actions) for the current run.
- Source and setup guidance live in the [RAMS-Hospital repository](https://github.com/parthalti/RAMS-Hospital).

### Important limitations
This is an academic prototype, not a certified hospital system. Do not use it with real patient data or for real clinical decisions. Demo credentials documented in the repository are development-only and must not be used for a public production deployment.

### Next improvements
Add a short, seeded demo walkthrough; keep secrets out of source control; and retain screenshots or test output from the exact commit used in a presentation.

## KrishiHedg

### Problem
Agricultural users may need a single place to explore market information, understand price risk, and review hedging-related workflows.

### Implementation
- React/Vite frontend with Node.js/Express APIs and a Python FastAPI analytics service.
- Market/price analysis and risk-related workflows.
- Marketplace and Razorpay integration work, with payment behavior dependent on configured test/live credentials.

### Validation and evidence
- Review the source and setup notes in the [KrishiHedg repository](https://github.com/parthalti/KrishiHedg).
- For interviews, be ready to trace one user journey from UI through API to persisted or computed output, and explain which components you personally implemented.

### Important limitations
Forecasts and risk outputs should be presented as decision support, not guarantees. Payment claims should distinguish sandbox/test transactions from real payments. Avoid claiming accuracy or business outcomes unless you have measured and documented them.

### Next improvements
Document API contracts, add automated tests around key analytics and payment failure cases, and include a short architecture diagram.

## Calorie Burnt Prediction

### Problem
A simple machine-learning app can make a trained model easier to explore than a notebook alone.

### Implementation
- Python, pandas, NumPy, and scikit-learn training workflow with a Streamlit interface.
- Data ingestion/merging, cleaning checks, and multicollinearity diagnostics.
- Compares Linear Regression, Decision Tree, Random Forest, KNN, and scikit-learn Gradient Boosting regressors.
- Uses an 80/20 train-test split with scaling fitted only on training data, plus 5-fold cross-validation.
- Includes PCA and K-Means exploratory analysis and MAE/RMSE/R² evaluation.

### Validation and evidence
- [Live Streamlit app](https://calorie-burnt-prediction-parthalti.streamlit.app/)
- [Source repository](https://github.com/parthalti/calorie-burnt-prediction)

### Important limitations
The app provides educational estimates, not medical measurements or personal health guidance. The training script currently implements scikit-learn GradientBoostingRegressor, while parts of the project report refer to XGBoost; reconcile this mismatch and reproduce metrics before publishing a specific model name or performance claim. The pipeline can generate synthetic fallback data if source downloads fail.

### Next improvements
Add a visible dataset provenance indicator, align the report with the actual training code, record reproducible model metrics, and add automated tests for data validation and prediction inputs.

---

## Interview preparation checklist

Before presenting a project, be ready to explain:
1. The problem and intended user.
2. Which files/modules you personally built or changed.
3. One important design decision and its trade-off.
4. How you tested it and what the tests do not prove.
5. A known limitation and the next improvement you would implement.

Only claim ownership, metrics, and deployment behavior that you can demonstrate from the code or a working environment.
