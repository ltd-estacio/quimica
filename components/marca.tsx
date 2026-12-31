/** Marca: um Q que é um balão de laboratório. O gargalo é a perna da letra. Desenho em docs/marca, gerado por scripts/marca.py. */
export const CORPO = "M192.2 151.2A92 92 0 1 0 151.2 192.2L172.9 213.9L213.9 172.9ZM165.7 147.3A67 67 0 1 0 147.3 165.7L184.2 202.6L202.6 184.2Z";
export const LABIO = "M225.6 169.0L227.0 170.5A7.5 7.5 0 0 1 227.0 181.1L181.1 227.0A7.5 7.5 0 0 1 170.5 227.0L169.0 225.6A7.5 7.5 0 0 1 169.0 215.0L215.0 169.0A7.5 7.5 0 0 1 225.6 169.0Z";
export const LIQUIDO = "M53.1 106A57 57 0 1 0 166.9 106C144 88 130 92 110 106C90 120 74 120 53.1 106Z";
export const BOLHAS = "M129 70A11 11 0 1 1 107 70A11 11 0 1 1 129 70ZM97.5 82A7.5 7.5 0 1 1 82.5 82A7.5 7.5 0 1 1 97.5 82Z";
export function Simbolo({ className, cor = "currentColor", liquido = "#f15f25", bolha = "#ffae00" }: { className?: string; cor?: string; liquido?: string; bolha?: string }) { return <svg viewBox="0 0 256 256" className={className} aria-hidden><path fill={cor} fillRule="evenodd" d={CORPO} /><path fill={cor} d={LABIO} /><path className="marca-liquido" fill={liquido} d={LIQUIDO} /><path className="marca-bolhas" fill={bolha} d={BOLHAS} /></svg>; }
