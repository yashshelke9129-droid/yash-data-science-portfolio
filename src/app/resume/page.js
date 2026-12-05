import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Resume() {
  return (
    <>
      <Navbar />
      <main className="inner-page content-width resume-page">
        <header className="page-heading">
          <p className="eyebrow">RESUME</p>
          <h1>My resume.</h1>
          <p>A one-page summary of my education, technical skills, projects and certifications.</p>
          <div className="resume-actions">
            <a href="/resume.pdf" download="Yash_Harish_Shelke_Resume.pdf" className="button button-dark">Download PDF</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-action">Open in new tab ↗</a>
          </div>
        </header>
        <div className="resume-frame">
          <iframe src="/resume.pdf#view=FitH" title="Yash Harish Shelke resume preview" />
        </div>
      </main>
      <Footer />
    </>
  );
}