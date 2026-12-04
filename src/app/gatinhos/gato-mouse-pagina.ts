import { Component, input, signal } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐾 Gatinho que persegue o mouse pela PÁGINA INTEIRA.
 *
 * Usa `position: fixed`, então ele "sai" da caixa e anda por cima de tudo.
 * Ele para a uma certa `distancia` do ponteiro (para não ficar embaixo dele)
 * e senta quando chega.
 */
@Component({
  selector: 'app-gato-mouse-pagina',
  imports: [GatoPerfil],
  host: { '(document:mousemove)': 'alvo = { x: $event.clientX, y: $event.clientY }' },
  template: `
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'">
      <app-gato-perfil [cor]="cor()" [tamanho]="tamanho()" [correndo]="andando()" [velocidade]="1.8" />
    </div>
  `,
  styles: `
    .gato { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; filter: drop-shadow(0 4px 4px rgba(0,0,0,.2)); }
  `,
})
export class GatoMousePagina {
  /** Cor da pelagem. */
  readonly cor = input('#4a4453');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(60);
  /** Distância (px) em que o gatinho para antes de alcançar o mouse. */
  readonly distancia = input(50);
  /** Velocidade máxima em pixels por segundo. */
  readonly velocidadeMax = input(420);

  protected alvo = { x: innerWidth / 2, y: innerHeight / 2 };
  protected readonly x = signal(20);
  protected readonly y = signal(innerHeight - 80);
  protected readonly andando = signal(false);
  protected readonly esquerda = signal(false);

  constructor() {
    criarLoop((dt) => {
      // Vetor do gato (centro) até o mouse
      const cx = this.x() + this.tamanho() / 2;
      const cy = this.y() + this.tamanho() * 0.34;
      const dx = this.alvo.x - cx;
      const dy = this.alvo.y - cy;
      const dist = Math.hypot(dx, dy);
      const falta = dist - this.distancia();

      this.andando.set(falta > 2);
      if (falta <= 2) return;

      // Anda no máximo `velocidadeMax * dt` pixels neste quadro
      const passo = Math.min(falta, this.velocidadeMax() * dt);
      this.x.set(this.x() + (dx / dist) * passo);
      this.y.set(this.y() + (dy / dist) * passo);
      if (Math.abs(dx) > 4) this.esquerda.set(dx < 0);
    });
  }
}
