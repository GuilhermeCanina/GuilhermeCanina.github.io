// Contador de visitas: GoatCounter, sem cookies. O script dele só entra no site publicado
// (ver Base.astro). As visitas às páginas ele conta sozinho; aqui ficam os eventos,
// como abrir uma janela no navi ou clicar no link de um projeto.

type GoatCounter = { count?: (v: { path: string; title?: string; event?: boolean }) => void };

export function contarEvento(nome: string) {
  // sem o script (no npm run dev, ou com bloqueador de anúncio) isso não faz nada
  (window as Window & { goatcounter?: GoatCounter }).goatcounter?.count?.({ path: nome, title: nome, event: true });
}
