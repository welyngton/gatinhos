import { Component, computed, input } from '@angular/core';
import { NomePelagem, ajustarCor, ehCorEscura, montarPelagem, novoIdSvg } from './cores';
import { limitar } from './animacao';

/** Posições possíveis dos bracinhos do gato de frente. */
export type PoseBracos = 'baixo' | 'cima' | 'aceno' | 'lambendo';

/**
 * 🐱 Gatinho de FRENTE (sentado), desenhado em SVG.
 *
 * Base dos exemplos em que o gato fica parado, pendurado, acena,
 * amassa pãozinho, dorme, boceja, se lambe ou acompanha algo com os olhos.
 *
 * Uso:
 * ```html
 * <app-gato-frente pelagem="rajado" bracos="aceno" [olharX]="0.5" />
 * <app-gato-frente pelagem="preto" corOlhos="#7ee0ff" [mexerOrelhas]="true" />
 * ```
 */
@Component({
  selector: 'app-gato-frente',
  template: `
    <svg
      viewBox="0 -22 100 134"
      [attr.width]="tamanho()"
      [attr.height]="tamanho() * 1.34"
      [style.--ritmo]="ritmo()"
      aria-hidden="true"
    >
      <defs>
        <clipPath [attr.id]="idCabeca"><ellipse cx="50" cy="47" rx="27" ry="24" /></clipPath>
        <clipPath [attr.id]="idCorpo"><path [attr.d]="corpo" /></clipPath>
      </defs>

      <!-- Rabo (com anéis se for rajado) -->
      <g class="cauda" [class.abanando]="abanarRabo()">
        <path d="M66 100 Q98 98 94 70 Q92 58 84 56" [attr.stroke]="p().contorno" stroke-width="10" />
        <path d="M66 100 Q98 98 94 70 Q92 58 84 56" [attr.stroke]="p().cor" stroke-width="6.5" />
        @if (p().padrao === 'rajado') {
          <path d="M66 100 Q98 98 94 70 Q92 58 84 56" [attr.stroke]="p().detalhe" stroke-width="6.5" stroke-dasharray="4 6" stroke-linecap="butt" />
        }
      </g>

      <!-- Corpo sentado (formato de pera) -->
      <g class="tronco" [class.respirando]="dormindo()">
        <path [attr.d]="corpo" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <g [attr.clip-path]="'url(#' + idCorpo + ')'">
          @if (p().padrao === 'rajado') {
            <path d="M24 78 Q32 80 34 86 M22 90 Q30 91 33 97 M76 78 Q68 80 66 86 M78 90 Q70 91 67 97" [attr.stroke]="p().detalhe" stroke-width="3.5" />
          }
          @if (p().padrao === 'frajola') {
            <ellipse cx="50" cy="92" rx="15" ry="26" [attr.fill]="p().detalhe" />
          } @else {
            <ellipse cx="50" cy="92" rx="11" ry="18" [attr.fill]="barriga()" />
          }
        </g>
      </g>

      <!-- Patinhas de baixo (as que "amassam pãozinho") -->
      <ellipse class="pe esq" [class.amassando]="amassar()" cx="40" cy="105" rx="8" ry="5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />
      <ellipse class="pe dir" [class.amassando]="amassar()" cx="60" cy="105" rx="8" ry="5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />

      <!-- Bracinhos para cima (pose "pendurado"): desenhados antes da cabeça -->
      @if (bracos() === 'cima') {
        <g>
          <path d="M35 74 L28 -14 M65 74 L72 -14" [attr.stroke]="p().contorno" stroke-width="11" />
          <path d="M35 74 L28 -14 M65 74 L72 -14" [attr.stroke]="p().cor" stroke-width="7.5" />
          <circle cx="28" cy="-14" r="5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />
          <circle cx="72" cy="-14" r="5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />
        </g>
      }

      <!-- Orelhas (podem dar umas mexidinhas) -->
      <g class="orelha esq" [class.mexendo]="mexerOrelhas()">
        <path d="M27 36 L27 8 Q28 5 31 7 L48 24" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <path d="M31 28 L31 14 L41 23" [attr.fill]="p().nariz" opacity=".55" stroke="none" />
      </g>
      <g class="orelha dir" [class.mexendo]="mexerOrelhas()">
        <path d="M73 36 L73 8 Q72 5 69 7 L52 24" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <path d="M69 28 L69 14 L59 23" [attr.fill]="p().nariz" opacity=".55" stroke="none" />
      </g>

      <!-- Cabeça: um pouco mais larga que alta, como gato de verdade -->
      <ellipse cx="50" cy="47" rx="27" ry="24" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
      <g [attr.clip-path]="'url(#' + idCabeca + ')'">
        @if (p().padrao === 'rajado') {
          <!-- o "M" na testa e as listras das bochechas -->
          <path d="M40 26 L43 35 L50 29 L57 35 L60 26 M50 22 L50 30 M22 48 L32 50 M22 55 L31 55 M78 48 L68 50 M78 55 L69 55"
                [attr.stroke]="p().detalhe" stroke-width="2.6" />
        }
        @if (p().padrao === 'frajola') {
          <!-- máscara branca no focinho, típica do preto e branco -->
          <path d="M50 38 C40 40 34 52 33 72 L67 72 C66 52 60 40 50 38 Z" [attr.fill]="p().detalhe" />
        }
      </g>

      <!-- Olhos: íris colorida e pupila em fenda (ou fechados) -->
      @if (dormindo()) {
        <path d="M34 47 Q40 52 46 47 M54 47 Q60 52 66 47" [attr.stroke]="p().contorno" stroke-width="2.5" />
      } @else {
        <g class="olhos" [class.piscando]="piscar()">
          <ellipse cx="39" cy="45" rx="6.5" ry="7" [attr.fill]="p().olhos" [attr.stroke]="p().contorno" stroke-width="1.5" />
          <ellipse cx="61" cy="45" rx="6.5" ry="7" [attr.fill]="p().olhos" [attr.stroke]="p().contorno" stroke-width="1.5" />
          <ellipse [attr.cx]="39 + desvioX()" [attr.cy]="45 + desvioY()" [attr.rx]="pupila()" ry="5.4" fill="#111" />
          <ellipse [attr.cx]="61 + desvioX()" [attr.cy]="45 + desvioY()" [attr.rx]="pupila()" ry="5.4" fill="#111" />
          <circle [attr.cx]="40.5 + desvioX()" [attr.cy]="42.5 + desvioY()" r="1.4" fill="#fff" />
          <circle [attr.cx]="62.5 + desvioX()" [attr.cy]="42.5 + desvioY()" r="1.4" fill="#fff" />
        </g>
      }

      <!-- Nariz, boca (que pode bocejar) e bigodes -->
      <path d="M46.5 54 L53.5 54 L50 58 Z" [attr.fill]="p().nariz" />
      <g class="boca" [class.bocejando]="bocejar()">
        <path d="M50 58 Q47 62.5 43 60 M50 58 Q53 62.5 57 60" [attr.stroke]="p().contorno" stroke-width="1.5" />
        <ellipse class="bocejo" cx="50" cy="63" rx="4.5" ry="5" fill="#7a2e3f" [attr.stroke]="p().contorno" stroke-width="1.2" />
      </g>
      <path d="M30 55 L10 52 M30 58.5 L10 60 M31 61 L13 66 M70 55 L90 52 M70 58.5 L90 60 M69 61 L87 66" [attr.stroke]="corBigode()" stroke-width="1" />

      <!-- Bracinho que acena -->
      @if (bracos() === 'aceno') {
        <g class="braco-aceno">
          <path d="M66 76 L86 40" [attr.stroke]="p().contorno" stroke-width="11" />
          <path d="M66 76 L86 40" [attr.stroke]="p().cor" stroke-width="7.5" />
          <circle cx="87" cy="37" r="5.5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />
          <circle cx="87" cy="37" r="2" [attr.fill]="p().nariz" />
        </g>
      }

      <!-- Patinha subindo até a boca para se lamber -->
      @if (bracos() === 'lambendo') {
        <g class="braco-lambendo">
          <path d="M40 80 L44 64" [attr.stroke]="p().contorno" stroke-width="11" />
          <path d="M40 80 L44 64" [attr.stroke]="p().cor" stroke-width="7.5" />
          <ellipse cx="45" cy="62" rx="6" ry="5" [attr.fill]="corPatas()" [attr.stroke]="p().contorno" stroke-width="2" />
          <ellipse class="lingua" cx="50" cy="61" rx="2.2" ry="3" fill="#f07a92" />
        </g>
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    path:not([fill]) { fill: none; }
    path { stroke-linecap: round; stroke-linejoin: round; }

    .cauda, .olhos, .pe, .braco-aceno, .braco-lambendo, .tronco, .orelha, .bocejo, .lingua { transform-box: fill-box; }

    /* Rabo abanando a partir da base */
    .cauda { transform-origin: 0% 100%; }
    .cauda.abanando { animation: abanar calc(var(--ritmo) * 3) ease-in-out infinite; }

    /* Piscadinha */
    .olhos { transform-origin: center; }
    .olhos.piscando { animation: piscar 4.5s infinite; }

    /* Orelhas que mexem de vez em quando (cada uma num tempo) */
    .orelha.esq { transform-origin: 100% 100%; }
    .orelha.dir { transform-origin: 0% 100%; }
    .orelha.esq.mexendo { animation: orelha-esq 3.2s ease-in-out infinite; }
    .orelha.dir.mexendo { animation: orelha-dir 4.1s ease-in-out infinite 1s; }

    /* Bocejo: a boca aberta aparece de tempos em tempos */
    .bocejo { transform-origin: 50% 0; transform: scale(0); }
    .bocejando .bocejo { animation: bocejo 5s ease-in-out infinite; }

    /* Amassar pãozinho */
    .pe.amassando { animation: amassar var(--ritmo) ease-in-out infinite; }
    .pe.dir.amassando { animation-delay: calc(var(--ritmo) / -2); }

    /* Acenar: o braço gira a partir do ombro */
    .braco-aceno { transform-origin: 0% 100%; animation: acenar calc(var(--ritmo) / 1.5) ease-in-out infinite alternate; }

    /* Lambendo a patinha: a pata sobe e desce e a linguinha aparece */
    .braco-lambendo { transform-origin: 0% 100%; animation: lamber var(--ritmo) ease-in-out infinite; }
    .lingua { transform-origin: 50% 0; animation: lingua var(--ritmo) ease-in-out infinite; }

    /* Respiração quando está dormindo */
    .tronco { transform-origin: 50% 100%; }
    .tronco.respirando { animation: respirar 3s ease-in-out infinite; }

    @keyframes abanar { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-14deg); } }
    @keyframes piscar { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
    @keyframes orelha-esq { 0%, 80%, 100% { transform: rotate(0); } 85% { transform: rotate(-14deg); } 90% { transform: rotate(4deg); } }
    @keyframes orelha-dir { 0%, 75%, 100% { transform: rotate(0); } 80% { transform: rotate(14deg); } 86% { transform: rotate(-4deg); } }
    @keyframes bocejo { 0%, 55%, 85%, 100% { transform: scale(0); } 65%, 78% { transform: scale(1); } }
    @keyframes amassar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
    @keyframes acenar { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }
    @keyframes lamber { 0%, 100% { transform: rotate(0) translateY(0); } 50% { transform: rotate(-8deg) translateY(-2px); } }
    @keyframes lingua { 0%, 40%, 100% { transform: scaleY(0); } 60%, 80% { transform: scaleY(1); } }
    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04, 1.07); } }
  `,
})
export class GatoFrente {
  /** Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor do pelo personalizada (vazio = cor da pelagem escolhida). */
  readonly cor = input('');
  /** Cor das listras/manchas personalizada (vazio = da pelagem). */
  readonly corDetalhe = input('');
  /** Cor dos olhos personalizada (vazio = da pelagem). */
  readonly corOlhos = input('');
  /** Largura do desenho em pixels. A altura é proporcional (×1,34). */
  readonly tamanho = input(90);
  /** Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado), `aceno` ou `lambendo`. */
  readonly bracos = input<PoseBracos>('baixo');
  /** Para onde as pupilas olham na horizontal: -1 (esquerda) a 1 (direita). */
  readonly olharX = input(0);
  /** Para onde as pupilas olham na vertical: -1 (cima) a 1 (baixo). */
  readonly olharY = input(0);
  /** Pupilas abertas (0 = fendinha, 1 = bem redondas, como gato animado). */
  readonly pupilaAberta = input(0.5);
  /** Pisca os olhos de vez em quando. */
  readonly piscar = input(true);
  /** Balança o rabinho. */
  readonly abanarRabo = input(true);
  /** Mexe as orelhas de vez em quando. */
  readonly mexerOrelhas = input(false);
  /** Boceja de tempos em tempos. */
  readonly bocejar = input(false);
  /** Mexe as patinhas da frente como quem amassa pãozinho. */
  readonly amassar = input(false);
  /** Olhos fechados e respiração lenta. */
  readonly dormindo = input(false);
  /** Multiplicador da velocidade das animações (2 = duas vezes mais rápido). */
  readonly velocidade = input(1);

  protected readonly idCabeca = novoIdSvg('cabeca');
  protected readonly idCorpo = novoIdSvg('corpo-frente');
  /** Corpo sentado: largo embaixo, estreito no pescoço. */
  protected readonly corpo = 'M50 62 C34 62 26 76 25 92 C24 103 34 108 50 108 C66 108 76 103 75 92 C74 76 66 62 50 62 Z';

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));
  /** Patinhas brancas no frajola; nos outros, a cor do pelo. */
  protected readonly corPatas = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));
  /** Barriguinha um tom mais clara que o pelo. */
  protected readonly barriga = computed(() => ajustarCor(this.p().cor, ehCorEscura(this.p().cor) ? 1.5 : 1.12));
  protected readonly corBigode = computed(() => (ehCorEscura(this.p().cor) ? '#d9d4e0' : this.p().contorno));

  protected readonly ritmo = computed(() => `${0.8 / Math.max(this.velocidade(), 0.1)}s`);
  /** Largura da pupila: de fendinha (1,4) a redonda (5). */
  protected readonly pupila = computed(() => 1.4 + limitar(this.pupilaAberta(), 0, 1) * 3.6);
  /** Converte o "olhar" (-1..1) em deslocamento das pupilas, em unidades do SVG. */
  protected readonly desvioX = computed(() => limitar(this.olharX(), -1, 1) * 2.4);
  protected readonly desvioY = computed(() => limitar(this.olharY(), -1, 1) * 1.8);
}
