import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🙀 Gatinho pendurado numa barra, balançando como um pêndulo.
 *
 * O truque é girar o gato inteiro com `transform-origin` no topo
 * (onde estão as patinhas segurando a barra).
 */
@Component({
  selector: 'app-gato-pendurado',
  imports: [GatoFrente],
  template: `
    <div class="barra"></div>
    <div class="pendulo" [style.--amplitude]="amplitude() + 'deg'" [style.--duracao]="duracao() + 's'">
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" bracos="cima" [olharY]="0.6" />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; width: 100%; height: 100%; padding-top: 14px; box-sizing: border-box; }
    .barra { width: 70%; height: 10px; border-radius: 6px; background: linear-gradient(#a47148, #7f5539); z-index: 1; }
    .pendulo { margin-top: -6px; transform-origin: 50% 0; animation: balancar var(--duracao) ease-in-out infinite alternate; }
    @keyframes balancar {
      from { transform: rotate(calc(var(--amplitude) * -1)); }
      to { transform: rotate(var(--amplitude)); }
    }
  `,
})
export class GatoPendurado {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);
  /** Ângulo máximo do balanço, em graus. */
  readonly amplitude = input(12);
  /** Segundos de cada ida (ou volta) do balanço. */
  readonly duracao = input(1.2);
}
