import Image from "next/image";
import type { Profile } from "@/content/types";
import { Container } from "@/components/ui/Container";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="py-8 md:py-16">
      <Container>
        <h2
          id="hero-heading"
          className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl"
        >
          Hero
        </h2>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            priority
            className="size-40 rounded-full object-cover md:size-48"
          />
          <div>
            <p className="font-display text-4xl font-semibold text-ink md:text-5xl">
              {profile.name}
            </p>
            <p className="mt-2 text-lg text-accent">{profile.role}</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              {profile.pitch}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {profile.ctas.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center border border-accent px-4 text-sm text-accent"
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
