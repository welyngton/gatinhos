import { Component, input, signal } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 📦 Gatinho escondido numa caixa de papelão.
 *
 * Passe o mouse para ele espiar; clique para ele pular para fora
 * (clique de novo para ele voltar). As abas da caixa abrem junto.
 */
@Component({
  selector: 'app-gato-caixa-papelao',
  imports: [GatoFrente],
  host: { '(click)': 'fora.set(!fora())' },
  template: `
    <div class="caixa" [class.fora]="fora()">
      <!-- Janela com overflow: hidden; corta o gato na altura do fundo da caixa -->
      <div class="janela">
        <div class="gato">
          <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [bracos]="fora() ? 'aceno' : 'baixo'" />
        </div>
      </div>
      <div class="aba esq"></div>
      <div class="aba dir"></div>
      <div class="frente">{{ etiqueta() }}</div>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; cursor: pointer; user-select: none; }
    .caixa { position: relative; width: 130px; height: 80px; }
    .frente {
      position: absolute; inset: 0; z-index: 2; background: #c8a27a; border: 2px solid #8b6a47; border-radius: 4px;
      display: flex; align-items: center; justify-content: center; font: 700 12px monospace; color: #6b4f33;
    }
    .aba { position: absolute; top: 0; width: 65px; height: 22px; background: #b88f66; border: 2px solid #8b6a47; z-index: 3; transition: transform .3s; }
    .aba.esq { left: 0; transform-origin: 0 0; }
    .aba.dir { right: 0; transform-origin: 100% 0; }
    /* O gato fica dentro da caixa (atrás da frente), cortado pela janela */
    .janela { position: absolute; left: -20px; right: -20px; bottom: 0; height: 240px; overflow: hidden; z-index: 1; pointer-events: none; }
    .gato { position: absolute; left: 50%; bottom: 0; transform: translate(-50%, 45%); transition: transform .4s cubic-bezier(.34, 1.56, .64, 1); }
    :host(:hover) .gato { transform: translate(-50%, -18%); }
    :host(:hover) .aba.esq { transform: rotate(-120deg); }
    :host(:hover) .aba.dir { transform: rotate(120deg); }
    .fora .gato { transform: translate(-50%, -55%) !important; }
    .fora .aba.esq { transform: rotate(-160deg); }
    .fora .aba.dir { transform: rotate(160deg); }
  `,
})
export class GatoCaixaPapelao {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);
  /** Texto escrito na caixa. */
  readonly etiqueta = input('FRÁGIL • MIAU');

  /** `true` quando o gato pulou para fora da caixa. */
  protected readonly fora = signal(false);
}
