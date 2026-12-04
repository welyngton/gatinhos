import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🏃 Pega-pega: dois gatinhos correndo um atrás do outro de parede a parede.
 * Ao bater na parede, os dois viram e quem fugia passa a perseguir.
 */
@Component({
  selector: 'app-mini-pega-pega',
  imports: [MiniGato],
  template: `
    <app-mini-gato class="g" [style.transform]="'translateX(' + a() + 'px)'" [acao]="'correr'" [pelagem]="pelagemA()" [tamanho]="tamanho()" [espelhar]="sentido() < 0" />
    <app-mini-gato class="g" [style.transform]="'translateX(' + b() + 'px)'" [acao]="'correr'" [pelagem]="pelagemB()" [tamanho]="tamanho()" [espelhar]="sentido() < 0" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .g { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class MiniPegaPega {
  /** Pelagem do primeiro gatinho. */
  readonly pelagemA = input<NomePelagem>('laranja');
  /** Pelagem do segundo gatinho. */
  readonly pelagemB = input<NomePelagem>('preto');
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(54);

  protected readonly a = signal(0);
  protected readonly b = signal(-80);
  protected readonly sentido = signal(1);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => {
      const W = (this.host.clientWidth || 400) - this.tamanho();
      const v = 2.3 * this.tamanho() * this.sentido() * dt;
      this.a.update((x) => x + v);
      this.b.update((x) => x + v * 0.97);
      const frente = this.sentido() > 0 ? Math.max(this.a(), this.b()) : Math.min(this.a(), this.b());
      if (frente > W || frente < 0) this.sentido.update((s) => -s);
    });
  }
}
