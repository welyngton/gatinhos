import { Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NomePelagem, ajustarCor, ehCorEscura, montarPelagem, novoIdSvg } from './cores';

/** Tipo de passada: `andar` (passo a passo) ou `trote` (mais rápido, pares em diagonal). */
export type Marcha = 'andar' | 'trote';
/**
 * Converte uma velocidade em pixels/segundo no multiplicador de passadas
 * (input `velocidade`), para as patas acompanharem o chão sem "patinar".
 */
export function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {
  const passada = marcha === 'trote' ? 1.07 : 0.38; // px/s andados por px de tamanho, na velocidade 1
  return Math.max(pxPorSegundo / (passada * tamanho), 0.3);
}

/** Postura do corpo. */
export type PosePerfil = 'em-pe' | 'agachado' | 'saltando' | 'espreguicando';

/**
 * 🐈 Gatinho de PERFIL (olhando para a direita), desenhado em SVG.
 *
 * É o "boneco" de todos os exemplos em que o gato anda ou corre.
 *
 * COMO O ANDAR FUNCIONA (é igual ao de um gato de verdade):
 * - Cada perna tem duas partes articuladas: a coxa/braço gira no quadril/ombro
 *   e a canela/antebraço gira no joelho/cotovelo, dobrando para levantar a pata.
 * - As 4 patas NÃO se movem juntas. No `andar`, a ordem é:
 *   traseira de cá → dianteira de cá → traseira de lá → dianteira de lá,
 *   cada uma 1/4 de ciclo depois da outra (variável CSS `--fase`).
 * - No `trote`, as patas se movem em pares na diagonal.
 * - O corpo sobe e desce de leve, a cabeça balança e o rabo ondula.
 *
 * Uso:
 * ```html
 * <app-gato-perfil pelagem="frajola" [andando]="true" />
 * <app-gato-perfil pelagem="laranja" marcha="trote" [andando]="true" />
 * ```
 */
@Component({
  selector: 'app-gato-perfil',
  imports: [NgTemplateOutlet],
  template: `
    <svg
      viewBox="0 0 160 104"
      [attr.width]="tamanho()"
      [attr.height]="tamanho() * 0.65"
      [class.andando]="andando()"
      [class.trote]="marcha() === 'trote'"
      [attr.data-pose]="pose()"
      [style.--ciclo]="ciclo()"
      aria-hidden="true"
    >
      <defs>
        <!-- Contorno: "engorda" a silhueta inteira e pinta por baixo (sem linhas internas) -->
        <filter [attr.id]="idContorno" x="-10%" y="-10%" width="120%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="grosso" />
          <feFlood [attr.flood-color]="p().contorno" />
          <feComposite in2="grosso" operator="in" result="borda" />
          <feMerge><feMergeNode in="borda" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <!-- Recorte do tronco: listras e manchas não "vazam" para fora do corpo -->
        <clipPath [attr.id]="idCorpo"><path [attr.d]="tronco" /></clipPath>
      </defs>

      <g [attr.filter]="'url(#' + idContorno + ')'">
        <g class="gato">
          <!-- RABO: base + ponta, cada parte ondula num ritmo -->
          <g transform="translate(41 44)">
            <g class="cauda-base">
              <path d="M0 0 C-12 -2 -20 -10 -20 -26" [attr.stroke]="p().cor" stroke-width="7" />
              @if (p().padrao === 'rajado') {
                <path d="M0 0 C-12 -2 -20 -10 -20 -26" [attr.stroke]="p().detalhe" stroke-width="7" stroke-dasharray="3 5" stroke-linecap="butt" />
              }
              <g transform="translate(-20 -26)">
                <g class="cauda-ponta">
                  <path d="M0 0 C0 -10 3 -15 9 -17" [attr.stroke]="p().cor" stroke-width="7" />
                  @if (p().padrao === 'rajado') {
                    <path d="M0 0 C0 -10 3 -15 9 -17" [attr.stroke]="p().detalhe" stroke-width="7" stroke-dasharray="3 5" stroke-linecap="butt" />
                  }
                </g>
              </g>
            </g>
          </g>

          <!-- PATAS DO LADO DE LÁ (mais escuras/claras, atrás do corpo) -->
          @for (perna of pernasLonge; track perna.id) {
            <ng-container *ngTemplateOutlet="pernaTpl; context: { $implicit: perna, cor: corLonge(), detalhe: detalheLonge() }" />
          }

          <!-- TRONCO + pescoço -->
          <path [attr.d]="tronco" [attr.fill]="p().cor" />
          <path d="M112 44 L127 30" [attr.stroke]="p().cor" stroke-width="20" />
          <g [attr.clip-path]="'url(#' + idCorpo + ')'">
            @if (p().padrao === 'rajado') {
              <path d="M58 36 Q55 45 60 53 M68 36 Q65 45 69 53 M78 37 Q76 45 79 52 M88 38 Q86 45 90 51 M98 37 Q97 43 100 49 M47 40 Q46 46 49 52"
                    [attr.stroke]="p().detalhe" stroke-width="4" />
            }
            @if (p().padrao === 'frajola') {
              <path d="M84 70 C94 58 112 50 132 48 L132 72 Z" [attr.fill]="p().detalhe" />
            }
          </g>
          @if (p().padrao === 'frajola') {
            <ellipse cx="127" cy="44" rx="6" ry="9" [attr.fill]="p().detalhe" />
          }

          <!-- CABEÇA -->
          <g class="cabeca">
            <polygon points="133,16 140,2 144,17" [attr.fill]="corLonge()" />
            <ellipse cx="134" cy="26" rx="13" ry="12" [attr.fill]="p().cor" />
            <ellipse cx="145" cy="30" rx="7.5" ry="6" [attr.fill]="p().cor" />
            <polygon points="122,19 124,3 134,15" [attr.fill]="p().cor" />
            <polygon points="125,15 126,8 131,14" [attr.fill]="p().nariz" opacity=".55" />
            @if (p().padrao === 'rajado') {
              <path d="M128 16 L130 22 M133 14 L134 20 M138 15 L137 20 M125 27 L131 28" [attr.stroke]="p().detalhe" stroke-width="2" />
            }
            @if (p().padrao === 'frajola') {
              <ellipse cx="146" cy="32.5" rx="6.5" ry="4.5" [attr.fill]="p().detalhe" />
            }
            <g class="olho">
              <ellipse cx="141" cy="23.5" rx="3" ry="3.3" [attr.fill]="p().olhos" />
              <ellipse cx="141.8" cy="23.5" rx="1" ry="2.8" fill="#111" />
              <circle cx="142.6" cy="22.2" r=".8" fill="#fff" />
            </g>
            <path d="M151 27.6 L154 27.2 L153.2 30 Z" [attr.fill]="p().nariz" />
            <path d="M153 30.2 Q151 33.5 147.5 32.8" [attr.stroke]="p().contorno" stroke-width=".8" />
            <path d="M146 30 L160 27 M146 31.5 L160 32.5 M146 33 L158 37" [attr.stroke]="corBigode()" stroke-width=".6" />
          </g>

          <!-- PATAS DO LADO DE CÁ (na frente do corpo) -->
          @for (perna of pernasPerto; track perna.id) {
            <ng-container *ngTemplateOutlet="pernaTpl; context: { $implicit: perna, cor: p().cor, detalhe: p().detalhe }" />
          }
        </g>
      </g>

      <!-- Molde de uma perna articulada (coxa + canela + pata) -->
      <ng-template #pernaTpl let-perna let-cor="cor" let-detalhe="detalhe">
        <svg:g [attr.transform]="'translate(' + perna.x + ' ' + perna.y + ')'">
          @if (perna.tipo === 'tras') {
            <svg:g class="coxa tras" [style.--fase]="perna.fase" [style.--fase-trote]="perna.faseTrote">
              <svg:path d="M0 -3 L6 20" [attr.stroke]="cor" stroke-width="15" />
              @if (p().padrao === 'rajado') {
                <svg:path d="M0 -3 L6 20" [attr.stroke]="detalhe" stroke-width="15" stroke-dasharray="2.5 6" stroke-linecap="butt" opacity=".6" />
              }
              <svg:g transform="translate(6 20)">
                <svg:g class="canela tras" [style.--fase]="perna.fase" [style.--fase-trote]="perna.faseTrote">
                  <svg:path d="M0 0 L-6 15 L-2 28" [attr.stroke]="cor" stroke-width="8" />
                  @if (p().padrao === 'frajola') {
                    <svg:path d="M-3 21 L-2 28" [attr.stroke]="detalhe" stroke-width="8" />
                  }
                  <svg:ellipse cx="1" cy="29" rx="5.5" ry="3" [attr.fill]="p().padrao === 'frajola' ? detalhe : cor" />
                </svg:g>
              </svg:g>
            </svg:g>
          } @else {
            <svg:g class="coxa frente" [style.--fase]="perna.fase" [style.--fase-trote]="perna.faseTrote">
              <svg:path d="M0 -4 L-1 22" [attr.stroke]="cor" stroke-width="12" />
              <svg:g transform="translate(-1 22)">
                <svg:g class="canela frente" [style.--fase]="perna.fase" [style.--fase-trote]="perna.faseTrote">
                  <svg:path d="M0 0 L1 25" [attr.stroke]="cor" stroke-width="8" />
                  @if (p().padrao === 'rajado') {
                    <svg:path d="M0 0 L1 25" [attr.stroke]="detalhe" stroke-width="8" stroke-dasharray="2 7" stroke-linecap="butt" opacity=".6" />
                  }
                  @if (p().padrao === 'frajola') {
                    <svg:path d="M0.6 16 L1 25" [attr.stroke]="detalhe" stroke-width="8" />
                  }
                  <svg:ellipse cx="3" cy="26" rx="5.5" ry="3" [attr.fill]="p().padrao === 'frajola' ? detalhe : cor" />
                </svg:g>
              </svg:g>
            </svg:g>
          }
        </svg:g>
      </ng-template>
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    path:not([fill]) { fill: none; }
    path { stroke-linecap: round; stroke-linejoin: round; }

    /* Cada articulação gira em torno do ponto (0,0) do seu grupo (quadril, joelho...) */
    .coxa, .canela, .cauda-base, .cauda-ponta { transform-box: view-box; transform-origin: 0 0; }
    .gato { transform-box: view-box; transform-origin: 80px 60px; }
    .cabeca { transform-box: view-box; transform-origin: 122px 40px; }
    .olho { transform-box: fill-box; transform-origin: center; animation: piscar 5s infinite; }

    /* Rabo sempre ondulando devagar */
    .cauda-base { animation: rabo 2.6s ease-in-out infinite alternate; }
    .cauda-ponta { animation: rabo-ponta 2.6s ease-in-out infinite alternate; animation-delay: -.6s; }

    /* ===== ANDAR ===== (atraso = fase da perna × duração do ciclo) */
    .andando .coxa, .andando .canela {
      animation-duration: var(--ciclo);
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
      animation-delay: calc(var(--ciclo) * var(--fase) * -1);
    }
    .andando .coxa.tras { animation-name: coxa-tras; }
    .andando .canela.tras { animation-name: canela-tras; }
    .andando .coxa.frente { animation-name: coxa-frente; }
    .andando .canela.frente { animation-name: canela-frente; }
    .andando .gato { animation: balanco calc(var(--ciclo) / 2) ease-in-out infinite; }
    .andando .cabeca { animation: cabeca var(--ciclo) ease-in-out infinite; }

    /* ===== TROTE ===== pares diagonais juntos e passadas mais longas */
    .andando.trote .coxa, .andando.trote .canela { animation-delay: calc(var(--ciclo) * var(--fase-trote) * -1); }
    .andando.trote .coxa.tras { animation-name: coxa-tras-trote; }
    .andando.trote .coxa.frente { animation-name: coxa-frente-trote; }

    /* ===== POSES ===== */
    [data-pose='agachado'] .gato { transform: translateY(12px); }
    [data-pose='agachado'] .coxa.tras { transform: rotate(-40deg); }
    [data-pose='agachado'] .canela.tras { transform: rotate(70deg); }
    [data-pose='agachado'] .coxa.frente { transform: rotate(38deg); }
    [data-pose='agachado'] .canela.frente { transform: rotate(-65deg); }

    [data-pose='saltando'] .gato { transform: rotate(-6deg); }
    [data-pose='saltando'] .coxa.tras { transform: rotate(55deg); }
    [data-pose='saltando'] .canela.tras { transform: rotate(25deg); }
    [data-pose='saltando'] .coxa.frente { transform: rotate(-70deg); }
    [data-pose='saltando'] .canela.frente { transform: rotate(-15deg); }

    [data-pose='espreguicando'] .gato { transform-origin: 46px 48px; animation: espreguicar 3s ease-in-out infinite alternate; }
    [data-pose='espreguicando'] .coxa.frente { animation: bracos-esticados 3s ease-in-out infinite alternate; }

    @keyframes coxa-tras {
      0%, 100% { transform: rotate(-22deg); }
      55% { transform: rotate(22deg); }
      75% { transform: rotate(4deg); }
    }
    @keyframes canela-tras {
      0%, 50%, 100% { transform: rotate(0); }
      66% { transform: rotate(45deg); }
      86% { transform: rotate(12deg); }
    }
    @keyframes coxa-frente {
      0%, 100% { transform: rotate(-24deg); }
      55% { transform: rotate(18deg); }
      75% { transform: rotate(-6deg); }
    }
    @keyframes canela-frente {
      0%, 50%, 100% { transform: rotate(0); }
      64% { transform: rotate(55deg); }
      84% { transform: rotate(-12deg); }
    }
    @keyframes coxa-tras-trote {
      0%, 100% { transform: rotate(-32deg); }
      55% { transform: rotate(30deg); }
      75% { transform: rotate(4deg); }
    }
    @keyframes coxa-frente-trote {
      0%, 100% { transform: rotate(-34deg); }
      55% { transform: rotate(24deg); }
      75% { transform: rotate(-8deg); }
    }
    @keyframes balanco { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.4px); } }
    @keyframes cabeca { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(2deg); } }
    @keyframes rabo { from { transform: rotate(-7deg); } to { transform: rotate(6deg); } }
    @keyframes rabo-ponta { from { transform: rotate(-18deg); } to { transform: rotate(16deg); } }
    @keyframes piscar { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
    @keyframes espreguicar { 0%, 30% { transform: rotate(0); } 100% { transform: rotate(14deg); } }
    @keyframes bracos-esticados { 0%, 30% { transform: rotate(0); } 100% { transform: rotate(-62deg); } }
  `,
})
export class GatoPerfil {
  /** Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor do pelo personalizada (vazio = cor da pelagem escolhida). */
  readonly cor = input('');
  /** Cor das listras/manchas personalizada (vazio = da pelagem). */
  readonly corDetalhe = input('');
  /** Cor dos olhos personalizada (vazio = da pelagem). */
  readonly corOlhos = input('');
  /** Largura do desenho em pixels. A altura é 65% da largura. */
  readonly tamanho = input(110);
  /** Se `true`, as patas fazem o ciclo de caminhada. */
  readonly andando = input(false);
  /** Tipo de passada: `andar` ou `trote`. */
  readonly marcha = input<Marcha>('andar');
  /** Multiplicador da velocidade das passadas (2 = duas vezes mais rápido). */
  readonly velocidade = input(1);
  /** Postura: `em-pe`, `agachado`, `saltando` ou `espreguicando`. */
  readonly pose = input<PosePerfil>('em-pe');

  /** Contorno do tronco (usado no desenho e no recorte das listras). */
  protected readonly tronco =
    'M40 44 C44 35 62 35 80 38 C96 40 106 34 118 36 C128 38 131 48 127 56 C123 64 112 64 104 63 C90 62 72 66 56 64 C44 63 34 57 40 44 Z';

  /**
   * As 4 pernas: posição do quadril/ombro, tipo e FASE no ciclo.
   * Andar (sequência lateral de um gato real): traseira cá 0 → dianteira cá ¼ → traseira lá ½ → dianteira lá ¾.
   * Trote: pares em diagonal (traseira cá + dianteira lá) e (dianteira cá + traseira lá).
   */
  protected readonly pernasLonge = [
    { id: 'tl', tipo: 'tras', x: 50, y: 48, fase: 0.5, faseTrote: 0.5 },
    { id: 'fl', tipo: 'frente', x: 116, y: 48, fase: 0.75, faseTrote: 0 },
  ];
  protected readonly pernasPerto = [
    { id: 'tp', tipo: 'tras', x: 44, y: 48, fase: 0, faseTrote: 0 },
    { id: 'fp', tipo: 'frente', x: 110, y: 48, fase: 0.25, faseTrote: 0.5 },
  ];

  /** Ids únicos (cada gato tem o próprio contorno e recorte). */
  protected readonly idContorno = novoIdSvg('contorno');
  protected readonly idCorpo = novoIdSvg('corpo');

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));

  /** Cor das patas do lado de lá: um tom diferente para dar profundidade. */
  protected readonly corLonge = computed(() => {
    const cor = this.p().cor;
    return ajustarCor(cor, this.ehEscuro(cor) ? 1.45 : 0.85);
  });
  protected readonly detalheLonge = computed(() => {
    const cor = this.p().detalhe;
    return ajustarCor(cor, this.ehEscuro(cor) ? 1.45 : 0.85);
  });

  /** Bigodes claros em gatos escuros, escuros em gatos claros. */
  protected readonly corBigode = computed(() => (this.ehEscuro(this.p().cor) ? '#d9d4e0' : this.p().contorno));

  /** Duração de um ciclo completo de passos. */
  protected readonly ciclo = computed(() => {
    const base = this.marcha() === 'trote' ? 0.55 : 1.1;
    return `${base / Math.max(this.velocidade(), 0.1)}s`;
  });

  private ehEscuro(hex: string): boolean {
    return ehCorEscura(hex);
  }
}
