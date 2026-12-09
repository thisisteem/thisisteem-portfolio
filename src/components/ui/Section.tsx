import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      data-journey={id}
      aria-labelledby={headingId}
      className="scroll-mt-8 border-t border-line py-16 md:py-24"
    >
      <Container>
        {kicker ? (
          <p className="font-mono text-xs text-accent">{kicker}</p>
        ) : null}
        <h2
          id={headingId}
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
