import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';

/**
 * 🪟 Gatinho no parapeito da janela, abanando o rabo para a lua (ou para o sol).
 * Clique na janela para trocar dia ↔ noite; à noite ele dorme.
 */
@Component({
  selector: 'app-mini-janela',
  imports: [MiniGato],
  host: { '(click)': 'noite.set(!noite())' },
  template: `
    <div class="janela" [class.noite]="noite()">
      <span class="astro">{{ noite() ? '🌙' : '☀️' }}</span>
      <div class="parapeito"></div>
      <app-mini-gato class="gato" [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; cursor: pointer; }
    .janela { position: relative; width: 170px; height: 150px; border: 8px solid #6d4c9f; border-radius: 6px; background: linear-gradient(#9fd3ff, #d9f0ff); overflow: hidden; transition: background .6s; }
    .janela::before, .janela::after { content: ''; position: absolute; background: #6d4c9f; }
    .janela::before { left: 50%; top: 0; bottom: 0; width: 6px; transform: translateX(-50%); }
    .janela::after { top: 45%; left: 0; right: 0; height: 6px; }
    .janela.noite { background: linear-gradient(#1b1036, #3b2466); }
    .astro { position: absolute; top: 8px; right: 14px; font-size: 26px; }
    .parapeito { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: #a17bd6; }
    .gato { position: absolute; left: 20px; bottom: 12px; z-index: 1; }
  `,
})
export class MiniJanela {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);

  protected readonly noite = signal(false);
  protected acao(): AcaoMini {
    return this.noite() ? 'dormir' : 'abanar-rabo';
  }
}
