export default function Hero() {
  return (
    <section id="hero" className="hero section-shell">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Available for select projects &amp; roles</div>
          <h1>I turn complex ideas into <span>intelligent products.</span></h1>
          <p className="hero-lead">
            AI &amp; Full-Stack Engineer building production-ready assistants, scalable backends, and polished web experiences—from first concept to working product.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="button button-secondary" href="mailto:randissa7@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-proof" aria-label="Core strengths">
            <div><strong>2+</strong><span>Years building</span></div>
            <div><strong>AI + Web</strong><span>End-to-end delivery</span></div>
            <div><strong>Dubai</strong><span>Open to remote</span></div>
          </div>
        </div>

        <aside className="hero-card" aria-label="Engineering focus">
          <div className="card-topline"><span>Currently focused on</span><span className="live-label">LIVE</span></div>
          <div className="focus-icon">✦</div>
          <h2>Useful AI, built for the real world.</h2>
          <p>RAG pipelines, LLM integrations, event-driven services, and interfaces people actually enjoy using.</p>
          <div className="code-window" aria-hidden="true">
            <div className="window-dots"><i /><i /><i /></div>
            <code><b>const</b> product = <span>await</span> build({'{'}<br />&nbsp;&nbsp;intelligence: <em>true</em>,<br />&nbsp;&nbsp;reliability: <em>true</em>,<br />&nbsp;&nbsp;experience: <em>&quot;polished&quot;</em><br />{'}'});</code>
          </div>
        </aside>
      </div>
    </section>
  );
}
