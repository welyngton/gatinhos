import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';

/**
 * 🎁 Caixa surpresa: clique e um mini gatinho (de pelagem sorteada) pula
 * para fora, faz uma pose e volta para dentro.
 */
@Component({
  selector: 'app-mini-caixa-surpresa',
  imports: [MiniGato],
  host: { '(click)': 'abrir()' },
  template: `
    <div class="cena">
      <div class="gato" [class.fora]="aberta()">
        <app-mini-gato [acao]="aberta() ? 'miar' : 'sentar'" [pelagem]="pelagem()" [tamanho]="tamanho()" />
      </div>
      <div class="tampa" [class.aberta]="aberta()"></div>
      <div class="caixa">?</div>
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; cursor: pointer; }
    .cena { position: relative; width: 110px; height: 150px; }
    .caixa { position: absolute; bottom: 0; width: 110px; height: 70px; background: #c084fc; border: 3px solid #5b3aa8; border-radius: 4px; display: grid; place-items: center; font: 800 30px monospace; color: #fff; z-index: 2; box-sizing: border-box; }
    .tampa { position: absolute; bottom: 66px; left: -6px; width: 122px; height: 14px; background: #a855f7; border: 3px solid #5b3aa8; border-radius: 3px; z-index: 3; transform-origin: 0 100%; transition: transform .3s; box-sizing: border-box; }
    .tampa.aberta { transform: rotate(-70deg); }
    .gato { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 1; transition: bottom .35s cubic-bezier(.3, 1.6, .6, 1); }
    .gato.fora { bottom: 64px; }
  `,
})
export class MiniCaixaSurpresa {
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(72);

  protected readonly aberta = signal(false);
  protected readonly pelagem = signal<NomePelagem>('laranja');
  private timer?: ReturnType<typeof setTimeout>;

  protected abrir(): void {
    if (this.aberta()) return;
    this.pelagem.set(NOMES_PELAGENS[Math.floor(Math.random() * 5)]);
    this.aberta.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.aberta.set(false), 1800);
  }
}
