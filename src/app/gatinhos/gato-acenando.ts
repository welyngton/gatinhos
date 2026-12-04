import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 👋 Gatinho acenando com a patinha e um balão de fala.
 *
 * Usa a pose `bracos="aceno"` do `app-gato-frente`.
 */
@Component({
  selector: 'app-gato-acenando',
  imports: [GatoFrente],
  template: `
    <div class="balao">{{ mensagem() }}</div>
    <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" bracos="aceno" [velocidade]="velocidade()" />
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; }
    .balao {
      position: relative; padding: 8px 14px; border-radius: 16px; background: #fff; border: 2px solid #3b2a2a;
      font-weight: 700; animation: flutuar 2s ease-in-out infinite;
    }
    .balao::after {
      content: ''; position: absolute; right: -10px; top: 50%; border: 6px solid transparent; border-left: 8px solid #3b2a2a;
      transform: translateY(-50%);
    }
    @keyframes flutuar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  `,
})
export class GatoAcenando {
  /** Texto do balão de fala. */
  readonly mensagem = input('Oiê!');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(90);
  /** Velocidade do aceno (1 = normal). */
  readonly velocidade = input(1);
}
