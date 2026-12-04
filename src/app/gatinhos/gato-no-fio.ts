import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🧶 Gatinho descendo e subindo por um fio, como um ioiô.
 *
 * O fio é uma `div` cuja altura é animada; o gato fica preso na ponta.
 * Passe o mouse em cima para ele ficar parado.
 */
@Component({
  selector: 'app-gato-no-fio',
  imports: [GatoFrente],
  template: `
    <div class="ioio" [style.--profundidade]="profundidade() + 'px'" [style.--duracao]="duracao() + 's'">
      <div class="fio"></div>
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" bracos="cima" [abanarRabo]="false" />
    </div>
  `,
  styles: `
    :host { display: flex; justify-content: center; width: 100%; height: 100%; overflow: hidden; }
    .ioio { display: flex; flex-direction: column; align-items: center; }
    .fio { width: 2px; background: #b08968; animation: descer var(--duracao) ease-in-out infinite alternate; }
    /* Pausa a animação ao passar o mouse */
    .ioio:hover .fio { animation-play-state: paused; }
    app-gato-frente { margin-top: -4px; }
    @keyframes descer {
      from { height: 0; }
      to { height: var(--profundidade); }
    }
  `,
})
export class GatoNoFio {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(60);
  /** Quantos pixels o gatinho desce. */
  readonly profundidade = input(90);
  /** Segundos para descer (e o mesmo para subir). */
  readonly duracao = input(1.6);
}
