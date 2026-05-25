export default function Hero() {
  return (
    <section
      id="hero"
      className="flex items-center justify-center px-6 py-28 text-white"
    >
      <div className="mb-12 max-w-6xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-500">
          Software Engineer
        </p>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Building intelligent applications with AI and modern web technologies.
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
          I build AI-powered products and intelligent systems using Python and LLM integration. With a strong backend foundation, I specialize in designing and developing AI chatbots, event-driven architectures, and database management. I am passionate about leveraging cutting-edge technologies to create innovative solutions that drive impact.  
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="rounded-2xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-105">
            View Projects
          </button>

          <button className="rounded-2xl border border-white/10 px-6 py-3 font-semibold transition hover:bg-white/10">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}