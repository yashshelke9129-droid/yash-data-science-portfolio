import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skillGroups = [
  {
    title: "Data work",
    description: "Preparing and exploring datasets, then communicating what they show.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "Statistics", "EDA", "Data Visualization"]
  },
  {
    title: "Machine learning",
    description: "Experimenting with predictive models and evaluating their results.",
    skills: ["Scikit-learn", "Classification", "Regression", "Feature Engineering", "Model Evaluation"]
  },
  {
    title: "Application development",
    description: "Building interfaces and APIs around data and model workflows.",
    skills: ["FastAPI", "PostgreSQL", "Next.js", "React", "Streamlit", "Git"]
  }
];

export default function About() {
  return (
    <>
      <Navbar />
      <main className="inner-page content-width">
        <header className="page-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h1>A little about me.</h1>
          <p>
            I&apos;m Yash Harish Shelke, a third-year B.Sc. Computer Science
            student at K. V. Pendharkar College, University of Mumbai.
            My main interests are Data Science, Machine Learning and
            building useful applications around data.
          </p>
        </header>

        <section className="about-layout">
          <div className="about-story">
            <h2>Why data science?</h2>
            <p>
              I enjoy the process of taking a question, finding the data
              that can help answer it, and working through the details.
              That usually means cleaning data, exploring it, testing an
              approach and checking whether the result makes sense.
            </p>
            <p>
              My projects have given me a chance to work with different
              kinds of data, from cricket scorecards to logistics records
              and public indicators. I&apos;ve also been learning how to
              take analysis beyond a notebook by building APIs, databases
              and web interfaces.
            </p>
            <p>
              I&apos;m still learning, and I prefer to show that learning
              through projects I can explain, test and improve.
            </p>
          </div>

          <aside className="education-note">
            <p className="eyebrow">EDUCATION</p>
            <h2>B.Sc. Computer Science</h2>
            <p>K. V. Pendharkar College</p>
            <p>University of Mumbai</p>
            <p className="education-dates">2024 – 2027 · Third Year</p>
          </aside>
        </section>

        <section className="skills-section">
          <div className="section-title-row">
            <div>
              <p className="eyebrow">TOOLS & TECHNOLOGIES</p>
              <h2>What I&apos;ve been working with</h2>
            </div>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="plain-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-next">
          <div>
            <p className="eyebrow">NEXT</p>
            <h2>See what I&apos;ve been building.</h2>
          </div>
          <a href="/projects" className="text-action">Browse projects ↗</a>
        </section>
      </main>
      <Footer />
    </>
  );
}