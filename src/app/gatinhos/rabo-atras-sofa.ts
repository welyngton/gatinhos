import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';

/**
 * 🛋️ O gato está escondido atrás do sofá… mas o rabo entrega!
 * Só o rabinho aparece, ondulando devagar. Passe o mouse e ele fica agitado.
 */
@Component({
  selector: 'app-rabo-atras-sofa',
  template: `
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <!-- rabo: duas partes que giram em ritmos diferentes -->
      <g transform="translate(120 70)">
        <g class="base">
          <path d="M0 0 C2 -16 -6 -28 -2 -40" [attr.stroke]="p().contorno" stroke-width="11" />
          <path d="M0 0 C2 -16 -6 -28 -2 -40" [attr.stroke]="p().cor" stroke-width="7.5" />
          @if (p().padrao === 'rajado') {
            <path d="M0 0 C2 -16 -6 -28 -2 -40" [attr.stroke]="p().detalhe" stroke-width="7.5" stroke-dasharray="4 6" stroke-linecap="butt" />
          }
          <g transform="translate(-2 -40)">
            <g class="ponta">
              <path d="M0 0 C2 -10 10 -14 14 -10" [attr.stroke]="p().contorno" stroke-width="11" />
              <path d="M0 0 C2 -10 10 -14 14 -10" [attr.stroke]="p().padrao === 'frajola' ? p().detalhe : p().cor" stroke-width="7.5" />
            </g>
          </g>
        </g>
      </g>
      <!-- sofá -->
      <rect x="20" y="62" width="160" height="40" rx="12" fill="#7c3aed" />
      <rect x="10" y="70" width="26" height="40" rx="10" fill="#6d28d9" />
      <rect x="164" y="70" width="26" height="40" rx="10" fill="#6d28d9" />
      <rect x="36" y="86" width="128" height="22" rx="6" fill="#8b5cf6" />
      <rect x="26" y="108" width="8" height="8" fill="#3b1d6e" /><rect x="166" y="108" width="8" height="8" fill="#3b1d6e" />
    </svg>
  `,
  styles: `
    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; }
    svg { width: 90%; max-width: 300px; }
    path { fill: none; stroke-linecap: round; }
    .base, .ponta { transform-box: view-box; transform-origin: 0 0; }
    .base { animation: base 2.4s ease-in-out infinite alternate; }
    .ponta { animation: ponta 1.6s ease-in-out infinite alternate; }
    :host(:hover) .base { animation-duration: .5s; }
    :host(:hover) .ponta { animation-duration: .3s; }
    @keyframes base { from { transform: rotate(-12deg); } to { transform: rotate(14deg); } }
    @keyframes ponta { from { transform: rotate(-30deg); } to { transform: rotate(25deg); } }
  `,
})
export class RaboAtrasSofa {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
}
