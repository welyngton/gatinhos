import { Component, computed, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { pelagemAleatoria } from '../compartilhado/cores';
import { aleatorio } from '../compartilhado/animacao';

/**
 * 🌧️ Chuva de gatinhos! Cada gato cai girando, com posição,
 * tamanho, velocidade e cor sorteados. Só CSS depois do sorteio.
 */
@Component({
  selector: 'app-chuva-gatinhos',
  imports: [GatoFrente],
  template: `
    @for (g of gotas(); track $index) {
      <div class="gota" [style.left.%]="g.x" [style.animation-duration.s]="g.duracao" [style.animation-delay.s]="g.atraso">
        <app-gato-frente [pelagem]="g.pelagem" [tamanho]="g.tamanho" [piscar]="false" [abanarRabo]="false" />
      </div>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#dff3ff, #fff); }
    .gota { position: absolute; top: 0; animation: cair linear infinite; }
    @keyframes cair {
      from { transform: translateY(-80px) rotate(0); }
      to { transform: translateY(260px) rotate(360deg); }
    }
  `,
})
export class ChuvaGatinhos {
  /** Quantos gatinhos caem ao mesmo tempo. */
  readonly quantidade = input(12);
  /** Menor tempo de queda, em segundos (gatinhos mais rápidos). */
  readonly tempoMin = input(2);
  /** Maior tempo de queda, em segundos (gatinhos mais lentos). */
  readonly tempoMax = input(5);

  protected readonly gotas = computed(() =>
    Array.from({ length: this.quantidade() }, () => {
      const duracao = aleatorio(this.tempoMin(), this.tempoMax());
      return {
        x: aleatorio(0, 92),
        tamanho: aleatorio(22, 44),
        duracao,
        atraso: -aleatorio(0, duracao), // começa "no meio" para já ter gatos na tela
        pelagem: pelagemAleatoria(),
      };
    }),
  );
}
