import "./App.css";

const photo = `${import.meta.env.BASE_URL}miguel-ruiz-licea.png`;

const experience = [
  {
    role: "Software Engineer",
    company: "Google · Google Cloud Technical Infrastructure · Cambridge, MA",
    dateRange: "Sep 2026 – Present",
    tags: ["C++", "Go", "Linux", "Security", "Networking"],
    points: [],
  },
  {
    role: "Systems Architect & AI Engineer Intern",
    company: "Boundary RSS · Irvine, CA",
    dateRange: "Jun 2026 – Aug 2026",
    tags: ["Python", "Pydantic", "XGBoost", "TimesFM", "Chronos"],
    points: [
      "Built an end-to-end ML platform serving XGBoost, TimesFM and Chronos with uncertainty estimates.",
      "Engineered leak-free, point-in-time data pipelines for 1–365 day forecasts.",
      "Scaled Monte Carlo and backtesting pipelines, isolating forecasting engines from async LLM workflows.",
    ],
  },
  {
    role: "Machine Learning Engineering Intern",
    company: "FounderSuite · Irvine, CA",
    dateRange: "Feb 2026 – Jun 2026",
    tags: ["TensorFlow", "Keras", "FastAPI", "PostgreSQL", "Supabase"],
    points: [
      "Built a two-tower retrieval model reaching 0.90 ROC-AUC.",
      "Shipped a FastAPI service over 20+ PostgreSQL tables with JWT auth and row-level security.",
      "Named business competition finalist; defended platform scalability to investors.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Panasonic Avionics · Irvine, CA",
    dateRange: "Jun 2025 – Sep 2025",
    link: "https://www.panasonic.aero/",
    tags: ["C++", "AWS Athena/S3", "Jenkins", "SonarQube"],
    points: [
      "Designed S3/Athena query paths over 500GB+ of satellite telemetry.",
      "Raised legacy C++ test coverage from 13% to 35% with CI quality gates.",
      "Caught serialization and timing defects before production through hardware-to-cloud tests.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "St. George & Carnegie · Newport Beach, CA",
    dateRange: "Jan 2025 – Jun 2025",
    link: "https://stgeorgecarnegie.com/",
    tags: ["Python", "PostgreSQL", "Stripe API", "Redis"],
    points: [
      "Cut P95 bidding latency to under 600ms.",
      "Shipped pricing logic and public APIs for multiple medical practices.",
      "Integrated Stripe subscription billing and wrote onboarding docs.",
    ],
  },
];

const projects = [
  {
    title: "Atlas: Hardware-Aware Performance Modeling & Scheduling",
    tags: ["C++20", "CUDA", "Go", "gRPC", "ONNX Runtime", "Python"],
    points: [
      "Built a C++20/CUDA inference runtime with dynamic batching and per-stage tracing.",
      "Modeled latency and power with a roofline model plus learned residual.",
      "Simulated fleet-scale scheduling to test hardware limits on P99 latency and throughput per watt.",
      "Benchmarked schedulers against EWMA; added telemetry, fault injection and anomaly detection.",
    ],
  },
  {
    title: "Predictive L4 Load Balancer",
    tags: ["Go", "AWS CloudWatch", "Redis", "PostgreSQL", "XGBoost"],
    points: [
      "Cut average response latency 17% under synthetic peak load with XGBoost-driven routing in Go.",
    ],
  },
  {
    title: "RAG Document Platform (Capstone)",
    sub: "Partner Valuation Advisors",
    link: "https://www.partnerval.com/",
    tags: ["Python", "ChromaDB"],
    points: [
      "Automated data extraction from 500+ valuation reports with RAG.",
      "Built semantic search and concurrent, multi-user ingestion.",
    ],
  },
  {
    title: "Distributed IoT Security System",
    tags: ["ESP32", "Azure IoT", "MQTT"],
    points: [
      "Deployed an ESP32 mesh with on-device ML: under 2 false alarms per week over 3 months.",
    ],
  },
  {
    title: "Hybrid Movie Recommender",
    points: [
      "Built a VAE recommender with Thompson Sampling re-ranking.",
      "Identified 18 user segments with K-Means and PCA.",
    ],
    tags: ["Python", "PyTorch", "NumPy", "Scikit-learn"],
  },
  {
    title: "CHEFCITO | Intelligent Grocery & Recipe Hub",
    points: [
      "Detected 30+ grocery types with MediaPipe and a custom vision model.",
      "Built a NumPy ranking engine using TF-IDF and cosine similarity.",
    ],
    tags: [
      "FastAPI",
      "NumPy",
      "MediaPipe",
      "Computer Vision",
      "Vector Space Models",
    ],
  },
];

const skills = [
  [
    "GPU & Inference",
    "CUDA, ONNX Runtime, NVML, roofline & performance modeling, dynamic batching",
  ],
  [
    "Languages & Frameworks",
    "Python, Go, C, C++, Java, JavaScript, TypeScript, React.js, Next.js, FastAPI, Pydantic",
  ],
  [
    "Cloud & Infrastructure",
    "AWS, Azure, Docker, Bazel, Jenkins CI/CD, Redis, Prometheus, Grafana",
  ],
  [
    "Data & Machine Learning",
    "TensorFlow, Keras, PyTorch, TimesFM, Chronos, XGBoost, scikit-learn",
  ],
  ["Databases", "PostgreSQL, MySQL, ChromaDB, Supabase, Firebase"],
  [
    "Embedded & Testing",
    "ESP32, Arduino, MQTT, GTest, GMock, Pytest, SonarQube",
  ],
];

function Chip() {
  return (
    <svg
      className="chip"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M5 5h14v14H5zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3M8 9l3 3-3 3" />
      <path className="cursor" d="M13 15h4" />
    </svg>
  );
}

const traces = [
  "M110 130H60V60H10",
  "M110 150H20",
  "M110 170H70V240H20",
  "M190 130H230V50H290",
  "M190 150H280",
  "M190 170H240V250H290",
  "M130 110V70H100V10",
  "M170 110V40H210V10",
  "M130 190V260H90V290",
  "M170 190V230H200V290",
];

function Board() {
  return (
    <svg className="board" viewBox="0 0 300 300" fill="none" aria-hidden="true">
      {traces.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#44443f" />
          <path
            d={d}
            className="signal"
            pathLength={100}
            style={{ animationDelay: `${i * -0.7}s` }}
          />
        </g>
      ))}
      <rect
        x="110"
        y="110"
        width="80"
        height="80"
        fill="#000"
        stroke="#e8e8df"
      />
      <path d="M130 138l12 12-12 12" stroke="#e8e8df" strokeWidth="3" />
      <path
        className="cursor"
        d="M150 164h22"
        stroke="#e8e8df"
        strokeWidth="3"
      />
    </svg>
  );
}

type Entry = {
  title: string;
  sub?: string;
  date?: string;
  description?: string;
  points?: string[];
  tags: string[];
  link?: string;
};

function Row({ title, sub, date, description, points, tags, link }: Entry) {
  return (
    <article className={date ? "row dated" : "row"}>
      {date && <p className="meta">{date}</p>}
      <div>
        <h3>
          {link ? (
            <a href={link} target="_blank" rel="noreferrer">
              {title} ↗
            </a>
          ) : (
            title
          )}
        </h3>
        {sub && <p className="sub">{sub}</p>}
        {description && <p>{description}</p>}
        {points && (
          <ul>
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        <p className="meta">{tags.join(", ")}</p>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="site">
      <header className="top">
        <div className="wrap">
          <a href="#top">Miguel Ruiz Licea</a>
          <nav>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#press">Press</a>
            <a href="#skills">Skills</a>
          </nav>
        </div>
      </header>

      <main className="wrap" id="top">
        <section className="hero">
          <Board />
          <img src={photo} alt="Portrait of Miguel Ruiz Licea" />
          <h1>
            Miguel
            <br />
            Ruiz Licea
          </h1>
          <p>
            Systems &amp; ML Engineer. CS and Campuswide Honors graduate from UC
            Irvine (’26) specializing in scalable, high-performance systems that
            bridge intelligence and infrastructure.
          </p>
          <ul className="facts">
            <li>
              <strong>Google</strong>Software Engineer
            </li>
            <li>
              <strong>UC Irvine</strong>CS, Campuswide Honors ’26
            </li>
          </ul>
          <p className="links">
            <a
              href="https://github.com/Miguelrl17"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/miguelruizlicea"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </p>
        </section>

        <section id="experience">
          <h2>
            <Chip />
            Experience
          </h2>
          {experience.map((e) => (
            <Row
              key={e.company}
              {...e}
              title={e.role}
              sub={e.company}
              date={e.dateRange}
              tags={e.tags}
            />
          ))}
        </section>

        <section id="projects">
          <h2>
            <Chip />
            Projects
          </h2>
          {projects.map((p) => (
            <Row key={p.title} {...p} />
          ))}
        </section>

        <section id="press">
          <h2>
            <Chip />
            Press
          </h2>
          <article className="row">
            <h3>
              <a
                href="https://www.businessinsider.com/computer-science-graduates-job-market-ai-era-2026-12"
                target="_blank"
                rel="noreferrer"
              >
                Featured in Business Insider ↗
              </a>
            </h3>
          </article>
        </section>

        <section id="skills">
          <h2>
            <Chip />
            Skills
          </h2>
          {skills.map(([name, list]) => (
            <article className="row dated" key={name}>
              <p className="meta">{name}</p>
              <p>{list}</p>
            </article>
          ))}
        </section>

        <section id="education">
          <h2>
            <Chip />
            Education
          </h2>
          <article className="row dated">
            <p className="meta">Sep 2022 – Jun 2026</p>
            <div>
              <h3>University of California, Irvine</h3>
              <p>B.S. in Computer Science, Campuswide Honors</p>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
