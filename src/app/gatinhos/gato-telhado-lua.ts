import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';
import { aleatorio } from '../compartilhado/animacao';

/**
 * 🌙 Silhueta de gatinho sentado de costas no telhado, olhando a lua.
 * O rabo pendurado balança devagar e as estrelas piscam.
 */
@Component({
  selector: 'app-gato-telhado-lua',
  template: `
    @for (e of estrelas; track $index) {
      <span class="estrela" [style.left.%]="e.x" [style.top.%]="e.y" [style.animation-delay.s]="e.atraso"></span>
    }
    <svg class="cena" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <!-- lua cheia bem atrás do gato -->
      <circle class="lua" cx="100" cy="52" r="36" fill="#fdf4c7" />
      <!-- telhado -->
      <path d="M0 90 L200 80 L200 110 L0 110 Z" fill="#120a1f" />
      <!-- gato de costas: corpo em gota, cabeça, orelhas -->
      <g [attr.fill]="p().cor">
        <path d="M86 86 C80 70 84 52 96 48 C108 52 112 70 106 86 Z" />
        <circle cx="96" cy="42" r="10" />
        <path d="M87 38 L88 26 L95 34 Z M97 34 L104 26 L105 38 Z" />
      </g>
      <!-- rabo pendurado pela beira do telhado -->
      <g transform="translate(104 84)">
        <path class="rabo" d="M0 0 C10 2 14 10 12 24 C11 30 14 34 18 34" [attr.stroke]="p().cor" stroke-width="5" fill="none" stroke-linecap="round" />
      </g>
    </svg>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#1b0f33, #3b1f66); }
    .lua { filter: drop-shadow(0 0 14px #fdf4c7aa); }
    .cena { position: absolute; left: 0; bottom: 0; width: 100%; height: 100%; }
    .rabo { transform-box: view-box; transform-origin: 0 0; animation: balancar 3s ease-in-out infinite alternate; }
    .estrela { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff; animation: brilhar 2s ease-in-out infinite; }
    @keyframes balancar { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }
    @keyframes brilhar { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
  `,
})
export class GatoTelhadoLua {
  /** Pelagem (o desenho é uma silhueta, então só a cor principal aparece). */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada da silhueta (vazio = cor da pelagem). */
  readonly cor = input('');

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
  protected readonly estrelas = Array.from({ length: 18 }, () => ({ x: aleatorio(2, 98), y: aleatorio(2, 55), atraso: -aleatorio(0, 2) }));
}
