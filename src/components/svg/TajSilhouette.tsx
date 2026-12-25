/**
 * Clean architectural Taj Mahal silhouette SVG for dark skies (S8 Rose Dusk & S11 Moonlight).
 * Zero rectangular white-sky edge — sits seamlessly on any gradient sky with crisp reflection.
 */
export function TajSilhouette({
  fill = '#F7F2E7',
  opacity = 0.86,
  className = '',
}: {
  fill?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 360 140" fill="none" className={className} aria-hidden="true">
      <g fill={fill} fillOpacity={opacity}>
        {/* Raised marble plinth */}
        <rect x="26" y="128" width="308" height="12" rx="1" />
        {/* Outer left & right slender minarets */}
        <rect x="44" y="54" width="7" height="74" />
        <path d="M41 54 L54 54 L47.5 42 Z" />
        <rect x="309" y="54" width="7" height="74" />
        <path d="M306 54 L319 54 L312.5 42 Z" />
        {/* Inner flanking minarets */}
        <rect x="86" y="68" width="5.5" height="60" />
        <path d="M84 68 L93.5 68 L88.75 59 Z" />
        <rect x="268.5" y="68" width="5.5" height="60" />
        <path d="M266.5 68 L276 68 L271.25 59 Z" />
        {/* Main mausoleum block */}
        <rect x="112" y="76" width="136" height="52" />
        {/* Flanking chhatri domes */}
        <path d="M126 76 C126 60, 148 60, 148 76 Z" />
        <rect x="136.2" y="56" width="1.6" height="5" />
        <path d="M212 76 C212 60, 234 60, 234 76 Z" />
        <rect x="222.2" y="56" width="1.6" height="5" />
        {/* Central drum & onion dome */}
        <rect x="156" y="64" width="48" height="14" />
        <path d="M150 64 C148 40, 166 26, 180 14 C194 26, 212 40, 210 64 Z" />
        {/* Spire finial */}
        <rect x="179.2" y="4" width="1.6" height="12" />
        <circle cx="180" cy="7" r="2.2" />
      </g>
      {/* Subtle carved pishtaq arch recess */}
      <path d="M164 128 L164 98 C164 86, 174 82, 180 78 C186 82, 196 86, 196 98 L196 128 Z" fill="#102E33" fillOpacity="0.42" />
      <path d="M128 128 L128 106 C128 98, 134 95, 138 93 C142 95, 148 98, 148 106 L148 128 Z" fill="#102E33" fillOpacity="0.34" />
      <path d="M212 128 L212 106 C212 98, 218 95, 222 93 C226 95, 232 98, 232 106 L232 128 Z" fill="#102E33" fillOpacity="0.34" />
    </svg>
  );
}
