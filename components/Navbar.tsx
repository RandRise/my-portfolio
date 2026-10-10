const links = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#projects" },
];

export default function Navbar() {
  return (
    <nav className="nav-shell" aria-label="Primary navigation">
      <div className="nav-inner">
        <a href="#hero" className="brand" aria-label="Rand Issa, home">
          <span className="brand-mark">RI</span>
          <span>Rand Issa</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.name} href={link.href}>{link.name}</a>
          ))}
        </div>

        <a className="nav-cta" href="mailto:randissa7@gmail.com">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}
