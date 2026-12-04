import { Component, computed, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NOMES_PELAGENS } from '../compartilhado/cores';

/**
 * 👕 Varal de gatinhos: vários gatos pendurados num fio, balançando
 * em "onda" (cada um começa o balanço um pouquinho depois do anterior).
 */
@Component({
  selector: 'app-varal-gatinhos',
  imports: [GatoFrente],
  template: `
    <div class="corda"></div>
    <div class="fila">
      @for (gato of gatos(); track $index) {
        <div class="pendente" [style.animation-delay]="gato.atraso">
          <span class="prendedor"></span>
          <app-gato-frente [pelagem]="gato.pelagem" [tamanho]="tamanho()" bracos="cima" [olharX]="gato.olhar" />
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding-top: 18px; box-sizing: border-box; }
    .corda { position: absolute; top: 22px; left: 0; right: 0; height: 3px; background: #b08968; }
    .fila { display: flex; justify-content: space-evenly; }
    .pendente { display: flex; flex-direction: column; align-items: center; transform-origin: 50% 0; animation: onda 1.4s ease-in-out infinite alternate; }
    .prendedor { width: 8px; height: 16px; background: #e76f51; border-radius: 2px; margin-bottom: -8px; z-index: 1; }
    @keyframes onda { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }
  `,
})
export class VaralGatinhos {
  /** Quantos gatinhos ficam no varal. */
  readonly quantidade = input(5);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(44);
  /** Atraso (s) entre um gatinho e o próximo, criando o efeito de onda. */
  readonly defasagem = input(0.2);

  protected readonly gatos = computed(() =>
    Array.from({ length: this.quantidade() }, (_, i) => ({
      pelagem: NOMES_PELAGENS[i % NOMES_PELAGENS.length],
      atraso: `${-i * this.defasagem()}s`,
      olhar: i % 2 ? 0.7 : -0.7,
    })),
  );
}
