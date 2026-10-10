import { profile } from "@/content/profile";

export default function Hero() {
  return (
    <section id="hero" className="hero section-shell">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Available for select projects &amp; roles</div>
          <p className="hero-role">{profile.role}</p>
          <h1>AI applications.<br /><span>Connected to your business.</span></h1>
          <p className="hero-lead">
            I&apos;m Rand, an AI software engineer based in Dubai. I build website chatbots,
            backend integrations, and document-processing workflows that help people
            find information and work with existing systems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="button button-secondary" href={profile.cv} download>Download CV <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof" aria-label="Core strengths">
            <div><strong>C# + Python</strong><span>Backend &amp; AI applications</span></div>
            <div><strong>2022–2024</strong><span>Intern to software engineer</span></div>
            <div><strong>Dubai</strong><span>Open to remote</span></div>
          </div>
        </div>

        <aside className="hero-card" aria-label="Engineering focus">
          <div className="card-topline"><span>Engineering focus</span><span className="live-label">AI + BACKEND</span></div>
          <div className="focus-icon">✦</div>
          <h2>Answers grounded in your content.</h2>
          <p>OpenAI integrations, website-content retrieval, and backend features that keep conversations connected.</p>
          <div className="code-window" aria-hidden="true">
            <div className="window-dots"><i /><i /><i /></div>
            <code>website content<br /><span>→ crawl &amp; chunk</span><br /><span>→ embed &amp; retrieve</span><br /><em>→ answer with context</em></code>
          </div>
        </aside>
      </div>
    </section>
  );
}
