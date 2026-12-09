import { useCallback, useEffect, useRef, useState, type ComponentType, type MouseEvent, type ReactNode } from 'react';
import Janela from './Janela';
import PapelDeParede from './PapelDeParede';
import {
  IconeCelular,
  IconeConfig,
  IconeEmail,
  IconeImagem,
  IconeJanela,
  IconeLivro,
  IconeLixeira,
  IconeMedalha,
  IconeNavi,
  IconePasta,
  IconePdf,
  IconeTerminal,
  IconeTexto,
} from './Icones';
import Terminal from './Terminal';
import Boot from './Boot';
import ProtecaoDeTela from './ProtecaoDeTela';
import MenuDeContexto, { type ItemDoMenu } from './MenuDeContexto';
import { contarEvento } from '../contador';

const OCIOSO_MS = 60_000; // tempo parado até a proteção de tela aparecer
import {
  contato,
  credenciais,
  formacao,
  gostos,
  lixeira,
  pessoa,
  projetos,
  sistema,
  sobre,
  stack,
  trabalho,
  type Projeto,
} from '../conteudo';

type Icone = ComponentType<{ size?: number }>;
type Papel = 'fios' | 'lain' | 'liso';

type Atalho = {
  chave: string;
  rotulo: string;
  Icone: Icone;
  abre: string; // id da janela, ou "url:..." para abrir um link
};

type Estado = { aberta: boolean; min: boolean; x: number; y: number; z: number };

export const iconeDoProjeto = (p: Projeto): Icone =>
  p.slug === 'forca-de-vendas' ? IconeCelular : p.slug === 'manga-reader' ? IconeLivro : IconeJanela;

// ---------- Conteúdo de cada janela ----------

export const MenuFalso = () => (
  <div className="menu-falso" aria-hidden="true">
    <span>arquivo</span>
    <span>editar</span>
    <span>formatar</span>
    <span>ajuda</span>
  </div>
);

const atalhosSobre: { rotulo: string; Icone: Icone; abre: string }[] = [
  { rotulo: 'projetos', Icone: IconePasta, abre: 'projetos' },
  { rotulo: 'trabalho', Icone: IconeTexto, abre: 'trabalho' },
  { rotulo: 'credenciais', Icone: IconeMedalha, abre: 'credenciais' },
  { rotulo: 'contato', Icone: IconeEmail, abre: 'contato' },
  { rotulo: 'currículo', Icone: IconePdf, abre: 'curriculo' },
];

const Sobre = ({ onAbrir }: { onAbrir: (alvo: string) => void }) => (
  <>
    <MenuFalso />
    <nav className="ferramentas" aria-label="Abrir">
      {atalhosSobre.map((a) => (
        <button key={a.abre} type="button" className="ferramentas__btn" onClick={() => onAbrir(a.abre)}>
          <a.Icone size={20} />
          {a.rotulo}
        </button>
      ))}
    </nav>
    <div className="bloco">
      <p className="bloco__titulo">
        {pessoa.nome} — {pessoa.cargo} · {pessoa.cidade}
      </p>
      {sobre.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p className="bloco__sep">-- formação --</p>
      {formacao.map((f) => (
        <p key={f.curso}>
          * {f.curso} — {f.onde} ({f.quando})
        </p>
      ))}
      <p className="bloco__sep">-- stack --</p>
      {Object.entries(stack).map(([grupo, itens]) => (
        <p key={grupo}>
          {grupo.padEnd(13, '.')} {itens.join(', ')}
        </p>
      ))}
    </div>
  </>
);

export const Trabalho = () => (
  <>
    <MenuFalso />
    <div className="bloco">
      {trabalho.map((t, i) => (
        <div key={t.empresa}>
          {i > 0 && <p className="bloco__sep">--</p>}
          <p>
            <strong>{t.cargo}</strong> @ {t.empresa}
          </p>
          <p className="bloco__fraco">{t.periodo}</p>
          {t.pontos.map((ponto) => (
            <p key={ponto}>* {ponto}</p>
          ))}
        </div>
      ))}
    </div>
  </>
);

const TextoSimples = ({ linhas }: { linhas: string[] }) => (
  <>
    <MenuFalso />
    <div className="bloco">
      {linhas.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  </>
);

export const DetalheProjeto = ({ p }: { p: Projeto }) => (
  <article className="proj">
    {p.imagem && (
      <img className="proj__img" src={p.imagem.src} alt={p.imagem.alt} width={800} height={400} loading="lazy" decoding="async" />
    )}
    <p className="proj__tipo">
      {p.tipo}
      {p.status && <span className="proj__status">{p.status}</span>}
    </p>
    <h3>{p.titulo}</h3>
    <p>{p.descricao}</p>
    {p.minhaParte && (
      <>
        <h4>minha parte</h4>
        <ul>
          {p.minhaParte.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </>
    )}
    <p className="proj__tags">
      <span>feito com:</span> {p.tags.join(', ')}
    </p>
    {p.nota && <p className="proj__nota">{p.nota}</p>}
    {p.links.length > 0 && (
      <div className="proj__links">
        {p.links.map((l) => (
          <a
            key={l.href}
            className="botao"
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => contarEvento(`navi: ${p.slug} ${l.rotulo}`)}
          >
            {l.rotulo} ↗
          </a>
        ))}
      </div>
    )}
  </article>
);

export const Credenciais = () => (
  <ul className="credenciais">
    {credenciais.map((c) => (
      <li key={c.nome} className="credencial">
        <div className="credencial__moldura">
          <img src={c.emblema} alt={`Emblema ${c.nome}`} width={96} height={96} loading="lazy" decoding="async" />
        </div>
        <div className="credencial__texto">
          <p className="credencial__emissor">
            {c.emissor} · {c.tipo}
          </p>
          <h3>{c.nome}</h3>
          <p className="credencial__data">emitida em {c.data}</p>
          {c.link && (
            <a className="botao botao--mini" href={c.link} target="_blank" rel="noopener noreferrer">
              ver credencial ↗
            </a>
          )}
        </div>
      </li>
    ))}
  </ul>
);

export const Contato = () => (
  <div className="contato">
    <p>{contato}</p>
    <dl>
      <dt>e-mail</dt>
      <dd>
        <a href={`mailto:${pessoa.email}`}>{pessoa.email}</a>
      </dd>
      <dt>linkedin</dt>
      <dd>
        <a href={pessoa.linkedin} target="_blank" rel="noopener noreferrer">
          /in/guilhermecanina ↗
        </a>
      </dd>
      <dt>github</dt>
      <dd>
        <a href={pessoa.github} target="_blank" rel="noopener noreferrer">
          GuilhermeCanina ↗
        </a>
      </dd>
      <dt>instagram</dt>
      <dd>
        <a href={pessoa.instagram} target="_blank" rel="noopener noreferrer">
          @gui7337_ ↗
        </a>
      </dd>
    </dl>
    <div className="contato__botoes">
      <a className="botao botao--principal" href={`mailto:${pessoa.email}`}>
        escrever e-mail
      </a>
      <a className="botao" href={pessoa.curriculo} target="_blank" rel="noopener noreferrer">
        currículo.pdf
      </a>
    </div>
  </div>
);

export const Propriedades = () => (
  <div className="propriedades">
    <div className="propriedades__logo" aria-hidden="true">
      <IconeNavi size={64} />
    </div>
    <dl>
      <dt>sistema</dt>
      <dd>{sistema.nome}</dd>
      <dt>registrado para</dt>
      <dd>{pessoa.nome}</dd>
      <dt>feito com</dt>
      {sistema.feitoCom.map((l) => (
        <dd key={l}>{l}</dd>
      ))}
      <dt>hospedagem</dt>
      <dd>{sistema.hospedagem}</dd>
    </dl>
    <a className="botao" href={sistema.codigo} target="_blank" rel="noopener noreferrer">
      ver código-fonte ↗
    </a>
  </div>
);

// ---------- Ícones clicáveis ----------

type AcoesAtalho = { sel: string | null; onSel: (chave: string) => void; onAbrir: (alvo: string) => void };

function AtalhoBotao({ a, sel, onSel, onAbrir }: { a: Atalho } & AcoesAtalho) {
  return (
    <button
      type="button"
      className={`atalho${sel === a.chave ? ' atalho--sel' : ''}`}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => {
        onSel(a.chave);
        onAbrir(a.abre);
      }}
    >
      <a.Icone />
      <span className="atalho__rotulo">{a.rotulo}</span>
    </button>
  );
}

function Pasta({ itens, ...acoes }: { itens: Atalho[] } & AcoesAtalho) {
  return (
    <div className="pasta">
      {itens.map((a) => (
        <AtalhoBotao key={a.chave} a={a} {...acoes} />
      ))}
    </div>
  );
}

// ---------- Desktop ----------

export default function Desktop() {
  const [papel, setPapel] = useState<Papel>('fios');
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [desligado, setDesligado] = useState(false);
  const [hora, setHora] = useState('');
  const [dica, setDica] = useState(false);
  const [celular, setCelular] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [boot, setBoot] = useState(false);
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  const [atualizando, setAtualizando] = useState(false);
  const topo = useRef(10);

  const fimDoBoot = useCallback(() => {
    setBoot(false);
    setProtecao(false);
    localStorage.setItem('navi-boot', '1');
  }, []);

  const [protecao, setProtecao] = useState(false);
  const sairDaProtecao = useCallback(() => setProtecao(false), []);

  // proteção de tela: liga depois de um tempo sem mexer em nada
  useEffect(() => {
    let t = 0;
    const reiniciar = () => {
      clearTimeout(t);
      t = window.setTimeout(() => setProtecao(true), OCIOSO_MS);
    };
    const eventos = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];
    eventos.forEach((ev) => window.addEventListener(ev, reiniciar, { passive: true, capture: true }));
    reiniciar();
    return () => {
      clearTimeout(t);
      eventos.forEach((ev) => window.removeEventListener(ev, reiniciar, { capture: true }));
    };
  }, []);

  // origem: "clique" (ícone, menu, terminal), "barra" (só trazendo de volta uma janela que já
  // estava aberta, então não conta de novo) ou "link" (veio de um endereço tipo /navi/#kageshelf)
  const abrir = useCallback((pedido: string, origem: 'clique' | 'barra' | 'link' = 'clique') => {
    setMenu(false);
    setDica(false);
    localStorage.setItem('navi-dica', '1');
    if (origem === 'link') contarEvento(`navi: link direto ${pedido}`);
    else if (origem === 'clique') contarEvento(`navi: ${pedido.startsWith('url:') ? pedido.split('/').pop() : pedido}`);
    // no celular o PDF dentro da página não funciona bem, então o currículo abre direto
    const noCelular = window.matchMedia('(max-width: 720px)').matches;
    const alvo = pedido === 'curriculo' && origem === 'clique' && noCelular ? `url:${pessoa.curriculo}` : pedido;
    if (alvo.startsWith('url:')) {
      window.open(alvo.slice(4), '_blank', 'noopener');
      return;
    }
    topo.current += 1;
    const z = topo.current;
    setEstado((e) => ({ ...e, [alvo]: { ...e[alvo], aberta: true, min: false, z } }));
    setOrdem((o) => (o.includes(alvo) ? o : [...o, alvo]));
    // janelas com campo de digitar (o terminal) já abrem com o cursor nele
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`#janela-${alvo} [data-foco]`)?.focus());
  }, []);

  const acoes: AcoesAtalho = { sel: selecionado, onSel: setSelecionado, onAbrir: abrir };

  // Pastas e atalhos
  const atalhosDesktop: Atalho[] = [
    { chave: 'd-sobre', rotulo: 'sobre.txt', Icone: IconeTexto, abre: 'sobre' },
    { chave: 'd-projetos', rotulo: 'projetos', Icone: IconePasta, abre: 'projetos' },
    { chave: 'd-trabalho', rotulo: 'trabalho.txt', Icone: IconeTexto, abre: 'trabalho' },
    { chave: 'd-credenciais', rotulo: 'credenciais', Icone: IconeMedalha, abre: 'credenciais' },
    { chave: 'd-curriculo', rotulo: 'currículo.pdf', Icone: IconePdf, abre: 'curriculo' },
    { chave: 'd-contato', rotulo: 'contato', Icone: IconeEmail, abre: 'contato' },
    { chave: 'd-gostos', rotulo: 'gostos', Icone: IconePasta, abre: 'gostos' },
    { chave: 'd-terminal', rotulo: 'terminal.exe', Icone: IconeTerminal, abre: 'terminal' },
    { chave: 'd-lixeira', rotulo: 'lixeira', Icone: IconeLixeira, abre: 'lixeira' },
  ];

  const atalhosProjetos: Atalho[] = projetos.map((p) => ({
    chave: `p-${p.slug}`,
    rotulo: p.arquivo,
    Icone: iconeDoProjeto(p),
    abre: `proj-${p.slug}`,
  }));

  const atalhosGostos: Atalho[] = [
    { chave: 'g-lain', rotulo: 'lain.webp', Icone: IconeImagem, abre: 'lain' },
    { chave: 'g-leiame', rotulo: 'leia-me.txt', Icone: IconeTexto, abre: 'leiame' },
    { chave: 'g-manga', rotulo: 'mangás', Icone: IconeLivro, abre: 'proj-manga-reader' },
  ];

  const atalhosLixeira: Atalho[] = [{ chave: 'l-antigo', rotulo: lixeira.arquivo, Icone: IconeTexto, abre: 'lixo' }];

  // Janelas: título, ícone, largura, posição inicial e conteúdo
  // preguicosa: o conteúdo só é montado com a janela aberta (o PDF do currículo não baixa à toa)
  const janelas: Record<
    string,
    { titulo: string; Icone: Icone; largura: number; x: number; y: number; conteudo: ReactNode; rodape?: ReactNode; preguicosa?: boolean }
  > = {
    sobre: { titulo: 'sobre.txt', Icone: IconeTexto, largura: 470, x: 140, y: 34, conteudo: <Sobre onAbrir={abrir} /> },
    projetos: {
      titulo: 'projetos',
      Icone: IconePasta,
      largura: 430,
      x: 560,
      y: 150,
      conteudo: <Pasta itens={atalhosProjetos} {...acoes} />,
      rodape: `${projetos.length} objetos`,
    },
    credenciais: {
      titulo: 'credenciais',
      Icone: IconeMedalha,
      largura: 440,
      x: 640,
      y: 400,
      conteudo: <Credenciais />,
      rodape: `${credenciais.length} credenciais`,
    },
    trabalho: { titulo: 'trabalho.txt', Icone: IconeTexto, largura: 480, x: 200, y: 110, conteudo: <Trabalho /> },
    contato: { titulo: 'contato', Icone: IconeEmail, largura: 400, x: 460, y: 70, conteudo: <Contato /> },
    gostos: {
      titulo: 'gostos',
      Icone: IconePasta,
      largura: 360,
      x: 520,
      y: 230,
      conteudo: <Pasta itens={atalhosGostos} {...acoes} />,
      rodape: `${atalhosGostos.length} objetos`,
    },
    lixeira: {
      titulo: 'lixeira',
      Icone: IconeLixeira,
      largura: 320,
      x: 620,
      y: 300,
      conteudo: <Pasta itens={atalhosLixeira} {...acoes} />,
      rodape: '1 objeto',
    },
    lain: {
      titulo: 'lain.webp',
      Icone: IconeImagem,
      largura: 460,
      x: 300,
      y: 80,
      conteudo: (
        <div className="visualizador">
          <img src="/img/lain-still.webp" alt="Lain Iwakura, de Serial Experiments Lain" width={507} height={357} loading="lazy" />
        </div>
      ),
      rodape: (
        <>
          <span>507 × 357</span>
          <button type="button" className="botao botao--mini" onClick={() => setPapel('lain')}>
            usar como papel de parede
          </button>
        </>
      ),
    },
    terminal: {
      titulo: 'terminal.exe',
      Icone: IconeTerminal,
      largura: 560,
      x: 330,
      y: 90,
      conteudo: <Terminal onAbrir={abrir} onSair={() => fechar('terminal')} />,
    },
    curriculo: {
      titulo: 'currículo.pdf',
      Icone: IconePdf,
      largura: 660,
      x: 300,
      y: 16,
      preguicosa: true,
      conteudo: celular ? (
        // só chega aqui por link direto: tocando no ícone, o celular já abre o PDF fora do site
        <div className="curriculo-celular">
          <p>No celular, o PDF abre melhor fora daqui.</p>
          <a className="botao botao--principal" href={pessoa.curriculo} target="_blank" rel="noopener noreferrer">
            abrir o currículo
          </a>
        </div>
      ) : (
        // sem a barra e o painel de miniaturas do leitor de PDF: baixar e abrir ficam no rodapé da janela
        <iframe
          className="curriculo"
          src={`${pessoa.curriculo}#toolbar=0&navpanes=0&view=FitH`}
          title={`Currículo de ${pessoa.nome} (PDF)`}
        />
      ),
      rodape: (
        <>
          <span>{pessoa.nome}</span>
          <span className="curriculo__acoes">
            <a
              className="botao botao--mini"
              href={pessoa.curriculo}
              download
              onClick={() => contarEvento('navi: currículo baixar')}
            >
              baixar
            </a>
            <a className="botao botao--mini" href={pessoa.curriculo} target="_blank" rel="noopener noreferrer">
              abrir em outra aba ↗
            </a>
          </span>
        </>
      ),
    },
    propriedades: {
      titulo: 'propriedades do sistema',
      Icone: IconeNavi,
      largura: 380,
      x: 380,
      y: 110,
      conteudo: <Propriedades />,
    },
    leiame: { titulo: 'leia-me.txt', Icone: IconeTexto, largura: 360, x: 360, y: 170, conteudo: <TextoSimples linhas={gostos.leiaMe} /> },
    lixo: { titulo: lixeira.arquivo, Icone: IconeTexto, largura: 340, x: 400, y: 240, conteudo: <TextoSimples linhas={lixeira.texto} /> },
    papel: {
      titulo: 'papel de parede',
      Icone: IconeConfig,
      largura: 320,
      x: 420,
      y: 120,
      conteudo: (
        <fieldset className="opcoes">
          <legend>escolha o papel de parede</legend>
          {(
            [
              ['fios', 'fios (padrão)'],
              ['lain', 'lain'],
              ['liso', 'liso'],
            ] as [Papel, string][]
          ).map(([valor, rotulo]) => (
            <label key={valor}>
              <input type="radio" name="papel" value={valor} checked={papel === valor} onChange={() => setPapel(valor)} />
              <span className={`amostra amostra--${valor}`} aria-hidden="true" />
              {rotulo}
            </label>
          ))}
        </fieldset>
      ),
    },
    ...Object.fromEntries(
      projetos.map((p, i) => [
        `proj-${p.slug}`,
        {
          titulo: p.arquivo,
          Icone: iconeDoProjeto(p),
          largura: 520,
          x: 250 + i * 28,
          y: 50 + i * 28,
          conteudo: <DetalheProjeto p={p} />,
        },
      ]),
    ),
  };

  const ids = Object.keys(janelas);

  const [estado, setEstado] = useState<Record<string, Estado>>(() =>
    Object.fromEntries(
      ids.map((id) => [
        id,
        {
          aberta: id === 'sobre' || id === 'projetos' || id === 'credenciais',
          min: false,
          x: janelas[id].x,
          y: janelas[id].y,
          z: id === 'sobre' ? 4 : id === 'credenciais' ? 3 : id === 'projetos' ? 2 : 1,
        },
      ]),
    ),
  );
  const [ordem, setOrdem] = useState<string[]>(['sobre', 'projetos', 'credenciais']);

  const visiveis = ids.filter((id) => estado[id].aberta && !estado[id].min);
  const ativa = visiveis.reduce<string | null>((a, id) => (a === null || estado[id].z > estado[a].z ? id : a), null);

  const atualizar = (id: string, mudanca: Partial<Estado>) =>
    setEstado((e) => ({ ...e, [id]: { ...e[id], ...mudanca } }));

  const focar = (id: string) => {
    if (id === ativa) return;
    topo.current += 1;
    atualizar(id, { z: topo.current, min: false });
  };

  const fechar = (id: string) => {
    atualizar(id, { aberta: false, min: false, x: janelas[id].x, y: janelas[id].y });
    setOrdem((o) => o.filter((x) => x !== id));
  };

  // Link direto pra cada janela: /navi/#kageshelf abre o projeto, /navi/#sobre o sobre.txt...
  // Projetos usam só o slug no endereço, sem o "proj-" do id da janela.
  const hashDe = (id: string) => (id.startsWith('proj-') ? id.slice(5) : id);
  const janelaDoHash = (hash: string) => {
    const nome = decodeURIComponent(hash.replace(/^#/, ''));
    return ids.find((id) => hashDe(id) === nome) ?? null;
  };

  // o endereço acompanha a janela da frente, pronto pra copiar e mandar pra alguém.
  // Na primeira renderização não mexe: quem chega em /navi/ continua vendo /navi/.
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false;
      return;
    }
    const novo = ativa ? `#${hashDe(ativa)}` : '';
    if (location.hash !== novo) history.replaceState(null, '', `${location.pathname}${location.search}${novo}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativa]);

  useEffect(() => {
    const aoMudar = () => {
      const id = janelaDoHash(location.hash);
      if (id) abrir(id, 'link');
    };
    window.addEventListener('hashchange', aoMudar);
    return () => window.removeEventListener('hashchange', aoMudar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abrir]);

  // Ajustes que dependem da tela e do navegador
  useEffect(() => {
    const salvo = localStorage.getItem('navi-papel') as Papel | null;
    if (salvo === 'fios' || salvo === 'lain' || salvo === 'liso') setPapel(salvo);
    const doLink = janelaDoHash(location.hash);

    if (window.matchMedia('(max-width: 720px)').matches) {
      // no celular começa na área de trabalho: os ícones e o papel de parede aparecem,
      // e cada janela abre em tela cheia quando a pessoa toca num ícone
      setEstado((e) =>
        Object.fromEntries(Object.entries(e).map(([id, s]) => [id, { ...s, aberta: false }])),
      );
      setOrdem([]);
      setCelular(true);
    } else {
      setEstado((e) =>
        Object.fromEntries(
          Object.entries(e).map(([id, s]) => {
            const largura = janelas[id].largura;
            const x = s.x + largura > window.innerWidth - 12 ? Math.max(110, window.innerWidth - largura - 12) : s.x;
            const y = Math.max(10, Math.min(s.y, window.innerHeight - 38 - 300));
            return [id, { ...s, x, y }];
          }),
        ),
      );
    }

    // quem chega por link direto vai direto pra janela, sem a tela de inicialização
    if (doLink) abrir(doLink, 'link');
    else if (!localStorage.getItem('navi-boot')) setBoot(true);
    if (!localStorage.getItem('navi-dica')) setDica(true);
    setPronto(true);

    const relogio = () =>
      setHora(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    relogio();
    const t = setInterval(relogio, 10_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('navi-papel', papel);
  }, [papel]);

  useEffect(() => {
    if (!menu) return;
    const fecharMenu = (e: Event) => {
      if (!(e.target as HTMLElement).closest('.iniciar, .barra__iniciar')) setMenu(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('pointerdown', fecharMenu);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fecharMenu);
      document.removeEventListener('keydown', esc);
    };
  }, [menu]);

  const itensMenu: { rotulo: string; Icone: Icone; abre: string }[] = [
    { rotulo: 'sobre.txt', Icone: IconeTexto, abre: 'sobre' },
    { rotulo: 'projetos', Icone: IconePasta, abre: 'projetos' },
    { rotulo: 'trabalho.txt', Icone: IconeTexto, abre: 'trabalho' },
    { rotulo: 'credenciais', Icone: IconeMedalha, abre: 'credenciais' },
    { rotulo: 'contato', Icone: IconeEmail, abre: 'contato' },
    { rotulo: 'gostos', Icone: IconePasta, abre: 'gostos' },
    { rotulo: 'terminal', Icone: IconeTerminal, abre: 'terminal' },
    { rotulo: 'papel de parede', Icone: IconeConfig, abre: 'papel' },
  ];

  // Botão direito: só no fundo da área de trabalho. Em cima de janela, ícone ou barra
  // continua o menu do navegador (pra copiar texto, abrir link em outra aba...).
  const fecharCtx = useCallback(() => setCtx(null), []);
  const botaoDireito = (e: MouseEvent<HTMLDivElement>) => {
    const alvo = e.target as Element;
    const noFundo = alvo === e.currentTarget || alvo.closest('.papel-fios') || alvo.classList.contains('atalhos');
    if (celular || !noFundo) return;
    e.preventDefault();
    setMenu(false);
    setCtx({ x: e.clientX, y: e.clientY });
  };

  const itensCtx: ItemDoMenu[] = [
    {
      rotulo: 'atualizar',
      acao: () => {
        setAtualizando(true);
        setTimeout(() => setAtualizando(false), 160);
      },
    },
    {
      rotulo: 'mostrar a área de trabalho',
      desativado: visiveis.length === 0,
      acao: () =>
        setEstado((e) => Object.fromEntries(Object.entries(e).map(([id, s]) => [id, s.aberta ? { ...s, min: true } : s]))),
    },
    'sep',
    { rotulo: 'abrir terminal aqui', acao: () => abrir('terminal') },
    { rotulo: 'papel de parede...', acao: () => abrir('papel') },
    { rotulo: 'proteção de tela', acao: () => setProtecao(true) },
    'sep',
    { rotulo: 'ver código-fonte ↗', href: sistema.codigo },
    { rotulo: 'propriedades', acao: () => abrir('propriedades') },
  ];

  return (
    <div
      className={`desktop desktop--${papel}${pronto ? ' desktop--pronto' : ''}${atualizando ? ' desktop--atualizando' : ''}`}
      onPointerDown={() => setSelecionado(null)}
      onContextMenu={botaoDireito}
    >
      {papel === 'fios' && <PapelDeParede />}

      <nav className="atalhos" aria-label="Área de trabalho">
        {atalhosDesktop.map((a) => (
          <AtalhoBotao key={a.chave} a={a} {...acoes} />
        ))}
      </nav>

      {dica && (
        <div className="dica" role="status">
          <button
            type="button"
            className="dica__fechar"
            aria-label="Fechar dica"
            onClick={() => {
              setDica(false);
              localStorage.setItem('navi-dica', '1');
            }}
          >
            ×
          </button>
          <strong>psiu!</strong>{' '}
          {celular
            ? 'toca nos ícones pra abrir as coisas. o × no canto fecha a janela.'
            : 'clica nos ícones pra abrir as coisas. dá pra arrastar as janelas pela barra de cima.'}
        </div>
      )}

      {ids.map((id) => {
        const j = janelas[id];
        const s = estado[id];
        return (
          <Janela
            key={id}
            id={id}
            titulo={j.titulo}
            icone={<j.Icone size={16} />}
            x={s.x}
            y={s.y}
            z={s.z}
            largura={j.largura}
            aberta={s.aberta}
            minimizada={s.min}
            ativa={ativa === id}
            onFocar={() => focar(id)}
            onFechar={() => fechar(id)}
            onMinimizar={() => atualizar(id, { min: true })}
            onMover={(x, y) => atualizar(id, { x, y })}
            rodape={j.rodape}
          >
            {(!j.preguicosa || s.aberta) && j.conteudo}
          </Janela>
        );
      })}

      {menu && (
        <div className="iniciar" role="menu" aria-label="Menu navi">
          <div className="iniciar__faixa" aria-hidden="true">
            <span>
              {pessoa.apelido}
              <b>os</b>
            </span>
          </div>
          <ul>
            {itensMenu.map((item) => (
              <li key={item.abre}>
                <button type="button" role="menuitem" onClick={() => abrir(item.abre)}>
                  <item.Icone size={24} />
                  {item.rotulo}
                </button>
              </li>
            ))}
            <li className="iniciar__sep" role="separator" />
            <li>
              <a role="menuitem" href="/">
                <IconeJanela size={24} />
                página inicial (versão simples)
              </a>
            </li>
            <li>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenu(false);
                  setDesligado(true);
                }}
              >
                <IconeNavi size={24} />
                desligar...
              </button>
            </li>
          </ul>
        </div>
      )}

      {ctx && <MenuDeContexto x={ctx.x} y={ctx.y} itens={itensCtx} onFechar={fecharCtx} />}

      <footer className="barra">
        <button
          type="button"
          className={`barra__iniciar${menu ? ' barra__btn--on' : ''}`}
          aria-expanded={menu}
          aria-haspopup="menu"
          onClick={() => setMenu((m) => !m)}
        >
          <IconeNavi size={18} />
          navi
        </button>
        <div className="barra__tarefas">
          {ordem
            .filter((id) => estado[id]?.aberta)
            .map((id) => (
              <button
                key={id}
                type="button"
                className={`barra__btn${ativa === id ? ' barra__btn--on' : ''}`}
                onClick={() => (ativa === id ? atualizar(id, { min: true }) : abrir(id, 'barra'))}
              >
                {(() => {
                  const I = janelas[id].Icone;
                  return <I size={16} />;
                })()}
                <span>{janelas[id].titulo}</span>
              </button>
            ))}
        </div>
        <div className="barra__relogio" aria-label="Hora">
          {hora}
        </div>
      </footer>

      {desligado && (
        <button
          type="button"
          className="desligado"
          onClick={() => {
            setDesligado(false);
            setBoot(true); // religar passa pela BIOS de novo
          }}
          autoFocus
        >
          <span>é seguro desligar o computador agora.</span>
          <small>(clique pra ligar de novo)</small>
        </button>
      )}

      {boot && <Boot onFim={fimDoBoot} />}
      {protecao && !boot && !desligado && <ProtecaoDeTela onSair={sairDaProtecao} />}
    </div>
  );
}
