import { Component, input } from '@angular/core';
import { AcaoMini, MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔍 O sprite ampliado com a grade de pixels por cima, para ver como cada
 * quadro é feito: 32 × 22 quadradinhos, um contorno de 1 pixel e poucas cores.
 */
@Component({
  selector: 'app-mini-pixels-gigantes',
  imports: [MiniGato],
  template: `
    <div class="lupa" [style.width.px]="tamanho()" [style.height.px]="tamanho() * 22 / 32" [style.--px.px]="tamanho() / 32">
      <app-mini-gato [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" [velocidade]="velocidade()" />
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .lupa { position: relative; background: #fff; }
    .lupa::after {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: linear-gradient(#0002 1px, transparent 1px), linear-gradient(90deg, #0002 1px, transparent 1px);
      background-size: var(--px) var(--px);
    }
  `,
})
export class MiniPixelsGigantes {
  /** Ação mostrada. */
  readonly acao = input<AcaoMini>('andar');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Largura do sprite ampliado em pixels. */
  readonly tamanho = input(256);
  /** Velocidade da animação (mais lenta para dar tempo de ver cada quadro). */
  readonly velocidade = input(0.4);
}
