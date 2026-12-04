import { Component, computed, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🕰️ Relógio de gatinho: mostra a hora e, a cada segundo, o gato abana o
 * rabo para um lado (como um pêndulo). Na virada do minuto ele mia.
 */
@Component({
  selector: 'app-mini-relogio',
  imports: [MiniGato],
  template: `
    <div class="relogio">
      <app-mini-gato [acao]="segundos() === 0 ? 'miar' : 'abanar-rabo'" [quadro]="segundos() === 0 ? -1 : (segundos() % 2 ? 2 : 6)"
        [pelagem]="pelagem()" [tamanho]="tamanho()" />
      <span class="hora">{{ texto() }}</span>
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .relogio { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .hora { font: 800 28px monospace; color: #4c2f86; letter-spacing: 2px; }
  `,
})
export class MiniRelogio {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(88);

  private readonly agora = signal(new Date());
  protected readonly segundos = computed(() => this.agora().getSeconds());
  protected readonly texto = computed(() => this.agora().toLocaleTimeString('pt-BR'));

  constructor() {
    criarLoop(() => {
      const d = new Date();
      if (d.getSeconds() !== this.agora().getSeconds()) this.agora.set(d);
    });
  }
}
