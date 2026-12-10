export function SiteBackground() {
  return (
    <div className="site-bg no-print" aria-hidden="true">
      <div className="site-bg-grid" />
      <div className="site-bg-pointer-halo" />
      <div className="site-bg-grid-lit" />
      <div className="site-bg-par site-bg-par--a">
        <div className="site-bg-lean" data-bg-lean="a">
          <div className="site-bg-glow site-bg-glow--a" />
        </div>
      </div>
      <div className="site-bg-par site-bg-par--b">
        <div className="site-bg-lean" data-bg-lean="b">
          <div className="site-bg-glow site-bg-glow--b" />
        </div>
      </div>
      <div className="site-bg-par site-bg-par--c">
        <div className="site-bg-lean" data-bg-lean="c">
          <div className="site-bg-glow site-bg-glow--c" />
        </div>
      </div>
    </div>
  );
}
