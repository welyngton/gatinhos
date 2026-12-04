import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';

/**
 * 🔘 Botão com um mini gatinho morando em cima dele.
 * - `modo="soneca"`: ele dorme; ao passar o mouse acorda e senta; ao clicar, se arrepia de susto.
 * - `modo="vigia"`: ele fica sentado; ao passar o mouse espreita; ao clicar, pula.
 */
@Component({
  selector: 'app-mini-botao-gatinho',
  imports: [MiniGato],
  template: `
    <div class="pilar">
      <app-mini-gato class="gato" [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()"
        [quadro]="acao() === 'pular' ? quadroPulo() : -1" [style.transform]="acao() === 'pular' ? 'translateY(-18px)' : ''" />
      <button type="button" (mouseenter)="estado.set('perto')" (mouseleave)="estado.set('longe')" (click)="clicar()">{{ rotulo() }}</button>
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .pilar { display: flex; flex-direction: column; align-items: center; }
    .gato { margin-bottom: -2px; transition: transform .2s; }
    button { padding: 10px 22px; border: none; border-radius: 10px; background: #8b5cf6; color: white; font: 700 14px inherit; box-shadow: 0 4px 0 #5b3aa8; cursor: pointer; }
    button:active { transform: translateY(3px); box-shadow: 0 1px 0 #5b3aa8; }
  `,
})
export class MiniBotaoGatinho {
  /** `soneca` (dorme e se assusta) ou `vigia` (senta, espreita e pula). */
  readonly modo = input<'soneca' | 'vigia'>('soneca');
  /** Texto do botão. */
  readonly rotulo = input('Clique');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);

  protected readonly estado = signal<'longe' | 'perto' | 'clique'>('longe');
  protected readonly quadroPulo = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  protected acao(): AcaoMini {
    const soneca = this.modo() === 'soneca';
    switch (this.estado()) {
      case 'longe': return soneca ? 'dormir' : 'sentar';
      case 'perto': return soneca ? 'sentar' : 'espreitar';
      default: return soneca ? 'arrepiar' : 'pular';
    }
  }

  protected clicar(): void {
    this.estado.set('clique');
    clearInterval(this.timer);
    this.quadroPulo.set(0);
    // o pulo é tocado quadro a quadro; o susto dura um pouquinho
    this.timer = setInterval(() => {
      this.quadroPulo.update((q) => q + 1);
      if (this.quadroPulo() > 9) { clearInterval(this.timer); this.estado.set('perto'); }
    }, 90);
  }
}
