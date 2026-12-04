import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🥱 Gatinho com sono: boceja de tempos em tempos, pisca devagar
 * e mexe as orelhinhas.
 */
@Component({
  selector: 'app-gato-bocejando',
  imports: [GatoFrente],
  template: `<app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [bocejar]="true" [mexerOrelhas]="true" [pupilaAberta]="0.2" />`,
  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }`,
})
export class GatoBocejando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(84);
}
