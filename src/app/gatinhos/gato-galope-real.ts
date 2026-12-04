import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { GALOPE_REAL } from '../compartilhado/galope-real';

/**
 * 📷 Galope de um gato DE VERDADE: as silhuetas vêm das fotos de Muybridge
 * (1887), quadro a quadro. Nada aqui é inventado: é o movimento real,
 * só pintado com a cor da pelagem.
 *
 * O gato atravessa a caixa; a velocidade de deslocamento casa com o tamanho
 * da passada real (cerca de 1 corpo por ciclo).
 */
@Component({
  selector: 'app-gato-galope-real',
  template: `
    <div class="pista" [style.transform]="'translateX(' + x() + 'px)' + (esquerda() ? ' scaleX(-1)' : '')">
      <svg viewBox="0 40 240 106" [attr.width]="tamanho()" [attr.height]="tamanho() * 106 / 240">
        <path [attr.d]="quadroAtual()" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .pista { position: absolute; left: 0; bottom: 6px; line-height: 0; }
    svg { display: block; }
  `,
})
export class GatoGalopeReal {
  /** Pelagem (só a cor do pelo é usada: é uma silhueta). */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gato em pixels. */
  readonly tamanho = input(150);
  /** Quadros por segundo (as fotos originais foram tiradas a cerca de 25 por segundo). */
  readonly fps = input(16);
  /** Se `true`, o gato fica no lugar (só as patas se movem). */
  readonly noLugar = input(false);
  /** Sentido da corrida. */
  readonly direcao = input<'direita' | 'esquerda'>('direita');

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
  protected readonly esquerda = computed(() => this.direcao() === 'esquerda');
  private readonly tempo = signal(0);
  protected readonly quadroAtual = computed(() => GALOPE_REAL[Math.floor(this.tempo() * this.fps()) % GALOPE_REAL.length]);
  protected readonly x = signal(0);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private largura = 400;

  constructor() {
    afterNextRender(() => (this.largura = this.host.clientWidth || 400));
    criarLoop((dt) => {
      this.tempo.update((t) => t + dt);
      if (this.noLugar()) return this.x.set((this.largura - this.tamanho()) / 2);
      // um ciclo (9 quadros) avança ~0,9 do comprimento do gato
      const v = (0.9 * this.tamanho() * this.fps()) / GALOPE_REAL.length;
      let x = this.x() + v * dt * (this.esquerda() ? -1 : 1);
      if (x > this.largura) x = -this.tamanho();
      if (x < -this.tamanho()) x = this.largura;
      this.x.set(x);
    });
  }
}
