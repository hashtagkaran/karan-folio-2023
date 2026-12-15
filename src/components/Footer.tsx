import { profile } from "@/content";
import { Container } from "./Container";
import { Year } from "./Year";

export function Footer() {
  return (
    <footer className="bg-ink text-[15px] text-paper/60">
      <Container className="flex flex-wrap justify-between gap-4 border-t border-paper/15 py-8">
        <p>
          © <Year /> {profile.name}
        </p>
        <p>{profile.location}</p>
        <a href={profile.resume} target="_blank" rel="noopener" className="draw hover:text-paper">
          Résumé (PDF)
        </a>
      </Container>
    </footer>
  );
}
