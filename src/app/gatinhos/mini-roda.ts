import { Component, computed, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🌀 "Spinner" de carregamento feito de gatinhos correndo em círculo,
 * um atrás do outro. Cada gato é girado para ficar com as patas para fora.
 */
@Component({
  selector: 'app-mini-roda',
  imports: [MiniGato],
  template: `
    <div class="roda" [style.width.px]="raio() * 2" [style.height.px]="raio() * 2" [style.transform]="'rotate(' + giro() + 'deg)'">
      @for (g of gatos(); track $index) {
        <div class="braco" [style.transform]="'rotate(' + ($index * 360 / gatos().length) + 'deg) translateY(' + raio() + 'px)'">
          <app-mini-gato [acao]="'correr'" [pelagem]="g" [tamanho]="tamanho()" [espelhar]="true" />
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .roda { position: relative; }
    .braco { position: absolute; left: 50%; top: 50%; width: 0; height: 0; display: grid; place-items: center; }
    .braco app-mini-gato { transform: translate(-50%, -100%); }
  `,
})
export class MiniRoda {
  /** Quantos gatinhos na roda. */
  readonly quantidade = input(5);
  /** Raio da roda em pixels. */
  readonly raio = input(62);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(44);
  /** Voltas por segundo. */
  readonly voltas = input(0.35);

  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));
  protected readonly giro = signal(0);

  constructor() {
    criarLoop((dt) => this.giro.update((g) => (g + 360 * this.voltas() * dt) % 360));
  }
}
