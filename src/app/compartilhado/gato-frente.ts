import { Component, computed, input } from '@angular/core';
import { CONTORNO } from './cores';
import { limitar } from './animacao';

/** Posições possíveis dos bracinhos do gato de frente. */
export type PoseBracos = 'baixo' | 'cima' | 'aceno';

/**
 * 🐱 Gatinho de FRENTE, desenhado em SVG.
 *
 * Serve de base para os exemplos em que o gato fica parado, pendurado,
 * acena, amassa pãozinho, dorme ou acompanha algo com os olhos.
 *
 * Uso:
 * ```html
 * <app-gato-frente cor="#9aa5b1" bracos="aceno" [olharX]="0.5" />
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
      <!-- Rabo -->
      <g class="cauda" [class.abanando]="abanarRabo()">
        <path d="M68 98 Q98 94 92 62" [attr.stroke]="contorno" stroke-width="10" />
        <path d="M68 98 Q98 94 92 62" [attr.stroke]="cor()" stroke-width="6" />
      </g>

      <!-- Corpo e barriguinha -->
      <g class="tronco" [class.respirando]="dormindo()">
        <ellipse cx="50" cy="84" rx="25" ry="22" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        <ellipse cx="50" cy="88" rx="13" ry="13" fill="rgba(255,255,255,.4)" />
      </g>

      <!-- Patinhas de baixo (as que "amassam pãozinho") -->
      <ellipse class="pe esq" [class.amassando]="amassar()" cx="39" cy="104" rx="9" ry="5.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
      <ellipse class="pe dir" [class.amassando]="amassar()" cx="61" cy="104" rx="9" ry="5.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />

      <!-- Bracinhos para cima (pose "pendurado"): desenhados antes da cabeça -->
      @if (bracos() === 'cima') {
        <g>
          <path d="M33 72 L27 -14" [attr.stroke]="contorno" stroke-width="12" />
          <path d="M33 72 L27 -14" [attr.stroke]="cor()" stroke-width="8" />
          <path d="M67 72 L73 -14" [attr.stroke]="contorno" stroke-width="12" />
          <path d="M67 72 L73 -14" [attr.stroke]="cor()" stroke-width="8" />
        </g>
      }

      <!-- Orelhas -->
      <polygon points="27,34 29,6 49,22" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" stroke-linejoin="round" />
      <polygon points="51,22 71,6 73,34" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" stroke-linejoin="round" />
      <polygon points="31,27 32,13 42,22" fill="#f7a8b8" />
      <polygon points="58,22 68,13 69,27" fill="#f7a8b8" />

      <!-- Cabeça -->
      <circle cx="50" cy="46" r="27" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
      @if (listras()) {
        <path d="M50 20 L50 30 M41 21 L43 29 M59 21 L57 29" stroke="rgba(0,0,0,.22)" stroke-width="3.5" />
      }

      <!-- Olhos: abertos (com pupilas que podem "olhar") ou fechadinhos -->
      @if (dormindo()) {
        <path d="M34 46 Q40 51 46 46 M54 46 Q60 51 66 46" [attr.stroke]="contorno" stroke-width="2.5" />
      } @else {
        <g class="olhos" [class.piscando]="piscar()">
          <ellipse cx="39" cy="44" rx="6.5" ry="7.5" fill="#fff" [attr.stroke]="contorno" stroke-width="1.5" />
          <ellipse cx="61" cy="44" rx="6.5" ry="7.5" fill="#fff" [attr.stroke]="contorno" stroke-width="1.5" />
          <circle [attr.cx]="39 + desvioX()" [attr.cy]="44 + desvioY()" r="3.8" [attr.fill]="contorno" />
          <circle [attr.cx]="61 + desvioX()" [attr.cy]="44 + desvioY()" r="3.8" [attr.fill]="contorno" />
          <circle [attr.cx]="40 + desvioX()" [attr.cy]="42.5 + desvioY()" r="1.2" fill="#fff" />
          <circle [attr.cx]="62 + desvioX()" [attr.cy]="42.5 + desvioY()" r="1.2" fill="#fff" />
        </g>
      }

      <!-- Bochechas, nariz, boquinha e bigodes -->
      <ellipse cx="31" cy="57" rx="5" ry="3" fill="#ff9aa2" opacity=".6" />
      <ellipse cx="69" cy="57" rx="5" ry="3" fill="#ff9aa2" opacity=".6" />
      <path d="M47 54 L53 54 L50 57.5 Z" fill="#f28b9b" stroke="none" />
      <path d="M50 57.5 Q47 62 43 59.5 M50 57.5 Q53 62 57 59.5" [attr.stroke]="contorno" stroke-width="1.6" />
      <path d="M29 54 L12 51 M29 58 L12 60 M71 54 L88 51 M71 58 L88 60" [attr.stroke]="contorno" stroke-width="1" />

      <!-- Bracinho que acena -->
      @if (bracos() === 'aceno') {
        <g class="braco-aceno">
          <path d="M68 74 L88 36" [attr.stroke]="contorno" stroke-width="12" />
          <path d="M68 74 L88 36" [attr.stroke]="cor()" stroke-width="8" />
          <circle cx="89" cy="33" r="3" fill="#f7a8b8" />
        </g>
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    path { fill: none; stroke-linecap: round; stroke-linejoin: round; }

    .cauda, .olhos, .pe, .braco-aceno, .tronco { transform-box: fill-box; }

    /* Rabo abanando: gira a partir da base (canto inferior esquerdo) */
    .cauda { transform-origin: 0% 100%; }
    .cauda.abanando { animation: abanar calc(var(--ritmo) * 2) ease-in-out infinite; }

    /* Piscadinha de vez em quando */
    .olhos { transform-origin: center; }
    .olhos.piscando { animation: piscar 4s infinite; }

    /* Amassar pãozinho: as patinhas sobem e descem alternadas */
    .pe.amassando { animation: amassar var(--ritmo) ease-in-out infinite; }
    .pe.dir.amassando { animation-delay: calc(var(--ritmo) / -2); }

    /* Acenar: o braço gira a partir do ombro */
    .braco-aceno { transform-origin: 0% 100%; animation: acenar calc(var(--ritmo) / 1.5) ease-in-out infinite alternate; }

    /* Respiração quando está dormindo */
    .tronco { transform-origin: 50% 100%; }
    .tronco.respirando { animation: respirar 3s ease-in-out infinite; }

    @keyframes abanar { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-18deg); } }
    @keyframes piscar { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
    @keyframes amassar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
    @keyframes acenar { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }
    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05, 1.08); } }
  `,
})
export class GatoFrente {
  /** Cor da pelagem (qualquer cor CSS). */
  readonly cor = input('#f4a261');
  /** Largura do desenho em pixels. A altura é proporcional (×1,34). */
  readonly tamanho = input(90);
  /** Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado) ou `aceno`. */
  readonly bracos = input<PoseBracos>('baixo');
  /** Para onde as pupilas olham na horizontal: -1 (esquerda) a 1 (direita). */
  readonly olharX = input(0);
  /** Para onde as pupilas olham na vertical: -1 (cima) a 1 (baixo). */
  readonly olharY = input(0);
  /** Pisca os olhos de vez em quando. */
  readonly piscar = input(true);
  /** Balança o rabinho. */
  readonly abanarRabo = input(true);
  /** Mexe as patinhas da frente como quem amassa pãozinho. */
  readonly amassar = input(false);
  /** Olhos fechados e respiração lenta. */
  readonly dormindo = input(false);
  /** Desenha listrinhas na testa. */
  readonly listras = input(false);
  /** Multiplicador da velocidade das animações (2 = duas vezes mais rápido). */
  readonly velocidade = input(1);

  protected readonly contorno = CONTORNO;
  protected readonly ritmo = computed(() => `${0.8 / Math.max(this.velocidade(), 0.1)}s`);
  /** Converte o "olhar" (-1..1) em deslocamento das pupilas, em unidades do SVG. */
  protected readonly desvioX = computed(() => limitar(this.olharX(), -1, 1) * 2.6);
  protected readonly desvioY = computed(() => limitar(this.olharY(), -1, 1) * 3);
}
