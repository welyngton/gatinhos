import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🦘 Gatinho pulando sem parar, com efeito de "massinha":
 * ele achata ao tocar o chão e estica no ar (squash & stretch).
 * A sombra diminui quando ele está lá em cima.
 */
@Component({
  selector: 'app-gato-pulando',
  imports: [GatoFrente],
  template: `
    <div class="pulo" [style.--altura]="-altura() + 'px'" [style.--duracao]="duracao() + 's'">
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [olharY]="-0.6" />
    </div>
    <div class="sombra" [style.--duracao]="duracao() + 's'"></div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }
    .pulo { transform-origin: 50% 100%; animation: pular var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }
    .sombra { width: 70px; height: 10px; border-radius: 50%; background: rgba(0,0,0,.18); animation: sombra var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }
    @keyframes pular {
      0%, 100% { transform: translateY(0) scale(1.15, .85); }   /* achatado no chão */
      15% { transform: translateY(0) scale(.9, 1.1); }         /* impulso */
      50% { transform: translateY(var(--altura)) scale(1); }   /* topo do pulo */
      85% { transform: translateY(0) scale(.95, 1.05); }
    }
    @keyframes sombra { 0%, 100% { transform: scale(1); } 50% { transform: scale(.5); opacity: .5; } }
  `,
})
export class GatoPulando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(64);
  /** Altura do pulo em pixels. */
  readonly altura = input(60);
  /** Segundos de cada pulo completo. */
  readonly duracao = input(1);
}
