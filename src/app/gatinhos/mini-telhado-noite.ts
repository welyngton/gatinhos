import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🌃 Silhuetas de gatinhos andando em cima de um muro à noite, cada um num
 * ritmo, com a lua ao fundo. Todos são `app-mini-gato` pintados de preto
 * (input `cor`).
 */
@Component({
  selector: 'app-mini-telhado-noite',
  imports: [MiniGato],
  template: `
    <div class="lua"></div>
    @for (g of gatos; track $index) {
      <app-mini-gato class="g" [style.transform]="'translateX(' + pos(g) + 'px)'" [acao]="g.acao" cor="#0d0814" corDetalhe="#0d0814"
        corOlhos="#ffe066" pelagem="preto" [tamanho]="g.t * tamanho() / 64" [espelhar]="g.v < 0" />
    }
    <div class="muro"></div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: radial-gradient(circle at 70% 30%, #3b2466, #0e0820 70%); }
    .lua { position: absolute; top: 22px; right: 26%; width: 60px; height: 60px; border-radius: 50%; background: #fff6cf; box-shadow: 0 0 40px #fff6cf88; }
    .g { position: absolute; left: 0; bottom: 40px; }
    .muro { position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: repeating-linear-gradient(90deg, #1a1030 0 38px, #140c26 38px 40px); border-top: 3px solid #241640; }
  `,
})
export class MiniTelhadoNoite {
  /** Largura do maior gatinho em pixels. */
  readonly tamanho = input(64);

  protected readonly gatos = [
    { acao: 'andar' as const, t: 64, v: 0.34, x0: 0 },
    { acao: 'trotar' as const, t: 44, v: -0.87, x0: 200 },
    { acao: 'andar' as const, t: 52, v: 0.34, x0: 380 },
  ];
  private readonly tempo = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => this.tempo.update((t) => t + dt));
  }

  protected pos(g: { t: number; v: number; x0: number }): number {
    const t = g.t * (this.tamanho() / 64);
    const pista = (this.host.clientWidth || 400) + t * 2;
    return ((g.x0 + g.v * t * this.tempo()) % pista + pista) % pista - t;
  }
}
