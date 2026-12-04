import { Component, computed, input } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';

/**
 * 💤 Pilha de gatinhos dormindo, um em cima do outro, respirando
 * em ritmos diferentes (cada um com uma `velocidade` própria).
 */
@Component({
  selector: 'app-mini-pilha-dormindo',
  imports: [MiniGato],
  template: `
    <div class="pilha">
      @for (g of gatos(); track $index) {
        <app-mini-gato [acao]="'dormir'" [pelagem]="g" [tamanho]="tamanho() - $index * 8" [velocidade]="0.7 + $index * 0.25"
          [espelhar]="$index % 2 === 1" [style.margin-bottom.px]="-tamanho() * 0.32" />
      }
    </div>
    <span class="zzz">z z z</span>
  `,
  styles: `
    :host { display: grid; place-items: end center; width: 100%; height: 100%; position: relative; padding-bottom: 26px; box-sizing: border-box; }
    .pilha { display: flex; flex-direction: column-reverse; align-items: center; }
    .zzz { position: absolute; top: 16px; right: 30%; font: 700 15px monospace; color: #6b4fa0; animation: z 2.4s ease-in-out infinite; }
    @keyframes z { 0%, 100% { transform: translateY(4px); opacity: .3; } 50% { transform: translateY(-6px); opacity: 1; } }
  `,
})
export class MiniPilhaDormindo {
  /** Quantos gatinhos na pilha. */
  readonly quantidade = input(4);
  /** Largura do gatinho de baixo (os de cima são menores). */
  readonly tamanho = input(96);

  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[(i + 3) % 5]));
}
