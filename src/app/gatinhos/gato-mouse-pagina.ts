import { Component, input, signal } from '@angular/core';
import { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { criarLoop } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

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
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="andando()" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
  `,
  styles: `
    .gato { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; filter: drop-shadow(0 4px 4px rgba(0,0,0,.2)); }
  `,
})
export class GatoMousePagina {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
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
  protected readonly marcha = signal<Marcha>('andar');
  protected readonly ritmo = signal(1);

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
      this.ajustarPassada(passo / dt);
      this.x.set(this.x() + (dx / dist) * passo);
      this.y.set(this.y() + (dy / dist) * passo);
      if (Math.abs(dx) > 4) this.esquerda.set(dx < 0);
    });
  }

  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */
  private ajustarPassada(pxPorSegundo: number): void {
    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());
    this.marcha.set(marcha);
    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));
  }
}
