import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/** Quantos corpos por segundo cada ação de deslocamento anda (com velocidade 1). */
const PASSO: Partial<Record<AcaoMini, number>> = { andar: 0.34, trotar: 0.87, correr: 2.3 };

/**
 * 🎏 Desfile de mini gatinhos: um de cada pelagem, em fila, atravessando a caixa.
 * A velocidade de deslocamento é calculada a partir da ação, para as patinhas
 * não "patinarem" no chão.
 */
@Component({
  selector: 'app-mini-desfile',
  imports: [MiniGato],
  template: `
    @for (g of gatos(); track $index) {
      <app-mini-gato class="g" [acao]="acao()" [pelagem]="g" [tamanho]="tamanho()" [style.transform]="'translateX(' + posicao($index) + 'px)'" />
    }
    <div class="chao"></div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .g { position: absolute; left: 0; bottom: 14px; }
    .chao { position: absolute; left: 0; right: 0; bottom: 12px; height: 2px; background: #b9a3dd; }
  `,
})
export class MiniDesfile {
  /** Ação de todos: `andar`, `trotar` ou `correr`. */
  readonly acao = input<AcaoMini>('andar');
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(56);
  /** Quantos gatinhos no desfile. */
  readonly quantidade = input(5);

  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly x = signal(0);

  constructor() {
    criarLoop((dt) => this.x.update((x) => x + (PASSO[this.acao()] ?? 0.4) * this.tamanho() * dt));
  }

  /** Posição do gato `i`: todos seguem a mesma pista, um atrás do outro. */
  protected posicao(i: number): number {
    const T = this.tamanho();
    const pista = (this.host.clientWidth || 400) + T * (this.quantidade() + 1);
    return ((this.x() - i * T * 1.15) % pista + pista) % pista - T * (this.quantidade() + 1) + T;
  }
}
