import { useEffect } from 'react';

// Proteção de tela do navi: os mesmos postes e fios do papel de parede, mas à noite,
// passando devagar como vistos da janela de um trem. Qualquer movimento volta.

const LARGURA = 1200; // largura de um trecho; o trecho se repete pra animação não ter emenda
const POSTES = [150, 450, 750, 1050];
const FIOS = [
  { y: 268, curva: 34 },
  { y: 284, curva: 40 },
  { y: 300, curva: 46 },
];

// estrelas sempre nas mesmas posições (gerador simples com semente fixa)
const estrelas = (() => {
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 90 }, (_, i) => ({
    x: r() * LARGURA,
    y: r() * 330,
    r: r() < 0.15 ? 1.6 : 0.9,
    pisca: i % 4 === 0,
    atraso: (r() * 4).toFixed(2),
  }));
})();

const Trecho = ({ dx }: { dx: number }) => (
  <g transform={`translate(${dx} 0)`}>
    {POSTES.map((x, i) => {
      const proximo = i < POSTES.length - 1 ? POSTES[i + 1] : POSTES[0] + LARGURA;
      return (
        <g key={x}>
          {FIOS.map((f) => (
            <path key={f.y} d={`M${x} ${f.y} Q${(x + proximo) / 2} ${f.y + f.curva} ${proximo} ${f.y}`} fill="none" stroke="#05070a" strokeWidth="2" />
          ))}
          <rect x={x - 5} y="240" width="10" height="360" fill="#05070a" />
          <rect x={x - 38} y="262" width="76" height="6" fill="#05070a" />
          <rect x={x - 26} y="280" width="52" height="5" fill="#05070a" />
          {i % 2 === 0 && <rect x={x + 6} y="380" width="22" height="30" fill="#05070a" />}
        </g>
      );
    })}
  </g>
);

export default function ProtecaoDeTela({ onSair }: { onSair: () => void }) {
  useEffect(() => {
    let inicio: { x: number; y: number } | null = null;
    // o mouse costuma tremer um pouquinho: só sai se ele andar de verdade
    const moveu = (e: PointerEvent) => {
      if (!inicio) {
        inicio = { x: e.clientX, y: e.clientY };
        return;
      }
      if (Math.abs(e.clientX - inicio.x) + Math.abs(e.clientY - inicio.y) > 12) onSair();
    };
    const sair = () => onSair();
    // espera um instante pra o próprio gesto que estava acontecendo não fechar na hora
    const t = setTimeout(() => {
      window.addEventListener('pointermove', moveu);
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, sair));
    }, 400);
    return () => {
      clearTimeout(t);
      window.removeEventListener('pointermove', moveu);
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.removeEventListener(ev, sair));
    };
  }, [onSair]);

  return (
    <div className="protecao" role="presentation">
      <svg viewBox={`0 0 ${LARGURA} 600`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="noite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#05070d" />
            <stop offset="0.65" stopColor="#101a2b" />
            <stop offset="1" stopColor="#1c2a3d" />
          </linearGradient>
          <radialGradient id="lua-brilho">
            <stop offset="0" stopColor="#e2ddd1" stopOpacity="0.35" />
            <stop offset="1" stopColor="#e2ddd1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={LARGURA} height="600" fill="url(#noite)" />
        {estrelas.map((e, i) => (
          <circle
            key={i}
            cx={e.x}
            cy={e.y}
            r={e.r}
            fill="#e2ddd1"
            className={e.pisca ? 'protecao__estrela' : undefined}
            style={e.pisca ? { animationDelay: `${e.atraso}s` } : undefined}
          />
        ))}
        <circle cx="930" cy="120" r="70" fill="url(#lua-brilho)" />
        <circle cx="930" cy="120" r="26" fill="#e2ddd1" />
        <circle cx="941" cy="113" r="24" fill="#0b111c" />
        <g className="protecao__trilho">
          {/* três cópias: a da esquerda completa o fio que chega no primeiro poste */}
          <Trecho dx={-LARGURA} />
          <Trecho dx={0} />
          <Trecho dx={LARGURA} />
        </g>
        <rect y="560" width={LARGURA} height="40" fill="#05070a" />
      </svg>
      <p className="protecao__aviso">
        navi · <span className="so-mouse">mexa o mouse</span>
        <span className="so-toque">toque na tela</span> pra voltar
      </p>
    </div>
  );
}
