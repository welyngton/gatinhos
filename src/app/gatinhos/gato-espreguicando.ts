import { Component, input } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🧘 Gatinho se espreguiçando: abaixa a frente, estica as patas
 * dianteiras e depois volta. Usa a pose `espreguicando` do `app-gato-perfil`.
 */
@Component({
  selector: 'app-gato-espreguicando',
  imports: [GatoPerfil],
  template: `<app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" pose="espreguicando" />`,
  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }`,
})
export class GatoEspreguicando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(150);
}
