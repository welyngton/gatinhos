import { Component, computed, input } from '@angular/core';
import { aleatorio } from '../compartilhado/animacao';

/**
 * 🌑 Olhinhos de gato brilhando no escuro. Cada par aparece, pisca e
 * some num ritmo sorteado — só CSS depois do sorteio.
 */
@Component({
  selector: 'app-olhos-no-escuro',
  template: `
    @for (o of olhos(); track $index) {
      <svg class="par" viewBox="0 0 40 14" [style.left.%]="o.x" [style.top.%]="o.y" [style.width.px]="o.tamanho"
           [style.animation-duration.s]="o.duracao" [style.animation-delay.s]="o.atraso" aria-hidden="true">
        <ellipse cx="9" cy="7" rx="7" ry="5.5" [attr.fill]="o.cor" />
        <ellipse cx="31" cy="7" rx="7" ry="5.5" [attr.fill]="o.cor" />
        <ellipse cx="9" cy="7" rx="1.4" ry="5" fill="#000" />
        <ellipse cx="31" cy="7" rx="1.4" ry="5" fill="#000" />
      </svg>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: radial-gradient(circle at 50% 120%, #2a1745, #07040d 70%); }
    .par { position: absolute; opacity: 0; filter: drop-shadow(0 0 6px currentColor); animation: aparecer ease-in-out infinite; }
    @keyframes aparecer {
      0%, 100% { opacity: 0; transform: scaleY(.1); }
      15%, 45%, 55%, 85% { opacity: 1; transform: scaleY(1); }
      50% { opacity: 1; transform: scaleY(.1); } /* piscadinha */
    }
  `,
})
export class OlhosNoEscuro {
  /** Quantos pares de olhos. */
  readonly quantidade = input(7);
  /** Cores possíveis dos olhos (sorteadas). */
  readonly cores = input(['#c6dd3e', '#e9c440', '#5fb0e6', '#9ccc4f']);

  protected readonly olhos = computed(() =>
    Array.from({ length: this.quantidade() }, () => ({
      x: aleatorio(5, 85),
      y: aleatorio(8, 80),
      tamanho: aleatorio(26, 46),
      duracao: aleatorio(3, 6),
      atraso: -aleatorio(0, 6),
      cor: this.cores()[Math.floor(Math.random() * this.cores().length)],
    })),
  );
}
