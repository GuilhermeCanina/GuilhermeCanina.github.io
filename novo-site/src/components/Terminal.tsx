import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { contato, credenciais, pessoa, projetos, sistema, sobre, stack, trabalho } from '../conteudo';

// terminal.exe: um prompt de comando de mentira, com o conteúdo do portfólio
// e alguns comandos escondidos. Tudo roda no navegador, nada é executado de verdade.

type Linha = { tipo: 'entrada' | 'saida' | 'erro'; texto: ReactNode };

type Props = {
  onAbrir: (alvo: string) => void; // abre uma janela do navi (mesmo id do registro de janelas)
  onSair: () => void; // fecha a janela do terminal
};

const PROMPT = `${pessoa.apelido}@navi:~$`;

// nome que a pessoa digita -> id da janela no navi
const ABRIVEIS: Record<string, string> = {
  sobre: 'sobre',
  'sobre.txt': 'sobre',
  projetos: 'projetos',
  trabalho: 'trabalho',
  'trabalho.txt': 'trabalho',
  credenciais: 'credenciais',
  contato: 'contato',
  gostos: 'gostos',
  lixeira: 'lixeira',
  curriculo: `url:${pessoa.curriculo}`,
  'curriculo.pdf': `url:${pessoa.curriculo}`,
  'currículo.pdf': `url:${pessoa.curriculo}`,
  ...Object.fromEntries(projetos.flatMap((p) => [[p.slug, `proj-${p.slug}`], [p.arquivo, `proj-${p.slug}`]])),
};

const ARQUIVOS = ['sobre.txt', 'trabalho.txt', 'currículo.pdf', 'terminal.exe', 'projetos/', 'credenciais/', 'contato/', 'gostos/', 'lixeira/'];

const AJUDA: [string, string][] = [
  ['help', 'mostra esta lista'],
  ['whoami', 'quem é o dono deste computador'],
  ['ls', 'lista os arquivos da área de trabalho'],
  ['cat sobre.txt', 'lê um arquivo (sobre.txt ou trabalho.txt)'],
  ['projetos', 'lista os projetos'],
  ['stack', 'tecnologias que eu uso'],
  ['credenciais', 'certificações'],
  ['contato', 'como falar comigo'],
  ['abrir <nome>', 'abre uma janela (ex.: abrir projetos)'],
  ['neofetch', 'informações do sistema'],
  ['clear', 'limpa a tela'],
  ['exit', 'fecha o terminal'],
];

const COMANDOS = ['help', 'whoami', 'ls', 'cat', 'projetos', 'stack', 'credenciais', 'contato', 'abrir', 'neofetch', 'clear', 'exit', 'date', 'echo'];

const boasVindas: Linha[] = [
  { tipo: 'saida', texto: 'navi terminal 1.4' },
  { tipo: 'saida', texto: 'digite help pra ver os comandos.' },
];

const Tabela = ({ linhas }: { linhas: [string, ReactNode][] }) => (
  <span className="term__tabela">
    {linhas.map(([a, b]) => (
      <span key={a} className="term__par">
        <b>{a}</b>
        <span>{b}</span>
      </span>
    ))}
  </span>
);

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

function executar(bruto: string, { onAbrir, onSair }: Props): Linha[] | 'limpar' {
  const entrada = bruto.trim();
  if (!entrada) return [];
  const [cmd, ...resto] = entrada.split(/\s+/);
  const arg = resto.join(' ');
  const c = cmd.toLowerCase();
  const out = (texto: ReactNode): Linha => ({ tipo: 'saida', texto });
  const erro = (texto: ReactNode): Linha => ({ tipo: 'erro', texto });

  switch (c) {
    case 'help':
    case 'ajuda':
    case '?':
      return [out(<Tabela linhas={AJUDA} />)];

    case 'whoami':
      return [out(`${pessoa.nome.toLowerCase()} — ${pessoa.cargo} · ${pessoa.cidade}`)];

    case 'ls':
    case 'dir':
      return [out(<span className="term__ls">{ARQUIVOS.map((a) => <span key={a} className={a.endsWith('/') ? 'term__pasta' : undefined}>{a}</span>)}</span>)];

    case 'cat':
    case 'type': {
      const nome = arg.toLowerCase();
      if (!nome) return [erro('cat: qual arquivo? tenta: cat sobre.txt')];
      if (nome === 'sobre.txt' || nome === 'sobre') return sobre.map((p) => out(p));
      if (nome === 'trabalho.txt' || nome === 'trabalho')
        return trabalho.flatMap((t) => [out(<b>{`${t.cargo} · ${t.empresa} (${t.periodo})`}</b>), ...t.pontos.map((p) => out(`  - ${p}`))]);
      if (nome.endsWith('.pdf')) return [erro('cat: isso é um pdf, não dá pra ler aqui. tenta: abrir currículo.pdf')];
      if (nome.endsWith('/') || ABRIVEIS[nome]) return [erro(`cat: ${arg}: é uma pasta. tenta: abrir ${nome.replace(/\/$/, '')}`)];
      return [erro(`cat: ${arg}: arquivo não encontrado`)];
    }

    case 'projetos':
      return projetos.map((p) =>
        out(
          <>
            <b>{p.arquivo}</b> <span className="term__fraco">· {p.tipo}</span>
          </>,
        ),
      ).concat(out(<span className="term__fraco">abrir &lt;nome&gt; mostra os detalhes de um projeto</span>));

    case 'stack':
      return [out(<Tabela linhas={Object.entries(stack).map(([k, v]) => [k, v.join(', ')] as [string, string])} />)];

    case 'credenciais':
      return credenciais.map((cr) => out(`${cr.emissor} · ${cr.nome} (${cr.tipo}, ${cr.data})`));

    case 'contato':
      return [
        out(contato),
        out(
          <Tabela
            linhas={[
              ['e-mail', <Link href={`mailto:${pessoa.email}`}>{pessoa.email}</Link>],
              ['linkedin', <Link href={pessoa.linkedin}>{pessoa.linkedin.replace('https://www.', '')}</Link>],
              ['github', <Link href={pessoa.github}>{pessoa.github.replace('https://', '')}</Link>],
            ]}
          />,
        ),
      ];

    case 'abrir':
    case 'open':
    case 'start': {
      const nome = arg.toLowerCase().replace(/\/$/, '');
      const alvo = ABRIVEIS[nome];
      if (!nome) return [erro('abrir: o quê? tenta: abrir projetos')];
      if (!alvo) return [erro(`abrir: ${arg}: não encontrado. digite ls pra ver o que tem.`)];
      onAbrir(alvo);
      return [out(`abrindo ${nome}...`)];
    }

    case 'neofetch':
      return [
        out(
          <span className="term__neofetch">
            <span className="term__arte" aria-hidden="true">
              {' ________\n|  ____  |\n| |    | |\n| |____| |\n|________|\n   _||_\n  |____|'}
            </span>
            <Tabela
              linhas={[
                ['usuário', `${pessoa.apelido}@navi`],
                ['sistema', `${sistema.nome} (feito em Astro + React)`],
                ['monitor', 'CRT-14, aquecendo'],
                ['cpu', 'café com açúcar'],
                ['projetos', String(projetos.length)],
                ['credenciais', String(credenciais.length)],
                ['linguagens', stack.linguagens.join(', ')],
              ]}
            />
          </span>,
        ),
      ];

    case 'clear':
    case 'cls':
      return 'limpar';

    case 'exit':
    case 'sair':
      setTimeout(onSair, 0);
      return [];

    case 'date':
      return [out(new Date().toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'short' }))];

    case 'echo':
      return [out(arg)];

    // comandos escondidos
    case 'sudo':
      return [erro(`${pessoa.apelido} não está no arquivo sudoers. este incidente será reportado. (brincadeira)`)];
    case 'rm':
      return [erro(arg.includes('-rf') ? 'nem pensar. a lixeira já está cheia o bastante.' : 'rm: permissão negada')];
    case 'oi':
    case 'olá':
    case 'ola':
    case 'hello':
      return [out('oi! digite help pra ver o que dá pra fazer aqui.')];
    case 'cafe':
    case 'café':
    case 'coffee':
      return [out('☕ preparando... erro 418: eu sou um bule.')];
    case 'hire':
    case 'contratar':
      return [out('ótima escolha. '), ...(executar('contato', { onAbrir, onSair }) as Linha[])];
    case 'vim':
    case 'nano':
    case 'emacs':
      return [erro(`${c}: aqui só dá pra ler. e pra sair do vim, felizmente, basta fechar a janela.`)];
    case 'ping':
      return [out(`PING ${arg || 'guinino.dev.br'}: resposta em 0,2 s. tá rápido.`)];

    default:
      return [erro(`${cmd}: comando não encontrado. digite help.`)];
  }
}

export default function Terminal(props: Props) {
  const [linhas, setLinhas] = useState<Linha[]>(boasVindas);
  const [texto, setTexto] = useState('');
  const historico = useRef<string[]>([]);
  const posicao = useRef(0);
  const fim = useRef<HTMLDivElement>(null);
  const entrada = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: 'nearest' });
  }, [linhas]);

  const enviar = () => {
    const comando = texto;
    setTexto('');
    if (comando.trim()) historico.current.push(comando);
    posicao.current = historico.current.length;
    const resultado = executar(comando, props);
    if (resultado === 'limpar') {
      setLinhas([]);
      return;
    }
    setLinhas((l) => [...l, { tipo: 'entrada', texto: comando }, ...resultado]);
  };

  const tecla = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      enviar();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const h = historico.current;
      if (!h.length) return;
      posicao.current = Math.min(Math.max(posicao.current + (e.key === 'ArrowUp' ? -1 : 1), 0), h.length);
      setTexto(h[posicao.current] ?? '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partes = texto.split(' ');
      const ultima = partes[partes.length - 1].toLowerCase();
      const opcoes = partes.length === 1 ? COMANDOS : ['sobre.txt', 'trabalho.txt', ...Object.keys(ABRIVEIS)];
      const achou = [...new Set(opcoes)].filter((o) => o.startsWith(ultima));
      if (achou.length === 1) setTexto([...partes.slice(0, -1), achou[0]].join(' ') + (partes.length === 1 ? ' ' : ''));
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLinhas([]);
    }
  };

  return (
    // clicar em qualquer lugar do terminal volta o cursor pro prompt
    <div className="term" onClick={() => window.getSelection()?.isCollapsed && entrada.current?.focus()}>
      {linhas.map((l, i) =>
        l.tipo === 'entrada' ? (
          <p key={i} className="term__linha">
            <span className="term__prompt">{PROMPT}</span> {l.texto}
          </p>
        ) : (
          <p key={i} className={`term__linha${l.tipo === 'erro' ? ' term__erro' : ''}`}>
            {l.texto}
          </p>
        ),
      )}
      <div className="term__linha term__atual" ref={fim}>
        <label className="term__prompt" htmlFor="terminal-entrada">
          {PROMPT}
        </label>
        <input
          id="terminal-entrada"
          ref={entrada}
          data-foco
          className="term__entrada"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={tecla}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          aria-label="Comando do terminal"
        />
      </div>
    </div>
  );
}
