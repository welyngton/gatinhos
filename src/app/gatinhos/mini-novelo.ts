import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🧶 Mini gatinho brincando com um novelo: espreita, corre e dá uma
 * patada, e o novelo rola para o outro lado (girando conforme anda).
 */
@Component({
  selector: 'app-mini-novelo',
  imports: [MiniGato],
  template: `
    <span class="novelo" [style.transform]="'translateX(' + bola() + 'px) rotate(' + bola() * 4 + 'deg)'">🧶</span>
    <app-mini-gato class="gato" [style.transform]="'translateX(' + gato() + 'px)'" [acao]="acao()" [pelagem]="pelagem()"
      [tamanho]="tamanho()" [espelhar]="esquerda()" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .novelo { position: absolute; left: 0; bottom: 14px; font-size: 22px; line-height: 1; }
    .gato { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class MiniNovelo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(60);

  protected readonly bola = signal(200);
  protected readonly gato = signal(20);
  protected readonly acao = signal<AcaoMini>('espreitar');
  protected readonly esquerda = signal(false);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let vBola = 0, espera = 1.2;
    criarLoop((dt) => {
      const T = this.tamanho(), W = this.host.clientWidth || 400;
      // novelo rola e vai parando
      vBola *= Math.pow(0.35, dt);
      this.bola.update((b) => Math.min(Math.max(b + vBola * dt, 0), W - 26));
      const alvo = this.bola() + (this.esquerda() ? 24 : -T + 6);
      const d = alvo - this.gato();
      if (espera > 0) { espera -= dt; this.acao.set('espreitar'); return; }
      if (Math.abs(d) > 4) {
        this.esquerda.set(this.bola() < this.gato() + T / 2);
        this.acao.set('correr');
        this.gato.update((g) => g + Math.sign(d) * Math.min(Math.abs(d), 2.3 * T * dt));
      } else {
        // patada! o novelo vai para o lado de onde há mais espaço
        vBola = (this.bola() > W / 2 ? -1 : 1) * (160 + Math.random() * 120);
        espera = 0.8;
      }
    });
  }
}
