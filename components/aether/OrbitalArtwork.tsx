type OrbitalArtworkProps = {
  className?: string;
};

export default function OrbitalArtwork({ className = "" }: OrbitalArtworkProps) {
  return (
    <svg
      className={`orbital-artwork ${className}`.trim()}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
    >
      <g className="orbit orbit--slow">
        <circle cx="300" cy="300" r="252" stroke="currentColor" strokeDasharray="1 10" />
        <circle cx="300" cy="300" r="214" stroke="currentColor" strokeOpacity="0.55" />
        <ellipse
          cx="300"
          cy="300"
          rx="252"
          ry="152"
          stroke="currentColor"
          strokeOpacity="0.5"
          transform="rotate(-28 300 300)"
        />
      </g>

      <g className="orbit orbit--reverse">
        <circle cx="300" cy="300" r="158" stroke="currentColor" strokeDasharray="72 16 2 16" />
        <path
          d="M300 118C400 118 482 200 482 300M118 300C118 200 200 118 300 118"
          stroke="currentColor"
          strokeOpacity="0.5"
        />
      </g>

      <g className="orbit-stars">
        <path d="M300 42v14M300 544v14M42 300h14M544 300h14" stroke="currentColor" />
        <circle cx="470" cy="178" r="3.5" className="orbit-node orbit-node--copper" />
        <circle cx="158" cy="414" r="2.5" className="orbit-node" />
        <circle cx="206" cy="168" r="1.5" className="orbit-node" />
      </g>
    </svg>
  );
}
