import Image from "next/image";
import worldCupImage from "@/public/images/WorldCup-System.png";
import webBotImage from "@/public/images/Web-Bot-AI-Assistant.png";

const projects = [
  { title: "Web-Bot AI Assistant", eyebrow: "AI PRODUCT / FULL-STACK", description: "A complete knowledge assistant that crawls websites, builds a searchable knowledge base, and answers questions with grounded, contextual responses.", outcome: "Turns scattered website content into an always-available support and discovery experience.", image: webBotImage, tech: ["RAG", "OpenAI", "React", "Node.js", "Python", "RabbitMQ", "PostgreSQL"], github: "https://github.com/RandRise/Web-Bot-AI-Assistant", demo: "https://drive.google.com/file/d/1cu5MBjUy1jdb5jtkSJhe1XszNX5oIvlS/view?usp=sharing", featured: true },
  { title: "WorldCup System", eyebrow: "PRODUCTION-READY PLATFORM / FULL-STACK", description: "A complete World Cup operations platform for tournament setup, live match management, knockout progression, points-only predictions, and private company leaderboards.", outcome: "Delivers the full competition lifecycle—from WC 2026 data import and live result sync to automatic prediction scoring—with tests, CI, health checks, and production-ready Docker packaging.", image: worldCupImage, tech: ["Angular", "ASP.NET Core 8", "PostgreSQL", "EF Core", "JWT / Identity", "Docker", "CI"], github: "https://github.com/RandRise/WorldCup-System", featured: false },
];

export default function Projects() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="section-heading split-heading"><div><p className="section-label">03 / Selected work</p><h2>Proof in the <span>product.</span></h2></div><p>A closer look at systems I&apos;ve designed and built across AI, product engineering, and backend architecture.</p></div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.title}>
            <div className="project-visual"><div className="browser-bar"><span /><span /><span /><b>{project.title.toLowerCase().replaceAll(" ", "-")}.app</b></div><Image src={project.image} alt={`${project.title} interface`} /></div>
            <div className="project-content">
              <div className="project-index">0{index + 1}</div><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p>
              <div className="outcome"><span>Project impact</span><p>{project.outcome}</p></div>
              <div className="project-tags">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">View source <span>↗</span></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Watch demo <span>▶</span></a>}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
