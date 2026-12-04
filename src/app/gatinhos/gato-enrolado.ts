import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';

/**
 * 🌀 Gatinho dormindo enroladinho como um pãozinho (visto de cima):
 * a barriga sobe e desce e a pontinha do rabo dá umas mexidas.
 */
@Component({
  selector: 'app-gato-enrolado',
  template: `
    <svg viewBox="0 0 120 100" [attr.width]="tamanho()" aria-hidden="true">
      <g class="corpo">
        <!-- corpo enrolado -->
        <ellipse cx="60" cy="56" rx="42" ry="34" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        @if (p().padrao === 'rajado') {
          <path d="M30 34 Q36 44 32 54 M44 26 Q50 38 46 48 M60 23 Q64 36 60 46 M76 26 Q78 38 74 48 M90 34 Q90 44 86 52" [attr.stroke]="p().detalhe" stroke-width="4" fill="none" stroke-linecap="round" />
        }
        @if (p().padrao === 'frajola') {
          <ellipse cx="70" cy="74" rx="22" ry="12" [attr.fill]="p().detalhe" />
        }
        <!-- cabeça encaixada na curva do corpo -->
        <path d="M30 64 L30 48 L38 56 Z M52 58 L56 44 L60 58 Z" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" stroke-linejoin="round" />
        <ellipse cx="44" cy="68" rx="18" ry="14" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        @if (p().padrao === 'frajola') { <ellipse cx="46" cy="74" rx="9" ry="6" [attr.fill]="p().detalhe" /> }
        <path d="M34 67 Q37 70 40 67 M47 67 Q50 70 53 67" [attr.stroke]="p().contorno" stroke-width="1.8" fill="none" stroke-linecap="round" />
        <path d="M42.5 71 L45.5 71 L44 73 Z" [attr.fill]="p().nariz" />
      </g>
      <!-- rabo dando a volta, com a pontinha que mexe -->
      <g transform="translate(96 76)">
        <path d="M0 0 C-6 14 -30 18 -48 12" [attr.stroke]="p().contorno" stroke-width="11" fill="none" stroke-linecap="round" />
        <path d="M0 0 C-6 14 -30 18 -48 12" [attr.stroke]="p().cor" stroke-width="7.5" fill="none" stroke-linecap="round" />
        <g transform="translate(-48 12)">
          <path class="ponta" d="M0 0 C-6 -2 -10 -6 -12 -10" [attr.stroke]="p().padrao === 'frajola' ? p().detalhe : p().cor" stroke-width="7.5" fill="none" stroke-linecap="round" />
        </g>
      </g>
      <text class="z" x="92" y="20">z</text>
    </svg>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    .corpo { transform-box: fill-box; transform-origin: 50% 100%; animation: respirar 3s ease-in-out infinite; }
    .ponta { transform-box: view-box; transform-origin: 0 0; animation: ponta 2.2s ease-in-out infinite; }
    .z { font: 800 14px sans-serif; fill: #a78bfa; animation: z 3s ease-out infinite; }
    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03, 1.06); } }
    @keyframes ponta { 0%, 70%, 100% { transform: rotate(0); } 80% { transform: rotate(-35deg); } 90% { transform: rotate(10deg); } }
    @keyframes z { 0% { opacity: 0; transform: translate(0, 10px); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(10px, -10px); } }
  `,
})
export class GatoEnrolado {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do desenho em pixels. */
  readonly tamanho = input(150);

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
}
