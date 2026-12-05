import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <Link href="/" className="site-wordmark">yash<span>shelke</span></Link>
        <p>Data Science · Computer Science · Mumbai</p>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:yashshelke9129@gmail.com">Email</a>
        </div>
        <small>© {new Date().getFullYear()} Yash Harish Shelke</small>
      </div>
    </footer>
  );
}