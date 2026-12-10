import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { Teaser } from "@/components/ui/Teaser";

export function Section({
  id,
  title,
  kicker,
  teaser,
  children,
}: {
  id: string;
  title: string;
  kicker?: string;
  teaser?: { label: string; title: string };
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      data-journey={id}
      data-widget="Column"
      data-widget-path={`Scaffold › Column › ${title}`}
      aria-labelledby={headingId}
      className="scroll-mt-8 py-8 md:py-12"
    >
      <Container>
        <Surface>
          {kicker ? (
            <p className="font-mono text-xs text-accent">{kicker}</p>
          ) : null}
          <h2
            id={headingId}
            className="reload-heading mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl"
            data-widget="Text"
            data-widget-path={`Scaffold › Column › Text`}
          >
            {title}
          </h2>
          <div className="mt-8">{children}</div>
          {teaser ? <Teaser label={teaser.label} title={teaser.title} /> : null}
        </Surface>
      </Container>
    </section>
  );
}
