import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🍞 Gatinho "amassando pãozinho" numa almofada: as patinhas da frente
 * sobem e descem alternadas, e a almofada afunda a cada apertão.
 *
 * Toda a mágica das patinhas está no input `amassar` do `app-gato-frente`.
 */
@Component({
  selector: 'app-gato-amassando',
  imports: [GatoFrente],
  template: `
    <div class="cena" [style.--ritmo]="0.8 / velocidade() + 's'">
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [amassar]="true" [velocidade]="velocidade()" [olharY]="0.4" />
      <div class="almofada"></div>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; }
    .cena { display: flex; flex-direction: column; align-items: center; }
    .almofada {
      width: 150px; height: 26px; margin-top: -14px; border-radius: 50%;
      background: radial-gradient(circle at 50% 40%, #ffb4c6, #e5738f);
      animation: afundar calc(var(--ritmo) / 2) ease-in-out infinite;
    }
    @keyframes afundar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.85); } }
  `,
})
export class GatoAmassando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(90);
  /** Velocidade das patinhas (1 = normal, 2 = o dobro). */
  readonly velocidade = input(1);
}
