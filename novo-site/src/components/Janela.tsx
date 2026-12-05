import { useRef, type ReactNode, type PointerEvent } from 'react';

type Props = {
  id: string;
  titulo: string;
  icone: ReactNode;
  x: number;
  y: number;
  z: number;
  largura: number;
  aberta: boolean;
  minimizada: boolean;
  ativa: boolean;
  onFocar: () => void;
  onFechar: () => void;
  onMinimizar: () => void;
  onMover: (x: number, y: number) => void;
  rodape?: ReactNode;
  children: ReactNode;
};

const BARRA_TAREFAS = 38;

export default function Janela(props: Props) {
  const { id, titulo, icone, x, y, z, largura, aberta, minimizada, ativa } = props;
  const arraste = useRef<{ dx: number; dy: number } | null>(null);

  const comecar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    if (window.matchMedia('(max-width: 720px)').matches) return;
    arraste.current = { dx: e.clientX - x, dy: e.clientY - y };
    e.currentTarget.setPointerCapture(e.pointerId);
    props.onFocar();
  };

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (!arraste.current) return;
    const nx = Math.min(Math.max(e.clientX - arraste.current.dx, 80 - largura), window.innerWidth - 80);
    const ny = Math.min(Math.max(e.clientY - arraste.current.dy, 0), window.innerHeight - BARRA_TAREFAS - 24);
    props.onMover(nx, ny);
  };

  const soltar = () => {
    arraste.current = null;
  };

  return (
    <section
      id={`janela-${id}`}
      className={`janela${ativa ? ' janela--ativa' : ''}`}
      style={{ left: x, top: y, zIndex: z, width: largura }}
      hidden={!aberta || minimizada}
      aria-label={titulo}
      onPointerDown={props.onFocar}
      onKeyDown={(e) => {
        if (e.key === 'Escape') props.onFechar();
      }}
    >
      <div
        className="janela__barra"
        onPointerDown={comecar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onDoubleClick={props.onMinimizar}
      >
        <h2 className="janela__titulo">
          <span className="janela__icone">{icone}</span>
          {titulo}
        </h2>
        <button type="button" className="janela__caixa janela__min" aria-label={`Minimizar ${titulo}`} title="Minimizar" onClick={props.onMinimizar} />
        <button type="button" className="janela__caixa janela__fechar" aria-label={`Fechar ${titulo}`} title="Fechar" onClick={props.onFechar}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="janela__corpo">{props.children}</div>
      {props.rodape && <div className="janela__status">{props.rodape}</div>}
    </section>
  );
}
