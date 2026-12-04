import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { criarLoop, limitar } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🙈 Gatinho tímido que FOGE do mouse.
 *
 * Se o ponteiro chega mais perto que `raioMedo`, o gato corre na
 * direção oposta (quanto mais perto, mais rápido). Ele nunca sai da caixa.
 */
@Component({
  selector: 'app-gato-foge-mouse',
  imports: [GatoPerfil],
  host: { '(mousemove)': 'aoMoverMouse($event)', '(mouseleave)': 'mouse = null' },
  template: `
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="fugindo()" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
    <p class="dica">Tente pegar o gatinho!</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }
    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }
  `,
})
export class GatoFogeMouse {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(56);
  /** Distância (px) a partir da qual o gato fica com medo. */
  readonly raioMedo = input(110);
  /** Velocidade máxima de fuga em pixels por segundo. */
  readonly velocidade = input(320);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected mouse: { x: number; y: number } | null = null;

  protected readonly x = signal(120);
  protected readonly y = signal(80);
  protected readonly fugindo = signal(false);
  protected readonly esquerda = signal(false);
  protected readonly marcha = signal<Marcha>('andar');
  protected readonly ritmo = signal(1);

  constructor() {
    criarLoop((dt) => {
      if (!this.mouse) return this.fugindo.set(false);

      // Vetor do mouse até o centro do gato
      const cx = this.x() + this.tamanho() / 2;
      const cy = this.y() + this.tamanho() * 0.34;
      const dx = cx - this.mouse.x;
      const dy = cy - this.mouse.y;
      const dist = Math.hypot(dx, dy) || 1;

      const medo = 1 - dist / this.raioMedo(); // 0 = tranquilo, 1 = apavorado
      this.fugindo.set(medo > 0);
      if (medo <= 0) return;

      const passo = this.velocidade() * medo * dt;
      this.ajustarPassada(this.velocidade() * medo);
      const maxX = this.host.clientWidth - this.tamanho();
      const maxY = this.host.clientHeight - this.tamanho() * 0.7;
      let novoX = this.x() + (dx / dist) * passo;
      let novoY = this.y() + (dy / dist) * passo;

      // Encurralado num canto? Pula para o outro lado da caixa!
      if ((novoX <= 0 || novoX >= maxX) && (novoY <= 0 || novoY >= maxY)) {
        novoX = maxX - novoX;
        novoY = maxY - novoY;
      }
      this.x.set(limitar(novoX, 0, maxX));
      this.y.set(limitar(novoY, 0, maxY));
      if (Math.abs(dx) > 1) this.esquerda.set(dx < 0);
    });
  }

  protected aoMoverMouse(evento: MouseEvent): void {
    const caixa = this.host.getBoundingClientRect();
    this.mouse = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };
  }

  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */
  private ajustarPassada(pxPorSegundo: number): void {
    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());
    this.marcha.set(marcha);
    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));
  }
}
