import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const credentials = [
  {
    name: "Associate Data Scientist",
    issuer: "DataCamp",
    description: "A professional certification covering data preparation, statistical thinking, data visualization and machine learning fundamentals.",
    file: "/certificates/DS-DataCamp.pdf"
  },
  {
    name: "Data Science Internship",
    issuer: "CodeAlpha",
    description: "Certificate of completion for the Data Science internship programme.",
    file: "/certificates/internship.pdf"
  },
  {
    name: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group × Forage",
    description: "Job simulation focused on business scenarios, effective visualizations, dashboard communication and business insights.",
    file: "/certificates/Tata-DV.pdf"
  },
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group × Forage",
    description: "Job simulation covering exploratory analysis, risk profiling, AI-supported prediction and data storytelling.",
    file: "/certificates/Tata-GenAI.pdf"
  },
  {
    name: "IBM Data Science 101",
    issuer: "IBM Developer Skills Network",
    description: "Foundational learning in data science methodologies, data analysis, visualization and machine learning concepts.",
    file: "/certificates/IBM-DS101.pdf"
  },
  {
    name: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network",
    description: "Python fundamentals for data science, including programming structures and working with data.",
    file: "/certificates/IBM-DS-for-Python.pdf"
  },
  {
    name: "R for Data Science",
    issuer: "IBM Developer Skills Network",
    description: "Using R for statistical analysis, data visualization and exploratory data analysis.",
    file: "/certificates/IBM-DS-for-R.pdf"
  },
  {
    name: "Introduction to Data Science",
    issuer: "Foundational Analytics Matrix",
    description: "Foundational introduction to data science concepts and analytical workflows.",
    file: "/certificates/intro-to-ds.pdf"
  }
];

export default function Certificates() {
  return (
    <>
      <Navbar />
      <main className="inner-page page-container certificates-page">
        <header className="inner-hero">
          <p className="section-kicker">LEARNING / CREDENTIALS</p>
          <h1>Proof of learning.<br /><em>Room to grow.</em></h1>
          <p className="inner-lede">Courses, certifications and job simulations related to data science, programming and analytics.</p>
          <div className="projects-summary"><strong>08</strong><span>Available credentials</span></div>
        </header>

        <section className="credential-list">
          {credentials.map((credential, index) => (
            <article className="credential-row" key={credential.name}>
              <span className="credential-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="credential-copy">
                <h2>{credential.name}</h2>
                <p className="credential-issuer">{credential.issuer}</p>
                <p className="credential-description">{credential.description}</p>
              </div>
              <a href={credential.file} target="_blank" rel="noreferrer" className="credential-link">View certificate <span>↗</span></a>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
