import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🖱️ Mini gatinho que segue o mouse pelo chão: longe ele CORRE, médio ele
 * TROTA, perto ele ANDA e, quando chega, SENTA e abana o rabo.
 * A velocidade de cada marcha casa com o tamanho da passada do sprite.
 */
@Component({
  selector: 'app-mini-segue-mouse',
  imports: [MiniGato],
  host: { '(mousemove)': 'alvo = $event.offsetX', '(touchmove)': 'aoTocar($event)' },
  template: `
    <app-mini-gato class="gato" [style.transform]="'translateX(' + (x() - tamanho() / 2) + 'px)'"
      [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [espelhar]="esquerda()" />
    <p>passe o mouse aqui</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .gato { position: absolute; left: 0; bottom: 14px; pointer-events: none; }
    p { position: absolute; top: 6px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; pointer-events: none; }
  `,
})
export class MiniSegueMouse {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);

  protected alvo = 120;
  protected readonly x = signal(60);
  protected readonly esquerda = signal(false);
  protected readonly acao = signal<AcaoMini>('sentar');
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => {
      const T = this.tamanho();
      const d = this.alvo - this.x();
      const dist = Math.abs(d);
      // marcha pela distância; velocidade = corpos/s da marcha × tamanho
      const [acao, v]: [AcaoMini, number] = dist > T * 2.5 ? ['correr', 2.3] : dist > T ? ['trotar', 0.87] : dist > 6 ? ['andar', 0.34] : ['abanar-rabo', 0];
      this.acao.set(acao);
      if (!v) return;
      this.esquerda.set(d < 0);
      this.x.update((x) => x + Math.sign(d) * Math.min(dist, v * T * dt));
    });
  }

  protected aoTocar(e: TouchEvent): void {
    const r = this.host.getBoundingClientRect();
    this.alvo = e.touches[0].clientX - r.left;
  }
}
