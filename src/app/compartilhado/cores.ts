/**
 * Paleta de pelagens usada pelos exemplos.
 * Qualquer cor CSS válida também funciona nos parâmetros `cor`.
 */
export const PELAGENS = {
  laranja: '#f4a261',
  caramelo: '#d4a373',
  cinza: '#9aa5b1',
  preto: '#4a4453',
  creme: '#f3e9dc',
  branco: '#ffffff',
} as const;

/** Lista com todas as pelagens, útil para sortear uma cor. */
export const LISTA_PELAGENS: string[] = Object.values(PELAGENS);

/** Sorteia uma pelagem aleatória da paleta. */
export function pelagemAleatoria(): string {
  return LISTA_PELAGENS[Math.floor(Math.random() * LISTA_PELAGENS.length)];
}

/** Cor do contorno (traço) de todos os desenhos. */
export const CONTORNO = '#3b2a2a';
