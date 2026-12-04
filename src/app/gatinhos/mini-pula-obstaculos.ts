import { Component, inject, ElementRef, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 📦 Corredor infinito: o gatinho corre parado no meio enquanto caixas vêm
 * da direita; quando uma caixa chega perto, ele pula sozinho
 * (ou quando você clica / aperta espaço com a caixa em foco).
 *
 * O pulo usa física simples: velocidade vertical + gravidade.
 */
@Component({
  selector: 'app-mini-pula-obstaculos',
  imports: [MiniGato],
  host: { '(click)': 'pular()', '(keydown.space)': 'pular(); $event.preventDefault()', tabindex: '0' },
  template: `
    <div class="gato" [style.transform]="'translateY(' + -y() + 'px)'">
      <app-mini-gato [acao]="y() > 0 ? 'pular' : 'correr'" [quadro]="y() > 0 ? (vy() > 0 ? 3 : 5) : -1" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
    @for (c of caixas(); track $index) {
      <div class="caixa" [style.left.px]="c"></div>
    }
    <div class="chao" [style.background-position-x.px]="-chao()"></div>
    <span class="placar">pulos: {{ pulos() }}</span>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: pointer; outline: none; }
    .gato { position: absolute; left: 40px; bottom: 16px; z-index: 1; }
    .caixa { position: absolute; bottom: 16px; width: 18px; height: 18px; background: #b07a46; border: 2px solid #5b3a1e; box-sizing: border-box; }
    .chao { position: absolute; left: 0; right: 0; bottom: 0; height: 16px; background: repeating-linear-gradient(90deg, #8f74c4 0 8px, #a88ed6 8px 16px); }
    .placar { position: absolute; top: 8px; left: 10px; font: 700 12px monospace; color: #6b5a8a; }
  `,
})
export class MiniPulaObstaculos {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(56);
  /** Velocidade do cenário em pixels por segundo. */
  readonly velocidade = input(150);

  protected readonly y = signal(0);
  protected readonly vy = signal(0);
  protected readonly caixas = signal<number[]>([]);
  protected readonly chao = signal(0);
  protected readonly pulos = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let proxima = 1;
    criarLoop((dt) => {
      const v = this.velocidade();
      this.chao.update((c) => (c + v * dt) % 16);
      // caixas andando para a esquerda; novas aparecem de tempos em tempos
      proxima -= dt;
      let cx = this.caixas().map((x) => x - v * dt).filter((x) => x > -20);
      if (proxima <= 0) { cx = [...cx, this.host.clientWidth || 400]; proxima = 1.2 + Math.random() * 1.4; }
      this.caixas.set(cx);
      // pulo automático quando a caixa chega perto
      const frente = 40 + this.tamanho() * 0.8;
      if (this.y() === 0 && cx.some((x) => x > frente - 4 && x < frente + 14)) this.pular();
      // física
      if (this.y() > 0 || this.vy() > 0) {
        this.vy.update((vy) => vy - 900 * dt);
        this.y.update((y) => Math.max(0, y + this.vy() * dt));
        if (this.y() === 0) this.vy.set(0);
      }
    });
  }

  protected pular(): void {
    if (this.y() > 0) return;
    this.vy.set(330);
    this.y.set(0.1);
    this.pulos.update((n) => n + 1);
  }
}
