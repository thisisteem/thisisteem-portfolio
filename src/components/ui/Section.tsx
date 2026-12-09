import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-line py-8 md:py-16"
    >
      <Container>
        <h2
          id={headingId}
          className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
