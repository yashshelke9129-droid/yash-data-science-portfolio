"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

const dataProjects = [
  {
    title: "AIRLINE 360",
    type: "Airline Operations & Intelligence Dashboard",
    category: "Aviation Analytics",
    visual: "airline",
    description:
      "An aviation performance dashboard using published U.S. DOT / BTS aggregate records for Delta Air Lines. It brings together monthly on-time trends, carrier benchmarking, delay-cause attribution and cancellation analysis, with transparent source definitions and reporting limitations. Flight-level ingestion and predictive modelling are planned next steps.",
    tech: ["U.S. DOT / BTS", "JavaScript", "Canvas API", "HTML5", "CSS3"],
    liveUrl: "https://airline-360-yashshelke.vercel.app/",
    repoUrl: "https://github.com/yashshelke9129-droid/AIRLINE-360",
    liveLabel: "Live dashboard"
  },
  {
    title: "HITMAN 360",
    type: "Cricket Analytics & Career Intelligence",
    category: "Sports Analytics",
    visual: "hitman",
    description:
      "A full-stack cricket career intelligence dashboard for Rohit Sharma using historical Cricsheet ball-by-ball data. Explore career and format-wise batting statistics, yearly scoring trends, competition analysis, top innings and searchable match history.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "React", "TypeScript", "Cricsheet"],
    liveUrl: "https://hitman-360-plum.vercel.app/",
    repoUrl: "https://github.com/yashshelke9129-droid/HITMAN360",
    liveLabel: "Live dashboard",
    caseStudyUrl: "/case-studies#hitman-360"
  },
  {
    title: "LogiShield",
    type: "Logistics Disruption Prediction & Recovery Intelligence",
    category: "Full Stack",
    visual: "logishield",
    description:
      "An end-to-end logistics analytics platform for shipment-risk assessment and operational decision support. Its modules cover disruption monitoring, demand forecasting, route analysis, recovery planning and what-if simulation.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Machine Learning"],
    liveUrl: "https://logishield-eta.vercel.app/",
    repoUrl: "https://github.com/yashshelke9129-droid/Logishield",
    liveLabel: "Live application",
    caseStudyUrl: "/case-studies#logishield"
  },
  {
    title: "Digital India Dashboard",
    type: "National Data Analytics Dashboard",
    category: "Data Analytics",
    visual: "digital",
    description:
      "An interactive dashboard exploring India's digital transformation through datasets covering internet penetration, smartphone adoption, UPI transactions, digital payments, literacy growth and GDP trends.",
    tech: ["Python", "Pandas", "Plotly", "Streamlit", "Data Visualization"],
    liveUrl: "https://digital-india-dashboard-ngvazdxdbefjr2vxvg8sse.streamlit.app/",
    repoUrl: "https://github.com/yashshelke9129-droid/Digital-India-Dashboard",
    liveLabel: "Live dashboard"
  },
  {
    title: "Student Result Analysis",
    type: "Exploratory Data Analysis",
    category: "Data Analytics",
    visual: "student",
    image: "/projects/result.jpeg",
    description:
      "An exploratory analysis workflow for examining student performance, comparing academic variables and communicating patterns through statistical summaries and visualizations.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    liveUrl: "https://github.com/yashshelke9129-droid/student-result-analysis/blob/main/Result.ipynb",
    repoUrl: "https://github.com/yashshelke9129-droid/student-result-analysis",
    liveLabel: "Open notebook"
  },
  {
    title: "Iris Flower Classification",
    type: "Supervised Learning Pipeline",
    category: "Machine Learning",
    visual: "iris",
    image: "/projects/iris.png",
    description:
      "A classification workflow using the Iris dataset, with feature preparation, model training and evaluation across multiple flower classes.",
    tech: ["Scikit-learn", "Python", "Feature Engineering", "Classification"],
    liveUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification/blob/main/CodeAlpha_Iris_Flower_Classification.ipynb",
    repoUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification",
    liveLabel: "Open notebook"
  },
  {
    title: "Car Price Prediction",
    type: "Predictive Regression Model",
    category: "Machine Learning",
    visual: "car",
    image: "/projects/car.png",
    description:
      "A regression-based machine learning workflow to estimate vehicle prices, covering data preparation, feature handling, model training and evaluation.",
    tech: ["Python", "Pandas", "Scikit-learn", "Regression"],
    liveUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction/blob/main/CodeAlpha_Car_Price_Prediction.ipynb",
    repoUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction",
    liveLabel: "Open notebook"
  },
  {
    title: "Sales Forecasting System",
    type: "Forecasting & Predictive Analytics",
    category: "Data Analytics",
    visual: "sales",
    image: "/projects/sales.png",
    description:
      "A predictive workflow for examining historical sales patterns and estimating future trends to support data-informed business planning.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Forecasting"],
    liveUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction/blob/main/CodeAlpha_Sales_Prediction.ipynb",
    repoUrl: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction",
    liveLabel: "Open notebook"
  },
  {
    title: "IPL Legends Analytics",
    type: "Sports Data Intelligence",
    category: "Sports Analytics",
    visual: "ipl",
    description:
      "A cricket analytics project exploring historical IPL performance metrics, player-level comparisons and statistical patterns through visual analysis.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    liveUrl: "https://github.com/yashshelke9129-droid/IPL_Legends/blob/78354700a673d39abcad98c196e5327ae00ce96d/IPL_Legends_Analytics.ipynb",
    repoUrl: "https://github.com/yashshelke9129-droid/IPL_Legends",
    liveLabel: "Open notebook"
  }
];

const filters = ["All", "Aviation Analytics", "Full Stack", "Machine Learning", "Data Analytics", "Sports Analytics"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return dataProjects.filter((project) => {
      const matchesCategory = activeFilter === "All" || project.category === activeFilter;
      const searchable = [project.title, project.type, project.description, project.category, ...project.tech].join(" ").toLowerCase();
      return matchesCategory && (!query || searchable.includes(query));
    });
  }, [activeFilter, searchQuery]);

  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />
      <main className="projects-page">
        <section className="projects-intro">
          <p className="section-eyebrow">PORTFOLIO / SELECTED WORK</p>
          <h1>Projects that connect<br /><span className="gradient-text">data with decisions.</span></h1>
          <p>Explore analytics dashboards, machine learning workflows and full-stack data applications. Each project links to its live experience or working repository.</p>
          <div className="projects-intro-meta">
            <span><strong>09</strong> projects</span>
            <span><strong>04</strong> focus areas</span>
            <span>Built with Python and modern data tools</span>
          </div>
        </section>

        <section className="projects-controls" aria-label="Project filters">
          <div className="project-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects, tools or topics..."
              aria-label="Search projects"
            />
            {searchQuery && <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search">×</button>}
          </div>
          <div className="filter-row" role="group" aria-label="Filter by project category">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={"filter-chip" + (activeFilter === filter ? " active" : "")}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        <div className="projects-results-line">
          <span>{visibleProjects.length} PROJECT{visibleProjects.length === 1 ? "" : "S"} FOUND</span>
          <span>SELECT A PROJECT TO EXPLORE ↗</span>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.title}
                className="project-detail-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              >
                {project.image ? (
                  <div className="project-detail-image"><img src={project.image} alt={project.title + " project preview"} loading="lazy" /></div>
                ) : (
                  <div className={"project-detail-art project-detail-art-" + project.visual}>
                    <span className="project-art-label">{project.category.toUpperCase()} / PROJECT</span>
                    <strong>{project.title}</strong>
                    <span className="project-art-lines"><i /><i /><i /><i /></span>
                  </div>
                )}
                <div className="project-detail-body">
                  <div className="project-detail-meta">
                    <span>{project.category}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="project-detail-type">{project.type}</p>
                  <h2>{project.title}</h2>
                  <p className="project-detail-description">{project.description}</p>
                  <div className="project-detail-tags">
                    {project.tech.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-detail-actions">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="primary-button">{project.liveLabel} ↗</a>
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="secondary-button">Source code ↗</a>
                    {project.caseStudyUrl && <Link href={project.caseStudyUrl} className="secondary-button">Technical case study ↗</Link>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="projects-empty">
            <h2>No matching projects</h2>
            <p>Try another keyword or reset the selected category.</p>
            <button type="button" onClick={() => { setSearchQuery(""); setActiveFilter("All"); }} className="secondary-button">Clear filters</button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}