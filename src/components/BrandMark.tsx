export function BrandMark({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  const ink = inverted ? "#FAF7F2" : "#131822";
  const gold = "#B68D40";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Custom Bespoke Fountain Nib + Signature Flourish Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="10"
          stroke={gold}
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {/* Fountain nib silhouette */}
        <path
          d="M22 8L29.5 19.5L26 27.5H18L14.5 19.5L22 8Z"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line
          x1="22"
          y1="8"
          x2="22"
          y2="18.5"
          stroke={gold}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="19.5" r="1.7" fill={gold} />
        {/* Ascending signature stroke underline */}
        <path
          d="M9.5 34C15.5 31.2 24.5 29.8 35 32.5"
          stroke={gold}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[23px] sm:text-[26px] font-semibold tracking-tight whitespace-nowrap ${
            inverted ? "text-ivory" : "text-obsidian"
          }`}
        >
          Beyond{" "}
          <span className="italic font-normal text-gold-dark dark:text-gold-light">
            <span className={inverted ? "text-gold-light" : "text-gold-dark"}>
              Alphabets
            </span>
          </span>
        </span>
        {!compact && (
          <span
            className={`text-[11.5px] sm:text-[13px] uppercase tracking-[0.09em] sm:tracking-[0.14em] mt-1 font-medium whitespace-nowrap ${
              inverted ? "text-ivory/75" : "text-graphite"
            }`}
          >
            Rahul R. Puranik • Est. 1999
          </span>
        )}
      </div>
    </div>
  );
}
