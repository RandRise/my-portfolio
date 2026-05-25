const projects = [
  {
    title: "Web-Bot AI Assistant",
    description:
      "AI-powered chatbot system that crawls websites, stores knowledge, and answers user queries using Retrieval-Augmented Generation (RAG) and LLMs.",

    image: "/images/Web-Bot-AI-Assistant.png",

    tech: [
      "React",
      "Node.js",
      "Python",
      "RabbitMQ",
      "OpenAI",
      "RAG",
      "PostgreSQL",
    ],

    github: "https://github.com/RandRise/Web-Bot-AI-Assistant",
    demo: "https://drive.google.com/file/d/1cu5MBjUy1jdb5jtkSJhe1XszNX5oIvlS/view?usp=sharing",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gray-500">
            Featured Work
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Projects
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-2 hover:bg-white/10"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="mb-3 text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mb-6 text-gray-400 leading-7">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 text-sm">
                  <a
                    href={project.github}
                    target="_blank"
                    className="text-white underline underline-offset-4 hover:opacity-80"
                  >
                    GitHub →
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    className="text-gray-400 underline underline-offset-4 hover:text-white"
                  >
                    Watch Demo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}