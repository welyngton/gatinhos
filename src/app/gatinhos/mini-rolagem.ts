import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';

/**
 * 📜 Role o texto: o gatinho na régua de cima acompanha o quanto você rolou.
 * Rolando, ele anda; parado, ele senta. No fim do texto, ele deita.
 */
@Component({
  selector: 'app-mini-rolagem',
  imports: [MiniGato],
  template: `
    <div class="regua">
      <app-mini-gato class="gato" [style.left.%]="progresso() * 100" [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" [espelhar]="voltando()" />
    </div>
    <div class="texto" (scroll)="rolar($event)">
      @for (n of paragrafos; track n) {
        <p>Parágrafo {{ n }}. Gatos dormem de 12 a 16 horas por dia, ronronam quando estão felizes (e às vezes quando estão nervosos) e
          caem quase sempre de pé graças ao reflexo de endireitamento. Continue rolando…</p>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; }
    .regua { position: relative; height: 42px; border-bottom: 2px solid #b9a3dd; margin: 0 40px 0 10px; }
    .gato { position: absolute; bottom: 0; }
    .texto { flex: 1; overflow-y: auto; padding: 4px 12px; font-size: 12px; color: #4b3d63; }
    p { margin: 0 0 10px; }
  `,
})
export class MiniRolagem {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(44);

  protected readonly paragrafos = [1, 2, 3, 4, 5, 6, 7, 8];
  protected readonly progresso = signal(0);
  protected readonly voltando = signal(false);
  protected readonly acao = signal<AcaoMini>('sentar');
  private timer?: ReturnType<typeof setTimeout>;

  protected rolar(e: Event): void {
    const el = e.target as HTMLElement;
    const p = el.scrollTop / Math.max(el.scrollHeight - el.clientHeight, 1);
    this.voltando.set(p < this.progresso());
    this.progresso.set(p);
    this.acao.set('andar');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.acao.set(p > 0.98 ? 'dormir' : 'sentar'), 250);
  }
}
