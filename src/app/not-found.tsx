import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That address is not part of this site.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  const profile = getProfile();

  return (
    <main id="main" tabIndex={-1} className="py-12 md:pt-6 md:pb-24">
      <Container className="max-w-xl">
        <Surface className="page-top-surface">
          <p className="font-mono text-xs text-accent">error.404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 max-w-prose text-base leading-7 text-ink">
            That address is not part of {profile.name}&apos;s portfolio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary">
              Back to home
            </ButtonLink>
            <ButtonLink href="/#sta-friends-case-study" variant="ghost">
              View work
            </ButtonLink>
          </div>
        </Surface>
      </Container>
    </main>
  );
}
