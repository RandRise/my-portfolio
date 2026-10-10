import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer id="contact" className="footer-shell">
      <div className="footer-main">
        <p className="section-label">Have a project or role in mind?</p>
        <h2>Let&apos;s build something<br /><span>that matters.</span></h2>
        <p className="contact-intro">Based in Dubai. Open to freelance projects and engineering roles in AI applications and backend development.</p>
        <a className="footer-email" href="mailto:randissa7@gmail.com">randissa7@gmail.com <span aria-hidden="true">↗</span></a>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} Rand Issa</p><div><a href="https://github.com/RandRise" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/randissa/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.cv} download>Download CV ↓</a></div><a href="#hero">Back to top ↑</a></div>
    </footer>
  );
}
