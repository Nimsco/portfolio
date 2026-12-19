import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-name" href="#top">{profile.name}</a>
      <span className="footer-credit">Designed using Design Lounge</span>
      <a className="footer-email" href={profile.portfolioRepository} target="_blank" rel="noreferrer">Portfolio on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
      <a className="footer-email" href={`mailto:${profile.email}`}>
        Say hello <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </footer>
  );
}
