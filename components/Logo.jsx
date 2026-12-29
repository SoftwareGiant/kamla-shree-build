/* Lotus drawn as steel: a portal frame at the centre, two sheet petals each side. */
export function Mark({ size = 44, color = 'var(--red)', cut = 'transparent' }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 64 48" aria-hidden="true">
      <path fill={color} d="M32 1 43 13v27h-6V20l-5-5.500L27 20v20h-6V13Z" />
      <path fill={color} d="M8 13 18 21v19h-2.500L8 31Z M56 13 46 21v19h2.500L56 31Z" />
      <path fill={color} d="M0 27l5.500 5 6 8H7L0 34Z M64 27l-5.500 5-6 8H57l7-6Z" />
      <path fill={color} d="M7 43h50v4H7Z" />
    </svg>
  );
}
export default function Logo({ light }) {
  return (
    <span className="logo">
      <Mark color={light ? '#fff' : undefined} />
      <span><b>Kamla Shree</b><span>Build</span></span>
    </span>
  );
}
