const skillCategories = [
  { number: "01", title: "AI systems", description: "Assistants that retrieve, reason, and respond with useful context.", skills: ["OpenAI API", "RAG", "LangChain", "Prompt Engineering", "Vector Search", "LoRA / QLoRA"] },
  { number: "02", title: "Backend engineering", description: "Reliable services and integrations designed around real workflows.", skills: ["Python", "Node.js", "ASP.NET Core", "PostgreSQL", "RabbitMQ", "REST APIs"] },
  { number: "03", title: "Product frontend", description: "Responsive interfaces that make complex products feel simple.", skills: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "UX Thinking"] },
  { number: "04", title: "Delivery & integrations", description: "The practical infrastructure that turns code into a working product.", skills: ["Docker", "GitHub Actions", "Stripe", "Webhooks", "JWT", "Entity Framework"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell skills-section">
      <div className="section-heading"><p className="section-label">02 / Expertise</p><h2>From intelligence to <span>interface.</span></h2><p className="section-intro">A cross-functional toolkit for shipping complete, dependable products.</p></div>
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
