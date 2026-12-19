import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-name" href="#top">
        <svg className="footer-mark" viewBox="0 0 40 40" aria-hidden="true" fill="none">
          <path d="M20 3 36 12 20 21 4 12Z M4 12v16l16 9 16-9V12 M20 21v16" />
          <path className="footer-mark-line" d="M4 20 20 29 36 20" />
        </svg>
        {profile.name}
      </a>
      <span className="footer-credit">Designed using Design Lounge</span>
      <a className="footer-email" href={profile.portfolioRepository} target="_blank" rel="noreferrer">Portfolio on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
      <a className="footer-email" href={`mailto:${profile.email}`}>
        Say hello <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </footer>
  );
}
