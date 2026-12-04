import { Component, input } from '@angular/core';
import { ACOES, MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🖼️ Galeria com TODAS as ações do mini gatinho rodando ao mesmo tempo,
 * cada uma com o nome embaixo.
 */
@Component({
  selector: 'app-mini-galeria',
  imports: [MiniGato],
  template: `
    @for (a of acoes; track a) {
      <figure><app-mini-gato [acao]="a" [pelagem]="pelagem()" [tamanho]="tamanho()" /><figcaption>{{ a }}</figcaption></figure>
    }
  `,
  styles: `
    :host { display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: 6px 10px; width: 100%; height: 100%; padding: 6px; box-sizing: border-box; overflow: auto; }
    figure { margin: 0; display: flex; flex-direction: column; align-items: center; }
    figcaption { font: 600 9px monospace; color: #6b5a8a; }
  `,
})
export class MiniGaleria {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(48);

  protected readonly acoes = ACOES;
}
