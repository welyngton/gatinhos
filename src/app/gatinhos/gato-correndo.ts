import { Component, computed, input } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';

/**
 * 🏃 Gatinho correndo de um lado ao outro da caixa, sem parar.
 *
 * A travessia é feita só com CSS (`@keyframes`), então não gasta
 * JavaScript a cada quadro. O componente ocupa 100% do elemento pai.
 */
@Component({
  selector: 'app-gato-correndo',
  imports: [GatoPerfil],
  template: `
    <div
      class="pista"
      [class.esquerda]="direcao() === 'esquerda'"
      [style.--duracao]="velocidade() + 's'"
      [style.--tamanho]="tamanho() + 'px'"
    >
      <app-gato-perfil [cor]="cor()" [tamanho]="tamanho()" [correndo]="true" [velocidade]="ritmoPatas()" />
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; position: relative; overflow: hidden; }
    .pista { position: absolute; bottom: 12px; animation: atravessar var(--duracao) linear infinite; }
    /* Indo para a esquerda: espelha o desenho e inverte a animação */
    .pista.esquerda { animation-direction: reverse; }
    .pista.esquerda app-gato-perfil { transform: scaleX(-1); }

    @keyframes atravessar {
      from { left: calc(var(--tamanho) * -1); }
      to { left: 100%; }
    }
  `,
})
export class GatoCorrendo {
  /** Cor da pelagem. */
  readonly cor = input('#f4a261');
  /** Segundos que o gatinho leva para atravessar a caixa (menor = mais rápido). */
  readonly velocidade = input(4);
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(100);
  /** Sentido da corrida. */
  readonly direcao = input<'direita' | 'esquerda'>('direita');

  /** Quanto mais rápida a travessia, mais rápido mexem as patinhas. */
  protected readonly ritmoPatas = computed(() => 4 / this.velocidade());
}
