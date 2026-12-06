import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div>
            <Link href="/" className="footer-brand">YASH<span>/</span>DATA</Link>
            <p>Building practical data projects with curiosity and purpose.</p>
          </div>
          <div className="footer-links">
            <Link href="/projects">Projects</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/about">About</Link>
            <Link href="/resume">Resume</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:yashshelke9129@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Yash Harish Shelke</span>
          <span>Designed & built with care.</span>
        </div>
      </div>
    </footer>
  );
}