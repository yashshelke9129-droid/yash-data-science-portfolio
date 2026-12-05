
"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const dataProjects = [
  {
    title: "HITMAN 360",
    linkOnly: true,
    type: "Cricket Analytics & Career Intelligence",
    description:
      "Built a full-stack cricket career intelligence dashboard for Rohit Sharma using historical Cricsheet ball-by-ball data. Explore career and format-wise batting statistics, yearly scoring trends, competition analysis, highest-scoring innings, and a searchable match-history experience. The platform uses a FastAPI backend, PostgreSQL database, and an interactive Next.js analytics interface.",
    projectUrl: "https://hitman-360-plum.vercel.app/",
    repoUrl: "https://github.com/yashshelke9129-droid/HITMAN360",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "React",
      "TypeScript",
      "Cricsheet",
      "Recharts"
    ]
  },

  {
    title: "LogiShield",
    linkOnly: true,
    description:
      "Developed an intelligent logistics platform to predict shipment delays, monitor operational disruptions, analyze route risks, and support recovery planning. Integrated demand forecasting, shipment risk prediction, route analysis, and what-if simulations into an interactive dashboard.",
    projectUrl: "https://logishield-eta.vercel.app/"
  },

  {
    title: "Digital India Dashboard",
    type: "National Data Analytics Dashboard",
    description:
      "Built a comprehensive analytics dashboard exploring India's digital transformation over the last two decades. Combined datasets covering internet penetration, smartphone adoption, UPI transactions, digital payments, literacy growth, and GDP trends to generate actionable insights through interactive visualizations and data storytelling.",
    metrics: [
      { label: "Time Span", val: "20+ Years" },
      { label: "Data Sources", val: "6+" }
    ],
    tech: [
      "Python",
      "Pandas",
      "Plotly",
      "Streamlit",
      "Data Analytics",
      "Data Visualization"
    ],
    notebook:
      "https://digital-india-dashboard-ngvazdxdbefjr2vxvg8sse.streamlit.app/",
    repo:
      "https://github.com/yashshelke9129-droid/Digital-India-Dashboard"
  },

  {
    title: "Student Result Analysis",
    type: "Exploratory Data Analysis (EDA)",
    description:
      "Conducted exhaustive statistical slicing on student batches to decipher underlying parameters determining academic success variables. Built multi-tier regression mappings to mitigate retention friction.",
    metrics: [
      { label: "Data Slices", val: "15k+ Records" },
      { label: "Variables", val: "22 Features" }
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    notebook:
      "https://github.com/yashshelke9129-droid/student-result-analysis/blob/main/Result.ipynb",
    repo:
      "https://github.com/yashshelke9129-droid/student-result-analysis"
  },

  {
    title: "Iris Flower Classification",
    type: "Supervised Learning Pipeline",
    description:
      "Evaluated high-accuracy hyperparameter loops to catalog botanical taxonomy. Handled features isolation and cross-validation matrix testing across multiclass targets.",
    metrics: [
      { label: "Model Accuracy", val: "98.6%" },
      { label: "F1 Score", val: "0.98" }
    ],
    tech: ["Scikit-Learn", "Python", "Feature Engineering", "K-Fold CV"],
    notebook:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification/blob/main/CodeAlpha_Iris_Flower_Classification.ipynb",
    repo:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification"
  },

  {
    title: "Car Price Prediction",
    type: "Predictive Regression Model",
    description:
      "Implemented a clean machine learning regression pipeline designed to accurately predict automobile market values by cleaning unstructured, high-cardinality marketplace data.",
    metrics: [
      { label: "R² Variance Score", val: "0.91" },
      { label: "MAE", val: "Low Deviation" }
    ],
    tech: ["Random Forest", "Python", "Data Wrangling", "Pandas"],
    notebook:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction/blob/main/CodeAlpha_Car_Price_Prediction.ipynb",
    repo:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction"
  },

  {
    title: "Sales Forecasting Model",
    type: "Time-Series Predictive Analytics",
    description:
      "Modeled corporate retail parameters to accurately calculate demand curves and future revenue trajectories. Managed structural components like moving averages and seasonal shifts.",
    metrics: [
      { label: "Forecast Interval", val: "Quarterly" },
      { label: "Confidence", val: "94%" }
    ],
    tech: ["Machine Learning", "Linear Models", "NumPy", "Matplotlib"],
    notebook:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction/blob/main/CodeAlpha_Sales_Prediction.ipynb",
    repo:
      "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction"
  },

  {
    title: "IPL Legends Analytics",
    type: "Sports Data Intelligence",
    description:
      "Analyzed historical IPL performance metrics to extract key success patterns and player efficacy. Utilized aggregate statistical modeling to visualize long-term consistency trends.",
    metrics: [
      { label: "Dataset Scope", val: "Historical" },
      { label: "Key Insight", val: "Efficiency" }
    ],
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    notebook:
      "https://github.com/yashshelke9129-droid/IPL_Legends/blob/78354700a673d39abcad98c196e5327ae00ce96d/IPL_Legends_Analytics.ipynb",
    repo:
      "https://github.com/yashshelke9129-droid/IPL_Legends"
  }
];

export default function Projects() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg"></div>

      <main className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto matrix-grid">

        <div className="mb-16 max-w-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-3"
          >
            Data Analytics • Machine Learning • Visualization
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black tracking-tight"
          >
            Data Science Projects
          </motion.h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {dataProjects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="premium-glass glow-card rounded-2xl p-6 flex flex-col justify-between min-h-[220px]"
            >

              {proj.linkOnly ? (

                <div className="flex flex-col flex-1 justify-between gap-6">

                  <div>
                    {proj.type && (
                      <span className="inline-flex text-xs font-mono px-3 py-1 mb-4 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-full">
                        {proj.type}
                      </span>
                    )}

                    <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">
                      {proj.title}
                    </h2>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {proj.description}
                    </p>

                    {proj.tech && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {proj.tech.map((technology) => (
                          <span
                            key={technology}
                            className="text-[11px] font-medium bg-slate-900 text-slate-300 px-2.5 py-1 rounded-md border border-slate-800"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={proj.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center bg-cyan-500 hover:bg-cyan-400 text-[#020617] text-xs font-bold py-3 rounded-xl transition-all tracking-wider uppercase"
                    >
                      {proj.title === "HITMAN 360" ? "Live Dashboard" : "Visit Project"}
                    </a>

                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center bg-transparent hover:bg-white/5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-bold py-3 rounded-xl transition-all tracking-wider uppercase"
                      >
                        Source Code
                      </a>
                    )}
                  </div>

                </div>

              ) : (

                // Existing Project Cards
                <>
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4">

                      <span className="text-xs font-mono px-3 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-full">
                        {proj.type}
                      </span>

                      <div className="flex gap-4">
                        {proj.metrics.map((m) => (
                          <div key={m.label} className="text-right">
                            <p className="text-[10px] uppercase tracking-wider text-slate-500">
                              {m.label}
                            </p>

                            <p className="text-sm font-bold font-mono text-emerald-400">
                              {m.val}
                            </p>
                          </div>
                        ))}
                      </div>

                    </div>

                    <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">
                      {proj.title}
                    </h2>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {proj.description}
                    </p>
                  </div>

                  <div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium bg-slate-900 text-slate-300 px-2.5 py-1 rounded-md border border-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">

                      <a
                        href={proj.notebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-cyan-500 hover:bg-cyan-400 text-[#020617] text-xs font-bold py-3 rounded-xl transition-all tracking-wider uppercase"
                      >
                        {proj.title === "Digital India Dashboard"
                          ? "Live Dashboard"
                          : "Analyze Notebook"}
                      </a>

                      <a
                        href={proj.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-transparent hover:bg-white/5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-bold py-3 rounded-xl transition-all tracking-wider uppercase"
                      >
                        Source Code
                      </a>

                    </div>
                  </div>
                </>
              )}

            </motion.div>
          ))}

        </div>
      </main>
    </>
  );
}
