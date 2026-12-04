import { Component, input } from '@angular/core';
import { AcaoMini, MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 📏 O mesmo sprite em vários tamanhos: como os pixels são quadrados SVG
 * com `shape-rendering="crispEdges"`, ele fica nítido de 16 px a 160 px.
 */
@Component({
  selector: 'app-mini-tamanhos',
  imports: [MiniGato],
  template: `
    @for (t of tamanhos(); track t) {
      <div class="item"><app-mini-gato [acao]="acao()" [pelagem]="pelagem()" [tamanho]="t" /><small>{{ t }}px</small></div>
    }
  `,
  styles: `
    :host { display: flex; align-items: end; justify-content: center; gap: 8px; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }
    .item { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    small { font: 600 10px monospace; color: #6b5a8a; }
  `,
})
export class MiniTamanhos {
  /** Larguras mostradas, em pixels. */
  readonly tamanhos = input([16, 24, 32, 48, 72, 108]);
  /** Ação de todos. */
  readonly acao = input<AcaoMini>('trotar');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
}
