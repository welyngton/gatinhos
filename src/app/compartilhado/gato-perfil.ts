import { Component, computed, input } from '@angular/core';
import { CONTORNO } from './cores';

/**
 * 🐈 Gatinho de PERFIL (olhando para a direita), desenhado em SVG.
 *
 * É o "boneco" usado por todos os exemplos em que o gato corre ou anda.
 * Ele só sabe mexer as patinhas, o rabo e o corpo; quem decide para
 * onde ele vai é o componente que o usa.
 *
 * Uso:
 * ```html
 * <app-gato-perfil cor="#f4a261" [tamanho]="100" [correndo]="true" />
 * ```
 */
@Component({
  selector: 'app-gato-perfil',
  template: `
    <svg
      viewBox="0 0 124 84"
      [attr.width]="tamanho()"
      [attr.height]="tamanho() * 0.68"
      [class.correndo]="correndo()"
      [style.--ciclo]="ciclo()"
      aria-hidden="true"
    >
      <g class="corpo-todo">
        <!-- Rabo: um traço grosso escuro com um traço colorido por cima -->
        <g class="cauda">
          <path d="M28 44 Q8 42 10 16" [attr.stroke]="contorno" stroke-width="10" />
          <path d="M28 44 Q8 42 10 16" [attr.stroke]="cor()" stroke-width="6" />
        </g>

        <!-- Patinhas (desenhadas antes do corpo para ficarem "atrás") -->
        <rect class="pata a" x="32" y="50" width="9" height="26" rx="4.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        <rect class="pata b" x="44" y="50" width="9" height="26" rx="4.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        <rect class="pata b" x="70" y="50" width="9" height="26" rx="4.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        <rect class="pata a" x="82" y="50" width="9" height="26" rx="4.5" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />

        <!-- Corpo -->
        <ellipse cx="60" cy="46" rx="34" ry="17" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        @if (listras()) {
          <path d="M48 31 L46 40 M58 30 L57 40 M68 31 L68 40" stroke="rgba(0,0,0,.22)" stroke-width="4" stroke-linecap="round" />
        }

        <!-- Cabeça: orelhas, rosto, olho, nariz e bigodes -->
        <polygon points="84,22 88,4 98,16" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" stroke-linejoin="round" />
        <polygon points="100,16 110,4 110,24" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" stroke-linejoin="round" />
        <polygon points="88,18 89,10 94,16" fill="#f7a8b8" />
        <circle cx="96" cy="32" r="17" [attr.fill]="cor()" [attr.stroke]="contorno" stroke-width="2" />
        <ellipse cx="103" cy="29" rx="3" ry="3.6" [attr.fill]="contorno" />
        <circle cx="104" cy="28" r="1" fill="#fff" />
        <ellipse cx="100" cy="38" rx="4" ry="2.4" fill="#ff9aa2" opacity=".6" />
        <path d="M110 34 l3 -1.5 l0 3 z" fill="#f28b9b" />
        <path d="M108 38 L122 36 M108 40 L122 42" [attr.stroke]="contorno" stroke-width="1" />
      </g>
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    path { fill: none; stroke-linecap: round; }

    /* Todas as partes giram em torno da própria "caixa" */
    .pata, .cauda, .corpo-todo { transform-box: fill-box; }
    .pata { transform-origin: 50% 10%; }
    .cauda { transform-origin: 100% 100%; animation: abanar 1.6s ease-in-out infinite; }

    /* Quando .correndo está ativo, as patas se alternam e o corpo "quica" */
    .correndo .pata.a { animation: passo var(--ciclo) linear infinite; }
    .correndo .pata.b { animation: passo var(--ciclo) linear infinite reverse; }
    .correndo .corpo-todo { animation: quicar calc(var(--ciclo) / 2) ease-in-out infinite; }
    .correndo .cauda { animation-duration: calc(var(--ciclo) * 2); }

    @keyframes passo {
      0%, 100% { transform: rotate(35deg); }
      50% { transform: rotate(-35deg); }
    }
    @keyframes quicar {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }
    @keyframes abanar {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-14deg); }
    }
  `,
})
export class GatoPerfil {
  /** Cor da pelagem (qualquer cor CSS). */
  readonly cor = input('#f4a261');
  /** Largura do desenho em pixels. A altura é proporcional. */
  readonly tamanho = input(100);
  /** Se `true`, as patinhas se mexem como se estivesse correndo. */
  readonly correndo = input(false);
  /** Multiplicador da velocidade das patinhas (2 = duas vezes mais rápido). */
  readonly velocidade = input(1);
  /** Desenha listrinhas de gato malhado no corpo. */
  readonly listras = input(false);

  protected readonly contorno = CONTORNO;
  /** Duração de um passo completo, usada pelo CSS. */
  protected readonly ciclo = computed(() => `${0.45 / Math.max(this.velocidade(), 0.1)}s`);
}
