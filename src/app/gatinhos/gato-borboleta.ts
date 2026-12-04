import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🦋 Gatinho hipnotizado por uma borboleta: ela voa em "oito"
 * (curva de Lissajous) e as pupilas — bem abertas, modo caçador! —
 * seguem cada movimento.
 */
@Component({
  selector: 'app-gato-borboleta',
  imports: [GatoFrente],
  template: `
    <span class="borboleta" [style.transform]="'translate(' + bx() + 'px,' + by() + 'px)'">🦋</span>
    <div class="gato">
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [olharX]="olharX()" [olharY]="olharY()"
                       [pupilaAberta]="1" [mexerOrelhas]="true" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .borboleta { position: absolute; left: 0; top: 0; font-size: 22px; animation: bater .25s ease-in-out infinite alternate; }
    .gato { position: absolute; left: 50%; bottom: 6px; transform: translateX(-50%); }
    @keyframes bater { to { scale: .7 1; } }
  `,
})
export class GatoBorboleta {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);
  /** Velocidade do voo (1 = normal). */
  readonly velocidade = input(1);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private t = 0;
  protected readonly bx = signal(0);
  protected readonly by = signal(0);
  protected readonly olharX = signal(0);
  protected readonly olharY = signal(0);

  constructor() {
    criarLoop((dt) => {
      this.t += dt * this.velocidade();
      const w = this.host.clientWidth;
      const h = this.host.clientHeight;
      // Curva em "oito": x usa seno de t, y usa seno de 2t
      const x = w / 2 + Math.sin(this.t * 0.9) * (w * 0.38) - 11;
      const y = h * 0.3 + Math.sin(this.t * 1.8) * (h * 0.2);
      this.bx.set(x);
      this.by.set(y);
      // Olhos do gato apontam para a borboleta (centro dos olhos ≈ 75% da altura)
      this.olharX.set((x + 11 - w / 2) / (w * 0.38));
      this.olharY.set(Math.max(-1, (y - (h - this.tamanho() * 0.9)) / 60));
    });
  }
}
