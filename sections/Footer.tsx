export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Rand Issa. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm">
          <a
            href="https://github.com/RandRise"
            target="_blank"
            className="text-gray-400 hover:text-white"
          >
            GitHub
          </a>

          <a
            href="mailto:randissa7@gmail.com"
            className="text-gray-400 hover:text-white"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/randissa/"
            target="_blank"
            className="text-gray-400 hover:text-white"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}