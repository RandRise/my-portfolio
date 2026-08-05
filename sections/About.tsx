const values = [
  ["01", "Product-minded", "I connect technical decisions to the business outcome and the people using the product."],
  ["02", "Built to scale", "Clean architecture, reliable integrations, and systems that are ready to grow beyond a demo."],
  ["03", "Clear collaboration", "Direct communication, visible progress, and thoughtful trade-offs from brief to delivery."],
];

export default function About() {
  return (
    <section id="about" className="section-shell about-section">
      <div className="section-heading split-heading">
        <div><p className="section-label">01 / About</p><h2>Engineering with<br /><span>purpose.</span></h2></div>
        <p>I&apos;m Rand, an engineer who works across AI, backend, and frontend to build cohesive digital products—not disconnected pieces of technology.</p>
      </div>
      <div className="value-grid">
        {values.map(([number, title, text]) => (
          <article className="value-card" key={title}>
            <span>{number}</span><h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
