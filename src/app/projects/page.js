"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "HITMAN 360",
    type: "Cricket analytics · Full-stack application",
    category: "Sports Analytics",
    description:
      "A career dashboard for Rohit Sharma built from Cricsheet ball-by-ball data. The application brings together batting statistics, format comparisons, yearly trends, competition breakdowns and match history.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Cricsheet"],
    live: "https://hitman-360-plum.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/HITMAN360"
  },
  {
    title: "LogiShield",
    type: "Logistics disruption prediction and recovery",
    category: "Full Stack",
    description:
      "A logistics risk and recovery platform built around a generated environment of 100,000 shipments, 3,000 disruption records and 120 routes. It includes delay-risk prediction, demand forecasting, route analysis and what-if recovery planning.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Machine Learning"],
    live: "https://logishield-eta.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/Logishield"
  },
  {
    title: "Digital India Dashboard",
    type: "Public data exploration",
    category: "Data Analytics",
    description:
      "An interactive dashboard exploring India's digital transformation through internet access, smartphone adoption, UPI activity, digital payments, literacy and GDP trends.",
    tools: ["Python", "Pandas", "Plotly", "Streamlit"],
    live: "https://digital-india-dashboard-ngvazdxdbefjr2vxvg8sse.streamlit.app/",
    source: "https://github.com/yashshelke9129-droid/Digital-India-Dashboard"
  },
  {
    title: "Student Result Analysis",
    type: "Exploratory data analysis",
    category: "Data Analytics",
    image: "/projects/result.jpeg",
    description:
      "An exploratory analysis of student performance, using statistical summaries and visualizations to examine patterns across academic variables.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    live: "https://github.com/yashshelke9129-droid/student-result-analysis/blob/main/Result.ipynb",
    source: "https://github.com/yashshelke9129-droid/student-result-analysis"
  },
  {
    title: "Iris Flower Classification",
    type: "Supervised machine learning",
    category: "Machine Learning",
    image: "/projects/iris.png",
    description:
      "A classification workflow using the Iris dataset, including feature preparation, model training and evaluation across flower classes.",
    tools: ["Python", "Scikit-learn", "Feature Engineering"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification/blob/main/CodeAlpha_Iris_Flower_Classification.ipynb",
    source: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification"
  },
  {
    title: "Car Price Prediction",
    type: "Regression model",
    category: "Machine Learning",
    image: "/projects/car.png",
    description:
      "A machine learning workflow to estimate vehicle prices, covering data preparation, feature handling, model training and evaluation.",
    tools: ["Python", "Pandas", "Scikit-learn", "Regression"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction/blob/main/CodeAlpha_Car_Price_Prediction.ipynb",
    source: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction"
  },
  {
    title: "Sales Forecasting",
    type: "Predictive analytics",
    category: "Data Analytics",
    image: "/projects/sales.png",
    description:
      "A forecasting workflow for examining historical sales patterns and estimating future trends to support business planning.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib"],
    live: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction/blob/main/CodeAlpha_Sales_Prediction.ipynb",
    source: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction"
  },
  {
    title: "IPL Legends Analytics",
    type: "Sports data analysis",
    category: "Sports Analytics",
    description:
      "An analysis of historical IPL performance metrics, looking at player-level comparisons and statistical patterns through visual analysis.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    live: "https://github.com/yashshelke9129-droid/IPL_Legends/blob/78354700a673d39abcad98c196e5327ae00ce96d/IPL_Legends_Analytics.ipynb",
    source: "https://github.com/yashshelke9129-droid/IPL_Legends"
  }
];

const categories = ["All", "Full Stack", "Machine Learning", "Data Analytics", "Sports Analytics"];

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch = category === "All" || project.category === category;
      const text = [project.title, project.type, project.description, ...project.tools].join(" ").toLowerCase();
      return categoryMatch && (!search || text.includes(search));
    });
  }, [category, query]);

  return (
    <>
      <Navbar />
      <main className="inner-page content-width">
        <header className="page-heading">
          <p className="eyebrow">PROJECTS</p>
          <h1>Things I&apos;ve worked on.</h1>
          <p>Some are data analyses; others grew into full applications. I&apos;ve included the live project or notebook and the source repository for each one.</p>
        </header>

        <section className="project-toolbar">
          <label className="project-search">
            <span>Search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Python, cricket, forecasting..."
              aria-label="Search projects"
            />
          </label>
          <div className="filter-row" aria-label="Filter projects">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "filter-button selected" : "filter-button"}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <div className="results-count">
          Showing {filtered.length} of {projects.length} projects
        </div>

        {filtered.length ? (
          <section className="project-list">
            {filtered.map((project, index) => (
              <article className="project-row" key={project.title}>
                <div className="project-preview">
                  {project.image ? (
                    <img src={project.image} alt={project.title + " preview"} loading="lazy" />
                  ) : (
                    <div className="project-initials" aria-label={project.title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{project.title}</strong>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <p className="project-type">{project.category} · {project.type}</p>
                  <h2>{project.title}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="plain-tags">
                    {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                  <div className="project-actions">
                    <a href={project.live} target="_blank" rel="noreferrer">View project ↗</a>
                    <a href={project.source} target="_blank" rel="noreferrer">Source code ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="empty-results">
            <h2>No projects match that search.</h2>
            <p>Try a different keyword or clear the category filter.</p>
            <button type="button" className="text-action" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}