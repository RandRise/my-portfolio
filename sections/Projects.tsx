import Image from "next/image";
import type { StaticImageData } from "next/image";
import worldCupImage from "@/public/images/WorldCup-System.png";
import webBotImage from "@/public/images/Web-Bot-AI-Assistant.png";

type Project = {
  title: string;
  eyebrow: string;
  description: string;
  outcome: string;
  image?: StaticImageData;
  tech: string[];
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Website Chatbot Platform",
    eyebrow: "ACADEMIC PROJECT / PYTHON RAG APPLICATION",
    description: "Independently built most of an embeddable Python chatbot that answers visitor questions using website content. Implemented RAG with BeautifulSoup crawling, text chunking, OpenAI embeddings, and PostgreSQL/pgvector retrieval.",
    outcome: "Added Stripe Checkout and database-backed message allowances; configured responses to avoid unsupported answers.",
    image: webBotImage,
    tech: ["Python", "BeautifulSoup", "OpenAI", "RAG", "PostgreSQL", "pgvector", "Stripe Checkout"],
    github: "https://github.com/RandRise/Web-Bot-AI-Assistant",
    demo: "https://drive.google.com/file/d/1cu5MBjUy1jdb5jtkSJhe1XszNX5oIvlS/view?usp=sharing",
  },
  {
    title: "UAE Document Intelligence",
    eyebrow: "INDEPENDENT PROJECT / IN DEVELOPMENT",
    description: "Developing a prototype to extract information from English invoices and compare it with purchase orders.",
    outcome: "Added a review step so users can check extracted invoice details against the original PDF before comparison.",
    tech: ["Document Processing", "Invoice Extraction", "PDF Review", "Prototype"],
  },
  {
    title: "World Cup Employee Entertainment System",
    eyebrow: "INDEPENDENT PROJECT / EMPLOYEE ENGAGEMENT",
    description: "A match-prediction and company-leaderboard application for employee entertainment, without real-money wagers.",
    outcome: "Supplied to companies in Syria for employee engagement during the 2026 World Cup.",
    image: worldCupImage,
    tech: ["C#", ".NET", "PostgreSQL", "Match Predictions", "Company Leaderboards"],
    github: "https://github.com/RandRise/WorldCup-System",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="section-heading split-heading"><div><p className="section-label">04 / Selected projects</p><h2>Work you can <span>explore.</span></h2></div><p>Independent and academic projects, separate from my professional contribution at Nasca-Sy. Each project shows its purpose and current stage.</p></div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            {project.image ? (
              <div className="project-visual"><div className="browser-bar"><span /><span /><span /><b>Project screenshot</b></div><Image src={project.image} alt={`${project.title} interface`} /></div>
            ) : (
              <div className="project-visual document-visual">
                <p className="section-label">Prototype workflow</p>
                <div className="document-flow">
                  <div><span>01 / Extract</span><h4>English invoice details</h4><p>Document information for review</p></div>
                  <div><span>02 / Review</span><h4>Check the original PDF</h4><p>Review extracted details before comparison</p></div>
                  <div><span>03 / Developing</span><h4>Invoice &amp; purchase order</h4><p>Comparison and review workflow</p></div>
                </div>
                <p className="visual-note">Workflow overview · not a product screenshot</p>
              </div>
            )}
            <div className="project-content">
              <div className="project-index">0{index + 1}</div><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p>
              <div className="outcome"><span>Contribution &amp; context</span><p>{project.outcome}</p></div>
              <div className="project-tags">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">View source <span aria-hidden="true">↗</span></a> : <a href="mailto:randissa7@gmail.com?subject=UAE%20Document%20Intelligence">Discuss this prototype <span aria-hidden="true">↗</span></a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Watch demo <span aria-hidden="true">▶</span></a>}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
