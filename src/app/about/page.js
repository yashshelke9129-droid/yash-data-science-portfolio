import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skillGroups = [
  {
    number: "01",
    title: "Programming & data",
    description: "Working with structured data, analysis and reproducible workflows.",
    skills: ["Python", "SQL", "R", "Pandas", "NumPy", "Statistics", "Data Cleaning", "Exploratory Analysis"]
  },
  {
    number: "02",
    title: "Machine learning",
    description: "Developing and evaluating supervised learning workflows.",
    skills: ["Scikit-learn", "Regression", "Classification", "Feature Engineering", "Model Evaluation"]
  },
  {
    number: "03",
    title: "Data applications",
    description: "Building the software layer that makes analytical work accessible.",
    skills: ["FastAPI", "PostgreSQL", "Next.js", "React", "Streamlit", "Git & GitHub"]
  }
];

export default function AboutSection() {
  return (
    <>
      <Navbar />
      <main className="inner-page page-container about-page">
        <header className="inner-hero">
          <p className="section-kicker">ABOUT / BACKGROUND</p>
          <h1>Curious about data.<br /><em>Focused on its impact.</em></h1>
          <p className="inner-lede">
            I&apos;m Yash Harish Shelke, a TY B.Sc. Computer Science student at
            K. V. Pendharkar College, University of Mumbai. My interests include
            Data Science, Machine Learning and building practical applications around data.
          </p>
        </header>

        <section className="about-overview-grid">
          <article className="about-copy-card">
            <p className="section-kicker">MY APPROACH</p>
            <h2>Understand the problem before choosing the model.</h2>
            <p>
              I like starting with the question a project needs to answer. From there,
              I explore the data, check its quality, build a clear workflow and evaluate
              whether the results are useful.
            </p>
            <p>
              I also enjoy taking work beyond a notebook by connecting Python workflows
              with APIs, databases and interfaces that make the results easier to use.
            </p>
          </article>
          <article className="education-card">
            <p className="section-kicker">EDUCATION</p>
            <span className="education-monogram">BSc</span>
            <h2>Computer Science</h2>
            <p>K. V. Pendharkar College</p>
            <p>University of Mumbai · 2024–2027</p>
            <span className="education-status">THIRD YEAR / TYBSc</span>
          </article>
        </section>

        <section className="about-skills-section">
          <div className="section-heading">
            <div>
              <p className="section-kicker">CAPABILITIES / TOOLKIT</p>
              <h2>Skills I&apos;m applying and developing.</h2>
            </div>
            <p className="section-aside">A practical toolkit shaped through coursework, certifications and project work.</p>
          </div>
          <div className="about-skills-grid">
            {skillGroups.map((group) => (
              <article className="about-skill-card" key={group.number}>
                <span className="capability-number">{group.number}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-row">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-bottom">
          <div>
            <p className="section-kicker">LEARNING BY BUILDING</p>
            <h2>Always improving the way I work with data.</h2>
          </div>
          <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer" className="button button-primary">Explore GitHub <span>↗</span></a>
        </section>
      </main>
      <Footer />
    </>
  );
}
