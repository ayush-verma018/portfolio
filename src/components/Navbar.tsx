import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Highlights", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#E4E8E1] bg-[#F6F6F0]/90 backdrop-blur-xl">
      <nav className="container-width flex h-[76px] items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-[#202923]">
          ayush<span className="text-[#315C48]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#626E65] transition-colors hover:text-[#315C48]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="navbar-cta">
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#315C48] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#E4E8E1] bg-[#F6F6F0] px-6 py-5 md:hidden">
          <div className="container-width flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#46564B] transition-colors hover:text-[#315C48]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
