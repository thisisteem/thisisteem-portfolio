import type { Profile } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Contact({ profile }: { profile: Profile }) {
  return (
    <Section id="contact" title="Contact">
      <p className="font-display text-2xl text-ink">{profile.releaseLine}</p>
      <p className="mt-4 text-base text-muted">{profile.availability}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-accent px-4 text-sm text-accent"
        >
          {profile.email}
        </a>
        <a
          href={profile.cv.href}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-accent px-4 text-sm text-accent"
        >
          {profile.cv.label}
        </a>
      </div>
    </Section>
  );
}
