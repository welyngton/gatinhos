import { Component, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';

/** Um gatinho criado por uma tecla. */
interface Corredor { id: number; pelagem: NomePelagem; acao: AcaoMini; altura: number; duracao: number }

/**
 * ⌨️ Cada tecla apertada no campo solta um mini gatinho que atravessa a caixa.
 * Vogais soltam gatos correndo; consoantes, gatos trotando; espaço, um andando.
 * Cada gato some sozinho quando a animação CSS termina (`animationend`).
 */
@Component({
  selector: 'app-mini-teclas-correm',
  imports: [MiniGato],
  template: `
    <input placeholder="digite aqui…" (keydown)="soltar($event.key)" />
    @for (c of corredores(); track c.id) {
      <div class="corredor" [style.bottom.px]="c.altura" [style.animation-duration.s]="c.duracao" (animationend)="remover(c.id)">
        <app-mini-gato [acao]="c.acao" [pelagem]="c.pelagem" [tamanho]="tamanho()" />
      </div>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    input { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 70%; padding: 7px 10px; border-radius: 8px; border: 2px solid #b9a3dd; font: inherit; }
    .corredor { position: absolute; left: -60px; animation: atravessa linear forwards; }
    @keyframes atravessa { to { left: 100%; } }
  `,
})
export class MiniTeclasCorrem {
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(44);

  protected readonly corredores = signal<Corredor[]>([]);
  private id = 0;

  protected soltar(tecla: string): void {
    if (tecla.length !== 1) return;
    const vogal = 'aeiouAEIOU'.includes(tecla);
    const acao: AcaoMini = tecla === ' ' ? 'andar' : vogal ? 'correr' : 'trotar';
    const corposPorSegundo = acao === 'correr' ? 2.3 : acao === 'trotar' ? 0.87 : 0.34;
    const duracao = 420 / (corposPorSegundo * this.tamanho());
    this.corredores.update((l) => [
      ...l.slice(-14),
      { id: this.id++, pelagem: NOMES_PELAGENS[tecla.charCodeAt(0) % 5], acao, altura: 6 + Math.random() * 110, duracao },
    ]);
  }

  protected remover(id: number): void {
    this.corredores.update((l) => l.filter((c) => c.id !== id));
  }
}
