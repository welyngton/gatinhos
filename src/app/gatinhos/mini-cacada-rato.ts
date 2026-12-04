import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐁 Mini caçada: o gatinho espreita rebolando, dá o bote (quadros do pulo)
 * e o ratinho foge para o outro lado. Repete para sempre — o rato sempre escapa.
 */
@Component({
  selector: 'app-mini-cacada-rato',
  imports: [MiniGato],
  template: `
    <span class="rato" [style.transform]="'translateX(' + rato() + 'px)' + (ratoFoge() ? ' scaleX(-1)' : '')">🐁</span>
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + -y() + 'px)'">
      <app-mini-gato [acao]="acao()" [quadro]="quadro()" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .rato { position: absolute; left: 0; bottom: 14px; font-size: 18px; }
    .gato { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class MiniCacadaRato {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);

  protected readonly x = signal(10);
  protected readonly y = signal(0);
  protected readonly rato = signal(260);
  protected readonly ratoFoge = signal(false);
  protected readonly acao = signal<AcaoMini>('espreitar');
  protected readonly quadro = signal(-1);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let etapa: 'espreita' | 'bote' | 'volta' = 'espreita', t = 0, inicio = 10;
    criarLoop((dt) => {
      t += dt;
      const T = this.tamanho(), W = this.host.clientWidth || 400;
      if (etapa === 'espreita') {
        this.acao.set('espreitar'); this.quadro.set(-1); this.ratoFoge.set(false);
        this.rato.set(Math.min(W - 30, inicio + T * 2.6));
        if (t > 2) { etapa = 'bote'; t = 0; }
      } else if (etapa === 'bote') {
        const p = Math.min(t / 0.8, 1);
        this.acao.set('pular'); this.quadro.set(Math.min(7, Math.floor(p * 8)));
        const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);
        this.y.set(36 * 4 * voo * (1 - voo));
        this.x.set(inicio + voo * T * 1.4);
        if (p > 0.3) { this.ratoFoge.set(true); this.rato.update((r) => Math.min(W - 20, r + 260 * dt)); }
        if (p >= 1) { etapa = 'volta'; t = 0; }
      } else {
        this.acao.set('sentar'); this.quadro.set(-1);
        if (t > 1.2) { inicio = this.x(); if (inicio > W - T * 3.5) inicio = 10; this.x.set(inicio); etapa = 'espreita'; t = 0; }
      }
    });
  }
}
