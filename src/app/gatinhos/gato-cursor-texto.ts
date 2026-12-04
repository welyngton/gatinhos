import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * ⌨️ Gatinho que segue o CURSOR DO TECLADO (o "caret") enquanto você digita.
 *
 * Como funciona:
 * - A área de texto é uma `div` com `contenteditable`.
 * - A cada tecla/clique, pegamos a seleção atual (`getSelection()`),
 *   medimos o retângulo do cursor e posicionamos o gato logo acima dele.
 * - Uma `transition` de CSS faz o gato "andar" até a nova posição.
 */
@Component({
  selector: 'app-gato-cursor-texto',
  imports: [GatoPerfil],
  host: { '(document:selectionchange)': 'seguirCursor()' },
  template: `
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="andando()" [velocidade]="2" />
    </div>
    <div #editor class="editor" contenteditable="true" spellcheck="false" (input)="seguirCursor()">{{ textoInicial() }}</div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 46px 12px 10px; box-sizing: border-box; }
    .gato { position: absolute; left: 0; top: 0; transition: transform .35s ease-out; pointer-events: none; z-index: 1; }
    .editor {
      height: 100%; overflow: auto; padding: 8px 10px; border-radius: 10px; border: 2px dashed #e0c9b5;
      background: #fffdf9; font: 16px/1.6 inherit; outline: none; white-space: pre-wrap;
    }
    .editor:focus { border-color: #f4a261; }
  `,
})
export class GatoCursorTexto {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(46);
  /** Texto que já aparece na área editável. */
  readonly textoInicial = input('Clique aqui e digite... o gatinho vai atrás do cursor!');

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly editor = viewChild.required<ElementRef<HTMLElement>>('editor');
  private paradaTimer?: ReturnType<typeof setTimeout>;

  protected readonly x = signal(12);
  protected readonly y = signal(10);
  protected readonly andando = signal(false);
  protected readonly esquerda = signal(false);

  /** Mede onde está o cursor de texto e manda o gato para lá. */
  protected seguirCursor(): void {
    const selecao = getSelection();
    const editor = this.editor().nativeElement;
    if (!selecao || selecao.rangeCount === 0 || !editor.contains(selecao.anchorNode)) return;

    // Retângulo do cursor; em linhas vazias ele pode vir vazio, então usamos o editor
    const faixa = selecao.getRangeAt(0).cloneRange();
    faixa.collapse(false);
    const ret = faixa.getClientRects()[0] ?? editor.getBoundingClientRect();
    const base = this.host.getBoundingClientRect();

    const novoX = ret.left - base.left - this.tamanho() / 2;
    const novoY = ret.top - base.top - this.tamanho() * 0.68 + 2;

    this.esquerda.set(novoX < this.x());
    this.x.set(novoX);
    this.y.set(novoY);

    // Mexe as patinhas enquanto a transição acontece
    this.andando.set(true);
    clearTimeout(this.paradaTimer);
    this.paradaTimer = setTimeout(() => this.andando.set(false), 350);
  }
}
