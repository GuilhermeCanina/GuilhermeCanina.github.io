import { useEffect, useState } from 'react';
import { credenciais, pessoa, projetos } from '../conteudo';

// Tela de BIOS antiga que aparece ao ligar o navi. Dura uns 2 segundos
// e qualquer clique, toque ou tecla pula direto pra área de trabalho.

const LINHAS = [
  `NAVI BIOS v1.4  (c) ${pessoa.apelido}`,
  '',
  'cpu: café com açúcar @ 3.2 GHz ............ ok',
  'memória: 640 KB ........................... ok',
  'teclado ................................... ok',
  'monitor CRT-14 ............................ aquecendo',
  '',
  'carregando drivers: react.sys typescript.sys csharp.sys',
  `montando /projetos ........................ ${projetos.length} encontrados`,
  `montando /credenciais ..................... ${credenciais.length} encontradas`,
  '',
  'iniciando navi...',
];

export default function Boot({ onFim }: { onFim: () => void }) {
  const [visiveis, setVisiveis] = useState(0);

  useEffect(() => {
    const rapido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const passo = rapido ? 0 : 140;
    const timers = LINHAS.map((_, i) => setTimeout(() => setVisiveis(i + 1), passo * (i + 1)));
    const fim = setTimeout(onFim, passo * LINHAS.length + (rapido ? 400 : 600));

    const pular = () => onFim();
    window.addEventListener('keydown', pular);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(fim);
      window.removeEventListener('keydown', pular);
    };
  }, [onFim]);

  return (
    <button type="button" className="boot" onClick={onFim} aria-label="Pular a tela de inicialização">
      <span className="boot__texto" aria-hidden="true">
        {LINHAS.slice(0, visiveis).map((l, i) => (
          <span key={i} className="boot__linha">
            {l || ' '}
          </span>
        ))}
        <span className="boot__cursor">_</span>
      </span>
      <small className="boot__pular">
        <span className="so-mouse">clique ou aperte qualquer tecla</span>
        <span className="so-toque">toque na tela</span> pra pular
      </small>
    </button>
  );
}
