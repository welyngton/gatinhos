import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NOMES_PELAGENS } from '../compartilhado/cores';
import { aleatorio } from '../compartilhado/animacao';

/**
 * 🏁 Corrida de gatinhos: um de cada pelagem, cada um na sua raia,
 * correndo com velocidade sorteada (os mais rápidos galopam!). Mostra como reaproveitar o
 * `app-gato-perfil` dentro de um `@for`.
 */
@Component({
  selector: 'app-corrida-gatinhos',
  imports: [GatoPerfil],
  template: `
    @for (c of corredores(); track $index) {
      <div class="raia">
        <div class="corredor" [style.animation-duration.s]="c.duracao" [style.animation-delay.s]="c.atraso">
          <app-gato-perfil [pelagem]="c.pelagem" [tamanho]="tamanho()" [andando]="true" [marcha]="c.marcha" [velocidade]="c.ritmo" />
        </div>
      </div>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; overflow: hidden; }
    .raia { position: relative; flex: 1; border-bottom: 2px dashed #c9b6ea; }
    .corredor { position: absolute; bottom: 1px; animation: correr 4s linear infinite; }
    @keyframes correr { from { left: -90px; } to { left: 100%; } }
  `,
})
export class CorridaGatinhos {
  /** Quantos gatinhos participam (as pelagens se repetem depois de 5). */
  readonly quantidade = input(5);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(54);
  /** Velocidade mínima sorteada, em pixels por segundo. */
  readonly velocidadeMin = input(60);
  /** Velocidade máxima sorteada, em pixels por segundo. */
  readonly velocidadeMax = input(170);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly largura = signal(400);

  /** Sorteia velocidade e atraso de cada corredor e calcula o ritmo das patas. */
  protected readonly corredores = computed(() =>
    Array.from({ length: this.quantidade() }, (_, i) => {
      const v = aleatorio(this.velocidadeMin(), this.velocidadeMax());
      const duracao = (this.largura() + 90) / v;
      return {
        pelagem: NOMES_PELAGENS[i % NOMES_PELAGENS.length],
        duracao,
        atraso: -aleatorio(0, duracao),
        marcha: marchaPara(v, this.tamanho()),
        ritmo: ritmoDasPatas(v, this.tamanho(), marchaPara(v, this.tamanho())),
      };
    }),
  );

  constructor() {
    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));
  }
}
