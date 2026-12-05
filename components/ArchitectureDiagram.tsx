import styles from "./ArchitectureDiagram.module.css";

type Props = {
  alt: string;
  browser: string;
  site: string;
  backend: string;
  mail: string;
  caption: string;
};

// Caixas em um viewBox de 340 de largura: no celular o desenho fica quase em
// tamanho real, então o texto continua legível sem rolagem.
function Box({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width="116" height="44" rx="8" className={styles.box} />
      <text x={x + 58} y={y + 22} className={styles.text}>
        {label}
      </text>
    </g>
  );
}

// navegador -> Vercel e Supabase; n8n -> Supabase e Gmail
const ARROWS = ["M118 52L220 26", "M118 60L220 104", "M118 160L220 116", "M118 168L220 194"];

export default function ArchitectureDiagram({ alt, browser, site, backend, mail, caption }: Props) {
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 340 220" role="img" aria-label={alt} className={styles.svg}>
        <defs>
          <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10Z" className={styles.tip} />
          </marker>
        </defs>
        {ARROWS.map((d) => (
          <path key={d} d={d} className={styles.line} markerEnd="url(#arch-arrow)" />
        ))}
        <Box x={2} y={34} label={browser} />
        <Box x={2} y={142} label="n8n" />
        <Box x={222} y={2} label={site} />
        <Box x={222} y={88} label={backend} />
        <Box x={222} y={174} label={mail} />
      </svg>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
