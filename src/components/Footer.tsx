"use client";

import { ArrowUp, Mail } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: IconBrandGithub, href: "https://github.com/danyirfansyah", label: "GitHub" },
  { icon: IconBrandLinkedin, href: "https://www.linkedin.com/in/dany-irfansyah/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:danyirfansyah23@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#" className="text-lg font-semibold tracking-tight text-snow">
              Dany<span className="text-gradient">.dev</span>
            </a>
            <p className="text-mist text-xs mt-1">Building digital experiences with care and craftsmanship.</p>
          </div>

          <nav className="flex items-center gap-6">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="text-mist hover:text-snow text-xs transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-mist hover:text-snow hover:bg-white/10 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-mist/70 text-xs">
            © {new Date().getFullYear()} Dany Irfansyah. Built with Next.js &amp; Tailwind CSS.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-mist hover:text-snow text-xs transition-colors"
          >
            Back to top
            <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center">
              <ArrowUp size={12} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
