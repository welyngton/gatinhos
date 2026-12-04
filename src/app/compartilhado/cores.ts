/**
 * 🎨 PELAGENS
 *
 * Cada pelagem define as cores de um gato de verdade:
 * - `cor`      → cor principal do pelo
 * - `detalhe`  → cor das listras (rajado) ou das manchas brancas (frajola)
 * - `padrao`   → 'liso', 'rajado' ou 'frajola' (preto e branco)
 * - `olhos`    → cor da íris
 * - `contorno` → cor do traço em volta do desenho
 * - `nariz`    → cor do narizinho
 *
 * Todos os gatos aceitam `pelagem="preto"` (ou outra) e, se quiser,
 * `cor`, `corDetalhe` e `corOlhos` para personalizar.
 */
export type PadraoPelo = 'liso' | 'rajado' | 'frajola';
export type NomePelagem = 'preto' | 'branco' | 'frajola' | 'rajado' | 'laranja';

export interface Pelagem {
  cor: string;
  detalhe: string;
  padrao: PadraoPelo;
  olhos: string;
  contorno: string;
  nariz: string;
}

export const PELAGENS: Record<NomePelagem, Pelagem> = {
  preto: { cor: '#25222b', detalhe: '#25222b', padrao: 'liso', olhos: '#c6dd3e', contorno: '#0c0a10', nariz: '#4b3f49' },
  branco: { cor: '#f8f6f2', detalhe: '#e4ddd4', padrao: 'liso', olhos: '#5fb0e6', contorno: '#4b4257', nariz: '#f1a3b4' },
  frajola: { cor: '#25222b', detalhe: '#f8f6f2', padrao: 'frajola', olhos: '#e9c440', contorno: '#0c0a10', nariz: '#f1a3b4' },
  rajado: { cor: '#a2a1aa', detalhe: '#56545f', padrao: 'rajado', olhos: '#9ccc4f', contorno: '#2e2b35', nariz: '#c98a95' },
  laranja: { cor: '#f0a04b', detalhe: '#c4661c', padrao: 'rajado', olhos: '#d9a320', contorno: '#4a2a12', nariz: '#e88a8a' },
};

/** Lista com o nome de todas as pelagens, na ordem de exibição. */
export const NOMES_PELAGENS = Object.keys(PELAGENS) as NomePelagem[];

/** Nomes "bonitos" para mostrar na tela. */
export const ROTULOS_PELAGENS: Record<NomePelagem, string> = {
  preto: 'Pretinho',
  branco: 'Branquinho',
  frajola: 'Preto e branco',
  rajado: 'Cinza rajado',
  laranja: 'Laranjinha',
};

/**
 * Junta uma pelagem pronta com cores personalizadas.
 * Valores vazios ('') mantêm a cor original da pelagem.
 */
export function montarPelagem(nome: NomePelagem, cor = '', detalhe = '', olhos = ''): Pelagem {
  const base = PELAGENS[nome] ?? PELAGENS.laranja;
  return { ...base, cor: cor || base.cor, detalhe: detalhe || base.detalhe, olhos: olhos || base.olhos };
}

/** Sorteia o nome de uma pelagem. */
export function pelagemAleatoria(): NomePelagem {
  return NOMES_PELAGENS[Math.floor(Math.random() * NOMES_PELAGENS.length)];
}

/**
 * Escurece (fator < 1) ou clareia (fator > 1) uma cor hexadecimal.
 * Usado para pintar as patinhas do lado de lá um pouco mais escuras.
 */
export function ajustarCor(hex: string, fator: number): string {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!m) return hex; // cores CSS por nome ficam como estão
  const canal = (v: string) => Math.max(0, Math.min(255, Math.round(parseInt(v, 16) * fator)));
  return '#' + [m[1], m[2], m[3]].map((v) => canal(v).toString(16).padStart(2, '0')).join('');
}

/** Gera ids únicos para <clipPath>/<filter> de cada desenho SVG. */
let contadorIds = 0;
export function novoIdSvg(prefixo: string): string {
  return `${prefixo}-${++contadorIds}`;
}

/** `true` se a cor (hex) for escura — útil para escolher bigodes claros ou escuros. */
export function ehCorEscura(hex: string): boolean {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!m) return false;
  const [r, g, b] = [m[1], m[2], m[3]].map((v) => parseInt(v, 16));
  return r * 0.3 + g * 0.59 + b * 0.11 < 70;
}
