import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 👅 Gatinho tomando banho: lambe a patinha sem parar.
 * Usa a pose `bracos="lambendo"` do `app-gato-frente`.
 */
@Component({
  selector: 'app-gato-lambendo',
  imports: [GatoFrente],
  template: `<app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" bracos="lambendo" [olharY]="0.3" [velocidade]="velocidade()" [mexerOrelhas]="true" />`,
  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }`,
})
export class GatoLambendo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(84);
  /** Velocidade das lambidas (1 = normal). */
  readonly velocidade = input(1);
}
