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
            behind three larger projects. Metrics and deployment notes are labelled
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

        <article id="airline-360" className="case-study">
          <div className="case-study-header">
            <div>
              <SectionLabel>CASE STUDY / 03 · AVIATION ANALYTICS</SectionLabel>
              <h2>AIRLINE 360</h2>
              <p className="case-study-subtitle">Airline operations intelligence from published U.S. aviation statistics</p>
            </div>
            <div className="case-study-actions">
              <a className="primary-button" href="https://airline-360-yashshelke.vercel.app/" target="_blank" rel="noreferrer">Open live dashboard ↗</a>
              <a className="secondary-button" href="https://github.com/yashshelke9129-droid/AIRLINE-360" target="_blank" rel="noreferrer">Inspect source ↗</a>
            </div>
          </div>

          <div className="case-summary-grid">
            <div className="case-summary-main">
              <h3>The problem</h3>
              <p>
                Airline performance is reported across several statistical tables
                and measures. AIRLINE 360 brings selected published operating
                statistics into one interactive dashboard so that on-time
                performance, carrier comparisons, delay causes and cancellations
                can be explored through a consistent interface. Delta Air Lines
                is the primary carrier in the current analysis.
              </p>
            </div>
            <div className="case-fact-card">
              <span>PRIMARY DATA BASIS</span>
              <strong>U.S. DOT / BTS</strong>
              <p>November 2026 Air Travel Consumer Report, reporting September 2026 results.</p>
            </div>
          </div>

          <div className="case-content-grid">
            <section className="case-content-card">
              <h3>What the dashboard exposes</h3>
              <ul className="case-list">
                <li>Executive overview of published Delta operating measures and key indicators.</li>
                <li>Monthly on-time arrival trends and comparable year-to-date values.</li>
                <li>September 2026 reporting-carrier benchmark comparisons.</li>
                <li>Delay-cause breakdown for Delta.</li>
                <li>Monthly and year-to-date cancellation statistics.</li>
                <li>Data and methodology notes with source links, definitions, reporting bases and limitations.</li>
              </ul>
            </section>
            <section className="case-content-card">
              <h3>Data-to-dashboard workflow</h3>
              <p>
                The dashboard uses published aggregate values from selected U.S.
                DOT and BTS tables. Each view is tied to its stated source table
                and reporting basis so monthly operating measures, marketing-carrier
                trends and year-to-date figures are not silently treated as
                interchangeable.
              </p>
              <Flow steps={["U.S. DOT / BTS reports", "Select source tables", "Record reporting basis", "Present and compare metrics", "Document methodology"]} />
              <p className="case-tech-line"><strong>Stack:</strong> HTML5, CSS3, vanilla JavaScript, Canvas API and a Node.js static build script.</p>
            </section>
          </div>

          <section className="case-content-card case-metrics-section">
            <div className="case-section-heading">
              <div>
                <h3>Published source tables used</h3>
                <p>Tables are selected according to the metric and reporting basis shown in each dashboard module.</p>
              </div>
              <a href="https://www.transportation.gov/individuals/aviation-consumer-protection/air-travel-consumer-reports" target="_blank" rel="noreferrer">Air Travel Consumer Reports ↗</a>
            </div>
            <div className="case-content-grid">
              <div>
                <ul className="case-list">
                  <li><strong>Table 1A:</strong> reporting operating-carrier on-time performance.</li>
                  <li><strong>Table 1B:</strong> marketing-carrier monthly on-time performance.</li>
                  <li><strong>Table 1D:</strong> year-to-date carrier performance.</li>
                </ul>
              </div>
              <div>
                <ul className="case-list">
                  <li><strong>Tables 6A / 6C:</strong> cancellations and diversions.</li>
                  <li><strong>Table 7A:</strong> delay causes.</li>
                  <li>Derived percentages are labelled as calculations from published counts.</li>
                </ul>
              </div>
            </div>
          </section>

          <div className="case-note case-note-neutral">
            <strong>Reporting-basis transparency</strong>
            <p>
              The monthly trend uses the Delta Air Lines sub-row from the
              marketing-carrier monthly table, while the monthly operating
              summary and carrier comparison use reporting operating-carrier
              tables. Year-to-date measures use the corresponding year-to-date
              reporting table. These reporting bases are identified in the
              dashboard rather than combined as though they were identical.
            </p>
          </div>

          <div className="case-note case-note-warning">
            <strong>Scope and limitations</strong>
            <p>
              This is an independent portfolio project and is not affiliated
              with or endorsed by Delta Air Lines, the U.S. Department of
              Transportation or the Bureau of Transportation Statistics. The
              current dashboard contains published aggregate records; it does
              not yet ingest the full flight-by-flight BTS CSV dataset.
            </p>
            <p>
              It does not contain airline-internal information, private
              passenger records, live flight locations or verified individual
              flight itineraries. It therefore does not claim live flight
              tracking, flight-level operational histories or predictive delay
              outputs. Percentages calculated from published counts are
              descriptive derived values, not separately reported predictions.
            </p>
          </div>

          <div className="case-source-links">
            <a href="https://www.transportation.gov/sites/dot.gov/files/2026-11/November%202026%20ATCR%2011-19-2026.pdf?pubDate=20261128" target="_blank" rel="noreferrer">U.S. DOT November 2026 report ↗</a>
            <a href="https://www.transtats.bts.gov/ONTIME/Index.aspx" target="_blank" rel="noreferrer">BTS on-time performance data ↗</a>
            <a href="https://www.transtats.bts.gov/releaseinfo.asp" target="_blank" rel="noreferrer">BTS release information ↗</a>
            <a href="https://github.com/yashshelke9129-droid/AIRLINE-360" target="_blank" rel="noreferrer">Project repository ↗</a>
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
