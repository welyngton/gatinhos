import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';

/**
 * 🐾 Fila de gatinhos: mamãe na frente e filhotes atrás, todos andando
 * no mesmo passo. Cada gato é a mesma animação de travessia, só que
 * com atraso proporcional à sua posição na fila.
 */
@Component({
  selector: 'app-fila-gatinhos',
  imports: [GatoPerfil],
  template: `
    @for (g of gatos(); track $index) {
      <div class="andarilho" [style.animation-duration.s]="duracao()" [style.animation-delay.s]="g.atraso">
        <app-gato-perfil [pelagem]="g.pelagem" [tamanho]="g.tamanho" [andando]="true" [velocidade]="g.ritmo" />
      </div>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .andarilho { position: absolute; bottom: 10px; left: -130px; animation: andar linear infinite; }
    @keyframes andar { from { left: -130px; } to { left: 100%; } }
  `,
})
export class FilaGatinhos {
  /** Pelagem da mamãe gata. */
  readonly pelagemMae = input<NomePelagem>('rajado');
  /** Quantos filhotes seguem a mamãe (cada um com uma pelagem). */
  readonly filhotes = input(3);
  /** Velocidade da fila, em pixels por segundo. */
  readonly velocidade = input(45);
  /** Largura da mamãe em pixels (os filhotes têm metade). */
  readonly tamanho = input(110);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly largura = signal(400);
  protected readonly duracao = computed(() => (this.largura() + 130 + this.filhotes() * 70) / this.velocidade());

  /** Mamãe + filhotes. Os filhotes dão passinhos mais rápidos (pernas curtas!). */
  protected readonly gatos = computed(() => {
    const segundosPorPx = 1 / this.velocidade();
    const mae = { pelagem: this.pelagemMae(), tamanho: this.tamanho(), atraso: 0 };
    const pequenos = Array.from({ length: this.filhotes() }, (_, i) => ({
      pelagem: NOMES_PELAGENS[(i + 1) % NOMES_PELAGENS.length],
      tamanho: this.tamanho() * 0.5,
      atraso: (this.tamanho() * 0.9 + i * this.tamanho() * 0.6) * segundosPorPx,
    }));
    return [mae, ...pequenos].map((g) => ({ ...g, ritmo: ritmoDasPatas(this.velocidade(), g.tamanho) }));
  });

  constructor() {
    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));
  }
}
