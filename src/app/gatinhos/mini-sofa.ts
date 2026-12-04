import { Component, input } from '@angular/core';
import { AcaoMini, MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS } from '../compartilhado/cores';

/**
 * 🛋️ Cinco gatinhos no sofá, cada um fazendo uma coisa diferente — como
 * numa tarde de domingo. Mostra várias ações do `app-mini-gato` lado a lado.
 */
@Component({
  selector: 'app-mini-sofa',
  imports: [MiniGato],
  template: `
    <div class="sofa">
      <div class="gatos">
        @for (a of acoes(); track $index) {
          <app-mini-gato [acao]="a" [pelagem]="pelagens[$index % 5]" [tamanho]="tamanho()" [espelhar]="$index % 2 === 1" />
        }
      </div>
      <div class="assento"></div>
      <div class="pes"><span></span><span></span></div>
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; width: 100%; height: 100%; }
    .sofa { position: relative; width: 92%; }
    .gatos { display: flex; justify-content: space-around; align-items: end; position: relative; z-index: 1; margin-bottom: -6px; }
    .assento { height: 34px; border-radius: 14px; background: linear-gradient(#a26bd6, #7b45b5); box-shadow: inset 0 4px 0 #c49af0; }
    .pes { display: flex; justify-content: space-between; padding: 0 20px; }
    .pes span { width: 10px; height: 12px; background: #4a2a75; }
  `,
})
export class MiniSofa {
  /** As ações de cada gatinho, da esquerda para a direita. */
  readonly acoes = input<AcaoMini[]>(['dormir', 'lamber-pata', 'abanar-rabo', 'amassar', 'bocejar']);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(64);

  protected readonly pelagens = NOMES_PELAGENS;
}
