import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';

/** Ações que os gatinhos da prateleira sorteiam. */
const QUIETOS: AcaoMini[] = ['sentar', 'abanar-rabo', 'lamber-pata', 'dormir', 'amassar', 'lavar-rosto', 'bocejar', 'deitar'];

/**
 * ➕ Contador de cliques com gatinhos: cada clique no botão coloca mais um
 * mini gato na prateleira, com pelagem e ação sorteadas. "Zerar" esvazia.
 */
@Component({
  selector: 'app-mini-contador',
  imports: [MiniGato],
  template: `
    <div class="prateleira">
      @for (g of gatos(); track $index) {
        <app-mini-gato class="entra" [acao]="g.acao" [pelagem]="g.pelagem" [tamanho]="tamanho()" [espelhar]="g.espelhar" />
      }
    </div>
    <div class="controles">
      <button type="button" (click)="mais()">+1 gatinho</button>
      <button type="button" class="zerar" (click)="gatos.set([])">zerar</button>
      <span>{{ total() }} {{ total() === 1 ? 'gato' : 'gatos' }}</span>
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; gap: 10px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    .prateleira { display: flex; flex-wrap: wrap; align-content: flex-end; min-height: 120px; border-bottom: 6px solid #8b5cf6; padding: 0 4px; }
    .entra { animation: cai .35s cubic-bezier(.3, 1.5, .6, 1); }
    @keyframes cai { from { transform: translateY(-40px); opacity: 0; } }
    .controles { display: flex; gap: 8px; align-items: center; justify-content: center; }
    button { padding: 6px 12px; border: none; border-radius: 8px; background: #8b5cf6; color: #fff; font: 700 13px inherit; cursor: pointer; }
    .zerar { background: #c9b6ea; color: #4c2f86; }
    span { font: 700 13px monospace; color: #4c2f86; }
  `,
})
export class MiniContador {
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(40);
  /** Máximo de gatinhos na prateleira. */
  readonly maximo = input(24);

  protected readonly gatos = signal<{ acao: AcaoMini; pelagem: (typeof NOMES_PELAGENS)[number]; espelhar: boolean }[]>([]);
  protected readonly total = computed(() => this.gatos().length);

  protected mais(): void {
    const n = this.gatos().length;
    if (n >= this.maximo()) return;
    this.gatos.update((l) => [...l, {
      acao: QUIETOS[Math.floor(Math.random() * QUIETOS.length)],
      pelagem: NOMES_PELAGENS[n % 5],
      espelhar: Math.random() < 0.5,
    }]);
  }
}
