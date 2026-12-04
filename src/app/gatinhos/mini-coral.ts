import { Component, computed, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🎶 Coral de gatinhos: cada um mia na sua vez, da esquerda para a direita,
 * como uma escala musical. O balão "miau" sobe junto com quem está cantando.
 */
@Component({
  selector: 'app-mini-coral',
  imports: [MiniGato],
  template: `
    <div class="coral">
      @for (p of cantores(); track $index) {
        <div class="cantor">
          <span class="balao" [class.on]="vez() === $index">{{ notas[$index % notas.length] }}</span>
          <app-mini-gato [acao]="vez() === $index ? 'miar' : 'sentar'" [quadro]="vez() === $index ? 6 : -1" [pelagem]="p" [tamanho]="tamanho() - $index * 4" />
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: grid; place-items: end center; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }
    .coral { display: flex; align-items: end; gap: 2px; }
    .cantor { display: flex; flex-direction: column; align-items: center; }
    .balao { font: 700 12px monospace; color: #7c3aed; opacity: 0; transform: translateY(8px); transition: .2s; }
    .balao.on { opacity: 1; transform: none; }
  `,
})
export class MiniCoral {
  /** Quantos gatinhos no coral. */
  readonly quantidade = input(5);
  /** Largura do primeiro gatinho (os outros vão diminuindo). */
  readonly tamanho = input(70);
  /** Segundos que cada um canta. */
  readonly tempoPorGato = input(0.5);

  protected readonly notas = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si'];
  protected readonly cantores = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));
  protected readonly vez = signal(0);

  constructor() {
    let t = 0;
    criarLoop((dt) => {
      t += dt;
      if (t > this.tempoPorGato()) { t = 0; this.vez.update((v) => (v + 1) % (this.quantidade() + 1)); }
    });
  }
}
