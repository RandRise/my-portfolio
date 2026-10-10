const skillCategories = [
  { number: "01", title: "AI", description: "RAG and LLM applications that retrieve relevant content before generating an answer.", skills: ["Python", "OpenAI APIs", "RAG", "Embeddings", "pgvector"] },
  { number: "02", title: "Backend", description: "Connecting AI features to existing application workflows.", skills: ["C#", ".NET", "Node.js", "PostgreSQL", "RabbitMQ", "API Integration"] },
  { number: "03", title: "Web", description: "Website crawling, embeddable chatbots, and website-owner plans.", skills: ["React", "BeautifulSoup", "Website Chatbot Integration", "Stripe Checkout"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell skills-section">
      <div className="section-heading"><p className="section-label">03 / Skills</p><h2>AI features. <span>Backend foundations.</span></h2><p className="section-intro">Technologies and application features from my professional work, projects, and training.</p></div>
      <div className="skills-list">
        {skillCategories.map((category) => (
          <article className="skill-row" key={category.title}>
            <span className="skill-number">{category.number}</span>
            <div><h3>{category.title}</h3><p>{category.description}</p></div>
            <div className="skill-tags">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
