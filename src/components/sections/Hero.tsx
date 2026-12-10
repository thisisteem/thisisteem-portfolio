import Image from "next/image";
import type { CSSProperties } from "react";
import type { Profile } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { Teaser } from "@/components/ui/Teaser";
import { FlutterCounter } from "@/features/motion/FlutterCounter";
import { HERO_PHASE_SYNC_SCRIPT } from "@/lib/hero-critical-css";

function NameLetters({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from(text).map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="hero-letter"
          style={{ "--i": String(index) } as CSSProperties}
        >
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="hero"
      data-hero=""
      data-hero-phase="boot"
      suppressHydrationWarning
      data-journey="hero"
      data-widget="Scaffold"
      data-widget-path="Scaffold"
      aria-labelledby="hero-heading"
      className="hero-section relative py-8 md:py-12"
    >
      <span className="hero-wave" aria-hidden="true" />
      <Container>
        <Surface>
          <div className="hero-layout mt-2 grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
            <div className="hero-run-log" aria-hidden="true">
              <p className="hero-log-line" data-log="run">
                $ flutter run -d chrome
              </p>
              <p className="hero-log-line" data-log="launch">
                Launching lib/main.dart…
              </p>
              <p className="hero-log-line" data-log="reload">
                Performing hot reload…
              </p>
              <p className="hero-log-line" data-log="done">
                Reloaded 1 of 1 libraries in{" "}
                <span data-reload-ms className="hero-reload-ms" />
              </p>
            </div>
            <div
              className="hero-photo-col hero-widget widget-outline w-40 shrink-0 p-2 md:w-48"
              data-widget="Image"
              data-widget-path="Scaffold › Column › Image"
            >
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={profile.photo.width}
                height={profile.photo.height}
                priority
                decoding="async"
                sizes="(min-width: 768px) 192px, 160px"
                className="block h-40 w-40 object-cover md:h-48 md:w-48"
              />
            </div>
            <div
              className="hero-copy-col hero-widget relative"
              data-widget="Column"
              data-widget-path="Scaffold › Column"
            >
              <p
                className="hero-widget w-fit font-mono text-sm text-accent"
                data-widget="Text"
                data-widget-path="Scaffold › Column › Text"
              >
                {profile.role}
              </p>
              <h1
                id="hero-heading"
                className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl"
              >
                <span className="sr-only">{profile.name}</span>
                <span className="hero-name-a widget-name">
                  <NameLetters text={profile.givenName} />
                </span>
                <span className="mt-2 block">
                  <span className="hero-name-b widget-name">
                    <NameLetters text={profile.familyName} />
                  </span>
                </span>
              </h1>
              <aside className="hero-code-card" aria-hidden="true">
                <pre>
                  <span className="diff-del">{`- Text('Hello, World!')`}</span>
                  <span className="diff-add">{`+ Text('${profile.name}')`}</span>
                </pre>
                <span className="hero-keycap">
                  <kbd>r</kbd>
                </span>
              </aside>
              <p
                className="hero-widget mt-6 max-w-xl text-base leading-7 text-ink md:text-lg"
                data-widget="Text"
                data-widget-path="Scaffold › Column › Text"
              >
                {profile.pitch}
              </p>
              <p className="hero-widget mt-4 w-fit font-mono text-sm text-muted">
                {profile.location}
              </p>
              <p className="hero-widget mt-1 w-fit font-mono text-sm text-muted">
                {profile.availability}
              </p>
              <div
                className="hero-widget mt-8 flex flex-wrap gap-3"
                data-widget="Row"
                data-widget-path="Scaffold › Column › Row"
              >
                {profile.ctas.map((cta) => (
                  <span
                    key={cta.href}
                    className="hero-button-shell hero-widget"
                    data-widget="Button"
                    data-widget-path="Scaffold › Column › Row › Button"
                  >
                    <ButtonLink
                      href={cta.href}
                      variant={cta.kind}
                      className="hero-widget w-full"
                      download={cta.href.endsWith(".pdf")}
                    >
                      {cta.label}
                    </ButtonLink>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <FlutterCounter className="hero-counter-widget hero-widget" />
          <Teaser label="STA Friends" title="STA Friends" />
        </Surface>
      </Container>
      <script dangerouslySetInnerHTML={{ __html: HERO_PHASE_SYNC_SCRIPT }} />
    </section>
  );
}
