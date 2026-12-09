import Image from "next/image";
import type { Profile } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section aria-labelledby="hero-heading" className="py-16 md:py-24">
      <Container>
        <p className="font-mono text-xs text-accent">app.hero</p>
        <div className="mt-6 grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="widget-outline w-fit p-2">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority
              decoding="async"
              className="size-40 object-cover md:size-48"
            />
          </div>
          <div>
            <p className="font-mono text-sm text-accent">{profile.role}</p>
            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl"
            >
              <span className="widget-name">{profile.givenName}</span>
              <span className="mt-2 block">
                <span className="widget-name">{profile.familyName}</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink md:text-lg">
              {profile.pitch}
            </p>
            <p className="mt-4 font-mono text-sm text-muted">
              {profile.location}
            </p>
            <p className="mt-1 font-mono text-sm text-muted">
              {profile.availability}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {profile.ctas.map((cta) => (
                <ButtonLink
                  key={cta.href}
                  href={cta.href}
                  variant={cta.kind}
                  download={cta.href.endsWith(".pdf")}
                >
                  {cta.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
