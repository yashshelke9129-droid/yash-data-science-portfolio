import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const credentials = [
  {
    title: "Intro to Data Science",
    issuer: "Foundational Analytics Matrix",
    file: "/certificates/intro-to-ds.pdf",
    note: "Foundational data science and analytics."
  },
  {
    title: "Data Science Internship",
    issuer: "CodeAlpha",
    file: "/certificates/internship.pdf",
    note: "Internship program certificate."
  },
  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group · Forage",
    file: "/certificates/Tata-DV.pdf",
    note: "Data visualization job simulation."
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group · Forage",
    file: "/certificates/Tata-GenAI.pdf",
    note: "GenAI-supported analytics job simulation."
  },
  {
    title: "IBM Data Science 101",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    file: "/certificates/IBM-DS101.pdf",
    note: "Introduction to data science concepts and workflows."
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    file: "/certificates/IBM-DS-for-Python.pdf",
    note: "Python fundamentals for data science."
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    file: "/certificates/SQL-101.pdf",
    note: "Relational database concepts and SQL."
  },
  {
    title: "R for Data Science",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    file: "/certificates/IBM-DS-for-R.pdf",
    note: "R programming for data analysis."
  },
  {
    title: "Getting Started with Data",
    issuer: "IBM SkillsBuild",
    file: "/certificates/IBM-SkillsBuild-Data.pdf",
    note: "Introductory data literacy and analysis."
  },
  {
    title: "Associate Data Scientist",
    issuer: "DataCamp",
    file: "/certificates/DS-DataCamp.pdf",
    note: "Associate-level Data Scientist certification."
  }
];

export default function Certificates() {
  return (
    <>
      <Navbar />
      <main className="inner-page content-width">
        <header className="page-heading">
          <p className="eyebrow">CERTIFICATES & COURSEWORK</p>
          <h1>What I&apos;ve learned.</h1>
          <p>Courses, simulations and certificates I&apos;ve completed alongside my degree and project work.</p>
        </header>
        <section className="credential-list">
          {credentials.map((credential, index) => (
            <article className="credential-row" key={credential.title}>
              <span className="credential-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{credential.title}</h2>
                <p className="credential-issuer">{credential.issuer}</p>
                <p>{credential.note}</p>
              </div>
              <a href={credential.file} target="_blank" rel="noreferrer">View certificate ↗</a>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}