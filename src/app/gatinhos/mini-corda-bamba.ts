import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🎪 Equilibrista: o gatinho anda devagar numa corda que balança e afunda
 * no ponto onde ele está (a corda é uma curva SVG com o ponto mais baixo embaixo das patas).
 */
@Component({
  selector: 'app-mini-corda-bamba',
  imports: [MiniGato],
  template: `
    <svg class="corda" [attr.viewBox]="'0 0 ' + W + ' 100'" preserveAspectRatio="none">
      <path [attr.d]="'M0 40 Q' + (x() + tamanho() / 2) + ' ' + (40 + afunda() * 2) + ' ' + W + ' 40'" stroke="#6d4c9f" stroke-width="3" fill="none" />
    </svg>
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + (afunda() - tamanho() * 0.62) + 'px) rotate(' + balanco() + 'deg)'">
      <app-mini-gato [acao]="'andar'" [velocidade]="0.6" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .corda { position: absolute; left: 0; top: 50px; width: 100%; height: 100px; }
    .gato { position: absolute; left: 0; top: 90px; transform-origin: 50% 100%; }
  `,
})
export class MiniCordaBamba {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(56);

  protected W = 400;
  protected readonly x = signal(0);
  protected readonly afunda = signal(0);
  protected readonly balanco = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let t = 0;
    criarLoop((dt) => {
      t += dt;
      this.W = this.host.clientWidth || 400;
      const pista = this.W + this.tamanho();
      this.x.update((x) => ((x + 0.34 * 0.6 * this.tamanho() * dt + this.tamanho()) % pista) - this.tamanho());
      // afunda mais no meio da corda; balança de leve
      const meio = 1 - Math.abs((this.x() + this.tamanho() / 2) / this.W - 0.5) * 2;
      this.afunda.set(Math.max(0, meio) * 14);
      this.balanco.set(Math.sin(t * 2.2) * 4);
    });
  }
}
