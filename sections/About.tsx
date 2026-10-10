const values = [
  ["01", "Content-grounded AI", "Website crawling, embeddings, and retrieval to help visitors find answers in a site's own content."],
  ["02", "Connected backends", "OpenAI integration, RabbitMQ message handling, and conversation history in a professional .NET chatbot product."],
  ["03", "Reviewable workflows", "An invoice-processing prototype with a review step for checking extracted details against the original PDF."],
];

export default function About() {
  return (
    <section id="about" className="section-shell about-section">
      <div className="section-heading split-heading">
        <div><p className="section-label">01 / About</p><h2>Engineering with<br /><span>purpose.</span></h2></div>
        <p>I&apos;m an AI software engineer with a BSc in Software Engineering. At Nasca-Sy,
          I progressed from an internship to an employed engineering role, contributing
          to a .NET chatbot product. My independent and academic work explores Python
          RAG applications, document processing, and employee-engagement software.</p>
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
