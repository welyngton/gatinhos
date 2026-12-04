import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐾 Cursor-gatinho: dentro da caixa, o ponteiro do mouse vira um mini gato.
 * Mexendo, ele corre; parado por um tempinho, senta; mais tempo, deita e dorme.
 */
@Component({
  selector: 'app-mini-cursor-gato',
  imports: [MiniGato],
  host: { '(mousemove)': 'mover($event)', '(mouseleave)': 'dentro.set(false)' },
  template: `
    @if (dentro()) {
      <app-mini-gato class="gato" [style.left.px]="x()" [style.top.px]="y()" [acao]="acao()"
        [pelagem]="pelagem()" [tamanho]="tamanho()" [espelhar]="esquerda()" />
    } @else {
      <p>leve o mouse para dentro</p>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: none; }
    .gato { position: absolute; transform: translate(-50%, -80%); pointer-events: none; }
    p { margin: 0; position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; color: #6b5a8a; }
  `,
})
export class MiniCursorGato {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(48);

  protected readonly x = signal(0);
  protected readonly y = signal(0);
  protected readonly dentro = signal(false);
  protected readonly esquerda = signal(false);
  protected readonly acao = signal<AcaoMini>('sentar');
  private parado = 0;

  constructor() {
    criarLoop((dt) => {
      this.parado += dt;
      this.acao.set(this.parado < 0.15 ? 'correr' : this.parado < 2.5 ? 'sentar' : this.parado < 3.2 ? 'deitar' : 'dormir');
    });
  }

  protected mover(e: MouseEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const nx = e.clientX - r.left;
    if (Math.abs(nx - this.x()) > 1) this.esquerda.set(nx < this.x());
    this.x.set(nx);
    this.y.set(e.clientY - r.top);
    this.dentro.set(true);
    this.parado = 0;
  }
}
