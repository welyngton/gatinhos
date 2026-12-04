import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { criarLoop, lerp } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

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
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="andando()" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
    <p class="dica">Mexa o mouse aqui dentro 👆</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: crosshair; }
    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }
    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }
  `,
})
export class GatoSegueMouse {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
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
  protected readonly marcha = signal<Marcha>('andar');
  protected readonly ritmo = signal(1);

  constructor() {
    criarLoop((dt) => {
      // Centraliza o gato no ponteiro
      const destinoX = this.alvo.x - this.tamanho() / 2;
      const destinoY = this.alvo.y - this.tamanho() * 0.34;
      const dx = destinoX - this.x();

      const antesX = this.x();
      const antesY = this.y();
      this.x.set(lerp(antesX, destinoX, this.suavidade()));
      this.y.set(lerp(antesY, destinoY, this.suavidade()));
      // Velocidade deste quadro (px/s) decide se ele anda ou trota
      if (dt > 0) this.ajustarPassada(Math.hypot(this.x() - antesX, this.y() - antesY) / dt);
      this.andando.set(Math.hypot(dx, destinoY - this.y()) > 3);
      if (Math.abs(dx) > 2) this.olhandoEsquerda.set(dx < 0);
    });
  }

  protected aoMoverMouse(evento: MouseEvent): void {
    const caixa = this.host.getBoundingClientRect();
    this.alvo = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };
  }

  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */
  private ajustarPassada(pxPorSegundo: number): void {
    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());
    this.marcha.set(marcha);
    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));
  }
}
