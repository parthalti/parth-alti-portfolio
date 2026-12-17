import type { ComponentType } from "react";
import {
  PriceChartVisual,
  SequenceAlignVisual,
  TreeVisual,
  SplitBlocksVisual,
  BrowserVisual,
  CalculatorVisual,
} from "../components/visuals/ProjectVisuals";

export interface Project {
  n: string;
  name: string;
  category: string;
  tech: string[];
  desc: string;
  details: string[];
  Visual: ComponentType;
  github: string;
  demo?: string;
  caseStudy?: string;
}

export const PROJECTS: Project[] = [
  {
    n: "01",
    name: "GymSense AI",
    category: "Browser-Based Workout Tracking Prototype",
    tech: ["React + Vite", "FastAPI", "PostgreSQL", "MediaPipe", "SQLAlchemy", "Docker", "GitHub Actions"],
    desc: "A full-stack workout-tracking prototype that uses browser-based MediaPipe pose landmarks to estimate joint-angle movement cycles and timed holds across a 36-movement catalogue. It includes account-based workout history and progress analytics.",
    details: [
      "Experimental rep and timed-hold estimates with debounced phase tracking",
      "Landmark visibility indicators, neutral angle cues, and exercise-specific camera setup guidance",
      "FastAPI authentication and session APIs with PostgreSQL persistence and Alembic migrations",
      "Frontend and backend checks automated with GitHub Actions",
      "Does not automatically identify exercises or validate complete technique, load, balance, or safety"
    ],
    Visual: BrowserVisual,
    github: "https://github.com/parthalti/GymSense-AI",
    demo: "https://gymsense-ai-tpbv.onrender.com",
    caseStudy: "https://github.com/parthalti/parth-alti-portfolio/blob/main/docs/PROJECT_CASE_STUDIES.md#gymsense-ai",
  },
  {
    n: "02",
    name: "FlowSight",
    category: "Explainable Traffic Analytics",
    tech: ["React + Vite", "Flask", "scikit-learn", "Leaflet", "OpenStreetMap"],
    desc: "An interactive traffic exploration dashboard that combines mapped road context with machine-learning analysis of simulated traffic observations. Users can change scenario inputs and inspect comparable records and model explanations.",
    details: [
      "Reproducible 2,400-record synthetic traffic dataset generated with NumPy and pandas",
      "K-Means clustering, KNN nearest-record retrieval, decision-tree explanations, and linear regression",
      "Validated scenario inputs, comparable-record analysis, and lane-scenario comparison",
      "Flask API and frontend/backend tests wired into GitHub Actions",
      "OpenStreetMap supplies road context only; the model data is simulated, not live traffic",
    ],
    Visual: BrowserVisual,
    github: "https://github.com/parthalti/FlowSight",
    caseStudy: "https://github.com/parthalti/parth-alti-portfolio/blob/main/docs/PROJECT_CASE_STUDIES.md#flowsight",
  },
  {
    n: "03",
    name: "RAMS Hospital",
    category: "Hospital Resource Allocation & Management",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Jest"],
    desc: "A full-stack hospital resource-management prototype with database-backed bed allocation, operating-theatre scheduling, staff rosters, and auditable administrator decisions.",
    details: [
      "Role-based backend authorization for administrator, department head, doctor, and nurse/front-desk roles",
      "Transactional bed allocation with availability re-checks to prevent double allocation",
      "Operating-theatre interval conflict detection and administrator-approved emergency overrides",
      "Duty rosters, configurable occupancy alerts, and audit logging",
      "Jest/Supertest integration tests and GitHub Actions build/test workflow",
      "Academic prototype only; not intended for real patient data or clinical operations",
    ],
    Visual: SplitBlocksVisual,
    github: "https://github.com/parthalti/RAMS-Hospital",
    caseStudy: "https://github.com/parthalti/parth-alti-portfolio/blob/main/docs/PROJECT_CASE_STUDIES.md#rams-hospital",
  },
  {
    n: "04",
    name: "Calorie Burnt Prediction",
    category: "Machine Learning Regression & Analytics",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn", "Streamlit", "PCA", "K-Means"],
    desc: "An educational ML application that compares regression approaches for estimating exercise-session energy expenditure from tabular input data, with a Streamlit interface for exploring predictions and analysis.",
    details: [
      "Data ingestion, merging, cleaning, and multicollinearity diagnostics",
      "Benchmarks Linear Regression, Decision Tree, Random Forest, KNN, and Gradient Boosting regressors",
      "Uses an 80/20 holdout split with scaling fitted on training data, plus 5-fold cross-validation",
      "Includes PCA projection, K-Means exploratory grouping, and MAE/RMSE/R² evaluation",
      "Predictions are estimates from a benchmark dataset, not medical measurements or personal health guidance",
    ],
    Visual: BrowserVisual,
    github: "https://github.com/parthalti/calorie-burnt-prediction",
    demo: "https://calorie-burnt-prediction-parthalti.streamlit.app/",
    caseStudy: "https://github.com/parthalti/parth-alti-portfolio/blob/main/docs/PROJECT_CASE_STUDIES.md#calorie-burnt-prediction",
  },
  {
    n: "10",
    name: "KrishiHedg",
    category: "AI-Powered Agricultural Price Risk & Hedging Platform",
    tech: ["React + Vite", "Node.js / Express", "Python FastAPI", "SQLAlchemy", "Razorpay", "JWT"],
    desc: "Built a full-stack platform helping farmers monitor commodity prices, assess price risk and act on hedging plans, combining a React frontend, an Express API layer and a Python FastAPI analytics service.",
    details: [
      "Risk-scoring and price-forecasting modules in Python/FastAPI",
      "Marketplace functionality",
      "Secure Razorpay checkout",
      "JWT authentication",
      "Role-based access control",
    ],
    Visual: PriceChartVisual,
    github: "https://github.com/parthalti/KrishiHedg",
    caseStudy: "https://github.com/parthalti/parth-alti-portfolio/blob/main/docs/PROJECT_CASE_STUDIES.md#krishihedg",
  },
  {
    n: "10",
    name: "Longest Common Subsequence",
    category: "DNA Sequence Alignment",
    tech: ["Python", "Jupyter Notebook", "Dynamic Programming"],
    desc: "Implemented a dynamic programming algorithm computing the LCS between DNA sequences, returning both alignment length and the reconstructed subsequence.",
    details: ["Applied bottom-up tabulation to eliminate redundant recursive computation."],
    Visual: SequenceAlignVisual,
    github: "https://github.com/parthalti/LCS-DNA-Alignment",
  },
  {
    n: "10",
    name: "Optimal Binary Search Tree",
    category: "Smart Library Search Optimization",
    tech: ["Python", "Dynamic Programming"],
    desc: "Built an Optimal BST algorithm minimizing average search cost for a library catalogue based on lookup frequencies.",
    details: ["Used dynamic programming across subproblems to evaluate and select optimal tree structures."],
    Visual: TreeVisual,
    github: "https://github.com/parthalti/Optimal-Binary-search-Tree",
  },
  {
    n: "10",
    name: "Subarray Allocation Solver",
    category: "Divide & Conquer",
    tech: ["Python", "Jupyter Notebook"],
    desc: "Designed a divide-and-conquer algorithm to find the maximum-sum subarray for a simulated resource allocation scenario.",
    details: ["Benchmarked time-complexity trade-offs between brute-force and divide-and-conquer approaches."],
    Visual: SplitBlocksVisual,
    github: "https://github.com/parthalti/Subarray-allocation-solver",
  },
  {
    n: "10",
    name: "Personal Portfolio Website",
    category: "Web Development",
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    desc: "Built and deployed a personal portfolio site on GitHub Pages showcasing projects, skills and contact information.",
    details: [],
    Visual: BrowserVisual,
    github: "https://github.com/parthalti/parth-alti-portfolio",
  },
  {
    n: "10",
    name: "Calculator App",
    category: "Web Development",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "Developed a browser-based calculator supporting core arithmetic with real-time input handling in vanilla JavaScript.",
    details: [],
    Visual: CalculatorVisual,
    github: "https://github.com/parthalti/Calculator",
  },
];
