import { Component, computed, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 😴 Gatinho dormindo: olhos fechados, respiração lenta e
 * letrinhas "Z" subindo e sumindo.
 */
@Component({
  selector: 'app-gato-dormindo',
  imports: [GatoFrente],
  template: `
    <div class="cena">
      @for (z of zs(); track $index) {
        <span class="z" [style.animation-delay]="z.atraso" [style.font-size.px]="z.tamanho">z</span>
      }
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [dormindo]="true" [abanarRabo]="false" />
    </div>
  `,
  styles: `
    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }
    .cena { position: relative; }
    .z { position: absolute; right: 0; top: 10px; font-weight: 800; color: #6c7a89; opacity: 0; animation: subir 3s ease-out infinite; }
    @keyframes subir {
      0% { transform: translate(0, 0) rotate(-10deg); opacity: 0; }
      20% { opacity: 1; }
      100% { transform: translate(30px, -60px) rotate(15deg); opacity: 0; }
    }
  `,
})
export class GatoDormindo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(90);
  /** Quantas letrinhas "Z" ficam subindo. */
  readonly quantidadeZ = input(3);

  protected readonly zs = computed(() =>
    Array.from({ length: this.quantidadeZ() }, (_, i) => ({ atraso: `${i}s`, tamanho: 14 + i * 5 })),
  );
}
