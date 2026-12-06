import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-identity">
            <Link href="/" className="footer-brand">YASH SHELKE<span>.</span></Link>
            <p>Data Science · Machine Learning · Analytics</p>
          </div>
          <div className="footer-links">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/certificates">Certificates</Link>
            <Link href="/resume">Resume</Link>
          </div>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:yashshelke9129@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Yash Harish Shelke</span>
          <span>Built with care and curiosity.</span>
        </div>
      </div>
    </footer>
  );
}
