/*
 * The site's logo: a basketball with a yellow arrow circling backwards, like
 * hitting rewind. The same drawing is the browser-tab icon in public/favicon.svg;
 * change both together.
 */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="-6 -6 112 112" aria-hidden="true" focusable="false">
      <g transform="translate(50 50) scale(.72) translate(-50 -50)">
        <circle cx="50" cy="50" r="40" fill="#c75000" />
        <g fill="none" stroke="#1b1f24" strokeWidth="3.6" strokeLinecap="round">
          <circle cx="50" cy="50" r="40" />
          <path d="M50 10V90M10 50H90M23 21Q47 50 23 79M77 21Q53 50 77 79" />
        </g>
      </g>
      <path d="M50 4A46 46 0 1 0 96 50" fill="none" stroke="#ffcc33" strokeWidth="8" strokeLinecap="round" />
      <path d="M96 33L84 52H108Z" fill="#ffcc33" stroke="#ffcc33" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
