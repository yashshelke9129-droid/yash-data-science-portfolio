"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "HITMAN 360",
    type: "Cricket analytics & career intelligence",
    category: "Sports Analytics",
    visual: "hitman",
    description: "A full-stack cricket career analytics dashboard for Rohit Sharma using historical Cricsheet ball-by-ball data. Explore career and format-wise batting statistics, yearly scoring trends, competition analysis, top innings and searchable match history.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "React", "TypeScript", "Cricsheet"],
    live: "https://hitman-360-plum.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/HITMAN360",
    liveLabel: "Live dashboard"
  },
  {
    title: "LogiShield",
    type: "Logistics disruption prediction & recovery intelligence",
    category: "Full Stack",
    visual: "logishield",
    description: "An end-to-end logistics analytics platform for shipment-risk assessment and operational decision support. Its modules cover disruption monitoring, demand forecasting, route analysis, recovery planning and what-if simulation.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Machine Learning"],
    live: "https://logishield-eta.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/Logishield",
    liveLabel: "Live application"
  },
  {
    title: "Digital India Dashboard",
    type: "National data analytics dashboard",
    category: "Data Analytics",
    visual: "digital",
    description: "An interactive dashboard exploring India's digital transformation through datasets covering internet penetration, smartphone adoption, UPI transactions, digital payments, literacy growth and GDP trends.",
    tech: ["Python", "Pandas", "Plotly", "Streamlit", "Data Visualization"],
    live: "https://digital-india-dashboard-ngvazdxdbefjr2vxvg8sse.streamlit.app/",
    repo: "https://github.com/yashshelke9129-droid/Digital-India-Dashboard",
    liveLabel: "Live dashboard"
  },
  {
    title: "Student Result Analysis",
    type: "Exploratory data analysis",
    category: "Data Analytics",
    visual: "student",
    image: "/projects/result.jpeg",
    description: "An exploratory analysis workflow for examining student performance, comparing academic variables and communicating patterns through statistical summaries and visualizations.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    live: "https://github.com/yashshelke9129-droid/student-result-analysis/blob/main/Result.ipynb",
    repo: "https://github.com/yashshelke9129-droid/student-result-analysis",
    liveLabel: "Open notebook"
  },
  {
    title: "Iris Flower Classification",
    type: "Supervised learning pipeline",
    category: "Machine Learning",
    visual: "iris",
    image: "/projects/iris.png",
    description: "A classification workflow using the Iris dataset, with feature preparation, model training and evaluation across multiple flower classes.",
    tech: ["Scikit-learn", "Python", "Feature Engineering", "Classification"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification/blob/main/CodeAlpha_Iris_Flower_Classification.ipynb",
    repo: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification",
    liveLabel: "Open notebook"
  },
  {
    title: "Car Price Prediction",
    type: "Predictive regression model",
    category: "Machine Learning",
    visual: "car",
    image: "/projects/car.png",
    description: "A regression-based machine learning workflow to estimate vehicle prices, covering data preparation, feature handling, model training and evaluation.",
    tech: ["Python", "Pandas", "Scikit-learn", "Regression"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction/blob/main/CodeAlpha_Car_Price_Prediction.ipynb",
    repo: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction",
    liveLabel: "Open notebook"
  },
  {
    title: "Sales Prediction",
    type: "Forecasting & predictive analytics",
    category: "Data Analytics",
    visual: "sales",
    image: "/projects/sales.png",
    description: "A predictive workflow for examining historical sales patterns and estimating future trends to support data-informed business planning.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Forecasting"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction/blob/main/CodeAlpha_Sales_Prediction.ipynb",
    repo: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction",
    liveLabel: "Open notebook"
  },
  {
    title: "IPL Legends Analytics",
    type: "Sports data intelligence",
    category: "Sports Analytics",
    visual: "ipl",
    description: "A cricket analytics project exploring historical IPL performance metrics, player-level comparisons and statistical patterns through visual analysis.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    live: "https://github.com/yashshelke9129-droid/IPL_Legends/blob/78354700a673d39abcad98c196e5327ae00ce96d/IPL_Legends_Analytics.ipynb",
    repo: "https://github.com/yashshelke9129-droid/IPL_Legends",
    liveLabel: "Open notebook"
  }
];

const filters = ["All", "Full Stack", "Machine Learning", "Data Analytics", "Sports Analytics"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch = filter === "All" || project.category === filter;
      const searchable = [project.title, project.type, project.description, project.category, ...project.tech].join(" ").toLowerCase();
      return categoryMatch && (!term || searchable.includes(term));
    });
  }, [filter, query]);

  return (
    <>
      <Navbar />
      <main className="inner-page page-container projects-page">
        <header className="inner-hero">
          <p className="section-kicker">PORTFOLIO / PROJECTS</p>
          <h1>Selected work &<br /><em>experiments.</em></h1>
          <p className="inner-lede">A collection of analytics dashboards, machine learning workflows and data applications. Each entry links to its live experience or source repository.</p>
          <div className="projects-summary"><strong>08</strong><span>Projects</span><i /> <span>Data Science · Analytics · Software</span></div>
        </header>

        <section className="project-controls" aria-label="Project filters">
          <label className="project-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or tools" aria-label="Search projects" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </label>
          <div className="filter-list" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button type="button" key={item} className={"filter-button" + (filter === item ? " active" : "")} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>
            ))}
          </div>
        </section>

        <div className="project-result-count">{visibleProjects.length} PROJECT{visibleProjects.length === 1 ? "" : "S"} FOUND</div>

        {visibleProjects.length ? (
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <article className="project-card" key={project.title}>
                {project.image ? (
                  <div className="project-image-wrap"><img src={project.image} alt={project.title + " preview"} loading="lazy" /></div>
                ) : (
                  <div className={"project-visual project-visual-" + project.visual}>
                    <span>{project.category.toUpperCase()}</span>
                    <strong>{project.title}</strong>
                    <small>PROJECT {String(index + 1).padStart(2, "0")}</small>
                  </div>
                )}
                <div className="project-card-body">
                  <div className="project-card-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <p className="project-type">{project.type}</p>
                  <h2>{project.title}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-row">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-card-links">
                    <a href={project.live} target="_blank" rel="noreferrer">{project.liveLabel} ↗</a>
                    <a href={project.repo} target="_blank" rel="noreferrer">Source code ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-projects">
            <h2>No matching projects</h2>
            <p>Try another search term or category.</p>
            <button type="button" className="button button-outline" onClick={() => { setQuery(""); setFilter("All"); }}>Reset filters</button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
