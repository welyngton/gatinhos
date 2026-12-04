import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🙈 Esconde-esconde: gatinhos aparecem atrás de caixas aleatórias e
 * somem de novo. Clique num gatinho enquanto ele está à vista para marcar ponto!
 */
@Component({
  selector: 'app-mini-esconde-esconde',
  imports: [MiniGato],
  template: `
    <div class="fileira">
      @for (c of caixas; track $index) {
        <div class="lugar">
          <div class="gato" [class.visivel]="visivel() === $index" (click)="pegar($index)">
            <app-mini-gato [acao]="'sentar'" [pelagem]="pelagens[$index]" [tamanho]="tamanho()" />
          </div>
          <div class="caixa"></div>
        </div>
      }
    </div>
    <span class="placar">achados: {{ pontos() }}</span>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; position: relative; }
    .fileira { display: flex; gap: 14px; }
    .lugar { position: relative; width: 60px; height: 90px; overflow: hidden; }
    .gato { position: absolute; left: 50%; bottom: -30px; transform: translateX(-50%); transition: bottom .25s; cursor: pointer; }
    .gato.visivel { bottom: 26px; }
    .caixa { position: absolute; bottom: 0; width: 100%; height: 44px; background: #b07a46; border: 3px solid #5b3a1e; box-sizing: border-box; border-radius: 3px; }
    .placar { position: absolute; top: 8px; left: 12px; font: 700 12px monospace; color: #6b5a8a; }
  `,
})
export class MiniEscondeEsconde {
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(46);

  protected readonly caixas = [0, 1, 2, 3, 4];
  protected readonly pelagens: NomePelagem[] = [...NOMES_PELAGENS];
  protected readonly visivel = signal(-1);
  protected readonly pontos = signal(0);

  constructor() {
    let t = 0;
    criarLoop((dt) => {
      t += dt;
      if (t > 1.1) {
        t = 0;
        this.visivel.set(this.visivel() >= 0 ? -1 : Math.floor(Math.random() * 5));
      }
    });
  }

  protected pegar(i: number): void {
    if (this.visivel() !== i) return;
    this.pontos.update((p) => p + 1);
    this.visivel.set(-1);
  }
}
