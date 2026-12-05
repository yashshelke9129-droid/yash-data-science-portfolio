"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const credentialRegistry = [
  {
    title: "Intro to Data Science",
    issuer: "Foundational Analytics Matrix",
    scope:
      "Core exploration tracking, programmatic extraction syntax, feature matrices logic, and foundational distribution distributions analytics.",
    icon: "📊",
    pdfPath: "/certificates/intro-to-ds.pdf",
  },

  {
    title: "Data Science Internship",
    issuer: "CodeAlpha Virtual Deployment Program",
    scope:
      "Engineered production predictive layers, completed exploratory notebook documentation, and managed end-to-end data pipelines.",
    icon: "🔬",
    pdfPath: "/certificates/internship.pdf",
  },

  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group × Forage",
    scope:
      "Completed Tata Group's Data Visualisation Job Simulation. Developed practical skills in framing business scenarios, selecting effective visualizations, creating impactful dashboards, and communicating business insights for executive decision-making.",
    icon: "📊",
    pdfPath: "/certificates/Tata-DV.pdf",
  },

  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group × Forage",
    scope:
      "Completed Tata Group's GenAI Powered Data Analytics Job Simulation. Performed exploratory data analysis, risk profiling, AI-powered delinquency prediction, business reporting, data storytelling, and implemented an AI-driven collections strategy using real-world business scenarios.",
    icon: "🤖",
    pdfPath: "/certificates/Tata-GenAI.pdf",
  },

  {
    title: "IBM Data Science 101",
    issuer: "IBM Developer Skills Network & Cognitive Class",
    scope:
      "Successfully completed IBM Data Science 101 (DS0101EN), gaining foundational knowledge in data science methodologies, data analysis, machine learning concepts, data visualization, and real-world applications of data-driven decision making.",
    icon: "🏆",
    pdfPath: "/certificates/IBM-DS101.pdf",
  },

  {
    title: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network & Cognitive Class",
    scope:
      "Built strong foundations in Python programming including data structures, loops, functions, conditionals, file handling, and practical applications for data science and analytics.",
    icon: "🐍",
    pdfPath: "/certificates/IBM-DS-for-Python.pdf",
  },

  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM Developer Skills Network & Cognitive Class",
    scope:
      "Successfully completed SQL and Relational Databases 101 (DB0101EN), gaining practical knowledge of relational database concepts, ER modeling, primary and foreign keys, normalization, SQL queries, joins, constraints, database design principles, and hands-on database management skills.",
    icon: "🗄️",
    pdfPath: "/certificates/SQL-101.pdf",
  },

  {
    title: "R for Data Science",
    issuer: "IBM Developer Skills Network & Cognitive Class",
    scope:
      "Learned R programming for statistical analysis, data visualization, exploratory data analysis, and modern data science workflows used in real-world analytical projects.",
    icon: "📈",
    pdfPath: "/certificates/IBM-DS-for-R.pdf",
  },

  {
    title: "Getting Started with Data",
    issuer: "IBM SkillsBuild",
    scope:
      "Completed IBM SkillsBuild's Getting Started with Data program, covering foundational data concepts, data literacy, data-driven decision making, and introductory analytics skills essential for modern data science workflows.",
    icon: "📚",
    pdfPath: "/certificates/IBM-SkillsBuild-Data.pdf",
  },

  {
    title: "Associate Data Scientist",
    issuer: "DataCamp Certification Program",
    scope:
      "Certified as an Associate Data Scientist by DataCamp, demonstrating proficiency in data cleaning, statistical analysis, machine learning fundamentals, visualization, and business-focused data problem solving.",
    icon: "🚀",
    pdfPath: "/certificates/DS-DataCamp.pdf",
  },
];

export default function Certificates() {
  return (
    <>
      <Navbar />

      <div className="mesh-bg"></div>

      <main className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto matrix-grid text-white">
        <div className="mb-16 text-center md:text-left">
          <p className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-3">
            Verified Competence
          </p>

          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            Industry & Research Credentials
          </h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {credentialRegistry.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.15,
                duration: 0.5,
              }}
              className="premium-glass rounded-2xl p-8 flex flex-col justify-between glow-card relative overflow-hidden"
            >
              <div>
                <div className="text-4xl mb-6 bg-slate-900 w-14 h-14 flex items-center justify-center rounded-xl border border-slate-800">
                  {cert.icon}
                </div>

                <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">
                  {cert.title}
                </h2>

                <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-4">
                  {cert.issuer}
                </p>

                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {cert.scope}
                </p>
              </div>

              <a
                href={cert.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center block bg-slate-900 hover:bg-white text-white hover:text-[#020208] text-xs font-mono font-bold py-3.5 rounded-xl transition-all border border-slate-800 hover:border-white tracking-widest uppercase"
              >
                Verify Secure Credential
              </a>
            </motion.div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}