import { Component, computed, input } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { LISTA_PELAGENS } from '../compartilhado/cores';
import { aleatorio } from '../compartilhado/animacao';

/**
 * 🏁 Corrida de gatinhos: vários gatos, cada um na sua raia e com
 * velocidade sorteada. Mostra como reaproveitar o `app-gato-perfil`
 * dentro de um `@for`.
 */
@Component({
  selector: 'app-corrida-gatinhos',
  imports: [GatoPerfil],
  template: `
    @for (corredor of corredores(); track $index) {
      <div class="raia">
        <div class="corredor" [style.animation-duration]="corredor.duracao + 's'" [style.animation-delay]="corredor.atraso + 's'">
          <app-gato-perfil [cor]="corredor.cor" [tamanho]="tamanho()" [correndo]="true" [velocidade]="5 / corredor.duracao" />
        </div>
      </div>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: space-evenly; width: 100%; height: 100%; overflow: hidden; }
    .raia { position: relative; flex: 1; border-bottom: 2px dashed #e7d7c9; }
    .corredor { position: absolute; bottom: 2px; animation: correr 4s linear infinite; }
    @keyframes correr { from { left: -90px; } to { left: 100%; } }
  `,
})
export class CorridaGatinhos {
  /** Quantos gatinhos participam da corrida. */
  readonly quantidade = input(3);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(56);
  /** Tempo mínimo (s) para cruzar a pista; cada gato sorteia um valor entre o mínimo e o máximo. */
  readonly tempoMin = input(2.5);
  /** Tempo máximo (s) para cruzar a pista. */
  readonly tempoMax = input(6);

  /** Sorteia cor, duração e atraso de cada corredor. */
  protected readonly corredores = computed(() =>
    Array.from({ length: this.quantidade() }, (_, i) => ({
      cor: LISTA_PELAGENS[i % LISTA_PELAGENS.length],
      duracao: aleatorio(this.tempoMin(), this.tempoMax()),
      atraso: -aleatorio(0, 3),
    })),
  );
}
