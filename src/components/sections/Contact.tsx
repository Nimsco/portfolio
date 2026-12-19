import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionArtwork } from "@/components/ui/SectionArtwork";
import { SectionField } from "@/components/ui/SectionField";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <SectionField kind="contact" />
      <div className="page-shell">
        <SectionArtwork variant="contact-title" />
        <p className="section-label">Contact</p>
        <h2 id="contact-title">Start a conversation.</h2>
        <p className="contact-intro">For opportunities and project conversations, get in touch.</p>
        <div className="contact-links">
        <a href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />{profile.email}</a>
        <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={16} aria-hidden="true" />{profile.phone}</a>
        <p><MapPin size={16} aria-hidden="true" />{profile.location}</p>
        </div>
        <CopyEmail email={profile.email} />
      </div>
    </section>
  );
}
