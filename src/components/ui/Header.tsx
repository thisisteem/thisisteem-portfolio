import { Container } from "@/components/ui/Container";
import { NAV_ITEMS } from "@/lib/site";

export function Header({ name }: { name: string }) {
  return (
    <header className="border-b border-line">
      <Container>
        <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-lg font-semibold text-ink">{name}</p>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-2 text-sm text-muted hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
