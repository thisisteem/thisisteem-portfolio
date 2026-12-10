export function StaIosChrome() {
  return (
    <>
      <span className="sta-status-bar" aria-hidden="true">
        <span className="sta-status-time">9:41</span>
        <span className="sta-dynamic-island" />
        <span className="sta-status-icons" />
      </span>
      <span className="sta-home-indicator" aria-hidden="true" />
    </>
  );
}

export function StaAndroidChrome() {
  return (
    <>
      <span
        className="sta-status-bar sta-status-bar--android"
        aria-hidden="true"
      >
        <span className="sta-status-time">9:41</span>
        <span className="sta-phone-hole" aria-hidden="true" />
        <span className="sta-android-icons" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </span>
      <span className="sta-android-nav" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </>
  );
}

export function StaBrowserChrome() {
  return (
    <div className="sta-browser-bar" aria-hidden="true">
      <span className="sta-browser-dot sta-browser-dot--close" />
      <span className="sta-browser-dot sta-browser-dot--min" />
      <span className="sta-browser-dot sta-browser-dot--max" />
      <span className="sta-browser-tab">STA Friends</span>
    </div>
  );
}
