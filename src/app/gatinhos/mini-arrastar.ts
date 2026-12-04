import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ✋ Arraste o gatinho! Segurando, ele fica arrepiado; ao soltar, ele cai
 * (gravidade) e pousa de pé, depois senta e se lambe para disfarçar.
 */
@Component({
  selector: 'app-mini-arrastar',
  imports: [MiniGato],
  host: { '(pointermove)': 'mover($event)', '(pointerup)': 'soltar()', '(pointerleave)': 'soltar()' },
  template: `
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px)'" (pointerdown)="pegar($event)">
      <app-mini-gato [acao]="acao()" [quadro]="acao() === 'pular' ? 5 : -1" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
    <p>arraste o gatinho e solte lá em cima</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: none; }
    .gato { position: absolute; left: 0; top: 0; cursor: grab; }
    p { position: absolute; top: 6px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; pointer-events: none; }
  `,
})
export class MiniArrastar {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);

  protected readonly x = signal(120);
  protected readonly y = signal(60);
  protected readonly acao = signal<AcaoMini>('sentar');
  private segurando = false;
  private vy = 0;
  private depoisDoPouso = 0;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => {
      if (this.segurando) return;
      const chao = (this.host.clientHeight || 230) - this.tamanho() * 0.69 - 8;
      if (this.y() < chao) {
        this.vy += 900 * dt;
        this.y.set(Math.min(chao, this.y() + this.vy * dt));
        this.acao.set('pular');
        this.depoisDoPouso = 0;
      } else {
        this.vy = 0;
        this.depoisDoPouso += dt;
        this.acao.set(this.depoisDoPouso < 0.6 ? 'sentar' : this.depoisDoPouso < 3 ? 'lamber-pata' : 'sentar');
      }
    });
  }

  protected pegar(e: PointerEvent): void {
    this.segurando = true;
    this.acao.set('arrepiar');
    e.preventDefault();
  }

  protected mover(e: PointerEvent): void {
    if (!this.segurando) return;
    const r = this.host.getBoundingClientRect();
    this.x.set(e.clientX - r.left - this.tamanho() / 2);
    this.y.set(e.clientY - r.top - this.tamanho() * 0.3);
  }

  protected soltar(): void {
    this.segurando = false;
  }
}
