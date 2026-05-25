const skillCategories = [
  {
    title: "AI / LLMs",
    skills: [
      "OpenAI API",
      "RAG (Retrieval Augmented Generation)",
      "Prompt Engineering",
      "LLM Integration",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "RabbitMQ",
    ],
  },
  {
    title: "Integrations",
    skills: [
      "Stripe Payments",
      "REST APIs",
      "Webhooks",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gray-500">
            Technologies
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Skills
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8"
            >
              <h3 className="mb-6 text-xl font-bold text-white">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}