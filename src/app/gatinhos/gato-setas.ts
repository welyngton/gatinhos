import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { limitar } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🎮 Gatinho controlado pelas SETAS do teclado (ou W A S D).
 *
 * A caixa recebe foco (`tabindex="0"`) e escuta `keydown`.
 * Cada tecla move o gato `passo` pixels, sem deixar sair da caixa.
 */
@Component({
  selector: 'app-gato-setas',
  imports: [GatoPerfil],
  host: { tabindex: '0', '(keydown)': 'aoTeclar($event)', '(blur)': 'andando.set(false)' },
  template: `
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="andando()" [velocidade]="2" />
    </div>
    <p class="dica">Clique aqui e use ← ↑ → ↓ ou W A S D</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; outline: none; }
    :host(:focus) { box-shadow: inset 0 0 0 3px #f4a26166; border-radius: 12px; }
    .gato { position: absolute; left: 0; top: 0; transition: transform .12s linear; }
    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }
  `,
})
export class GatoSetas {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);
  /** Quantos pixels o gato anda a cada tecla. */
  readonly passo = input(18);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private paradaTimer?: ReturnType<typeof setTimeout>;

  protected readonly x = signal(30);
  protected readonly y = signal(50);
  protected readonly andando = signal(false);
  protected readonly esquerda = signal(false);

  /** Mapa tecla → direção [dx, dy]. */
  private readonly direcoes: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0], a: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0],
    ArrowUp: [0, -1], w: [0, -1],
    ArrowDown: [0, 1], s: [0, 1],
  };

  protected aoTeclar(evento: KeyboardEvent): void {
    const dir = this.direcoes[evento.key.length === 1 ? evento.key.toLowerCase() : evento.key];
    if (!dir) return;
    evento.preventDefault(); // evita rolar a página com as setas

    const larguraMax = this.host.clientWidth - this.tamanho();
    const alturaMax = this.host.clientHeight - this.tamanho() * 0.7;
    this.x.set(limitar(this.x() + dir[0] * this.passo(), 0, larguraMax));
    this.y.set(limitar(this.y() + dir[1] * this.passo(), 0, alturaMax));
    if (dir[0] !== 0) this.esquerda.set(dir[0] < 0);

    this.andando.set(true);
    clearTimeout(this.paradaTimer);
    this.paradaTimer = setTimeout(() => this.andando.set(false), 200);
  }
}
