import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as EventoPonteiro } from 'react';

// Menu do botão direito da área de trabalho, com o mesmo relevo do menu navi.
// Abre onde o mouse clicou e, se não couber na tela, vira pro outro lado, como no Windows.

export type ItemDoMenu =
  | { rotulo: string; acao: () => void; desativado?: boolean }
  | { rotulo: string; href: string }
  | 'sep';

type Props = { x: number; y: number; itens: ItemDoMenu[]; onFechar: () => void };

const SELETOR_ITENS = '[role="menuitem"]:not(:disabled)';

export default function MenuDeContexto({ x, y, itens, onFechar }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x, y });

  // acerta a posição antes de aparecer na tela. O foco fica no menu, sem destacar nenhum
  // item (como no Windows); a seta pra baixo já leva ao primeiro.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    setPos({
      x: x + width > window.innerWidth ? Math.max(0, x - width) : x,
      y: y + height > window.innerHeight ? Math.max(0, y - height) : y,
    });
    el.focus({ preventScroll: true });
  }, [x, y]);

  useEffect(() => {
    const fora = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onFechar();
    };
    const teclas = (e: KeyboardEvent) => {
      const lista = [...(ref.current?.querySelectorAll<HTMLElement>(SELETOR_ITENS) ?? [])];
      const i = lista.indexOf(document.activeElement as HTMLElement);
      const ir = (n: number) => {
        e.preventDefault();
        lista[(n + lista.length) % lista.length]?.focus();
      };
      if (e.key === 'ArrowDown') ir(i + 1);
      else if (e.key === 'ArrowUp') ir(i < 0 ? lista.length - 1 : i - 1);
      else if (e.key === 'Home') ir(0);
      else if (e.key === 'End') ir(lista.length - 1);
      else if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault();
        onFechar();
      }
    };
    document.addEventListener('pointerdown', fora, true);
    document.addEventListener('keydown', teclas);
    window.addEventListener('resize', onFechar);
    window.addEventListener('blur', onFechar);
    return () => {
      document.removeEventListener('pointerdown', fora, true);
      document.removeEventListener('keydown', teclas);
      window.removeEventListener('resize', onFechar);
      window.removeEventListener('blur', onFechar);
    };
  }, [onFechar]);

  // o item embaixo do mouse ganha o foco, então mouse e setas nunca destacam dois itens ao mesmo tempo
  const focarAoPassar = (e: EventoPonteiro<HTMLElement>) => e.currentTarget.focus();

  return (
    <div
      ref={ref}
      className="menu-ctx"
      role="menu"
      aria-label="Área de trabalho"
      tabIndex={-1}
      style={{ left: pos.x, top: pos.y }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {itens.map((item, i) =>
        item === 'sep' ? (
          <div key={`sep-${i}`} className="menu-ctx__sep" role="separator" />
        ) : 'href' in item ? (
          <a
            key={item.rotulo}
            role="menuitem"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={focarAoPassar}
            onClick={onFechar}
          >
            {item.rotulo}
          </a>
        ) : (
          <button
            key={item.rotulo}
            type="button"
            role="menuitem"
            disabled={item.desativado}
            onPointerEnter={focarAoPassar}
            onClick={() => {
              onFechar();
              item.acao();
            }}
          >
            {item.rotulo}
          </button>
        ),
      )}
    </div>
  );
}
