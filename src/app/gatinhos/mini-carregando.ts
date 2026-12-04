import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ⏳ Barra de carregamento com um gatinho andando na ponta do progresso.
 * Quando chega em 100%, ele senta, lambe a pata e tudo recomeça.
 */
@Component({
  selector: 'app-mini-carregando',
  imports: [MiniGato],
  template: `
    <div class="barra">
      <div class="cheio" [style.width.%]="progresso()"></div>
      <app-mini-gato class="gato" [style.left.%]="progresso()" [acao]="progresso() >= 100 ? 'lamber-pata' : 'andar'"
        [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
    <p>{{ progresso() >= 100 ? 'Pronto! 🐾' : 'Carregando ' + progresso().toFixed(0) + '%' }}</p>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; padding: 0 28px; box-sizing: border-box; }
    .barra { position: relative; height: 12px; border-radius: 6px; background: #d9cdee; }
    .cheio { height: 100%; border-radius: 6px; background: linear-gradient(90deg, #8b5cf6, #c084fc); }
    .gato { position: absolute; bottom: 8px; transform: translateX(-75%); }
    p { margin: 14px 0 0; text-align: center; font: 700 13px monospace; color: #5b4a7a; }
  `,
})
export class MiniCarregando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(48);
  /** Segundos para ir de 0 a 100%. */
  readonly duracao = input(6);

  protected readonly progresso = signal(0);

  constructor() {
    let pausa = 0;
    criarLoop((dt) => {
      if (this.progresso() >= 100) {
        pausa += dt;
        if (pausa > 2.4) { pausa = 0; this.progresso.set(0); }
        return;
      }
      this.progresso.update((p) => Math.min(100, p + (100 / this.duracao()) * dt));
    });
  }
}
