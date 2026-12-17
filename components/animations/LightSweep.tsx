import { useId } from "react";

// The same path drives the travelling highlight and its faint wake.
export default function LightSweep() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const track = "M -40 855 C 210 910 178 335 440 317 S 790 604 1060 16";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 900"
      preserveAspectRatio="none"
      className="sweep"
    >
      <defs>
        <linearGradient id={id + "ink"} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a1434d" stopOpacity=".15" />
          <stop offset=".45" stopColor="#fff9cd" />
          <stop offset="1" stopColor="#fff6e7" />
        </linearGradient>
        <radialGradient id={id + "halo"}>
          <stop stopColor="#fffbd2" />
          <stop offset="1" stopOpacity="0" stopColor="#ffc782" />
        </radialGradient>
      </defs>
      <g fill="none" stroke={`url(#${id}ink)`}>
        {Array.from({ length: 7 }, (_, n) => (
          <path
            key={n}
            d={track}
            pathLength="100"
            opacity={n === 0 ? 0.9 : 0.28}
            strokeWidth={n === 0 ? 2 : 1}
            transform={`translate(${-n * 4},${n * 7})`}
            style={{ animationDelay: n * 0.09 + "s" }}
          />
        ))}
      </g>
      <g className="glint">
        <circle r="66" fill={`url(#${id}halo)`} />
        <path
          d="M0 -26Q1 -2 22 0Q1 2 0 26Q-1 2 -22 0Q-1 -2 0 -26"
          fill="#fff"
        />
        <animateMotion
          path={track}
          dur="6s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;1"
          keySplines=".3 0 .5 1"
        />
      </g>
    </svg>
  );
}
