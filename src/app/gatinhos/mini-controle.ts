import { Component, input, signal } from '@angular/core';
import { ACOES, AcaoMini, MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';

/**
 * 🎮 Controle remoto de gatinho: um botão para cada ação e um para cada
 * pelagem. Bom para experimentar todas as ações do `app-mini-gato`.
 */
@Component({
  selector: 'app-mini-controle',
  imports: [MiniGato],
  template: `
    <div class="palco"><app-mini-gato [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" /></div>
    <div class="botoes">
      @for (a of acoes; track a) {
        <button type="button" [class.ativo]="a === acao()" (click)="acao.set(a)">{{ a }}</button>
      }
    </div>
    <div class="botoes">
      @for (p of pelagens; track p) {
        <button type="button" [class.ativo]="p === pelagem()" (click)="pelagem.set(p)">{{ p }}</button>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }
    .palco { flex: 1; display: grid; place-items: end center; }
    .botoes { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
    button { padding: 3px 7px; border: 1px solid #b9a3dd; border-radius: 6px; background: #fff; color: #4c2f86; font: 600 11px monospace; cursor: pointer; }
    button.ativo { background: #8b5cf6; color: #fff; border-color: #8b5cf6; }
  `,
})
export class MiniControle {
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(96);

  protected readonly acoes = ACOES;
  protected readonly pelagens = NOMES_PELAGENS;
  protected readonly acao = signal<AcaoMini>('andar');
  protected readonly pelagem = signal<NomePelagem>('rajado');
}
