// Ícones desenhados em grade de 32x32, sem antialiasing, para parecer de sistema antigo.

const INK = '#111';
const PAPER = '#f2efe6';
const SHADE = '#b8b2a5';
const RED = '#b3242a';
const FOLDER = '#d6b35e';
const FOLDER_DARK = '#a8863a';
const SCREEN = '#3f6b75';

type Props = { size?: number };

const Svg = ({ size = 32, children }: Props & { children: React.ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    shapeRendering="crispEdges"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const Pagina = ({ children }: { children?: React.ReactNode }) => (
  <>
    <path d="M7 3h13l6 6v20H7z" fill={PAPER} stroke={INK} />
    <path d="M20 3v6h6" fill={SHADE} stroke={INK} />
    {children}
  </>
);

export const IconeTexto = (p: Props) => (
  <Svg {...p}>
    <Pagina>
      <rect x="10" y="12" width="12" height="1" fill={INK} />
      <rect x="10" y="15" width="13" height="1" fill={INK} />
      <rect x="10" y="18" width="10" height="1" fill={INK} />
      <rect x="10" y="21" width="13" height="1" fill={INK} />
      <rect x="10" y="24" width="7" height="1" fill={INK} />
    </Pagina>
  </Svg>
);

export const IconePdf = (p: Props) => (
  <Svg {...p}>
    <Pagina>
      <rect x="7.5" y="18" width="14" height="7" fill={RED} />
      <rect x="10" y="12" width="10" height="1" fill={INK} />
      <rect x="10" y="14" width="8" height="1" fill={INK} />
      <rect x="10" y="20" width="2" height="3" fill={PAPER} />
      <rect x="13" y="20" width="2" height="3" fill={PAPER} />
      <rect x="16" y="20" width="2" height="3" fill={PAPER} />
    </Pagina>
  </Svg>
);

export const IconePasta = (p: Props) => (
  <Svg {...p}>
    <path d="M3 8h9l2 3h15v16H3z" fill={FOLDER_DARK} stroke={INK} />
    <path d="M3 13h26v14H3z" fill={FOLDER} stroke={INK} />
    <rect x="4" y="14" width="24" height="1" fill="#ecd08a" />
  </Svg>
);

export const IconeEmail = (p: Props) => (
  <Svg {...p}>
    <path d="M3 8h26v17H3z" fill={PAPER} stroke={INK} />
    <path d="M3 8l13 10L29 8" fill="none" stroke={INK} />
    <rect x="22" y="10" width="5" height="6" fill={RED} />
  </Svg>
);

export const IconeImagem = (p: Props) => (
  <Svg {...p}>
    <path d="M4 6h24v20H4z" fill={PAPER} stroke={INK} />
    <path d="M6 8h20v14H6z" fill={SCREEN} />
    <path d="M6 22l6-7 4 4 3-3 7 6z" fill="#1d2f33" />
    <rect x="20" y="10" width="3" height="3" fill={PAPER} />
  </Svg>
);

export const IconeLixeira = (p: Props) => (
  <Svg {...p}>
    <path d="M8 9h16l-2 19H10z" fill={SHADE} stroke={INK} />
    <path d="M6 6h20v3H6z" fill={PAPER} stroke={INK} />
    <path d="M13 3h6v3h-6z" fill={PAPER} stroke={INK} />
    <rect x="12" y="12" width="1" height="13" fill={INK} />
    <rect x="16" y="12" width="1" height="13" fill={INK} />
    <rect x="20" y="12" width="1" height="13" fill={INK} />
  </Svg>
);

export const IconeCelular = (p: Props) => (
  <Svg {...p}>
    <path d="M10 2h12v28H10z" fill={SHADE} stroke={INK} />
    <path d="M12 5h8v19h-8z" fill={SCREEN} />
    <rect x="13" y="7" width="6" height="2" fill={PAPER} />
    <rect x="13" y="11" width="4" height="1" fill={PAPER} />
    <rect x="13" y="13" width="5" height="1" fill={PAPER} />
    <rect x="15" y="26" width="2" height="2" fill={INK} />
  </Svg>
);

export const IconeJanela = (p: Props) => (
  <Svg {...p}>
    <path d="M3 5h26v22H3z" fill={PAPER} stroke={INK} />
    <path d="M3 5h26v4H3z" fill={INK} />
    <rect x="5" y="6" width="2" height="2" fill={RED} />
    <rect x="6" y="12" width="9" height="12" fill={SCREEN} />
    <rect x="17" y="12" width="9" height="1" fill={INK} />
    <rect x="17" y="15" width="7" height="1" fill={INK} />
    <rect x="17" y="18" width="9" height="1" fill={INK} />
    <rect x="17" y="21" width="5" height="1" fill={INK} />
  </Svg>
);

export const IconeLivro = (p: Props) => (
  <Svg {...p}>
    <path d="M4 7h11v19H4z" fill={PAPER} stroke={INK} />
    <path d="M17 7h11v19H17z" fill={PAPER} stroke={INK} />
    <path d="M15 7h2v19h-2z" fill={RED} />
    <rect x="6" y="10" width="7" height="6" fill={SHADE} />
    <rect x="19" y="10" width="7" height="1" fill={INK} />
    <rect x="19" y="13" width="6" height="1" fill={INK} />
    <rect x="19" y="16" width="7" height="1" fill={INK} />
    <rect x="6" y="19" width="6" height="1" fill={INK} />
  </Svg>
);

export const IconeConfig = (p: Props) => (
  <Svg {...p}>
    <path d="M4 5h24v17H4z" fill={SHADE} stroke={INK} />
    <path d="M6 7h20v13H6z" fill={SCREEN} />
    <path d="M6 20l6-6 4 3 4-5 6 8z" fill="#1d2f33" />
    <path d="M12 22h8v3h4v3H8v-3h4z" fill={SHADE} stroke={INK} />
  </Svg>
);

export const IconeMedalha = (p: Props) => (
  <Svg {...p}>
    <path d="M9 2h5l3 9h-5z" fill={RED} stroke={INK} />
    <path d="M23 2h-5l-3 9h5z" fill="#7a1418" stroke={INK} />
    <circle cx="16" cy="20" r="9" fill={FOLDER} stroke={INK} />
    <circle cx="16" cy="20" r="6" fill="#ecd08a" stroke={FOLDER_DARK} />
    <path d="M16 15l1.5 3.2 3.5.4-2.6 2.4.7 3.5-3.1-1.8-3.1 1.8.7-3.5-2.6-2.4 3.5-.4z" fill={FOLDER_DARK} />
  </Svg>
);

export const IconeNavi = (p: Props) => (
  <Svg {...p}>
    <path d="M4 4h24v18H4z" fill={SHADE} stroke={INK} />
    <path d="M7 7h18v12H7z" fill={INK} />
    <rect x="9" y="9" width="2" height="2" fill={RED} />
    <rect x="12" y="9" width="8" height="1" fill={PAPER} />
    <rect x="12" y="12" width="6" height="1" fill={PAPER} />
    <path d="M10 22h12l2 6H8z" fill={SHADE} stroke={INK} />
  </Svg>
);

export const IconeTerminal = (p: Props) => (
  <Svg {...p}>
    <path d="M3 5h26v22H3z" fill={INK} stroke={INK} />
    <path d="M3 5h26v4H3z" fill={SHADE} stroke={INK} />
    <rect x="25" y="6" width="2" height="2" fill={RED} />
    <path d="M7 13h2v2H7zM9 15h2v2H9zM7 17h2v2H7z" fill={PAPER} />
    <rect x="13" y="18" width="7" height="1" fill={PAPER} />
    <rect x="21" y="17" width="2" height="2" fill={SCREEN} />
  </Svg>
);
