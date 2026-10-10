export default function Experience() {
  return (
    <section id="experience" className="section-shell experience-section">
      <div className="section-heading split-heading">
        <div><p className="section-label">02 / Experience</p><h2>Learning.<br /><span>Contributing. Building.</span></h2></div>
        <p>Professional experience in a .NET website-chatbot product, followed by independent projects in AI applications and backend development.</p>
      </div>
      <article className="experience-card">
        <div className="experience-meta">
          <p className="section-label">2022–2024 · Syria</p>
          <h3>Nasca-Sy</h3>
          <p>Intern to Software Engineer</p>
        </div>
        <div className="experience-detail">
          <p>Progressed from an internship covering React, Node.js, .NET, and relational databases into an employed Software Engineer role contributing to the chatbot product.</p>
          <ul>
            <li>Developed OpenAI integration so visitors could get answers based on company website content.</li>
            <li>Contributed RabbitMQ message handling and conversation-history features, allowing returning visitors to read earlier exchanges.</li>
          </ul>
          <div className="skill-tags"><span>C# / .NET</span><span>OpenAI</span><span>RabbitMQ</span><span>Conversation History</span></div>
        </div>
      </article>
      <div className="education-grid">
        <article><p className="section-label">Education</p><h3>BSc Software Engineering</h3><p>International University for Science and Technology, Syria · 2024</p></article>
        <article><p className="section-label">Further training</p><h3>LLM Engineering</h3><p>Master AI, Large Language Models and Agents · Udemy · September 2025</p></article>
        <article><p className="section-label">Languages</p><h3>Arabic &amp; English</h3><p>Arabic: native · English: fluent</p></article>
      </div>
    </section>
  );
}
