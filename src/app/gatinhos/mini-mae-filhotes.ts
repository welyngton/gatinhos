import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 👪 Mamãe gata andando e os filhotes atrás. Como os filhotes têm metade do
 * tamanho, para acompanhar a mãe eles precisam TROTAR (passos mais rápidos):
 * a ação de cada um é escolhida pela velocidade em "corpos por segundo".
 */
@Component({
  selector: 'app-mini-mae-filhotes',
  imports: [MiniGato],
  template: `
    <app-mini-gato class="g" [style.transform]="'translateX(' + pos(0) + 'px)'" [acao]="'andar'" [pelagem]="pelagemMae()" [tamanho]="tamanho()" />
    @for (f of filhotes(); track $index) {
      <app-mini-gato class="g" [style.transform]="'translateX(' + pos($index + 1) + 'px)'" [acao]="'trotar'"
        [velocidade]="ritmoFilhote()" [pelagem]="f" [tamanho]="tamanho() / 2" />
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .g { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class MiniMaeFilhotes {
  /** Pelagem da mamãe. */
  readonly pelagemMae = input<NomePelagem>('laranja');
  /** Largura da mamãe em pixels. */
  readonly tamanho = input(84);
  /** Quantos filhotes. */
  readonly quantidade = input(3);

  protected filhotes(): NomePelagem[] {
    return Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[(i + 1) % 5]);
  }
  /** Mãe anda 0,34 corpo/s; o filhote (meio corpo) precisa de 0,68 dos SEUS corpos/s trotando (0,87 por ritmo 1). */
  protected ritmoFilhote(): number {
    return (0.34 * 2) / 0.87;
  }

  private readonly x = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => this.x.update((x) => x + 0.34 * this.tamanho() * dt));
  }

  protected pos(i: number): number {
    const T = this.tamanho();
    const atraso = i === 0 ? 0 : T * 0.95 + (i - 1) * T * 0.6;
    const pista = (this.host.clientWidth || 400) + T * 3.5;
    return ((this.x() - atraso) % pista + pista) % pista - T * 2.5;
  }
}
