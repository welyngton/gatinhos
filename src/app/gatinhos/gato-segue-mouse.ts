import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { criarLoop, lerp } from '../compartilhado/animacao';

/**
 * 🖱️ Gatinho que segue o mouse dentro da caixa.
 *
 * 1. `(mousemove)` guarda a posição do mouse (o "alvo").
 * 2. A cada quadro, o gato anda uma fração do caminho até o alvo
 *    (interpolação linear), o que deixa o movimento suave.
 * 3. Se andar para a esquerda, o desenho é espelhado.
 */
@Component({
  selector: 'app-gato-segue-mouse',
  imports: [GatoPerfil],
  host: { '(mousemove)': 'aoMoverMouse($event)' },
  template: `
    <div
      class="gato"
      [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (olhandoEsquerda() ? -1 : 1) + ')'"
    >
      <app-gato-perfil [cor]="cor()" [tamanho]="tamanho()" [correndo]="andando()" [velocidade]="1.6" />
    </div>
    <p class="dica">Mexa o mouse aqui dentro 👆</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: crosshair; }
    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }
    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #9c8b7a; }
  `,
})
export class GatoSegueMouse {
  /** Cor da pelagem. */
  readonly cor = input('#d4a373');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(70);
  /** Fração do caminho percorrida a cada quadro (0,01 = preguiçoso, 0,3 = apressado). */
  readonly suavidade = input(0.06);

  private readonly host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private alvo = { x: 40, y: 40 };

  protected readonly x = signal(40);
  protected readonly y = signal(40);
  protected readonly andando = signal(false);
  protected readonly olhandoEsquerda = signal(false);

  constructor() {
    criarLoop(() => {
      // Centraliza o gato no ponteiro
      const destinoX = this.alvo.x - this.tamanho() / 2;
      const destinoY = this.alvo.y - this.tamanho() * 0.34;
      const dx = destinoX - this.x();

      this.x.set(lerp(this.x(), destinoX, this.suavidade()));
      this.y.set(lerp(this.y(), destinoY, this.suavidade()));
      this.andando.set(Math.hypot(dx, destinoY - this.y()) > 3);
      if (Math.abs(dx) > 2) this.olhandoEsquerda.set(dx < 0);
    });
  }

  protected aoMoverMouse(evento: MouseEvent): void {
    const caixa = this.host.getBoundingClientRect();
    this.alvo = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };
  }
}
