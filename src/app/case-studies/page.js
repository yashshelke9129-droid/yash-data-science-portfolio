import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const logiMetrics = [
  { label: "Accuracy", value: "67.02%" },
  { label: "Precision", value: "40.71%" },
  { label: "Recall", value: "46.11%" },
  { label: "F1 score", value: "43.24%" },
  { label: "ROC–AUC", value: "0.652" },
  { label: "Training rows", value: "80,000" }
];

function Flow({ steps }) {
  return (
    <div className="case-flow">
      {steps.map((step, index) => (
        <div className="case-flow-step" key={step}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{step}</strong>
        </div>
      ))}
    </div>
  );
}

function SectionLabel({ children }) {
  return <p className="section-eyebrow">{children}</p>;
}

export default function CaseStudies() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />
      <main className="case-studies-page">
        <header className="case-studies-hero">
          <SectionLabel>PROJECT WORK / TECHNICAL NOTES</SectionLabel>
          <h1>Case studies, not just <span className="gradient-text">screenshots.</span></h1>
          <p>
            The problem, data, implementation choices and current limitations
            behind two larger projects. Metrics and deployment notes are labelled
            according to what the codebase actually implements.
          </p>
          <div className="case-hero-links">
            <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer" className="secondary-button">GitHub profile ↗</a>
            <Link href="/projects" className="secondary-button">All projects ↗</Link>
          </div>
        </header>

        <article id="hitman-360" className="case-study">
          <div className="case-study-header">
            <div>
              <SectionLabel>CASE STUDY / 01 · SPORTS ANALYTICS</SectionLabel>
              <h2>HITMAN 360</h2>
              <p className="case-study-subtitle">Cricket career intelligence from ball-by-ball records</p>
            </div>
            <div className="case-study-actions">
              <a className="primary-button" href="https://hitman-360-plum.vercel.app/" target="_blank" rel="noreferrer">Open live application ↗</a>
              <a className="secondary-button" href="https://github.com/yashshelke9129-droid/HITMAN360" target="_blank" rel="noreferrer">Inspect source ↗</a>
            </div>
          </div>

          <div className="case-summary-grid">
            <div className="case-summary-main">
              <h3>The problem</h3>
              <p>
                Career statistics are often presented as disconnected totals.
                HITMAN 360 is designed to make a player's performance explorable
                across formats, seasons, competitions and individual innings,
                using structured historical match data rather than static
                hand-maintained summaries.
              </p>
            </div>
            <div className="case-fact-card">
              <span>PRIMARY DATA SOURCE</span>
              <strong>Cricsheet Men's JSON</strong>
              <p>Historical match and delivery records, with source attribution requirements.</p>
            </div>
          </div>

          <div className="case-content-grid">
            <section className="case-content-card">
              <h3>Data pipeline and application</h3>
              <p>
                The importer identifies Rohit Sharma through the Cricsheet registry
                ID, checks for player activity in team sheets and delivery events,
                and loads match information into a relational structure. The API
                queries that structured data to produce career summaries and
                match-level views.
              </p>
              <Flow steps={["Cricsheet JSON", "Player and match validation", "PostgreSQL tables", "FastAPI endpoints", "Next.js dashboard"]} />
            </section>
            <section className="case-content-card">
              <h3>What the application exposes</h3>
              <ul className="case-list">
                <li>Career profile and format-wise batting and bowling summaries.</li>
                <li>Competition and year-level breakdowns.</li>
                <li>Top innings and recent match history.</li>
                <li>API health and database connectivity checks.</li>
              </ul>
              <p className="case-tech-line"><strong>Stack:</strong> Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js and TypeScript.</p>
            </section>
          </div>

          <div className="case-note case-note-neutral">
            <strong>Data coverage matters.</strong>
            <p>
              The API explicitly notes that results reflect the Cricsheet records
              available to the application and may not represent a complete career.
              This is a descriptive analytics product; it does not claim to predict
              future player performance.
            </p>
          </div>

          <div className="case-source-links">
            <a href="https://cricsheet.org/" target="_blank" rel="noreferrer">Cricsheet data source ↗</a>
            <a href="https://github.com/yashshelke9129-droid/HITMAN360/blob/main/backend/main.py" target="_blank" rel="noreferrer">API implementation ↗</a>
            <a href="https://github.com/yashshelke9129-droid/HITMAN360/blob/main/backend/import_cricsheet.py" target="_blank" rel="noreferrer">Importer implementation ↗</a>
          </div>
        </article>

        <article id="logishield" className="case-study">
          <div className="case-study-header">
            <div>
              <SectionLabel>CASE STUDY / 02 · SUPPLY CHAIN ANALYTICS</SectionLabel>
              <h2>LogiShield</h2>
              <p className="case-study-subtitle">Logistics disruption monitoring and recovery decision support</p>
            </div>
            <div className="case-study-actions">
              <a className="primary-button" href="https://logishield-eta.vercel.app/" target="_blank" rel="noreferrer">Open live application ↗</a>
              <a className="secondary-button" href="https://github.com/yashshelke9129-droid/Logishield" target="_blank" rel="noreferrer">Inspect source ↗</a>
            </div>
          </div>

          <div className="case-summary-grid">
            <div className="case-summary-main">
              <h3>The problem</h3>
              <p>
                Logistics teams need to understand where disruption risk is
                building and compare possible operational responses. LogiShield
                brings shipment risk, demand forecasting, route intelligence,
                disruption monitoring, recovery planning and what-if scenarios
                into one application.
              </p>
            </div>
            <div className="case-fact-card">
              <span>MODEL EXPERIMENT</span>
              <strong>Shipment Delay Predictor V2</strong>
              <p>Random Forest classifier trained and evaluated offline using 80,000 development rows.</p>
            </div>
          </div>

          <section className="case-content-card case-metrics-section">
            <div className="case-section-heading">
              <div>
                <h3>Recorded V2 training metrics</h3>
                <p>Values transcribed from the repository's model metadata file.</p>
              </div>
              <a href="https://github.com/yashshelke9129-droid/Logishield/blob/main/models/delay_prediction/model_metadata_v2.json" target="_blank" rel="noreferrer">View model metadata ↗</a>
            </div>
            <div className="case-metric-grid">
              {logiMetrics.map((metric) => (
                <div className="case-metric" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>
            <p className="case-metric-footnote">
              The target is a binary flag: actual delivery time later than expected delivery time.
              The training pipeline excludes post-departure outcome fields such as actual delivery
              time, actual delay hours and final shipment status from the feature set to reduce
              target leakage.
            </p>
          </section>

          <div className="case-content-grid">
            <section className="case-content-card">
              <h3>Feature engineering</h3>
              <p>
                The V2 training pipeline derives temporal, route, vehicle,
                shipment-value and disruption interaction features from
                information intended to be available at departure time.
              </p>
              <ul className="case-list">
                <li>Departure hour, day, month, week and peak-period flags.</li>
                <li>Vehicle utilisation and remaining capacity.</li>
                <li>Distance-per-hour and route cost-per-kilometre.</li>
                <li>Route risk, weather, traffic and disruption interactions.</li>
              </ul>
            </section>
            <section className="case-content-card">
              <h3>Application workflow</h3>
              <Flow steps={["Shipment and route data", "Risk and disruption views", "Forecast and route analysis", "Recovery planning", "What-if comparison"]} />
              <p className="case-tech-line"><strong>Stack:</strong> Python, FastAPI, PostgreSQL, SQLAlchemy, scikit-learn, Next.js and TypeScript.</p>
            </section>
          </div>

          <div className="case-note case-note-warning">
            <strong>Important model and deployment limitation</strong>
            <p>
              The V2 Random Forest metrics are an offline experiment, not the
              production inference result. The repository's production pipeline
              documents a lightweight, formula-based delay-risk runtime for the
              constrained deployment. The Random Forest artifact is not bundled
              and loaded by that runtime.
            </p>
            <p>
              The training dataset is synthetic/augmented for development.
              These scores should not be interpreted as real-world operating
              performance. The current precision, recall and ROC–AUC also show
              that this is a prototype requiring further validation and
              improvement before consequential operational use.
            </p>
          </div>

          <div className="case-source-links">
            <a href="https://github.com/yashshelke9129-droid/Logishield/blob/main/docs/ML_PIPELINE.md" target="_blank" rel="noreferrer">ML pipeline notes ↗</a>
            <a href="https://github.com/yashshelke9129-droid/Logishield/blob/main/docs/BASELINE_AUDIT.md" target="_blank" rel="noreferrer">Engineering audit ↗</a>
            <a href="https://github.com/yashshelke9129-droid/Logishield/blob/main/models/delay_prediction/train_delay_model.py" target="_blank" rel="noreferrer">Training code ↗</a>
          </div>
        </article>

        <section className="case-next-step">
          <div>
            <SectionLabel>MORE PROJECTS</SectionLabel>
            <h2>Explore the rest of the work.</h2>
            <p>Browse the smaller analytics and machine-learning projects, each linked to its notebook or repository.</p>
          </div>
          <Link href="/projects" className="primary-button">View all projects ↗</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
