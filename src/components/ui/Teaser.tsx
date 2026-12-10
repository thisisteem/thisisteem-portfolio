export function Teaser({ label, title }: { label: string; title: string }) {
  return (
    <p className="section-teaser">
      <span className="section-teaser-label">{`↓ next: ${label}`}</span>
      <span className="section-teaser-title">{title}</span>
    </p>
  );
}
