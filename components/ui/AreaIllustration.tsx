const points: [number, number][] = [
  [50, 12],
  [50, 16],
  [40, 19],
  [50, 18],
  [37, 26],
  [30, 37],
  [25, 39],
  [27, 45],
  [44, 68],
  [44, 76],
  [48, 48],
  [48, 54],
  [48, 56],
  [50, 38],
  [51, 32],
  [50, 34],
  [40, 22],
  [32, 44],
  [49, 57],
  [49, 39],
];
export default function AreaIllustration({
  index,
  name,
}: {
  index: number;
  name: string;
}) {
  const [x, y] = points[index];
  return (
    <svg
      className="area-illustration"
      role="img"
      aria-label={"Illustration indicating " + name}
      viewBox="0 0 100 100"
    >
      <path
        d="M50 5c-8 0-12 6-12 13s4 12 12 12 12-5 12-12S58 5 50 5Zm-7 25-16 8-7 26 8 3 11-22-3 43h10l4-27 4 27h10l-3-43 11 22 8-3-7-26-16-8"
        fill="#f4ddd5"
        stroke="#ca9e91"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx={x} cy={y} r="7" fill="#d71920" opacity=".15" />
      <circle cx={x} cy={y} r="3.5" fill="#d71920" />
    </svg>
  );
}
