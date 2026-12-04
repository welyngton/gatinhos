import { Component, computed, input, signal } from '@angular/core';
import { NomePelagem, ajustarCor, ehCorEscura, montarPelagem } from './cores';
import { criarLoop } from './animacao';
import { ACOES, ALTURA, AcaoMini, FPS, LARGURA, Mat, quadros } from './pixel-gato';

export { ACOES };
export type { AcaoMini };

/**
 * 👾 MINI GATINHO em pixel art (32 × 22 pixels), como um sprite de videogame.
 *
 * Ele sabe fazer várias ações (`acao`): andar, trotar, correr, pular, sentar,
 * abanar o rabo, lamber a pata, bocejar, dormir, amassar pãozinho e muito mais.
 * Os quadros são gerados por `pixel-gato.ts` e pintados aqui com as cores da pelagem.
 *
 * Cada cor vira um único `<path>` (um retângulo por sequência de pixels),
 * então mesmo dezenas de gatinhos na tela continuam leves.
 */
@Component({
  selector: 'app-mini-gato',
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + L + ' ' + A"
      [attr.width]="tamanho()"
      [attr.height]="tamanho() * A / L"
      [class.espelhado]="espelhar()"
      shape-rendering="crispEdges"
      role="img"
      [attr.aria-label]="'Gatinho: ' + acao()"
    >
      @for (c of camadas(); track c.cor) {
        <path [attr.d]="c.d" [attr.fill]="c.cor" />
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { display: block; overflow: visible; image-rendering: pixelated; }
    .espelhado { transform: scaleX(-1); }
  `,
})
export class MiniGato {
  /** O que o gatinho está fazendo (veja a lista `ACOES`). */
  readonly acao = input<AcaoMini>('andar');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Cor personalizada das listras / manchas. */
  readonly corDetalhe = input('');
  /** Cor personalizada dos olhos. */
  readonly corOlhos = input('');
  /** Largura do sprite em pixels da tela (cada pixel do gato fica com tamanho/32). */
  readonly tamanho = input(64);
  /** Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela. */
  readonly velocidade = input(1);
  /** Se `true`, olha para a esquerda. */
  readonly espelhar = input(false);
  /** Mostra sempre este quadro (número), em vez de animar. -1 = anima. */
  readonly quadro = input(-1);

  protected readonly L = LARGURA;
  protected readonly A = ALTURA;

  private readonly tempo = signal(Math.random() * 10);

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));

  /** Lista de quadros já rasterizados (cache por ação + padrão). */
  private readonly lista = computed(() => quadros(this.acao(), this.p().padrao));

  /** Índice do quadro atual. */
  protected readonly indice = computed(() => {
    const n = this.lista().length;
    const fixo = this.quadro();
    if (fixo >= 0) return Math.min(fixo, n - 1);
    const i = Math.floor(this.tempo() * FPS[this.acao()]) % n;
    return i < 0 ? i + n : i; // velocidade negativa = animação ao contrário
  });

  /** Paleta: material → cor. */
  private readonly paleta = computed(() => {
    const p = this.p();
    // patas do lado de lá: mais claras num gato escuro, mais escuras num gato claro
    const longe = ajustarCor(p.cor, ehCorEscura(p.cor) ? 1.6 : 0.8);
    const branco = p.padrao === 'frajola' ? p.detalhe : p.cor;
    return {
      [Mat.Pelo]: p.cor,
      [Mat.Listra]: p.detalhe,
      [Mat.Branco]: branco,
      [Mat.Longe]: longe,
      [Mat.LongeBranco]: ajustarCor(branco, 0.82),
      [Mat.Olho]: p.olhos,
      [Mat.Rosa]: p.nariz,
      [Mat.Boca]: '#3a1622',
      [Mat.Contorno]: p.contorno,
    } as Record<number, string>;
  });

  /** Um `<path>` por cor, juntando pixels vizinhos da mesma linha. */
  protected readonly camadas = computed(() => {
    const g = this.lista()[this.indice()];
    if (!g) return [];
    const pal = this.paleta();
    const caminhos = new Map<string, string>();
    for (let y = 0; y < ALTURA; y++) {
      let x = 0;
      while (x < LARGURA) {
        const m = g[y * LARGURA + x];
        if (!m) { x++; continue; }
        let fim = x + 1;
        while (fim < LARGURA && g[y * LARGURA + fim] === m) fim++;
        const cor = pal[m];
        caminhos.set(cor, (caminhos.get(cor) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);
        x = fim;
      }
    }
    return [...caminhos].map(([cor, d]) => ({ cor, d }));
  });

  constructor() {
    criarLoop((dt) => {
      if (this.quadro() < 0 && this.velocidade()) this.tempo.update((t) => t + dt * this.velocidade());
    });
  }

}
