// Ícones em SVG, desenhos do Lucide (lucide.dev, licença ISC). Traço na cor do texto, por isso seguem o tema.
// Substituem as setas e símbolos em caracteres (→ ↗ ⧉ ✓) nos botões.
export type IconName = 'right' | 'left' | 'up' | 'down' | 'out' | 'copy' | 'check' | 'minus'

const PATHS: Record<IconName, string[]> = {
  right: ['M5 12h14', 'm12 5 7 7-7 7'],
  left: ['m12 19-7-7 7-7', 'M19 12H5'],
  up: ['m5 12 7-7 7 7', 'M12 19V5'],
  down: ['M12 5v14', 'm19 12-7 7-7-7'],
  out: ['M7 7h10v10', 'M7 17 17 7'],
  copy: ['M8 8h12v12H8z', 'M4 16V4h12'],
  check: ['M20 6 9 17l-5-5'],
  minus: ['M5 12h14'],
}

export default function Icon({ name, size = 14, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
