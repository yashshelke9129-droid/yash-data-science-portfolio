import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Resume() {
  return (
    <>
      <Navbar />
      <main className="inner-page page-container resume-page">
        <header className="inner-hero resume-hero">
          <p className="section-kicker">CAREER / RÉSUMÉ</p>
          <h1>Experience, skills<br /><em>and education.</em></h1>
          <p className="inner-lede">A concise overview of my education, technical toolkit, projects and certifications.</p>
          <div className="resume-actions">
            <a href="/resume.pdf" download="Yash_Harish_Shelke_Resume.pdf" className="button button-primary">Download résumé <span>↓</span></a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="button button-outline">Open PDF <span>↗</span></a>
          </div>
        </header>
        <section className="resume-preview" aria-label="Resume PDF preview">
          <div className="resume-preview-header">
            <span>YASH HARISH SHELKE — RÉSUMÉ</span>
            <span>PDF DOCUMENT</span>
          </div>
          <iframe src="/resume.pdf#view=FitH" title="Yash Harish Shelke résumé preview" />
        </section>
      </main>
      <Footer />
    </>
  );
}
