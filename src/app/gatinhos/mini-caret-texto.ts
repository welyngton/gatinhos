import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ✏️ Um mini gatinho anda em cima do campo de texto e para exatamente em
 * cima do cursor de digitação. Para achar a posição do cursor, o texto antes
 * dele é medido num `<canvas>` com a mesma fonte do campo.
 */
@Component({
  selector: 'app-mini-caret-texto',
  imports: [MiniGato],
  template: `
    <div class="campo">
      <app-mini-gato class="gato" [style.transform]="'translateX(' + x() + 'px)'" [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" [espelhar]="esquerda()" />
      <input #campo value="Miau! Digite aqui" (input)="medir()" (click)="medir()" (keyup)="medir()" />
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .campo { position: relative; width: 86%; padding-top: 34px; }
    .gato { position: absolute; left: 0; top: 0; }
    input { width: 100%; box-sizing: border-box; padding: 8px 10px; border: 2px solid #b9a3dd; border-radius: 8px; font: 15px monospace; }
  `,
})
export class MiniCaretTexto {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(44);

  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
  private readonly canvas = document.createElement('canvas').getContext('2d')!;
  private alvo = 0;
  protected readonly x = signal(0);
  protected readonly esquerda = signal(false);
  protected readonly acao = signal<AcaoMini>('sentar');

  constructor() {
    criarLoop((dt) => {
      const d = this.alvo - this.x();
      if (Math.abs(d) < 2) return this.acao.set('abanar-rabo');
      const trotando = Math.abs(d) > this.tamanho();
      this.acao.set(trotando ? 'trotar' : 'andar');
      this.esquerda.set(d < 0);
      const v = (trotando ? 0.87 : 0.34) * this.tamanho() * 1.6;
      this.x.update((x) => x + Math.sign(d) * Math.min(Math.abs(d), v * dt));
    });
    queueMicrotask(() => this.medir());
  }

  protected medir(): void {
    const el = this.campo().nativeElement;
    const estilo = getComputedStyle(el);
    this.canvas.font = `${estilo.fontSize} ${estilo.fontFamily}`;
    const antes = el.value.slice(0, el.selectionStart ?? el.value.length);
    const larguraTexto = this.canvas.measureText(antes).width;
    this.alvo = 10 + larguraTexto - el.scrollLeft - this.tamanho() * 0.75;
  }
}
