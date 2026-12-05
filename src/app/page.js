import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const featuredProjects = [
  {
    number: "01",
    title: "HITMAN 360",
    type: "Cricket data analysis",
    description:
      "A career dashboard for Rohit Sharma, built from Cricsheet ball-by-ball data. I designed the data model and API layer, then connected it to a Next.js interface for career statistics, format comparisons, yearly trends and match history.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    live: "https://hitman-360-plum.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/HITMAN360"
  },
  {
    number: "02",
    title: "LogiShield",
    type: "Logistics prediction system",
    description:
      "A logistics risk and recovery platform using a generated environment of 100,000 shipments, 3,000 disruption records and 120 routes. It brings delay-risk prediction, demand forecasting, route analysis and what-if recovery planning into one application.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    live: "https://logishield-eta.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/Logishield"
  },
  {
    number: "03",
    title: "Digital India Dashboard",
    type: "Public data exploration",
    description:
      "An interactive look at India's digital transformation, bringing together indicators such as internet access, smartphone adoption, UPI activity, digital payments, literacy and GDP trends.",
    tools: ["Python", "Pandas", "Plotly", "Streamlit"],
    live: "https://digital-india-dashboard-ngvazdxdbefjr2vxvg8sse.streamlit.app/",
    source: "https://github.com/yashshelke9129-droid/Digital-India-Dashboard"
  }
];

const skills = [
  "Python", "SQL", "Pandas", "NumPy", "Scikit-learn",
  "Matplotlib", "Seaborn", "R", "FastAPI", "PostgreSQL",
  "Jupyter Notebook", "Git & GitHub"
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="site-main">
        <section className="home-intro content-width">
          <div className="intro-copy">
            <p className="eyebrow">DATA SCIENCE · COMPUTER SCIENCE · MUMBAI</p>
            <h1>
              Hi, I&apos;m Yash.
              <br />
              I like working with <em>data</em> and building things with it.
            </h1>
            <p className="intro-lead">
              I&apos;m a third-year B.Sc. Computer Science student at
              K. V. Pendharkar College. I&apos;m learning Data Science by
              working through real datasets, building machine learning
              projects and turning some of that work into applications.
            </p>
            <div className="intro-actions">
              <Link href="/projects" className="button button-dark">See my projects</Link>
              <Link href="/resume" className="text-action">View resume <span>↗</span></Link>
            </div>
            <div className="intro-socials">
              <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub</a>
              <a href="mailto:yashshelke9129@gmail.com">Email</a>
            </div>
          </div>

          <aside className="intro-portrait">
            <img src="/profile.jpeg" alt="Yash Shelke" />
            <div className="portrait-caption">
              <strong>Yash Harish Shelke</strong>
              <span>Computer Science student · Mumbai, India</span>
            </div>
          </aside>
        </section>

        <section className="content-width work-section">
          <div className="section-title-row">
            <div>
              <p className="eyebrow">A FEW THINGS I&apos;VE BUILT</p>
              <h2>Selected projects</h2>
            </div>
            <Link href="/projects" className="text-action">All projects <span>↗</span></Link>
          </div>

          <div className="featured-list">
            {featuredProjects.map((project) => (
              <article className="featured-project" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="featured-project-main">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="plain-tags">
                    {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
                <div className="featured-project-links">
                  <a href={project.live} target="_blank" rel="noreferrer">Open project ↗</a>
                  <a href={project.source} target="_blank" rel="noreferrer">View code ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-width about-strip">
          <div>
            <p className="eyebrow">WHAT I&apos;M LEARNING AND USING</p>
            <h2>My current toolkit</h2>
            <p className="section-copy">
              I&apos;m most comfortable working in Python and SQL, and I keep
              expanding into model building, APIs, databases and data apps.
            </p>
          </div>
          <div className="skill-list">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          <Link href="/about" className="text-action">More about me <span>↗</span></Link>
        </section>

        <section className="content-width home-contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Have a role, project or idea in mind?</h2>
          <p>I&apos;m interested in Data Science opportunities and practical work with data.</p>
          <div className="intro-actions">
            <Link href="/contact" className="button button-dark">Contact me</Link>
            <a href="mailto:yashshelke9129@gmail.com" className="text-action">yashshelke9129@gmail.com ↗</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}