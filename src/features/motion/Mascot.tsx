type Pose = "point" | "carry" | "walk" | "lift" | "flag";

const ARMS: Record<Pose, string> = {
  point: "M20 13 L24 9 M4 13 L1 18",
  carry: "M4 14 L3 21 M20 14 L21 21",
  walk: "M4 13 L1 18 M20 13 L23 10",
  lift: "M4 13 L1 6 M20 13 L23 6",
  flag: "M20 13 L23 6 M4 13 L1 18",
};

export function Mascot({ pose }: { pose: Pose }) {
  const legs =
    pose === "walk" ? "M9 20 L6 27 M15 20 L18 27" : "M9 20 V27 M15 20 V27";

  return (
    <svg
      viewBox="-1 -1 26 32"
      width="28"
      height="36"
      aria-hidden="true"
      className="mascot-svg"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d={legs} />
        <path d={ARMS[pose]} />
        <rect
          x="4"
          y="6"
          width="16"
          height="14"
          rx="1.5"
          className="mascot-body"
        />
        <path d="M12 6 V3" />
        <circle cx="12" cy="2" r="1.2" fill="currentColor" />
        <circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none" />
        <path d="M10 16 Q12 18 14 16" />
        {pose === "carry" ? (
          <rect x="5" y="21" width="14" height="7" className="mascot-body" />
        ) : null}
        {pose === "flag" ? <path d="M23 6 V0 L18 2 L23 4" /> : null}
      </g>
    </svg>
  );
}
